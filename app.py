import os
import re
import io
import hmac
import json
import math
import time
import uuid
import hashlib
import shutil
import zipfile
import sqlite3
import secrets
import smtplib
import tempfile
import threading
import urllib.error
import urllib.request
from email.message import EmailMessage
from datetime import datetime, timedelta, timezone
from collections import defaultdict, deque
from urllib.parse import parse_qsl, urlencode, urlsplit, urlunsplit
from flask import Flask, Response, redirect, render_template, request, jsonify, send_from_directory, session
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps, ImageSequence, UnidentifiedImageError, features
from werkzeug.middleware.proxy_fix import ProxyFix
from werkzeug.security import generate_password_hash, check_password_hash

try:
    from pillow_heif import register_heif_opener
    register_heif_opener()
    HEIF_ENABLED = True
except ImportError:
    HEIF_ENABLED = False

try:
    import pillow_avif  # noqa: F401
except ImportError:
    pass

try:
    import pypdfium2 as pdfium
    PDF_INPUT_ENABLED = True
except ImportError:
    pdfium = None
    PDF_INPUT_ENABLED = False

try:
    from rembg import remove as rembg_remove, new_session as rembg_new_session
    REMBG_AVAILABLE = True
except Exception:
    rembg_remove = None
    rembg_new_session = None
    REMBG_AVAILABLE = False

AVIF_ENABLED = bool(features.check('avif')) or ('AVIF' in Image.SAVE)

app = Flask(__name__)
app.wsgi_app = ProxyFix(app.wsgi_app, x_for=1, x_proto=1, x_host=1)

# 可透過環境變數調整限制與暫存時間
MAX_UPLOAD_MB = int(os.environ.get('MAX_UPLOAD_MB', 100))
FREE_UPLOAD_MB = int(os.environ.get('FREE_UPLOAD_MB', min(5, MAX_UPLOAD_MB)))
BATCH_TTL_SECONDS = int(os.environ.get('BATCH_TTL_SECONDS', 1800))  # 預設 30 分鐘自動清除
RATE_LIMIT_PER_MINUTE = int(os.environ.get('RATE_LIMIT_PER_MINUTE', 300))
ALLOW_DEMO_BILLING = os.environ.get('ALLOW_DEMO_BILLING', 'true').lower() == 'true'
SUPPORT_EMAIL = os.environ.get('SUPPORT_EMAIL', 'support@pixion.app').strip()
BILLING_WEBHOOK_SECRET = os.environ.get('BILLING_WEBHOOK_SECRET', '').strip()
STRIPE_WEBHOOK_SECRET = os.environ.get('STRIPE_WEBHOOK_SECRET', '').strip()
GOOGLE_CLIENT_ID = os.environ.get('GOOGLE_CLIENT_ID', '').strip()
GOOGLE_CLIENT_SECRET = os.environ.get('GOOGLE_CLIENT_SECRET', '').strip()
GOOGLE_REDIRECT_URI = os.environ.get('GOOGLE_REDIRECT_URI', '').strip()
ADMIN_PASSWORD = os.environ.get('ADMIN_PASSWORD', '').strip()
REMBG_MODEL = os.environ.get('REMBG_MODEL', 'birefnet-general').strip() or 'birefnet-general'
REMBG_MAX_CONCURRENCY = max(1, int(os.environ.get('REMBG_MAX_CONCURRENCY', 1)))
REMBG_ACQUIRE_TIMEOUT = max(5.0, float(os.environ.get('REMBG_ACQUIRE_TIMEOUT', 60)))
REMBG_MAX_DIM = max(256, int(os.environ.get('REMBG_MAX_DIM', 1600)))

app.config['MAX_CONTENT_LENGTH'] = MAX_UPLOAD_MB * 1024 * 1024
app.config['SESSION_COOKIE_HTTPONLY'] = True
app.config['SESSION_COOKIE_SAMESITE'] = 'Lax'
app.config['SESSION_COOKIE_SECURE'] = os.environ.get('SESSION_COOKIE_SECURE', 'false').lower() == 'true'

# 使用固定共用暫存與資料目錄，確保多 Worker（例如 Gunicorn）之間資料一致
TEMP_DIR = os.environ.get('TEMP_DIR') or os.path.join(tempfile.gettempdir(), 'image_compressor_batches')
DATA_DIR = os.environ.get('DATA_DIR') or os.path.join(tempfile.gettempdir(), 'pixion_data')
os.makedirs(TEMP_DIR, exist_ok=True)
os.makedirs(DATA_DIR, exist_ok=True)
DATABASE_PATH = os.environ.get('DATABASE_PATH') or os.path.join(DATA_DIR, 'pixion.db')

EMAIL_PATTERN = re.compile(r'^[^@\s]+@[^@\s]+\.[^@\s]+$')
BATCH_ID_PATTERN = re.compile(r'^[a-zA-Z0-9_-]{1,64}$')
INVALID_FILENAME_CHARS = re.compile(r'[<>:"/\\|?*\x00-\x1f]')

PRO_PLANS = ('pro_pass_7d', 'pro_monthly', 'pro_yearly')

PLANS = {
    'free': {
        'max_upload_mb': FREE_UPLOAD_MB,
        'max_batch_files': 3,
        'max_pdf_merge_pages': 3,
        'daily_limit': 10,
        'price_usd': 0.0,
        'market_price_usd': 0.0,
    },
    'pro_pass_7d': {
        'max_upload_mb': MAX_UPLOAD_MB,
        'max_batch_files': None,
        'max_pdf_merge_pages': None,
        'daily_limit': None,
        'price_usd': 3.90,
        'market_price_usd': 7.90,
        'duration_days': 7,
        'checkout_url': os.environ.get('CHECKOUT_URL_PASS_7D', '').strip(),
    },
    'pro_monthly': {
        'max_upload_mb': MAX_UPLOAD_MB,
        'max_batch_files': None,
        'max_pdf_merge_pages': None,
        'daily_limit': None,
        'price_usd': 5.90,
        'market_price_usd': 11.90,
        'duration_days': 30,
        'checkout_url': os.environ.get('CHECKOUT_URL_MONTHLY', '').strip(),
    },
    'pro_yearly': {
        'max_upload_mb': MAX_UPLOAD_MB,
        'max_batch_files': None,
        'max_pdf_merge_pages': None,
        'daily_limit': None,
        'price_usd': 39.00,
        'market_price_usd': 79.00,
        'duration_days': 365,
        'checkout_url': os.environ.get('CHECKOUT_URL_YEARLY', '').strip(),
    },
}


def _load_or_create_secret_key():
    """取得跨 Worker 共用的 Flask Session Secret Key"""
    env_key = os.environ.get('SECRET_KEY')
    if env_key:
        return env_key

    secret_file = os.path.join(DATA_DIR, '.secret_key')
    try:
        fd = os.open(secret_file, os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o600)
        try:
            generated = secrets.token_hex(32)
            os.write(fd, generated.encode('utf-8'))
            return generated
        finally:
            os.close(fd)
    except FileExistsError:
        with open(secret_file, 'r', encoding='utf-8') as f:
            return f.read().strip()


app.secret_key = _load_or_create_secret_key()


def get_db():
    conn = sqlite3.connect(DATABASE_PATH, timeout=15.0)
    conn.row_factory = sqlite3.Row
    conn.execute('PRAGMA journal_mode=WAL;')
    return conn


def init_db():
    with get_db() as conn:
        conn.execute('''
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                email TEXT NOT NULL UNIQUE,
                name TEXT NOT NULL,
                password_hash TEXT NOT NULL,
                plan TEXT NOT NULL DEFAULT 'free',
                subscription_status TEXT NOT NULL DEFAULT 'inactive',
                subscription_expires_at TEXT,
                created_at TEXT NOT NULL
            )
        ''')
        conn.execute('''
            CREATE TABLE IF NOT EXISTS daily_usage (
                identity TEXT NOT NULL,
                usage_date TEXT NOT NULL,
                count INTEGER NOT NULL DEFAULT 0,
                PRIMARY KEY (identity, usage_date)
            )
        ''')
        conn.execute('''
            CREATE TABLE IF NOT EXISTS password_resets (
                token TEXT PRIMARY KEY,
                user_id INTEGER NOT NULL,
                expires_at TEXT NOT NULL,
                used INTEGER NOT NULL DEFAULT 0
            )
        ''')
        conn.execute('''
            CREATE TABLE IF NOT EXISTS payment_events (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id INTEGER,
                email TEXT NOT NULL,
                plan TEXT NOT NULL,
                amount_usd REAL NOT NULL DEFAULT 0.0,
                source TEXT NOT NULL,
                event_name TEXT NOT NULL,
                created_at TEXT NOT NULL
            )
        ''')


def _record_payment_event(conn, user_id, email, plan, amount_usd, source, event_name):
    conn.execute(
        '''
        INSERT INTO payment_events (user_id, email, plan, amount_usd, source, event_name, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?)
        ''',
        (user_id, email or '', plan, float(amount_usd or 0.0), source, event_name, datetime.now(timezone.utc).isoformat()),
    )


init_db()


def _is_en():
    return request.headers.get('X-Lang', '').lower().startswith('en')


def _msg(zh_text, en_text):
    return en_text if _is_en() else zh_text


def _get_today_str():
    return datetime.now(timezone.utc).strftime('%Y-%m-%d')


def _parse_iso_datetime(iso_str):
    if not iso_str:
        return None
    try:
        dt = datetime.fromisoformat(str(iso_str))
        if dt.tzinfo is None:
            dt = dt.replace(tzinfo=timezone.utc)
        return dt
    except ValueError:
        return None


