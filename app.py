import os
import re
import io
import math
import time
import uuid
import shutil
import zipfile
import tempfile
import threading
from collections import defaultdict, deque
from flask import Flask, Response, render_template, request, jsonify, send_from_directory
from PIL import Image, ImageOps, UnidentifiedImageError
from werkzeug.middleware.proxy_fix import ProxyFix

app = Flask(__name__)
app.wsgi_app = ProxyFix(app.wsgi_app, x_for=1, x_proto=1, x_host=1)

# 可透過環境變數調整限制與暫存時間
MAX_UPLOAD_MB = int(os.environ.get('MAX_UPLOAD_MB', 100))
BATCH_TTL_SECONDS = int(os.environ.get('BATCH_TTL_SECONDS', 1800))  # 預設 30 分鐘自動清除
RATE_LIMIT_PER_MINUTE = int(os.environ.get('RATE_LIMIT_PER_MINUTE', 300))

app.config['MAX_CONTENT_LENGTH'] = MAX_UPLOAD_MB * 1024 * 1024

# 使用固定共用暫存目錄，確保多 Worker（例如 Gunicorn）之間可讀寫同一批次檔案
TEMP_DIR = os.environ.get('TEMP_DIR') or os.path.join(tempfile.gettempdir(), 'image_compressor_batches')
os.makedirs(TEMP_DIR, exist_ok=True)

BATCH_ID_PATTERN = re.compile(r'^[a-zA-Z0-9_-]{1,64}$')
INVALID_FILENAME_CHARS = re.compile(r'[<>:"/\\|?*\x00-\x1f]')

_cleanup_lock = threading.Lock()
_last_cleanup_at = 0.0


class SlidingWindowRateLimiter:
    """輕量級每 IP 請求頻率限制器（避免單一進程遭洪水攻擊）"""

    def __init__(self, max_per_minute):
        self.max_per_minute = max_per_minute
        self._hits = defaultdict(deque)
        self._lock = threading.Lock()
        self._last_prune = 0.0

    def allow(self, key):
        if self.max_per_minute <= 0:
            return True

        now = time.monotonic()
        cutoff = now - 60.0
        with self._lock:
            if now - self._last_prune > 300.0:
                stale_keys = [k for k, q in self._hits.items() if not q or q[-1] < cutoff]
                for k in stale_keys:
                    del self._hits[k]
                self._last_prune = now

            bucket = self._hits[key]
            while bucket and bucket[0] < cutoff:
                bucket.popleft()
            if len(bucket) >= self.max_per_minute:
                return False
            bucket.append(now)
            return True


_rate_limiter = SlidingWindowRateLimiter(RATE_LIMIT_PER_MINUTE)


def maybe_cleanup_expired_batches():
    """定期清理過期暫存批次資料夾，避免雲端硬碟被塞爆"""
    global _last_cleanup_at
    now = time.time()
    if now - _last_cleanup_at < 60:
        return

    with _cleanup_lock:
        now = time.time()
        if now - _last_cleanup_at < 60:
            return
        _last_cleanup_at = now

        try:
            with os.scandir(TEMP_DIR) as entries:
                for entry in entries:
                    if not entry.is_dir():
                        continue
                    try:
                        if now - entry.stat().st_mtime > BATCH_TTL_SECONDS:
                            shutil.rmtree(entry.path, ignore_errors=True)
                    except OSError:
                        pass
        except OSError:
            pass


def sanitize_filename_part(name, fallback='image'):
    """過濾路徑字元與系統禁用字元，同時保留中文等 Unicode 字元"""
    cleaned = INVALID_FILENAME_CHARS.sub('_', str(name or '').strip())
    while '..' in cleaned:
        cleaned = cleaned.replace('..', '_')
    cleaned = cleaned.strip(' .')[:120]
    return cleaned or fallback


def resolve_batch_dir(batch_id, create=False):
    """驗證 batch_id 並回傳安全的暫存子資料夾路徑"""
    if not batch_id or not BATCH_ID_PATTERN.match(batch_id):
        raise ValueError('無效的批次識別碼')
    batch_dir = os.path.join(TEMP_DIR, batch_id)
    if create:
        os.makedirs(batch_dir, exist_ok=True)
    if os.path.isdir(batch_dir):
        try:
            os.utime(batch_dir, None)
        except OSError:
            pass
    return batch_dir


def get_unique_filename(directory, filename):
    """避免同名檔案互相覆蓋，必要時自動加上遞增編號"""
    base, ext = os.path.splitext(filename)
    candidate = filename
    counter = 1
    while os.path.exists(os.path.join(directory, candidate)):
        candidate = f"{base}_{counter}{ext}"
        counter += 1
    return candidate