def _get_current_user():
    user_id = session.get('user_id')
    if not user_id:
        return None
    with get_db() as conn:
        row = conn.execute('SELECT * FROM users WHERE id = ?', (user_id,)).fetchone()
        if not row:
            session.pop('user_id', None)
            return None
        user = dict(row)
        if user['plan'] != 'free' and user.get('subscription_expires_at'):
            exp = _parse_iso_datetime(user['subscription_expires_at'])
            if exp and exp < datetime.now(timezone.utc):
                conn.execute(
                    "UPDATE users SET plan = 'free', subscription_status = 'expired' WHERE id = ?",
                    (user['id'],),
                )
                user['plan'] = 'free'
                user['subscription_status'] = 'expired'
        return user


def _usage_identity(user):
    if user:
        return f"user:{user['id']}"
    return f"ip:{request.remote_addr or 'unknown'}"


def _get_daily_used(identity, today_str):
    with get_db() as conn:
        row = conn.execute(
            'SELECT count FROM daily_usage WHERE identity = ? AND usage_date = ?',
            (identity, today_str),
        ).fetchone()
        return row['count'] if row else 0


def _increment_daily_usage(identity, today_str):
    with get_db() as conn:
        conn.execute(
            '''
            INSERT INTO daily_usage (identity, usage_date, count)
            VALUES (?, ?, 1)
            ON CONFLICT(identity, usage_date) DO UPDATE SET count = count + 1
            ''',
            (identity, today_str),
        )


def _build_account_payload(user):
    plan_key = user['plan'] if user and user['plan'] in PLANS else 'free'
    plan_cfg = PLANS[plan_key]
    is_pro = plan_key in PRO_PLANS
    identity = _usage_identity(user)
    daily_used = _get_daily_used(identity, _get_today_str())
    daily_limit = plan_cfg['daily_limit']
    daily_remaining = None if daily_limit is None else max(0, daily_limit - daily_used)

    return {
        'authenticated': bool(user),
        'user': {
            'id': user['id'],
            'email': user['email'],
            'name': user['name'],
            'plan': plan_key,
            'is_pro': is_pro,
            'will_renew': bool(is_pro and user['subscription_status'] == 'active'),
            'subscription_status': user['subscription_status'],
            'subscription_expires_at': user['subscription_expires_at'],
        } if user else None,
        'limits': {
            'max_upload_mb': plan_cfg['max_upload_mb'],
            'max_batch_files': plan_cfg['max_batch_files'],
            'max_pdf_merge_pages': plan_cfg.get('max_pdf_merge_pages'),
            'daily_limit': daily_limit,
            'daily_used': daily_used,
            'daily_remaining': daily_remaining,
        },
        'billing': {
            'demo_mode': ALLOW_DEMO_BILLING,
            'pass_7d_checkout_url': PLANS['pro_pass_7d']['checkout_url'],
            'monthly_checkout_url': PLANS['pro_monthly']['checkout_url'],
            'yearly_checkout_url': PLANS['pro_yearly']['checkout_url'],
        },
        'auth_providers': {
            'google': bool(GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET),
        },
        'capabilities': {
            'avif': AVIF_ENABLED,
            'pdf_input': PDF_INPUT_ENABLED,
            'rembg': REMBG_AVAILABLE,
            'rembg_model': REMBG_MODEL,
        },
    }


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


ALLOWED_OUTPUT_FORMATS = {'jpg', 'webp', 'png', 'avif', 'gif'}


def _normalize_output_format(fmt):
    cleaned = str(fmt or 'jpg').strip().lower()
    if cleaned == 'jpeg':
        cleaned = 'jpg'
    return cleaned if cleaned in ALLOWED_OUTPUT_FORMATS else 'jpg'


def _parse_bool_param(val, default=False):
    if val is None or val == '':
        return default
    return str(val).strip().lower() in ('1', 'true', 'yes', 'on')


def _prepare_image_for_format(img, output_format):
    """套用 EXIF 方向並將圖片轉換為符合目標格式的色彩模式（WebP/PNG 保留透明背景）"""
    img = ImageOps.exif_transpose(img)

    if output_format == 'jpg':
        if img.mode in ('RGBA', 'LA') or (img.mode == 'P' and 'transparency' in img.info):
            rgba = img.convert('RGBA')
            background = Image.new('RGB', rgba.size, (255, 255, 255))
            background.paste(rgba, mask=rgba.split()[3])
            return background
        if img.mode not in ('RGB', 'L'):
            return img.convert('RGB')
        return img

    # WebP 與 PNG 保留透明通道
    if img.mode == 'P' and 'transparency' in img.info:
        return img.convert('RGBA')
    if img.mode in ('LA', 'PA'):
        return img.convert('RGBA')
    if img.mode not in ('RGB', 'RGBA', 'L'):
        return img.convert('RGBA' if 'A' in img.mode else 'RGB')
    return img


ASPECT_CROP_TARGETS = {
    '1:1': (1000, 1000),
    '4:5': (1080, 1350),
    '9:16': (1080, 1920),
    '16:9': (1600, 900),
}