def _prepare_image_for_jpeg(img):
    """套用 EXIF 方向並將圖片轉換為可儲存為 JPEG 的色彩模式"""
    img = ImageOps.exif_transpose(img)

    if img.mode in ('RGBA', 'LA') or (img.mode == 'P' and 'transparency' in img.info):
        rgba = img.convert('RGBA')
        background = Image.new('RGB', rgba.size, (255, 255, 255))
        background.paste(rgba, mask=rgba.split()[3])
        return background

    if img.mode not in ('RGB', 'L'):
        return img.convert('RGB')

    return img


def _encode_jpeg(img, quality):
    """將 PIL Image 以指定品質編碼為 JPEG 位元組"""
    buf = io.BytesIO()
    img.save(buf, format='JPEG', quality=quality, optimize=True)
    return buf.getvalue()


def compress_image(img_data, target_size_kb=500):
    """壓縮圖片至目標大小（KB）以下，回傳 JPEG bytes"""
    target_size_bytes = target_size_kb * 1024

    with Image.open(io.BytesIO(img_data)) as raw_img:
        orig_format = (raw_img.format or '').upper()
        orig_mode = raw_img.mode
        orientation = raw_img.getexif().get(274, 1)

        # 若原圖已經是方向正確的標準 JPEG 且小於目標大小，直接保留原檔避免重新編碼膨脹
        if (
            len(img_data) <= target_size_bytes
            and orig_format in ('JPEG', 'JPG')
            and orientation == 1
            and orig_mode in ('RGB', 'L')
        ):
            return img_data

        img = _prepare_image_for_jpeg(raw_img)

        max_quality = 90
        min_quality = 20

        best_data = _encode_jpeg(img, max_quality)
        if len(best_data) <= target_size_bytes:
            return best_data

        low_data = _encode_jpeg(img, min_quality)
        if len(low_data) <= target_size_bytes:
            # 第一階段：用二分搜尋找出符合目標大小的最高畫質
            low, high = min_quality + 1, max_quality - 1
            best = low_data
            while low <= high:
                mid = (low + high) // 2
                candidate = _encode_jpeg(img, mid)
                if len(candidate) <= target_size_bytes:
                    best = candidate
                    low = mid + 1
                else:
                    high = mid - 1
            return best

        # 第二階段：降低畫質仍不足時，依大小比例估算並逐步縮小尺寸
        resize_quality = 30
        scale = min(0.9, max(0.1, math.sqrt(target_size_bytes / max(len(low_data), 1)) * 0.95))
        resized_img = img
        data = low_data

        while scale >= 0.05:
            new_width = max(1, int(img.width * scale))
            new_height = max(1, int(img.height * scale))
            resized_img = img.resize((new_width, new_height), Image.Resampling.LANCZOS)
            data = _encode_jpeg(resized_img, resize_quality)
            if len(data) <= target_size_bytes:
                return data
            if new_width <= 16 and new_height <= 16:
                break
            scale *= 0.8

        # 若仍超過限制，使用最低品質再試一次
        if len(data) > target_size_bytes:
            data = _encode_jpeg(resized_img, min_quality)
        return data


@app.after_request
def add_security_headers(response):
    response.headers.setdefault('X-Content-Type-Options', 'nosniff')
    return response


@app.errorhandler(413)
def handle_file_too_large(_error):
    return jsonify({'error': f'單張圖片大小超過伺服器上限 ({MAX_UPLOAD_MB} MB)'}), 413


@app.route('/health')
def health_check():
    return jsonify({'status': 'ok'}), 200