def _apply_geometry(img, max_dimension, square_pad, output_format, aspect_crop=None):
    """依比例裁切、最大邊長限制與 1:1 正方形置中補白調整尺寸"""
    if aspect_crop and aspect_crop in ASPECT_CROP_TARGETS:
        target_w, target_h = ASPECT_CROP_TARGETS[aspect_crop]
        if max_dimension:
            max_dim = max(100, min(max_dimension, 8000))
            scale = min(1.0, max_dim / max(target_w, target_h))
            target_w = max(100, int(round(target_w * scale)))
            target_h = max(100, int(round(target_h * scale)))
        return ImageOps.fit(img, (target_w, target_h), method=Image.Resampling.LANCZOS, centering=(0.5, 0.5))

    if max_dimension:
        max_dim = max(100, min(max_dimension, 8000))
        if max(img.size) > max_dim:
            img = img.copy()
            img.thumbnail((max_dim, max_dim), Image.Resampling.LANCZOS)

    if square_pad:
        side = max(100, min(max_dimension, 8000)) if max_dimension else max(img.size)
        if img.width > side or img.height > side:
            img = img.copy()
            img.thumbnail((side, side), Image.Resampling.LANCZOS)

        offset = ((side - img.width) // 2, (side - img.height) // 2)
        if img.mode == 'RGBA' and output_format in ('png', 'webp'):
            canvas = Image.new('RGBA', (side, side), (255, 255, 255, 0))
            canvas.paste(img, offset, mask=img.split()[3])
            return canvas

        canvas = Image.new('RGB', (side, side), (255, 255, 255))
        if img.mode == 'RGBA':
            canvas.paste(img, offset, mask=img.split()[3])
        else:
            canvas.paste(img.convert('RGB'), offset)
        return canvas

    return img


def _load_watermark_font(font_size, text=''):
    has_non_ascii = any(ord(ch) > 127 for ch in str(text or ''))
    cjk_fonts = (
        r'C:\Windows\Fonts\msjhbd.ttc',
        r'C:\Windows\Fonts\msjh.ttc',
        'msjhbd.ttc',
        'msjh.ttc',
        r'C:\Windows\Fonts\mingliu.ttc',
        r'C:\Windows\Fonts\kaiu.ttf',
        r'C:\Windows\Fonts\simhei.ttf',
        '/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc',
        '/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc',
        '/usr/share/fonts/truetype/noto/NotoSansCJK-Bold.ttc',
        'NotoSansCJK-Bold.ttc',
        'NotoSansCJK-Regular.ttc',
        'PingFang.ttc',
    )
    latin_fonts = (
        'arialbd.ttf',
        'arial.ttf',
        'DejaVuSans-Bold.ttf',
        'DejaVuSans.ttf',
    )
    candidates = (cjk_fonts + latin_fonts) if has_non_ascii else (latin_fonts + cjk_fonts)
    for font_name in candidates:
        try:
            return ImageFont.truetype(font_name, font_size)
        except OSError:
            continue
    try:
        return ImageFont.load_default(size=font_size)
    except TypeError:
        return ImageFont.load_default()


def _apply_watermark(img, watermark_text='', watermark_pos='bottom_right', watermark_logo_bytes=None):
    """套用文字浮水印或 Logo PNG 浮水印（支援右下、左下、置中與全圖平鋪）"""
    text = str(watermark_text or '').strip()[:60]
    if not text and not watermark_logo_bytes:
        return img

    orig_mode = img.mode
    base = img.convert('RGBA')
    overlay = Image.new('RGBA', base.size, (0, 0, 0, 0))
    w, h = base.size
    margin = max(14, int(min(w, h) * 0.03))

    if watermark_logo_bytes:
        try:
            with Image.open(io.BytesIO(watermark_logo_bytes)) as raw_logo:
                logo = ImageOps.exif_transpose(raw_logo).convert('RGBA')
                target_logo_w = max(48, int(w * 0.18))
                ratio = target_logo_w / max(1, logo.width)
                target_logo_h = max(24, int(logo.height * ratio))
                if target_logo_h > int(h * 0.35):
                    ratio = int(h * 0.35) / max(1, logo.height)
                    target_logo_w = max(24, int(logo.width * ratio))
                    target_logo_h = max(24, int(logo.height * ratio))
                logo = logo.resize((target_logo_w, target_logo_h), Image.Resampling.LANCZOS)
                alpha = logo.split()[3].point(lambda p: int(p * 0.65))
                logo.putalpha(alpha)

                if watermark_pos == 'tile':
                    step_x = max(target_logo_w + margin * 2, w // 3)
                    step_y = max(target_logo_h + margin * 2, h // 3)
                    for ty in range(margin, h, step_y):
                        for tx in range(margin, w, step_x):
                            overlay.paste(logo, (tx, ty), logo)
                elif watermark_pos == 'bottom_left':
                    overlay.paste(logo, (margin, max(0, h - target_logo_h - margin)), logo)
                elif watermark_pos == 'center':
                    overlay.paste(logo, ((w - target_logo_w) // 2, (h - target_logo_h) // 2), logo)
                else:
                    overlay.paste(logo, (max(0, w - target_logo_w - margin), max(0, h - target_logo_h - margin)), logo)
        except (UnidentifiedImageError, OSError, ValueError):
            pass

    if text:
        draw = ImageDraw.Draw(overlay)
        font_size = max(16, min(64, int(min(w, h) * 0.042)))
        font = _load_watermark_font(font_size, text=text)
        bbox = draw.textbbox((0, 0), text, font=font)
        tw = max(1, bbox[2] - bbox[0])
        th = max(1, bbox[3] - bbox[1])

        def draw_label(px, py):
            draw.text((px + 1, py + 1), text, font=font, fill=(0, 0, 0, 115))
            draw.text((px, py), text, font=font, fill=(255, 255, 255, 175))

        if watermark_pos == 'tile':
            step_x = max(tw + margin * 3, w // 3)
            step_y = max(th + margin * 4, h // 3)
            for idx_y, ty in enumerate(range(margin, h, step_y)):
                offset_x = (step_x // 2) if (idx_y % 2 == 1) else 0
                for tx in range(margin + offset_x, w, step_x):
                    draw_label(tx, ty)
        elif watermark_pos == 'bottom_left':
            draw_label(margin, max(0, h - th - margin))
        elif watermark_pos == 'center':
            draw_label(max(0, (w - tw) // 2), max(0, (h - th) // 2))
        else:
            draw_label(max(0, w - tw - margin), max(0, h - th - margin))

    composited = Image.alpha_composite(base, overlay)
    if orig_mode == 'RGBA':
        return composited
    if orig_mode == 'L':
        return composited.convert('L')
    return composited.convert('RGB')


def _apply_sticker_fx(img, sticker_outline=False, sticker_caption=''):
    """為 WhatsApp / Signal 貼圖加上白色外框描邊與底部粗體文字"""
    caption = str(sticker_caption or '').strip()[:30]
    if not sticker_outline and not caption:
        return img

    orig_mode = img.mode
    base = img.convert('RGBA')
    w, h = base.size

    if sticker_outline:
        alpha = base.split()[3]
        min_alpha, max_alpha = alpha.getextrema()
        if min_alpha < 250 and max_alpha > 10:
            radius = max(7, int(min(w, h) * 0.032))
            if radius % 2 == 0:
                radius += 1
            dilated = alpha.filter(ImageFilter.MaxFilter(size=radius))
            white_border = Image.new('RGBA', (w, h), (255, 255, 255, 255))
            outlined = Image.new('RGBA', (w, h), (0, 0, 0, 0))
            outlined.paste(white_border, (0, 0), mask=dilated)
            outlined = Image.alpha_composite(outlined, base)
            base = outlined

    if caption:
        draw = ImageDraw.Draw(base)
        font_size = max(24, min(72, int(min(w, h) * 0.12)))
        font = _load_watermark_font(font_size, text=caption)
        stroke_w = max(2, int(font_size * 0.11))
        bbox = draw.textbbox((0, 0), caption, font=font, stroke_width=stroke_w)
        tw = max(1, bbox[2] - bbox[0])
        while tw > (w - 24) and font_size > 16:
            font_size = max(16, int(font_size * 0.85))
            font = _load_watermark_font(font_size, text=caption)
            stroke_w = max(2, int(font_size * 0.11))
            bbox = draw.textbbox((0, 0), caption, font=font, stroke_width=stroke_w)
            tw = max(1, bbox[2] - bbox[0])
        th = max(1, bbox[3] - bbox[1])
        tx = max(8, (w - tw) // 2)
        ty = max(8, h - th - max(14, int(h * 0.04)))
        draw.text(
            (tx, ty),
            caption,
            font=font,
            fill=(255, 255, 255, 255),
            stroke_width=stroke_w,
            stroke_fill=(20, 20, 24, 240),
        )

    if orig_mode == 'RGBA':
        return base
    if orig_mode == 'L':
        return base.convert('L')
    return base.convert('RGB')


def _encode_lossy(img, output_format, quality, exif_bytes=None):
    """將 PIL Image 編碼為 JPEG、WebP 或 AVIF 位元組（未傳 exif_bytes 即完全清除 EXIF）"""
    buf = io.BytesIO()
    if output_format == 'webp':
        pil_fmt = 'WEBP'
    elif output_format == 'avif':
        pil_fmt = 'AVIF'
    else:
        pil_fmt = 'JPEG'
    save_kwargs = {'format': pil_fmt, 'quality': quality}
    if pil_fmt == 'JPEG':
        save_kwargs['optimize'] = True
    elif pil_fmt == 'WEBP':
        save_kwargs['method'] = 4
    if exif_bytes and pil_fmt in ('JPEG', 'WEBP'):
        save_kwargs['exif'] = exif_bytes
    img.save(buf, **save_kwargs)
    return buf.getvalue()


def _encode_png(img, colors=None):
    """將 PIL Image 編碼為 PNG（支援保留透明通道與調色盤壓縮）"""
    target = img
    if colors is not None:
        if target.mode not in ('RGB', 'RGBA'):
            target = target.convert('RGB')
        method = Image.Quantize.FASTOCTREE if target.mode == 'RGBA' else Image.Quantize.MEDIANCUT
        target = target.quantize(colors=colors, method=method)
    buf = io.BytesIO()
    target.save(buf, format='PNG', optimize=True)
    return buf.getvalue()


def _compress_lossy_to_target(img, output_format, target_size_bytes, exif_bytes=None):
    """以二分搜尋與尺寸縮放壓縮 JPEG 或 WebP 至目標大小以下"""
    max_quality = 90
    min_quality = 20

    best_data = _encode_lossy(img, output_format, max_quality, exif_bytes)
    if len(best_data) <= target_size_bytes:
        return best_data

    low_data = _encode_lossy(img, output_format, min_quality, exif_bytes)
    if len(low_data) <= target_size_bytes:
        low, high = min_quality + 1, max_quality - 1
        best = low_data
        while low <= high:
            mid = (low + high) // 2
            candidate = _encode_lossy(img, output_format, mid, exif_bytes)
            if len(candidate) <= target_size_bytes:
                best = candidate
                low = mid + 1
            else:
                high = mid - 1
        return best

    resize_quality = 30
    scale = min(0.9, max(0.1, math.sqrt(target_size_bytes / max(len(low_data), 1)) * 0.95))
    resized_img = img
    data = low_data

    while scale >= 0.05:
        new_width = max(1, int(img.width * scale))
        new_height = max(1, int(img.height * scale))
        resized_img = img.resize((new_width, new_height), Image.Resampling.LANCZOS)
        data = _encode_lossy(resized_img, output_format, resize_quality, exif_bytes)
        if len(data) <= target_size_bytes:
            return data
        if new_width <= 16 and new_height <= 16:
            break
        scale *= 0.8

    if len(data) > target_size_bytes:
        data = _encode_lossy(resized_img, output_format, min_quality, exif_bytes)
    return data


def _compress_png_to_target(img, target_size_bytes):
    """壓縮 PNG 至目標大小以下（保留透明背景，先無損優化再調色盤減色，必要時縮放）"""
    data = _encode_png(img)
    if len(data) <= target_size_bytes:
        return data

    for palette_colors in (256, 128, 64):
        data = _encode_png(img, colors=palette_colors)
        if len(data) <= target_size_bytes:
            return data

    scale = min(0.85, max(0.15, math.sqrt(target_size_bytes / max(len(data), 1)) * 0.95))
    while scale >= 0.05:
        new_width = max(1, int(img.width * scale))
        new_height = max(1, int(img.height * scale))
        resized_img = img.resize((new_width, new_height), Image.Resampling.LANCZOS)
        data = _encode_png(resized_img, colors=128)
        if len(data) <= target_size_bytes:
            return data
        if new_width <= 16 and new_height <= 16:
            break
        scale *= 0.8

    return data


_rembg_lock = threading.Lock()
_rembg_session = None
_rembg_concurrency_sem = threading.BoundedSemaphore(REMBG_MAX_CONCURRENCY)


def _get_rembg_session():
    if not REMBG_AVAILABLE or rembg_new_session is None:
        return None
    global _rembg_session
    with _rembg_lock:
        if _rembg_session is None:
            _rembg_session = rembg_new_session(REMBG_MODEL)
    return _rembg_session


def _prepare_rembg_input_bytes(img_bytes):
    """去背推論前先等比例縮細超大型圖片，降低 RAM 峰值並加快推論速度"""
    try:
        with Image.open(io.BytesIO(img_bytes)) as raw:
            oriented = ImageOps.exif_transpose(raw)
            if max(oriented.size) <= REMBG_MAX_DIM and oriented.format == 'PNG':
                return img_bytes
            resized = oriented.copy()
            if max(resized.size) > REMBG_MAX_DIM:
                resized.thumbnail((REMBG_MAX_DIM, REMBG_MAX_DIM), Image.Resampling.LANCZOS)
            buf = io.BytesIO()
            resized.save(buf, format='PNG')
            return buf.getvalue()
    except Exception:
        return img_bytes


def _remove_background_bytes(img_bytes):
    """使用 rembg (BiRefNet) 進行高精準 AI 自動去背，回傳 (去背bytes, 排隊等待秒數)"""
    if not REMBG_AVAILABLE or rembg_remove is None:
        raise RuntimeError(_msg('伺服器尚未安裝 AI 去背套件 (rembg)', 'AI background removal (rembg) is not installed on server'))

    wait_start = time.monotonic()
    acquired = _rembg_concurrency_sem.acquire(timeout=REMBG_ACQUIRE_TIMEOUT)
    waited_seconds = time.monotonic() - wait_start
    if not acquired:
        raise RuntimeError(_msg('伺服器去背處理忙碌中，請稍後再試', 'Server background removal is busy, please try again shortly'))

    try:
        prepared_bytes = _prepare_rembg_input_bytes(img_bytes)
        session = _get_rembg_session()
        try:
            cut_bytes = rembg_remove(
                prepared_bytes,
                session=session,
                post_process_mask=False,
            )
        except TypeError:
            cut_bytes = rembg_remove(prepared_bytes, session=session)
        return cut_bytes, waited_seconds
    finally:
        _rembg_concurrency_sem.release()


def _encode_gif_frames(frames, durations, loop_count, colors=128):
    quantized = []
    for frame in frames:
        rgb_frame = frame.convert('RGB')
        q = rgb_frame.quantize(colors=colors, method=Image.Quantize.MEDIANCUT)
        quantized.append(q)
    buf = io.BytesIO()
    quantized[0].save(
        buf,
        format='GIF',
        save_all=True,
        append_images=quantized[1:],
        duration=durations,
        loop=loop_count,
        optimize=True,
    )
    return buf.getvalue()


def _compress_gif_to_target(
    raw_img,
    target_size_bytes,
    max_dimension=None,
    square_pad=False,
    aspect_crop=None,
    watermark_text='',
    watermark_pos='bottom_right',
    watermark_logo_bytes=None,
):
    """保留動態影格並壓縮 GIF 至目標大小以下（減色、縮放及必要時減半影格）"""
    has_wm = bool(str(watermark_text or '').strip() or watermark_logo_bytes)
    loop_count = raw_img.info.get('loop', 0)
    base_frames = []
    base_durations = []

    for frame in ImageSequence.Iterator(raw_img):
        duration = frame.info.get('duration', 100)
        rgba = frame.convert('RGBA')
        bg = Image.new('RGB', rgba.size, (255, 255, 255))
        bg.paste(rgba, mask=rgba.split()[3])
        processed = _apply_geometry(bg, max_dimension, square_pad, 'gif', aspect_crop=aspect_crop)
        if has_wm:
            processed = _apply_watermark(processed, watermark_text, watermark_pos, watermark_logo_bytes)
        base_frames.append(processed)
        base_durations.append(max(20, int(duration)))

    if not base_frames:
        raise ValueError('Empty GIF')

    for colors in (128, 64, 32):
        data = _encode_gif_frames(base_frames, base_durations, loop_count, colors=colors)
        if len(data) <= target_size_bytes:
            return data

    frames = base_frames
    durations = base_durations
    scale = 0.8
    while scale >= 0.25:
        scaled_frames = [
            f.resize((max(16, int(f.width * scale)), max(16, int(f.height * scale))), Image.Resampling.LANCZOS)
            for f in frames
        ]
        data = _encode_gif_frames(scaled_frames, durations, loop_count, colors=64)
        if len(data) <= target_size_bytes:
            return data
        if len(frames) > 4:
            frames = frames[::2]
            durations = [d * 2 for d in durations[::2]]
            scaled_frames = [
                f.resize((max(16, int(f.width * scale)), max(16, int(f.height * scale))), Image.Resampling.LANCZOS)
                for f in frames
            ]
            data = _encode_gif_frames(scaled_frames, durations, loop_count, colors=48)
            if len(data) <= target_size_bytes:
                return data
        scale *= 0.75

    return data


def _compress_pdf_bytes(pdf_bytes, target_size_kb, max_dimension=None):
    """將上傳的現有 PDF 檔案逐頁渲染並壓縮為小體積 PDF"""
    if not PDF_INPUT_ENABLED or pdfium is None:
        raise RuntimeError(_msg('伺服器尚未安裝 PDF 壓縮引擎 (pypdfium2)', 'PDF compression engine (pypdfium2) is not installed'))

    target_bytes = max(50, int(target_size_kb)) * 1024
    if len(pdf_bytes) <= target_bytes:
        return pdf_bytes

    doc = pdfium.PdfDocument(pdf_bytes)
    try:
        page_count = len(doc)
        if page_count == 0:
            raise ValueError('Empty PDF')

        best_bytes = None
        for dpi_scale, jpeg_quality in ((1.5, 82), (1.25, 72), (1.0, 60), (0.85, 48), (0.65, 36)):
            rendered_pages = []
            try:
                for page_idx in range(page_count):
                    page = doc[page_idx]
                    bitmap = page.render(scale=dpi_scale)
                    pil_page = bitmap.to_pil().convert('RGB')
                    if max_dimension and max(pil_page.size) > max_dimension:
                        pil_page.thumbnail((max_dimension, max_dimension), Image.Resampling.LANCZOS)
                    jpg_buf = io.BytesIO()
                    pil_page.save(jpg_buf, format='JPEG', quality=jpeg_quality, optimize=True)
                    jpg_buf.seek(0)
                    with Image.open(jpg_buf) as recompressed:
                        rendered_pages.append(recompressed.copy())

                out_buf = io.BytesIO()
                rendered_pages[0].save(
                    out_buf,
                    'PDF',
                    resolution=110.0,
                    save_all=True,
                    append_images=rendered_pages[1:],
                )
                candidate = out_buf.getvalue()
                best_bytes = candidate
                if len(candidate) <= target_bytes:
                    return candidate
            finally:
                for p in rendered_pages:
                    try:
                        p.close()
                    except Exception:
                        pass

        return best_bytes or pdf_bytes
    finally:
        doc.close()


def compress_image(
    img_data,
    target_size_kb=500,
    output_format='jpg',
    strip_exif=True,
    max_dimension=None,
    square_pad=False,
    aspect_crop=None,
    watermark_text='',
    watermark_pos='bottom_right',
    watermark_logo_bytes=None,
    remove_bg=False,
    sticker_outline=False,
    sticker_caption='',
):
    """壓縮並轉換圖片至目標大小（KB）以下，支援 JPG/WebP/PNG/AVIF/GIF、HEIC 輸入、去背、貼圖外框、裁切、浮水印與 EXIF 清除"""
    output_format = _normalize_output_format(output_format)
    if output_format == 'avif' and not AVIF_ENABLED:
        raise RuntimeError(_msg('伺服器尚未啟用 AVIF 編碼支援', 'AVIF encoding is not enabled on this server'))

    rembg_applied = False
    fallback_notice = None
    if remove_bg:
        if REMBG_AVAILABLE:
            img_data, waited_seconds = _remove_background_bytes(img_data)
            rembg_applied = True
            if waited_seconds >= 1.5:
                fallback_notice = _msg(
                    f'伺服器目前同時去背人數較多，已排隊等待約 {waited_seconds:.1f} 秒完成去背',
                    f'High background-removal load; queued for ~{waited_seconds:.1f}s before processing'
                )
        else:
            fallback_notice = _msg(
                '伺服器尚未安裝 AI 去背套件 (rembg)，已改用一般壓縮',
                'AI background removal (rembg) is not installed on server; standard compression applied'
            )

    target_size_bytes = target_size_kb * 1024
    has_watermark = bool(str(watermark_text or '').strip() or watermark_logo_bytes)
    has_sticker_fx = bool(sticker_outline or str(sticker_caption or '').strip())

    with Image.open(io.BytesIO(img_data)) as raw_img:
        orig_format = (raw_img.format or '').upper()
        orig_mode = raw_img.mode
        raw_exif = raw_img.getexif()
        orientation = raw_exif.get(274, 1)
        has_exif = len(raw_exif) > 0
        format_matches = (
            (output_format == 'jpg' and orig_format in ('JPEG', 'JPG'))
            or (output_format == 'webp' and orig_format == 'WEBP')
            or (output_format == 'png' and orig_format == 'PNG')
            or (output_format == 'avif' and orig_format == 'AVIF')
            or (output_format == 'gif' and orig_format == 'GIF')
        )
        fits_dimension = not max_dimension or max(raw_img.size) <= max_dimension

        if (
            len(img_data) <= target_size_bytes
            and format_matches
            and orientation == 1
            and fits_dimension
            and not square_pad
            and not aspect_crop
            and not has_watermark
            and not has_sticker_fx
            and not rembg_applied
            and (not strip_exif or not has_exif)
            and (output_format != 'jpg' or orig_mode in ('RGB', 'L'))
        ):
            return img_data, rembg_applied, fallback_notice

        if output_format == 'gif':
            gif_bytes = _compress_gif_to_target(
                raw_img,
                target_size_bytes,
                max_dimension=max_dimension,
                square_pad=square_pad,
                aspect_crop=aspect_crop,
                watermark_text=watermark_text,
                watermark_pos=watermark_pos,
                watermark_logo_bytes=watermark_logo_bytes,
            )
            return gif_bytes, rembg_applied, fallback_notice

        exif_bytes = None
        if not strip_exif and output_format in ('jpg', 'webp') and has_exif:
            if 274 in raw_exif:
                raw_exif[274] = 1
            exif_bytes = raw_exif.tobytes()

        img = _prepare_image_for_format(raw_img, output_format)
        img = _apply_geometry(img, max_dimension, square_pad, output_format, aspect_crop=aspect_crop)
        if has_sticker_fx:
            img = _apply_sticker_fx(img, sticker_outline=sticker_outline, sticker_caption=sticker_caption)
        if has_watermark:
            img = _apply_watermark(img, watermark_text=watermark_text, watermark_pos=watermark_pos, watermark_logo_bytes=watermark_logo_bytes)

        if output_format == 'png':
            return _compress_png_to_target(img, target_size_bytes), rembg_applied, fallback_notice
        return _compress_lossy_to_target(img, output_format, target_size_bytes, exif_bytes), rembg_applied, fallback_notice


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
        'title': 'Pixion — 批次圖片精準壓縮工具｜一鍵壓縮至 500KB / 1MB 以下',
        'heading': 'Pixion 批次圖片壓縮中心',
        'description': '免費線上批次圖片壓縮工具，支援一次上傳大量圖片並精準壓縮至 500KB、1MB 或指定 KB 以下，自動修正方向、統一改名並打包 ZIP 下載。',
    },
    '/compress-to-500kb': {
        'default_size_kb': 500,
        'title': 'Pixion — 免費線上圖片壓縮至 500KB 以下（大量批次處理）',
        'heading': 'Pixion — 圖片壓縮至 500KB 以下',
        'description': '一鍵將大量 JPG、PNG、WebP 圖片精準壓縮至 500KB 以下，適合網店上架、報名系統與表單上傳，支援批次改名與 ZIP 下載。',
    },
    '/compress-to-1mb': {
        'default_size_kb': 1000,
        'title': 'Pixion — 免費線上圖片壓縮至 1MB 以下（大量批次處理）',
        'heading': 'Pixion — 圖片壓縮至 1MB 以下',
        'description': '輕鬆將大量相片批次壓縮至 1MB 以下並保留清晰畫質，支援自動修正手機相片方向與批次重新命名。',
    },
    '/batch-rename-jpg': {
        'default_size_kb': 500,
        'title': 'Pixion — 圖片批次改名及轉存 JPG 壓縮工具',
        'heading': 'Pixion — 圖片批次改名與 JPG 壓縮',
        'description': '一次過上傳多張圖片，自訂檔名前綴自動編號（如 30ann_1.jpg），同步壓縮至指定 KB 上限並打包 ZIP 下載。',
    },
    '/heic-to-jpg': {
        'default_size_kb': 1000,
        'title': 'Pixion — iPhone HEIC 批次轉 JPG / WebP 壓縮工具',
        'heading': 'Pixion — iPhone HEIC 批次轉檔壓縮',
        'description': '直接將 iPhone .HEIC / .HEIF 相片批次轉換成標準 JPG 或 WebP 並壓縮至 500KB / 1MB 以下，同時清除 GPS 定位隱私。',
    },
    '/images-to-pdf': {
        'default_size_kb': 300,
        'title': 'Pixion — 多張圖片一鍵壓縮並合併成小體積 PDF',
        'heading': 'Pixion — 多圖合併成單一 PDF 工具',
        'description': '將證件、發票、單據或作業相片批次壓縮並一鍵合併成單一 PDF 文件，輕鬆符合報稅與報名系統大小限制。',
    },
    '/compress-pdf': {
        'default_size_kb': 1000,
        'title': 'Pixion — 免費線上 PDF 檔案壓縮瘦身工具（壓入 1MB / 2MB 以下）',
        'heading': 'Pixion — PDF 檔案精準壓縮工具',
        'description': '直接上傳過大的 PDF 合約、履歷或掃描文件，一鍵精準壓縮至 1MB 或指定 KB 以下。',
    },
    '/sticker-maker': {
        'default_size_kb': 100,
        'title': 'Pixion — WhatsApp / Signal 貼圖製作工具（512×512 去背加白邊 ≤100KB）',
        'heading': 'Pixion — WhatsApp / Signal 貼圖製作器',
        'description': '一鍵將相片轉為符合 WhatsApp 與 Signal 官方規格的 512×512 透明 WebP/PNG 貼圖，自動加白色外框描邊與粗體文字，精準壓入 100KB 以下。',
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


@app.route('/heic-to-jpg')
def heic_to_jpg():
    return _render_compress_page('/heic-to-jpg')


@app.route('/images-to-pdf')
def images_to_pdf():
    return _render_compress_page('/images-to-pdf')


@app.route('/compress-pdf')
def compress_pdf_page():
    return _render_compress_page('/compress-pdf')


@app.route('/sticker-maker')
def sticker_maker_page():
    return _render_compress_page('/sticker-maker')


@app.route('/privacy')
def privacy_page():
    return render_template(
        'legal.html',
        doc_type='privacy',
        support_email=SUPPORT_EMAIL,
        batch_ttl_minutes=max(1, BATCH_TTL_SECONDS // 60),
    )


@app.route('/terms')
def terms_page():
    return render_template(
        'legal.html',
        doc_type='terms',
        support_email=SUPPORT_EMAIL,
        batch_ttl_minutes=max(1, BATCH_TTL_SECONDS // 60),
    )


@app.route('/robots.txt')
def robots_txt():
    base_url = request.url_root.rstrip('/')
    content = (
        "User-agent: *\n"
        "Allow: /\n"
        "Disallow: /upload\n"
        "Disallow: /download/\n"
        "Disallow: /prepare_zip\n"
        "Disallow: /prepare_pdf\n"
        "Disallow: /download_zip\n"
        "Disallow: /admin\n"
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


@app.route('/api/auth/me', methods=['GET'])
def auth_me():
    user = _get_current_user()
    return jsonify(_build_account_payload(user)), 200


@app.route('/api/auth/register', methods=['POST'])
def auth_register():
    payload = request.get_json(silent=True) or {}
    email = str(payload.get('email', '')).strip().lower()
    name = str(payload.get('name', '')).strip()
    password = str(payload.get('password', ''))

    if not EMAIL_PATTERN.match(email):
        return jsonify({'error': _msg('請輸入有效的電郵地址', 'Please enter a valid email address')}), 400
    if len(password) < 6:
        return jsonify({'error': _msg('密碼至少需要 6 個字元', 'Password must be at least 6 characters')}), 400

    display_name = (name or email.split('@')[0])[:50]
    password_hash = generate_password_hash(password)
    now_iso = datetime.now(timezone.utc).isoformat()

    try:
        with get_db() as conn:
            cursor = conn.execute(
                '''
                INSERT INTO users (email, name, password_hash, plan, subscription_status, created_at)
                VALUES (?, ?, ?, 'free', 'inactive', ?)
                ''',
                (email, display_name, password_hash, now_iso),
            )
            user_id = cursor.lastrowid
    except sqlite3.IntegrityError:
        return jsonify({'error': _msg('此電郵已被註冊，請直接登入', 'Email already registered. Please log in')}), 409

    session['user_id'] = user_id
    user = _get_current_user()
    return jsonify(_build_account_payload(user)), 201


@app.route('/api/auth/login', methods=['POST'])
def auth_login():
    payload = request.get_json(silent=True) or {}
    email = str(payload.get('email', '')).strip().lower()
    password = str(payload.get('password', ''))

    with get_db() as conn:
        row = conn.execute('SELECT * FROM users WHERE email = ?', (email,)).fetchone()

    if not row or not check_password_hash(row['password_hash'], password):
        return jsonify({'error': _msg('電郵或密碼不正確', 'Invalid email or password')}), 401

    session['user_id'] = row['id']
    user = _get_current_user()
    return jsonify(_build_account_payload(user)), 200


@app.route('/api/auth/logout', methods=['POST'])
def auth_logout():
    session.pop('user_id', None)
    return jsonify(_build_account_payload(None)), 200


@app.route('/api/auth/google', methods=['GET'])
def auth_google_start():
    if not GOOGLE_CLIENT_ID or not GOOGLE_CLIENT_SECRET:
        return jsonify({'error': _msg('尚未設定 Google OAuth 環境變數', 'Google OAuth is not configured yet')}), 503

    state = secrets.token_urlsafe(24)
    session['google_oauth_state'] = state
    redirect_uri = GOOGLE_REDIRECT_URI or f"{request.url_root.rstrip('/')}/api/auth/google/callback"
    params = urlencode({
        'client_id': GOOGLE_CLIENT_ID,
        'redirect_uri': redirect_uri,
        'response_type': 'code',
        'scope': 'openid email profile',
        'state': state,
        'prompt': 'select_account',
    })
    return redirect(f"https://accounts.google.com/o/oauth2/v2/auth?{params}")


@app.route('/api/auth/google/callback', methods=['GET'])
def auth_google_callback():
    if not GOOGLE_CLIENT_ID or not GOOGLE_CLIENT_SECRET:
        return redirect('/?auth_error=google_not_configured')

    state = request.args.get('state', '')
    expected_state = session.pop('google_oauth_state', None)
    code = request.args.get('code', '')
    if not state or not expected_state or not hmac.compare_digest(state, expected_state) or not code:
        return redirect('/?auth_error=google_oauth_failed')

    redirect_uri = GOOGLE_REDIRECT_URI or f"{request.url_root.rstrip('/')}/api/auth/google/callback"
    token_body = urlencode({
        'code': code,
        'client_id': GOOGLE_CLIENT_ID,
        'client_secret': GOOGLE_CLIENT_SECRET,
        'redirect_uri': redirect_uri,
        'grant_type': 'authorization_code',
    }).encode('utf-8')

    try:
        token_req = urllib.request.Request(
            'https://oauth2.googleapis.com/token',
            data=token_body,
            headers={'Content-Type': 'application/x-www-form-urlencoded'},
        )
        with urllib.request.urlopen(token_req, timeout=10) as resp:
            token_data = json.loads(resp.read().decode('utf-8'))

        access_token = token_data.get('access_token')
        if not access_token:
            return redirect('/?auth_error=google_token_missing')

        user_req = urllib.request.Request(
            'https://openidconnect.googleapis.com/v1/userinfo',
            headers={'Authorization': f'Bearer {access_token}'},
        )
        with urllib.request.urlopen(user_req, timeout=10) as resp:
            profile = json.loads(resp.read().decode('utf-8'))
    except (urllib.error.URLError, ValueError, KeyError):
        return redirect('/?auth_error=google_exchange_failed')

    email = str(profile.get('email', '')).strip().lower()
    if not EMAIL_PATTERN.match(email):
        return redirect('/?auth_error=google_email_missing')

    display_name = str(profile.get('name') or email.split('@')[0]).strip()[:50]
    now_iso = datetime.now(timezone.utc).isoformat()
    with get_db() as conn:
        row = conn.execute('SELECT id FROM users WHERE email = ?', (email,)).fetchone()
        if row:
            user_id = row['id']
        else:
            cur = conn.execute(
                '''
                INSERT INTO users (email, name, password_hash, plan, subscription_status, created_at)
                VALUES (?, ?, ?, 'free', 'inactive', ?)
                ''',
                (email, display_name, generate_password_hash(secrets.token_urlsafe(32)), now_iso),
            )
            user_id = cur.lastrowid

    session['user_id'] = user_id
    return redirect('/')


def _send_reset_email(to_email, reset_token):
    smtp_host = os.environ.get('SMTP_HOST', '').strip()
    smtp_port = int(os.environ.get('SMTP_PORT', 587))
    smtp_user = os.environ.get('SMTP_USER', '').strip()
    smtp_pass = os.environ.get('SMTP_PASS', '').strip()
    smtp_from = os.environ.get('SMTP_FROM', smtp_user or 'noreply@pixion.local').strip()
    if not smtp_host or not smtp_user or not smtp_pass:
        return False

    msg = EmailMessage()
    msg['Subject'] = 'Pixion Password Reset / 密碼重設驗證碼'
    msg['From'] = smtp_from
    msg['To'] = to_email
    msg.set_content(
        f"Your Pixion password reset code is: {reset_token}\n"
        f"This code expires in 30 minutes.\n\n"
        f"你的 Pixion 密碼重設驗證碼為：{reset_token}（30 分鐘內有效）"
    )
    with smtplib.SMTP(smtp_host, smtp_port, timeout=10) as server:
        server.starttls()
        server.login(smtp_user, smtp_pass)
        server.send_message(msg)
    return True


@app.route('/api/auth/forgot_password', methods=['POST'])
def forgot_password():
    payload = request.get_json(silent=True) or {}
    email = str(payload.get('email', '')).strip().lower()
    if not EMAIL_PATTERN.match(email):
        return jsonify({'error': _msg('請輸入有效的電郵地址', 'Please enter a valid email address')}), 400

    with get_db() as conn:
        row = conn.execute('SELECT id, email FROM users WHERE email = ?', (email,)).fetchone()
        if not row:
            return jsonify({
                'ok': True,
                'message': _msg('如果此電郵已註冊，重設驗證碼已發出', 'If this email is registered, a reset code has been issued.'),
            }), 200

        token = secrets.token_urlsafe(6).upper()[:8]
        expires_at = (datetime.now(timezone.utc) + timedelta(minutes=30)).isoformat()
        conn.execute('DELETE FROM password_resets WHERE user_id = ?', (row['id'],))
        conn.execute(
            'INSERT INTO password_resets (token, user_id, expires_at, used) VALUES (?, ?, ?, 0)',
            (token, row['id'], expires_at),
        )

    sent_email = False
    try:
        sent_email = _send_reset_email(email, token)
    except Exception:
        sent_email = False

    resp = {
        'ok': True,
        'email_sent': sent_email,
        'message': _msg(
            '重設驗證碼已寄出至你的電郵' if sent_email else '展示模式：請直接輸入下方重設驗證碼更新密碼',
            'Reset code sent to your email' if sent_email else 'Demo mode: use the reset code below to set a new password',
        ),
    }
    if not sent_email and ALLOW_DEMO_BILLING:
        resp['demo_reset_token'] = token
    return jsonify(resp), 200


@app.route('/api/auth/reset_password', methods=['POST'])
def reset_password():
    payload = request.get_json(silent=True) or {}
    token = str(payload.get('token', '')).strip()
    new_password = str(payload.get('new_password', ''))
    if not token:
        return jsonify({'error': _msg('請輸入重設驗證碼', 'Please enter the reset code')}), 400
    if len(new_password) < 6:
        return jsonify({'error': _msg('新密碼至少需要 6 個字元', 'New password must be at least 6 characters')}), 400

    with get_db() as conn:
        row = conn.execute(
            'SELECT token, user_id, expires_at, used FROM password_resets WHERE token = ?',
            (token,),
        ).fetchone()
        if not row or row['used']:
            return jsonify({'error': _msg('重設驗證碼無效或已使用', 'Invalid or already used reset code')}), 400
        try:
            if datetime.fromisoformat(row['expires_at']) < datetime.now(timezone.utc):
                return jsonify({'error': _msg('重設驗證碼已過期，請重新申請', 'Reset code expired. Please request a new one')}), 400
        except ValueError:
            return jsonify({'error': _msg('重設驗證碼無效', 'Invalid reset code')}), 400

        conn.execute(
            'UPDATE users SET password_hash = ? WHERE id = ?',
            (generate_password_hash(new_password), row['user_id']),
        )
        conn.execute('UPDATE password_resets SET used = 1 WHERE token = ?', (token,))

    return jsonify({
        'ok': True,
        'message': _msg('密碼已成功重設，請使用新密碼登入', 'Password updated. Please log in with your new password.'),
    }), 200


def _append_checkout_params(checkout_url, user, plan):
    """將登入會員的 ID、Email 與方案帶入外部結帳連結，避免付款電郵與帳號電郵不同時無法對帳"""
    parts = urlsplit(checkout_url)
    query = dict(parse_qsl(parts.query, keep_blank_values=True))
    host = parts.netloc.lower()

    if 'lemonsqueezy.com' in host:
        query['checkout[email]'] = user['email']
        query['checkout[custom][user_id]'] = str(user['id'])
        query['checkout[custom][email]'] = user['email']
        query['checkout[custom][plan]'] = plan
    elif 'stripe.com' in host:
        query['prefilled_email'] = user['email']
        query['client_reference_id'] = f"{user['id']}:{plan}"
    else:
        query['email'] = user['email']
        query['user_id'] = str(user['id'])
        query['plan'] = plan

    return urlunsplit((parts.scheme, parts.netloc, parts.path, urlencode(query), parts.fragment))


def _verify_stripe_signature(raw_body, sig_header, secret):
    if not sig_header or not secret:
        return False
    pairs = {}
    for item in sig_header.split(','):
        if '=' in item:
            k, v = item.split('=', 1)
            pairs.setdefault(k.strip(), []).append(v.strip())
    timestamps = pairs.get('t') or []
    signatures = pairs.get('v1') or []
    if not timestamps or not signatures:
        return False
    try:
        ts_val = int(timestamps[0])
    except ValueError:
        return False
    if abs(time.time() - ts_val) > 300:
        return False

    signed_payload = f"{timestamps[0]}.".encode('utf-8') + raw_body
    expected = hmac.new(secret.encode('utf-8'), signed_payload, hashlib.sha256).hexdigest()
    return any(hmac.compare_digest(expected, sig) for sig in signatures)


@app.route('/api/subscribe', methods=['POST'])
def subscribe_plan():
    user = _get_current_user()
    if not user:
        return jsonify({'error': _msg('請先登入或免費註冊帳號', 'Please log in or sign up first')}), 401

    payload = request.get_json(silent=True) or {}
    plan = str(payload.get('plan', '')).strip()
    if plan not in PRO_PLANS:
        return jsonify({'error': _msg('無效的訂閱方案', 'Invalid subscription plan')}), 400

    checkout_url = PLANS[plan].get('checkout_url')
    if checkout_url:
        return jsonify({'checkout_url': _append_checkout_params(checkout_url, user, plan)}), 200

    if not ALLOW_DEMO_BILLING:
        return jsonify({'error': _msg('線上付款尚未設定，請聯絡客服', 'Online payment is not configured yet')}), 503

    expires_at = (datetime.now(timezone.utc) + timedelta(days=PLANS[plan]['duration_days'])).isoformat()
    with get_db() as conn:
        conn.execute(
            "UPDATE users SET plan = ?, subscription_status = 'active', subscription_expires_at = ? WHERE id = ?",
            (plan, expires_at, user['id']),
        )
        _record_payment_event(conn, user['id'], user['email'], plan, PLANS[plan]['price_usd'], 'demo', 'subscribed')

    updated_user = _get_current_user()
    return jsonify(_build_account_payload(updated_user)), 200


@app.route('/api/cancel_subscription', methods=['POST'])
def cancel_subscription():
    user = _get_current_user()
    if not user:
        return jsonify({'error': _msg('請先登入', 'Please log in first')}), 401

    now_utc = datetime.now(timezone.utc)
    exp = _parse_iso_datetime(user.get('subscription_expires_at'))
    has_remaining_period = user.get('plan') in PRO_PLANS and exp is not None and exp > now_utc

    with get_db() as conn:
        if has_remaining_period:
            conn.execute(
                "UPDATE users SET subscription_status = 'canceled' WHERE id = ?",
                (user['id'],),
            )
            _record_payment_event(conn, user['id'], user['email'], user['plan'], 0.0, 'user', 'canceled_at_period_end')
        else:
            conn.execute(
                "UPDATE users SET plan = 'free', subscription_status = 'canceled', subscription_expires_at = NULL WHERE id = ?",
                (user['id'],),
            )
            _record_payment_event(conn, user['id'], user['email'], 'free', 0.0, 'user', 'canceled')

    updated_user = _get_current_user()
    return jsonify(_build_account_payload(updated_user)), 200


@app.route('/api/webhook/billing', methods=['POST'])
def billing_webhook():
    """接收 Stripe / Lemon Squeezy / 自訂金流 Webhook 並自動開通或降級用戶方案"""
    raw_body = request.get_data() or b''
    stripe_sig = request.headers.get('Stripe-Signature', '').strip()

    if stripe_sig and STRIPE_WEBHOOK_SECRET:
        if not _verify_stripe_signature(raw_body, stripe_sig, STRIPE_WEBHOOK_SECRET):
            return jsonify({'error': 'Invalid Stripe signature'}), 401
    elif BILLING_WEBHOOK_SECRET:
        provided_sig = (
            request.headers.get('X-Signature', '')
            or request.headers.get('X-Pixion-Signature', '')
        ).strip().lower()
        expected_sig = hmac.new(
            BILLING_WEBHOOK_SECRET.encode('utf-8'),
            raw_body,
            hashlib.sha256,
        ).hexdigest().lower()
        if not provided_sig or not hmac.compare_digest(provided_sig, expected_sig):
            return jsonify({'error': 'Invalid webhook signature'}), 401
    elif not ALLOW_DEMO_BILLING:
        return jsonify({'error': 'Webhook secret is not configured'}), 503

    payload = request.get_json(silent=True) or {}
    event_type = str(payload.get('type') or '').strip().lower()
    data_obj = (payload.get('data') or {}).get('object') or {}
    meta = payload.get('meta') or {}
    data_attrs = (payload.get('data') or {}).get('attributes') or {}
    custom_data = meta.get('custom_data') or {}

    raw_user_id = custom_data.get('user_id') or payload.get('user_id')
    plan = str(
        payload.get('plan')
        or custom_data.get('plan')
        or (data_obj.get('metadata') or {}).get('plan')
        or ''
    ).strip()

    client_ref = str(data_obj.get('client_reference_id') or '').strip()
    if client_ref:
        if ':' in client_ref:
            ref_uid, ref_plan = client_ref.split(':', 1)
            raw_user_id = raw_user_id or ref_uid
            plan = plan or ref_plan
        else:
            raw_user_id = raw_user_id or client_ref

    user_id = None
    if raw_user_id is not None and str(raw_user_id).strip().isdigit():
        user_id = int(str(raw_user_id).strip())

    customer_details = data_obj.get('customer_details') or {}
    email = str(
        payload.get('email')
        or custom_data.get('email')
        or data_attrs.get('user_email')
        or customer_details.get('email')
        or data_obj.get('customer_email')
        or (data_obj.get('metadata') or {}).get('email')
        or ''
    ).strip().lower()

    if user_id is None and not EMAIL_PATTERN.match(email):
        return jsonify({'error': 'Missing user identifier (user_id or email)'}), 400

    with get_db() as conn:
        target_row = (
            conn.execute('SELECT id, email, plan, subscription_expires_at FROM users WHERE id = ?', (user_id,)).fetchone()
            if user_id is not None
            else conn.execute('SELECT id, email, plan, subscription_expires_at FROM users WHERE email = ?', (email,)).fetchone()
        )
        if not target_row:
            return jsonify({'error': 'User not found'}), 404

        resolved_uid = target_row['id']
        resolved_email = target_row['email']
        event_name = str(event_type or meta.get('event_name') or payload.get('event') or '').strip().lower()
        immediate_revoke_events = ('subscription_expired', 'order_refunded', 'charge.refunded')
        cancel_renewal_events = ('subscription_cancelled', 'customer.subscription.deleted')
        source_name = 'stripe' if stripe_sig else 'webhook'

        if event_name in immediate_revoke_events or plan == 'free':
            conn.execute(
                "UPDATE users SET plan = 'free', subscription_status = 'canceled', subscription_expires_at = NULL WHERE id = ?",
                (resolved_uid,),
            )
            _record_payment_event(conn, resolved_uid, resolved_email, 'free', 0.0, source_name, event_name or 'canceled')
            return jsonify({'ok': True, 'user_id': resolved_uid, 'email': resolved_email, 'plan': 'free'}), 200

        if event_name in cancel_renewal_events:
            now_utc = datetime.now(timezone.utc)
            exp = _parse_iso_datetime(target_row['subscription_expires_at'])
            if target_row['plan'] in PRO_PLANS and exp and exp > now_utc:
                conn.execute("UPDATE users SET subscription_status = 'canceled' WHERE id = ?", (resolved_uid,))
                resulting_plan = target_row['plan']
            else:
                conn.execute(
                    "UPDATE users SET plan = 'free', subscription_status = 'canceled', subscription_expires_at = NULL WHERE id = ?",
                    (resolved_uid,),
                )
                resulting_plan = 'free'
            _record_payment_event(conn, resolved_uid, resolved_email, resulting_plan, 0.0, source_name, event_name)
            return jsonify({'ok': True, 'user_id': resolved_uid, 'email': resolved_email, 'plan': resulting_plan}), 200

        if plan not in PRO_PLANS:
            plan = 'pro_monthly'

        expires_at = (datetime.now(timezone.utc) + timedelta(days=PLANS[plan]['duration_days'])).isoformat()
        conn.execute(
            "UPDATE users SET plan = ?, subscription_status = 'active', subscription_expires_at = ? WHERE id = ?",
            (plan, expires_at, resolved_uid),
        )
        _record_payment_event(
            conn,
            resolved_uid,
            resolved_email,
            plan,
            PLANS[plan]['price_usd'],
            source_name,
            event_name or 'payment_succeeded',
        )

    return jsonify({'ok': True, 'user_id': resolved_uid, 'email': resolved_email, 'plan': plan, 'expires_at': expires_at}), 200


@app.route('/upload', methods=['POST'])
def upload_file():
    client_ip = request.remote_addr or 'unknown'
    if not _rate_limiter.allow(client_ip):
        return jsonify({'error': _msg('請求過於頻繁，請稍候再試', 'Too many requests, please try again later')}), 429

    maybe_cleanup_expired_batches()

    user = _get_current_user()
    plan_key = user['plan'] if user and user['plan'] in PLANS else 'free'
    plan_cfg = PLANS[plan_key]
    identity = _usage_identity(user)
    today_str = _get_today_str()

    if plan_cfg['daily_limit'] is not None:
        used_today = _get_daily_used(identity, today_str)
        if used_today >= plan_cfg['daily_limit']:
            return jsonify({
                'error': _msg(
                    f"免費版每日限額已滿 ({plan_cfg['daily_limit']} 張/日)，請升級 Pro 解鎖無限張數",
                    f"Free daily limit reached ({plan_cfg['daily_limit']} images/day). Upgrade to Pro for unlimited batch compression."
                ),
                'code': 'QUOTA_EXCEEDED',
            }), 403

    if 'image' not in request.files:
        return jsonify({'error': _msg('沒有找到檔案', 'No file uploaded')}), 400

    file = request.files['image']
    if not file.filename:
        return jsonify({'error': _msg('未選擇任何檔案', 'No file selected')}), 400

    batch_id = request.form.get('batch_id', '').strip() or uuid.uuid4().hex
    try:
        batch_dir = resolve_batch_dir(batch_id, create=True)
    except ValueError as exc:
        return jsonify({'error': str(exc)}), 400

    try:
        target_size_kb = int(request.form.get('target_size_kb', 500))
    except (TypeError, ValueError):
        return jsonify({'error': _msg('目標大小格式錯誤', 'Invalid target size')}), 400
    target_size_kb = max(50, min(target_size_kb, 10240))

    output_format = _normalize_output_format(request.form.get('output_format', 'jpg'))
    strip_exif = _parse_bool_param(request.form.get('strip_exif'), default=True)
    square_pad = _parse_bool_param(request.form.get('square_pad'), default=False)
    remove_bg = _parse_bool_param(request.form.get('remove_bg'), default=False)
    sticker_outline = _parse_bool_param(request.form.get('sticker_outline'), default=False)
    sticker_caption = str(request.form.get('sticker_caption', '')).strip()[:30]
    aspect_crop = str(request.form.get('aspect_crop', '')).strip()
    if aspect_crop not in ASPECT_CROP_TARGETS:
        aspect_crop = ''

    is_pro = plan_key in PRO_PLANS

    if remove_bg and not is_pro:
        return jsonify({
            'error': _msg('AI 自動去背為 Pro 專屬功能', 'AI background removal is a Pro feature'),
            'code': 'PRO_FEATURE_REQUIRED',
        }), 403

    if square_pad and not is_pro:
        return jsonify({
            'error': _msg('1:1 正方形置中補白為 Pro 專屬功能（網店商品推薦）', '1:1 square white padding is a Pro feature'),
            'code': 'PRO_FEATURE_REQUIRED',
        }), 403

    if sticker_outline and not is_pro:
        return jsonify({
            'error': _msg('貼圖白色外框描邊為 Pro 專屬功能', 'Sticker white outline is a Pro feature'),
            'code': 'PRO_FEATURE_REQUIRED',
        }), 403

    watermark_text = str(request.form.get('watermark_text', '')).strip()[:60]
    watermark_pos = str(request.form.get('watermark_pos', 'bottom_right')).strip()
    if watermark_pos not in ('bottom_right', 'bottom_left', 'center', 'tile'):
        watermark_pos = 'bottom_right'

    watermark_logo_bytes = None
    logo_file = request.files.get('watermark_logo')
    if (watermark_text or (logo_file and logo_file.filename)) and not is_pro:
        return jsonify({
            'error': _msg('文字與 Logo 浮水印防盜為 Pro 專屬功能', 'Text and Logo watermarks are Pro features'),
            'code': 'PRO_FEATURE_REQUIRED',
        }), 403
    if logo_file and logo_file.filename:
        watermark_logo_bytes = logo_file.read(2 * 1024 * 1024)

    raw_max_dim = str(request.form.get('max_dimension', '')).strip()
    max_dimension = None
    if raw_max_dim and raw_max_dim != '0':
        try:
            max_dimension = max(100, min(int(raw_max_dim), 8000))
        except ValueError:
            return jsonify({'error': _msg('尺寸限制格式錯誤', 'Invalid max dimension')}), 400

    prefix = request.form.get('prefix', '').strip()
    index_val = request.form.get('index', '').strip()
    if prefix and not is_pro:
        return jsonify({
            'error': _msg('自訂檔案名稱批次自動編號為 Pro 專屬功能', 'Batch custom filename numbering is a Pro feature'),
            'code': 'PRO_FEATURE_REQUIRED',
        }), 403

    original_filename = os.path.basename(file.filename)
    is_pdf_input = original_filename.lower().endswith('.pdf')
    effective_ext = 'pdf' if is_pdf_input else output_format

    if prefix and index_val:
        safe_prefix = sanitize_filename_part(prefix, fallback='image')
        safe_index = sanitize_filename_part(index_val, fallback='1')
        desired_name = f"{safe_prefix}_{safe_index}.{effective_ext}"
    else:
        base_name = sanitize_filename_part(os.path.splitext(original_filename)[0], fallback='image')
        desired_name = f"{base_name}.{effective_ext}"

    new_filename = get_unique_filename(batch_dir, desired_name)

    img_data = file.read()
    if not img_data:
        return jsonify({'error': _msg('檔案內容為空', 'Empty file')}), 400

    max_bytes = plan_cfg['max_upload_mb'] * 1024 * 1024
    if len(img_data) > max_bytes:
        return jsonify({
            'error': _msg(
                f"檔案超過目前方案單張上限 ({plan_cfg['max_upload_mb']} MB)，升級 Pro 可支援至 {MAX_UPLOAD_MB} MB",
                f"File exceeds your plan limit ({plan_cfg['max_upload_mb']} MB). Upgrade to Pro for up to {MAX_UPLOAD_MB} MB."
            ),
            'code': 'FILE_TOO_LARGE_FOR_PLAN',
        }), 413

    original_size_kb = len(img_data) / 1024
    rembg_applied = False
    notice = None

    try:
        if is_pdf_input:
            compressed_bytes = _compress_pdf_bytes(
                img_data,
                target_size_kb=target_size_kb,
                max_dimension=max_dimension,
            )
        else:
            compressed_bytes, rembg_applied, notice = compress_image(
                img_data,
                target_size_kb=target_size_kb,
                output_format=output_format,
                strip_exif=strip_exif,
                max_dimension=max_dimension,
                square_pad=square_pad,
                aspect_crop=aspect_crop,
                watermark_text=watermark_text,
                watermark_pos=watermark_pos,
                watermark_logo_bytes=watermark_logo_bytes,
                remove_bg=remove_bg,
                sticker_outline=sticker_outline,
                sticker_caption=sticker_caption,
            )
    except (UnidentifiedImageError, OSError, ValueError):
        return jsonify({'error': _msg('不支援的檔案格式或檔案已損壞', 'Unsupported or corrupted file')}), 400
    except RuntimeError as exc:
        return jsonify({'error': str(exc)}), 400
    except Exception as exc:
        return jsonify({'error': f'Error: {exc}'}), 500

    save_path = os.path.join(batch_dir, new_filename)
    with open(save_path, 'wb') as f:
        f.write(compressed_bytes)

    _increment_daily_usage(identity, today_str)
    new_size_kb = len(compressed_bytes) / 1024
    target_met = new_size_kb <= float(target_size_kb)

    return jsonify({
        'batch_id': batch_id,
        'original_name': original_filename,
        'new_name': new_filename,
        'output_format': output_format,
        'exif_stripped': strip_exif,
        'rembg_available': REMBG_AVAILABLE,
        'rembg_applied': rembg_applied,
        'notice': notice,
        'original_size_kb': round(original_size_kb, 2),
        'size_kb': round(new_size_kb, 2),
        'target_size_kb': target_size_kb,
        'target_met': target_met,
        'download_url': f"/download/{batch_id}/{new_filename}",
        'account': _build_account_payload(user),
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


@app.route('/prepare_pdf', methods=['POST'])
def prepare_pdf():
    """將同批次圖片依序合併為單一 PDF 文件並回傳下載連結"""
    payload = request.get_json(silent=True) or {}
    batch_id = str(payload.get('batch_id', '')).strip()
    filenames = payload.get('filenames', [])

    try:
        batch_dir = resolve_batch_dir(batch_id)
    except ValueError as exc:
        return jsonify({'error': str(exc)}), 400

    if not os.path.isdir(batch_dir):
        return jsonify({'error': _msg('批次已過期或不存在，請重新上傳', 'Batch expired or not found')}), 404

    if not isinstance(filenames, list) or not filenames:
        return jsonify({'error': _msg('沒有可合併的圖片檔案', 'No files to merge')}), 400

    user = _get_current_user()
    plan_key = user['plan'] if user and user['plan'] in PLANS else 'free'
    max_pdf_pages = PLANS[plan_key].get('max_pdf_merge_pages')
    if max_pdf_pages is not None and len(filenames) > max_pdf_pages:
        return jsonify({
            'error': _msg(
                f'免費版最多合併 {max_pdf_pages} 張圖片成 PDF，升級 Pro（$3.90 起）即可無限頁數合併',
                f'Free plan supports merging up to {max_pdf_pages} images into PDF. Upgrade to Pro for unlimited pages.'
            ),
            'code': 'PRO_FEATURE_REQUIRED',
        }), 403

    pdf_filename = 'merged_images.pdf'
    pdf_path = os.path.join(batch_dir, pdf_filename)
    tmp_pdf_path = os.path.join(batch_dir, f'.{pdf_filename}.{uuid.uuid4().hex[:8]}.tmp')
    pages = []

    try:
        for fname in filenames:
            safe_name = os.path.basename(str(fname))
            if not safe_name or safe_name in (pdf_filename, 'compressed_images.zip'):
                continue
            file_path = os.path.join(batch_dir, safe_name)
            if not os.path.isfile(file_path):
                continue
            with Image.open(file_path) as im:
                rgb = _prepare_image_for_format(im, 'jpg')
                if rgb.mode != 'RGB':
                    rgb = rgb.convert('RGB')
                pages.append(rgb.copy())

        if not pages:
            return jsonify({'error': _msg('找不到可合併的圖片檔案', 'No valid image files found')}), 404

        pages[0].save(
            tmp_pdf_path,
            'PDF',
            resolution=150.0,
            save_all=True,
            append_images=pages[1:],
        )
        os.replace(tmp_pdf_path, pdf_path)
        size_kb = round(os.path.getsize(pdf_path) / 1024, 2)
        return jsonify({
            'download_url': f"/download/{batch_id}/{pdf_filename}",
            'filename': pdf_filename,
            'size_kb': size_kb,
            'page_count': len(pages),
        })
    except Exception as exc:
        if os.path.exists(tmp_pdf_path):
            os.remove(tmp_pdf_path)
        return jsonify({'error': f'PDF error: {exc}'}), 500
    finally:
        for page in pages:
            try:
                page.close()
            except Exception:
                pass


def _get_effective_admin_password():
    if ADMIN_PASSWORD:
        return ADMIN_PASSWORD, False
    if ALLOW_DEMO_BILLING:
        return 'admin1234', True
    return '', False


@app.route('/admin')
def admin_dashboard():
    expected_pw, is_demo_pw = _get_effective_admin_password()
    if not expected_pw:
        return Response('ADMIN_PASSWORD environment variable is not configured.', status=503, mimetype='text/plain')

    if not session.get('is_admin'):
        return render_template('admin.html', authenticated=False, is_demo_pw=is_demo_pw)

    today_str = _get_today_str()
    with get_db() as conn:
        user_rows = conn.execute('SELECT * FROM users ORDER BY id DESC').fetchall()
        usage_rows = conn.execute('SELECT identity, count FROM daily_usage WHERE usage_date = ?', (today_str,)).fetchall()
        payment_rows = conn.execute('SELECT * FROM payment_events ORDER BY id DESC LIMIT 200').fetchall()

    usage_map = {r['identity']: r['count'] for r in usage_rows}
    users = []
    pro_users = 0
    for row in user_rows:
        u = dict(row)
        u['today_used'] = usage_map.get(f"user:{u['id']}", 0)
        if u['plan'] in PRO_PLANS:
            pro_users += 1
        users.append(u)

    payments = [dict(r) for r in payment_rows]
    total_revenue = round(sum(float(p.get('amount_usd') or 0.0) for p in payments), 2)
    today_total_compressions = sum(usage_map.values())

    return render_template(
        'admin.html',
        authenticated=True,
        is_demo_pw=is_demo_pw,
        users=users,
        payments=payments,
        stats={
            'total_users': len(users),
            'pro_users': pro_users,
            'total_revenue': total_revenue,
            'today_compressions': today_total_compressions,
        },
    )


@app.route('/api/admin/login', methods=['POST'])
def admin_login():
    expected_pw, _ = _get_effective_admin_password()
    if not expected_pw:
        return jsonify({'error': 'ADMIN_PASSWORD is not configured'}), 503
    payload = request.get_json(silent=True) or {}
    pw = str(payload.get('password', ''))
    if not pw or not hmac.compare_digest(pw, expected_pw):
        return jsonify({'error': 'Invalid admin password / 管理員密碼錯誤'}), 401
    session['is_admin'] = True
    return jsonify({'ok': True}), 200


@app.route('/api/admin/logout', methods=['POST'])
def admin_logout():
    session.pop('is_admin', None)
    return jsonify({'ok': True}), 200


@app.route('/api/admin/update_user', methods=['POST'])
def admin_update_user():
    if not session.get('is_admin'):
        return jsonify({'error': 'Unauthorized'}), 401
    payload = request.get_json(silent=True) or {}
    try:
        user_id = int(payload.get('user_id'))
    except (TypeError, ValueError):
        return jsonify({'error': 'Invalid user_id'}), 400
    plan = str(payload.get('plan', 'free')).strip()
    if plan not in PLANS:
        return jsonify({'error': 'Invalid plan'}), 400

    with get_db() as conn:
        row = conn.execute('SELECT id, email FROM users WHERE id = ?', (user_id,)).fetchone()
        if not row:
            return jsonify({'error': 'User not found'}), 404
        if plan == 'free':
            conn.execute(
                "UPDATE users SET plan = 'free', subscription_status = 'inactive', subscription_expires_at = NULL WHERE id = ?",
                (user_id,),
            )
            _record_payment_event(conn, user_id, row['email'], 'free', 0.0, 'admin', 'manual_downgrade')
        else:
            expires_at = (datetime.now(timezone.utc) + timedelta(days=PLANS[plan]['duration_days'])).isoformat()
            conn.execute(
                "UPDATE users SET plan = ?, subscription_status = 'active', subscription_expires_at = ? WHERE id = ?",
                (plan, expires_at, user_id),
            )
            _record_payment_event(conn, user_id, row['email'], plan, 0.0, 'admin', 'manual_grant')

    return jsonify({'ok': True}), 200


if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=False)