SEO_PAGES = {
    '/': {
        'default_size_kb': 500,
        'title': 'SizeCap — 批次圖片精準壓縮工具｜一鍵壓縮至 500KB / 1MB 以下',
        'heading': 'SizeCap 批次圖片壓縮中心',
        'description': '免費線上批次圖片壓縮工具，支援一次上傳大量圖片並精準壓縮至 500KB、1MB 或指定 KB 以下，自動修正方向、統一改名並打包 ZIP 下載。',
    },
    '/compress-to-500kb': {
        'default_size_kb': 500,
        'title': 'SizeCap — 免費線上圖片壓縮至 500KB 以下（大量批次處理）',
        'heading': 'SizeCap — 圖片壓縮至 500KB 以下',
        'description': '一鍵將大量 JPG、PNG、WebP 圖片精準壓縮至 500KB 以下，適合網店上架、報名系統與表單上傳，支援批次改名與 ZIP 下載。',
    },
    '/compress-to-1mb': {
        'default_size_kb': 1000,
        'title': 'SizeCap — 免費線上圖片壓縮至 1MB 以下（大量批次處理）',
        'heading': 'SizeCap — 圖片壓縮至 1MB 以下',
        'description': '輕鬆將大量相片批次壓縮至 1MB 以下並保留清晰畫質，支援自動修正手機相片方向與批次重新命名。',
    },
    '/batch-rename-jpg': {
        'default_size_kb': 500,
        'title': 'SizeCap — 圖片批次改名及轉存 JPG 壓縮工具',
        'heading': 'SizeCap — 圖片批次改名與 JPG 壓縮',
        'description': '一次過上傳多張圖片，自訂檔名前綴自動編號（如 30ann_1.jpg），同步壓縮至指定 KB 上限並打包 ZIP 下載。',
    },
}


def _render_compress_page(route_path):
    page = SEO_PAGES[route_path]
    base_url = request.url_root.rstrip('/')
    canonical_url = f"{base_url}{'' if route_path == '/' else route_path}"
    return render_template(
        'upload.html',
        max_upload_mb=MAX_UPLOAD_MB,
        batch_ttl_minutes=max(1, BATCH_TTL_SECONDS // 60),
        default_size_kb=page['default_size_kb'],
        page_title=page['title'],
        page_heading=page['heading'],
        page_description=page['description'],
        canonical_url=canonical_url,
    )


@app.route('/')
def index():
    return _render_compress_page('/')


@app.route('/compress-to-500kb')
def compress_to_500kb():
    return _render_compress_page('/compress-to-500kb')


@app.route('/compress-to-1mb')
def compress_to_1mb():
    return _render_compress_page('/compress-to-1mb')


@app.route('/batch-rename-jpg')
def batch_rename_jpg():
    return _render_compress_page('/batch-rename-jpg')


@app.route('/robots.txt')
def robots_txt():
    base_url = request.url_root.rstrip('/')
    content = (
        "User-agent: *\n"
        "Allow: /\n"
        "Disallow: /upload\n"
        "Disallow: /download/\n"
        "Disallow: /prepare_zip\n"
        "Disallow: /download_zip\n"
        f"Sitemap: {base_url}/sitemap.xml\n"
    )
    return Response(content, mimetype='text/plain')


@app.route('/sitemap.xml')
def sitemap_xml():
    base_url = request.url_root.rstrip('/')
    urls = []
    for path in SEO_PAGES:
        loc = f"{base_url}{'' if path == '/' else path}"
        priority = '1.0' if path == '/' else '0.8'
        urls.append(f"  <url><loc>{loc}</loc><priority>{priority}</priority></url>")
    xml = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + '\n'.join(urls)
        + '\n</urlset>\n'
    )
    return Response(xml, mimetype='application/xml')


@app.route('/upload', methods=['POST'])
def upload_file():
    client_ip = request.remote_addr or 'unknown'
    if not _rate_limiter.allow(client_ip):
        return jsonify({'error': '請求過於頻繁，請稍候再試'}), 429

    maybe_cleanup_expired_batches()

    if 'image' not in request.files:
        return jsonify({'error': '沒有找到檔案'}), 400

    file = request.files['image']
    if not file.filename:
        return jsonify({'error': '未選擇任何檔案'}), 400

    batch_id = request.form.get('batch_id', '').strip() or uuid.uuid4().hex
    try:
        batch_dir = resolve_batch_dir(batch_id, create=True)
    except ValueError as exc:
        return jsonify({'error': str(exc)}), 400

    try:
        target_size_kb = int(request.form.get('target_size_kb', 500))
    except (TypeError, ValueError):
        return jsonify({'error': '目標大小格式錯誤'}), 400
    target_size_kb = max(50, min(target_size_kb, 10240))

    prefix = request.form.get('prefix', '').strip()
    index_val = request.form.get('index', '').strip()

    original_filename = os.path.basename(file.filename)
    if prefix and index_val:
        safe_prefix = sanitize_filename_part(prefix, fallback='image')
        safe_index = sanitize_filename_part(index_val, fallback='1')
        desired_name = f"{safe_prefix}_{safe_index}.jpg"
    else:
        base_name = sanitize_filename_part(os.path.splitext(original_filename)[0], fallback='image')
        desired_name = f"{base_name}.jpg"

    new_filename = get_unique_filename(batch_dir, desired_name)

    img_data = file.read()
    if not img_data:
        return jsonify({'error': '檔案內容為空'}), 400

    original_size_kb = len(img_data) / 1024

    try:
        compressed_bytes = compress_image(img_data, target_size_kb=target_size_kb)
    except (UnidentifiedImageError, OSError, ValueError):
        return jsonify({'error': '不支援的圖片格式或檔案已損壞'}), 400
    except Exception as exc:
        return jsonify({'error': f'處理失敗: {exc}'}), 500

    save_path = os.path.join(batch_dir, new_filename)
    with open(save_path, 'wb') as f:
        f.write(compressed_bytes)

    new_size_kb = len(compressed_bytes) / 1024

    return jsonify({
        'batch_id': batch_id,
        'original_name': original_filename,
        'new_name': new_filename,
        'original_size_kb': round(original_size_kb, 2),
        'size_kb': round(new_size_kb, 2),
        'download_url': f"/download/{batch_id}/{new_filename}"
    })


@app.route('/download/<batch_id>/<filename>')
def download_file(batch_id, filename):
    try:
        batch_dir = resolve_batch_dir(batch_id)
    except ValueError as exc:
        return jsonify({'error': str(exc)}), 400

    safe_name = os.path.basename(filename)
    if not os.path.isfile(os.path.join(batch_dir, safe_name)):
        return jsonify({'error': '檔案不存在或已過期清除'}), 404

    return send_from_directory(batch_dir, safe_name, as_attachment=True)


def _build_batch_zip(batch_dir, filenames):
    """將指定檔案打包為暫存 ZIP 並回傳檔名"""
    zip_filename = 'compressed_images.zip'
    zip_path = os.path.join(batch_dir, zip_filename)
    tmp_zip_path = os.path.join(batch_dir, f'.{zip_filename}.{uuid.uuid4().hex[:8]}.tmp')
    added_count = 0

    # JPG 已屬於高壓縮格式，使用 ZIP_STORED 可大幅提升打包速度且省去無謂 CPU 消耗
    try:
        with zipfile.ZipFile(tmp_zip_path, 'w', zipfile.ZIP_STORED) as zf:
            for fname in filenames:
                safe_name = os.path.basename(str(fname))
                if not safe_name or safe_name == zip_filename:
                    continue
                file_path = os.path.join(batch_dir, safe_name)
                if os.path.isfile(file_path):
                    zf.write(file_path, safe_name)
                    added_count += 1

        if added_count == 0:
            if os.path.exists(tmp_zip_path):
                os.remove(tmp_zip_path)
            return None

        os.replace(tmp_zip_path, zip_path)
        return zip_filename
    except Exception:
        if os.path.exists(tmp_zip_path):
            os.remove(tmp_zip_path)
        raise


def _prepare_batch_zip_from_request():
    """從 JSON 請求建立批次 ZIP，回傳 (batch_id, batch_dir, zip_filename) 或錯誤回應"""
    payload = request.get_json(silent=True) or {}
    batch_id = str(payload.get('batch_id', '')).strip()
    filenames = payload.get('filenames', [])

    try:
        batch_dir = resolve_batch_dir(batch_id)
    except ValueError as exc:
        return None, (jsonify({'error': str(exc)}), 400)

    if not os.path.isdir(batch_dir):
        return None, (jsonify({'error': '批次已過期或不存在，請重新上傳'}), 404)

    if not isinstance(filenames, list) or not filenames:
        return None, (jsonify({'error': '沒有可打包的檔案'}), 400)

    zip_filename = _build_batch_zip(batch_dir, filenames)
    if not zip_filename:
        return None, (jsonify({'error': '找不到可打包的圖片檔案'}), 404)

    return (batch_id, batch_dir, zip_filename), None


@app.route('/prepare_zip', methods=['POST'])
def prepare_zip():
    """接收前端傳來的批次與檔名列表，產生 ZIP 後回傳下載連結"""
    result, err_response = _prepare_batch_zip_from_request()
    if err_response:
        return err_response
    batch_id, _, zip_filename = result
    return jsonify({'download_url': f"/download/{batch_id}/{zip_filename}"})


@app.route('/download_zip', methods=['POST'])
def download_zip():
    """接收前端傳來的檔名列表，打包成 ZIP 直接下載"""
    result, err_response = _prepare_batch_zip_from_request()
    if err_response:
        return err_response
    _, batch_dir, zip_filename = result
    return send_from_directory(
        batch_dir,
        zip_filename,
        mimetype='application/zip',
        as_attachment=True
    )


if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=False)