document.addEventListener('DOMContentLoaded', () => {
    const I18N = {
        zh: {
            navCompressor: '壓縮工具',
            navFeatures: '產品特色',
            navPricing: '優惠方案',
            navFaq: '常見問題',
            btnLogin: '登入',
            btnSignup: '免費註冊',
            btnLogout: '登出',
            heroBadge: '比坊間同類工具再平 50%・極速批次處理',
            heroSub: '一鍵壓縮大量圖片至指定 KB / MB 以下，自動修正手機相片方向、統一重新命名並打包 ZIP 下載。',
            guideStep1: '選取或拖入相片',
            guideStep2: '一鍵揀場景預設',
            guideStep3: '自動壓縮並下載',
            step1Title: '加入圖片（可分批拖入或點擊選擇）',
            step2Title: '選擇用途預設，其餘交給系統自動處理',
            btnAddMore: '+ 繼續加相片',
            btnClearAll: '全部清空',
            btnNewBatch: '壓縮下一批',
            btnShowMarketing: '已為 Pro 會員簡化畫面 · 查看產品介紹、方案與常見問題',
            advancedToggle: '進階設定（改檔名、指定 KB、格式／PDF、裁切、浮水印、EXIF）',
            advTabSpec: '規格與改名',
            advTabDesign: '貼圖／浮水印',
            advTabPrivacy: 'AI 與隱私',
            localModeLabel: '本機零上傳隱私模式（相片完全不經伺服器，適合證件／合約）',
            localModeShort: '本機零上傳',
            localModeOff: '雲端引擎',
            localModeOn: '本機離線 ✔',
            dropTitle: '點擊選擇圖片，或將大量圖片拖曳至此',
            fileNone: '支援 JPG / PNG / WebP / HEIC / GIF / PDF',
            presetDaily500: '日常壓縮 ≤500KB',
            presetCustom: '自訂參數 ⚙',
            presetForm: '表單上傳 ≤200KB',
            presetVisa: '護照簽證 600×600 (PRO)',
            presetEcommerce: '網店商品 1:1 (PRO)',
            presetSticker: 'WhatsApp / Signal 貼圖',
            presetSeoWebp: '網頁 SEO (WebP)',
            presetMergePdf: '合併 PDF (免費≤3頁)',
            presetPhoto1mb: '高清相片 ≤1MB',
            labelPrefix: '自定義檔案名稱批次自動編號 (PRO)',
            placeholderPrefix: '例如 30ann → 30ann_1.jpg（PRO 專屬，留空用原檔名）',
            hintPrefix: '留空將自動保留原檔名並轉為目標副檔名',
            labelTarget: '目標大小上限 (KB)',
            labelFormat: '輸出圖片格式',
            fmtJpg: 'JPG（標準高相容・透明轉白底）',
            fmtWebp: 'WebP（網頁 SEO 最細・保留透明）',
            fmtAvif: 'AVIF（極致壓縮・比 WebP 更細）',
            fmtPng: 'PNG（保留透明背景・調色盤壓縮）',
            fmtGif: 'GIF（保留動態影格壓縮）',
            fmtPdf: 'PDF（多張壓縮並合併成單一 PDF・免費≤3頁）',
            removeBgLabel: 'AI 一鍵自動去背（轉透明背景，或配合 JPG/1:1 自動轉純白底）',
            stickerOutlineLabel: '自動加上貼圖白色外框描邊（配合透明 PNG／去背圖效果最佳）',
            labelStickerCaption: '貼圖粗體大字（選填）',
            placeholderStickerCaption: '例如：收到！ / OK / 多謝',
            linkSticker: 'WhatsApp / Signal 貼圖製作',
            linkCompressPdf: 'PDF 檔案壓縮瘦身',
            btnGoogleLogin: '使用 Google 帳號一鍵繼續',
            orDivider: '或',
            labelGeometry: '尺寸與比例處理',
            geoOriginal: '保持原圖比例（僅必要時縮放）',
            geoMax1600: '長邊限制 ≤ 1600 px',
            geoMax1200: '長邊限制 ≤ 1200 px',
            geoSq1000: '1:1 正方形置中補白 (1000×1000) [PRO]',
            geoSq600: '1:1 護照證件尺寸 (600×600) [PRO]',
            geoSq512: '1:1 WhatsApp / Signal 貼圖 (512×512) [PRO]',
            geoCrop1x1: '1:1 正方形填滿裁切 (1000×1000)',
            geoCrop4x5: '4:5 IG 貼文填滿裁切 (1080×1350)',
            geoCrop9x16: '9:16 限動／Reels 裁切 (1080×1920)',
            geoCrop16x9: '16:9 橫幅封面裁切 (1600×900)',
            labelWatermarkText: '文字浮水印防盜 (PRO)',
            placeholderWatermark: '例如 @MyShop（PRO 專屬，留空不加）',
            labelWatermarkPos: '浮水印位置與 Logo (PRO)',
            wmBottomRight: '右下角',
            wmBottomLeft: '左下角',
            wmCenter: '正中央',
            wmTile: '全圖防盜平鋪',
            btnWmLogo: 'Logo (PRO)',
            btnWmLogoClear: '移除 Logo',
            stripExifLabel: '自動清除 GPS 定位、拍攝時間與相機 EXIF 隱私資訊',
            stripExifBadge: 'EXIF 隱私防護已開啟',
            stripExifOffBadge: '保留原始 EXIF',
            btnStartEmpty: '請先在上方選擇圖片',
            btnStart: '開始批次壓縮',
            btnRecompress: '重新壓縮目前檔案',
            btnRetryUnmet: '僅重壓未達標／失敗項目',
            btnProcessing: '壓縮進行中...',
            btnZip: '一鍵下載全部 (ZIP)',
            btnZipPacking: '打包中...',
            btnDownloadPdf: '下載合併 PDF',
            btnPdfPacking: '合併 PDF 中...',
            btnDownloadOne: '下載',
            btnCompare: '對比畫質',
            btnPreviewSetting: '預覽效果',
            btnClearSavedInputs: '清除已記住的文字與前綴',
            compareTitle: '畫質前後對比',
            compareBefore: '原圖',
            compareAfter: '壓縮後',
            statusOk: '✔ 成功',
            statusFail: '❌ 失敗',
            metBadge: '✓ 已達標',
            unmetBadge: '⚠ 仍超標（已盡力縮至最低）',
            upgradeLink: '升級 Pro (50% OFF)',
            managePlanLink: '管理訂閱',
            featuresTitle: '為什麼選擇 Pixion？',
            featuresSub: '專為網店店主、攝影師、行政與學生設計的高效率圖片瘦身工具。',
            f1Title: '精準控管 KB 上限',
            f1Desc: '自動二分搜尋最佳 JPEG 畫質，必要時智慧縮小尺寸，保證壓入 500KB / 1MB 以下。',
            f2Title: '批次改名＋ZIP 打包',
            f2Desc: '自訂前綴自動編號（如 product_1.jpg），處理完一鍵打包下載全部。',
            f3Title: '支援 HEIC 與透明格式',
            f3Desc: '直接轉檔 iPhone .HEIC 相片，自動修正直向角度，並支援 WebP／PNG 保留透明背景。',
            f4Title: '清除 GPS 隱私與暫存',
            f4Desc: '自動剝除相片 GPS 定位與相機資訊，且伺服器檔案於期限後自動徹底清除。',
            modesTitle: '兩種處理模式點揀好？',
            modeLocalTitle: '本機零上傳模式（Zero-Upload）',
            modeLocalDesc: '100% 於你自己的瀏覽器處理 JPG / WebP / PNG 壓縮及裁切，相片絕不傳送至任何伺服器。最適合身分證、護照、銀行單據或公司機密合約。',
            modeCloudTitle: '雲端引擎（Cloud Engine）',
            modeCloudDesc: '原圖僅於記憶體處理並即時剝除 GPS 隱私，成品暫存期限後自動徹底刪除。專為 iPhone HEIC、PDF 壓縮／合併、AVIF、GIF、貼圖白邊及 AI 去背而設。',
            pricingTitle: '透明價格 — 坊間價格再平一半',
            pricingSub: '同級工具坊間普遍收費 $11.90/月（$79/年），Pixion 直接半價優惠。',
            ribbonBest: '最抵 50% OFF',
            ribbonHalf: '半價優惠',
            ribbonPass: '免月費',
            planFreeTitle: '免費體驗版 Free',
            planFreeDesc: '適合偶爾單次壓縮少量圖片的用家。',
            planFreeF1: '每次最多 3 張圖片',
            planFreeF2: '每日限額 10 張',
            planFreeF3: '單張上限 5 MB',
            planFreeF4: '基礎壓縮、轉檔與最多 3 頁合併 PDF',
            planPassTitle: '7 天極速通行證',
            planPassDesc: '一次過處理網店上架、報稅或簽證相片，唔會自動續訂。',
            perOnce: '/ 7 天',
            passF4: '含批次改名、1:1 補白、浮水印、AI 去背與無限頁 PDF',
            btnBuyPass7d: '以 $3.90 購買 7 天通行證',
            trustGuarantee: '✔ 付款後即時開通 Pro 權限',
            trustCancel: '✔ 隨時一鍵取消續訂',
            trustCards: '💳 Visa / Mastercard / Apple Pay / Google Pay',
            linkPrivacy: '私隱政策',
            linkTerms: '服務條款',
            btnZoomToggle: '100% 放大細節',
            btnZoomReset: '重設縮放',
            planMonthlyTitle: 'Pro 專業月費',
            planMonthlyDesc: '適合網店上架、日常辦公與高頻率處理需求。',
            planYearlyTitle: 'Pro 專業年費',
            planYearlyDesc: '長期商業用戶首選，平均每月只需 $3.25。',
            proF1: '每次無限張數批次上傳',
            proF2: '每日無限次壓縮配額',
            proF3: '單張大檔上限高達 100 MB',
            proF4: '解鎖全部 Pro 商業工具與 API Key',
            proF5: '所有未來新功能免費升級',
            perMonth: '/ 月',
            perYear: '/ 年',
            btnCurrentPlan: '目前使用中',
            btnFreeStart: '立即免費使用',
            btnSubscribeMonthly: '以 $5.90/月 訂閱',
            btnSubscribeYearly: '以 $39/年 訂閱（最省）',
            faqTitle: '常見問題 (FAQ)',
            faqLinksTitle: '常用快捷工具',
            linkHome: 'Pixion 首頁',
            link500: '圖片壓縮至 500KB 以下',
            link1mb: '相片壓縮至 1MB 以下',
            linkRename: '圖片批次改名與轉存 JPG',
            linkHeic: 'iPhone HEIC 轉 JPG / WebP',
            linkPdf: '多圖壓縮並合併成 PDF',
            faq1Q: '如何將大量相片一次壓縮到 500KB 或 1MB 以下？',
            faq1A: '直接拖曳多張圖片到 Pixion 上傳區，揀選預設方案或設定目標 KB 上限（如 500 KB 或 1000 KB），系統會自動計算最佳畫質並於必要時調整尺寸。',
            faq2Q: '支援邊啲圖片格式？支援 iPhone HEIC 同透明背景嗎？',
            faq2A: '支援 iPhone .HEIC/.HEIF、JPG、PNG、WebP、BMP、GIF；輸出可揀 JPG、WebP、透明 PNG 或合併成 PDF，並可開啟本機零上傳模式或一鍵清除 GPS 隱私。',
            faq3Q: '訂閱後可以隨時取消嗎？',
            faq3A: '可以！登入後點擊右上角帳號徽章，隨時可以一鍵取消自動續費，確保不會再被扣款。所有已付款方案均不設退款，取消後你的 Pro 權益仍可使用至現有到期日為止。',
            tabLogin: '會員登入',
            tabRegister: '免費註冊',
            labelName: '顯示名稱（選填）',
            labelEmail: '電郵地址',
            labelPassword: '密碼（至少 6 位）',
            btnSubmitLogin: '登入帳號',
            btnSubmitRegister: '建立免費帳號',
            btnForgotLink: '忘記密碼？',
            btnSendResetCode: '發送重設驗證碼',
            labelResetCode: '驗證碼',
            labelNewPassword: '新密碼（至少 6 位）',
            btnConfirmReset: '確認重設密碼',
            btnBackToLogin: '返回會員登入',
            subModalTitle: '升級／管理你的 Pixion 訂閱',
            demoBanner: '測試／展示模式：未接駁正式付款連結前，點擊訂閱會即時開通 Pro 權限方便測試；上線時只要喺環境變數填入 Stripe / Lemon Squeezy 付款連結即可正式收款。',
            btnCancelSub: '取消 Pro 訂閱（降回免費版）',
            engineReady: '智能壓縮引擎就緒',
            statReduction: '平均體積縮減幅度',
            statExact: '精準達標目標 KB 上限',
            statPurge: '自動清除暫存保障私隱',
            featuresEyebrow: 'WORKFLOW FEATURES',
            pricingEyebrow: 'TRANSPARENT PRICING',
            footerDesc: '專為電商賣家、攝影師及專業團隊打造的智能批次圖片壓縮平台。精準控制檔案大小上限，速度與畫質兼備。',
            footerProduct: '產品與方案',
            footerCopy: '© Pixion — 專業批次圖片精準壓縮服務',
            footerPrivacy: '暫存自動清除 · 全程 HTTPS 加密傳輸',
        },
        en: {
            navCompressor: 'Compressor',
            navFeatures: 'Features',
            navPricing: 'Pricing',
            navFaq: 'FAQ',
            btnLogin: 'Log In',
            btnSignup: 'Sign Up Free',
            btnLogout: 'Log Out',
            heroBadge: '50% Off Market Price · Ultra-Fast Batch Compression',
            heroSub: 'Compress dozens of images under your exact KB/MB cap in one go. Auto-fix orientation, batch rename, and download as a single ZIP.',
            guideStep1: 'Pick or Drop Photos',
            guideStep2: 'Choose a 1-Click Preset',
            guideStep3: 'Compress & Download',
            step1Title: 'Add Images (Drag & drop or click to browse)',
            step2Title: 'Pick a use-case preset — we handle the rest',
            btnAddMore: '+ Add More',
            btnClearAll: 'Clear All',
            btnNewBatch: 'Compress Another Batch',
            btnShowMarketing: 'Simplified view for Pro · Show features, pricing & FAQ',
            advancedToggle: 'Advanced Options (Rename, KB Cap, Format/PDF, Crop, Watermark, EXIF)',
            advTabSpec: 'Size & Format',
            advTabDesign: 'Sticker / Watermark',
            advTabPrivacy: 'AI & Privacy',
            localModeLabel: 'Zero-Upload Local Mode (Files never leave your device — great for IDs/contracts)',
            localModeShort: 'Zero-Upload',
            localModeOff: 'Cloud Engine',
            localModeOn: 'Local Offline ✔',
            dropTitle: 'Click to select images, or drag & drop files here',
            fileNone: 'Supports JPG / PNG / WebP / HEIC / GIF / PDF',
            presetDaily500: 'Everyday ≤500KB',
            presetCustom: 'Custom ⚙',
            presetForm: 'Form Upload ≤200KB',
            presetVisa: 'Passport / Visa 600×600 (PRO)',
            presetEcommerce: 'E-Commerce 1:1 (PRO)',
            presetSticker: 'WhatsApp / Signal Sticker',
            presetSeoWebp: 'Web SEO (WebP)',
            presetMergePdf: 'Merge PDF (Free ≤3p)',
            presetPhoto1mb: 'HD Photo ≤1MB',
            labelPrefix: 'Custom Filename Prefix Numbering (PRO)',
            placeholderPrefix: 'e.g. 30ann → 30ann_1.jpg (PRO only, empty = original)',
            hintPrefix: 'Leave empty to keep original filenames with the output extension',
            labelTarget: 'Target Size Limit (KB)',
            labelFormat: 'Output Format',
            fmtJpg: 'JPG (Universal · White fill)',
            fmtWebp: 'WebP (Smallest · Keeps alpha)',
            fmtAvif: 'AVIF (Ultra-compact next-gen)',
            fmtPng: 'PNG (Transparent · Palette compressed)',
            fmtGif: 'GIF (Animated frame compression)',
            fmtPdf: 'PDF (Compress & merge into one PDF · Free ≤3 pages)',
            removeBgLabel: 'AI Background Removal (Transparent PNG/WebP or Pure White JPG)',
            stickerOutlineLabel: 'Add white sticker border outline (best with transparent/cutout images)',
            labelStickerCaption: 'Sticker Bold Caption (Optional)',
            placeholderStickerCaption: 'e.g. OK! / Thanks / LOL',
            linkSticker: 'WhatsApp / Signal Sticker Maker',
            linkCompressPdf: 'Compress PDF File',
            btnGoogleLogin: 'Continue with Google',
            orDivider: 'or',
            labelGeometry: 'Dimensions & Crop',
            geoOriginal: 'Keep Original Aspect Ratio',
            geoMax1600: 'Max Long Edge ≤ 1600 px',
            geoMax1200: 'Max Long Edge ≤ 1200 px',
            geoSq1000: '1:1 Square White Pad (1000×1000) [PRO]',
            geoSq600: '1:1 Passport / ID (600×600) [PRO]',
            geoSq512: '1:1 WhatsApp / Signal Sticker (512×512) [PRO]',
            geoCrop1x1: '1:1 Square Cover Crop (1000×1000)',
            geoCrop4x5: '4:5 IG Post Cover Crop (1080×1350)',
            geoCrop9x16: '9:16 Story / Reels Crop (1080×1920)',
            geoCrop16x9: '16:9 Banner Cover Crop (1600×900)',
            labelWatermarkText: 'Text Watermark (PRO)',
            placeholderWatermark: 'e.g. @MyShop (PRO only, empty = none)',
            labelWatermarkPos: 'Watermark Position & Logo (PRO)',
            wmBottomRight: 'Bottom Right',
            wmBottomLeft: 'Bottom Left',
            wmCenter: 'Center',
            wmTile: 'Tiled Anti-Theft',
            btnWmLogo: 'Logo (PRO)',
            btnWmLogoClear: 'Clear Logo',
            stripExifLabel: 'Strip GPS location, timestamps & camera EXIF metadata',
            stripExifBadge: 'EXIF Privacy On',
            stripExifOffBadge: 'Keep EXIF Metadata',
            btnStartEmpty: 'Select Images Above to Start',
            btnStart: 'Start Batch Compression',
            btnRecompress: 'Re-compress Selected Files',
            btnRetryUnmet: 'Retry Unmet / Failed Only',
            btnProcessing: 'Compressing...',
            btnZip: 'Download All (ZIP)',
            btnZipPacking: 'Building ZIP...',
            btnDownloadPdf: 'Download Merged PDF',
            btnPdfPacking: 'Building PDF...',
            btnDownloadOne: 'Download',
            btnCompare: 'Compare',
            btnPreviewSetting: 'Preview',
            btnClearSavedInputs: 'Clear Saved Text & Prefix',
            compareTitle: 'Before / After Quality Preview',
            compareBefore: 'Before',
            compareAfter: 'After',
            statusOk: '✔ Done',
            statusFail: '❌ Failed',
            metBadge: '✓ Under Cap',
            unmetBadge: '⚠ Over Cap (Min Quality Reached)',
            upgradeLink: 'Upgrade Pro (50% OFF)',
            managePlanLink: 'Manage Plan',
            featuresTitle: 'Why Choose Pixion?',
            featuresSub: 'Built for e-commerce sellers, photographers, admins, and anyone facing strict upload size caps.',
            f1Title: 'Exact KB Cap Control',
            f1Desc: 'Binary search finds the highest JPEG quality under your target size, smartly resizing only when necessary.',
            f2Title: 'Batch Rename & ZIP',
            f2Desc: 'Add custom sequential prefixes like product_1.jpg and download your entire batch in one click.',
            f3Title: 'HEIC, WebP & Alpha PNG',
            f3Desc: 'Convert iPhone .HEIC photos directly, fix portrait orientation, and keep transparency in WebP or PNG.',
            f4Title: 'EXIF GPS Privacy Shield',
            f4Desc: 'Automatically strips GPS coordinates and camera metadata, plus auto-purges server files.',
            modesTitle: 'Which Processing Mode Should I Use?',
            modeLocalTitle: 'Zero-Upload Local Mode',
            modeLocalDesc: 'Processes JPG / WebP / PNG compression and cropping 100% inside your browser — zero bytes leave your device. Ideal for IDs, passports, tax docs, and contracts.',
            modeCloudTitle: 'Pixion Cloud Engine',
            modeCloudDesc: 'Processes originals strictly in RAM with instant EXIF GPS removal and auto-purged temporary outputs. Built for iPhone HEIC, PDF merge/compress, AVIF, GIF, Stickers, and AI cutout.',
            pricingTitle: 'Simple Pricing — 50% Below Market Rate',
            pricingSub: 'Competitors typically charge $11.90/mo ($79/yr). Pixion gives you full Pro power at half price.',
            ribbonBest: 'BEST VALUE · 50% OFF',
            ribbonHalf: '50% OFF',
            ribbonPass: 'NO SUBSCRIPTION',
            planFreeTitle: 'Free Starter',
            planFreeDesc: 'Great for occasional quick image compression.',
            planFreeF1: 'Up to 3 images per batch',
            planFreeF2: '10 images daily quota',
            planFreeF3: 'Up to 5 MB per image',
            planFreeF4: 'Basic compression & up to 3-page PDF merge',
            planPassTitle: '7-Day Express Pass',
            planPassDesc: 'One-time pass for tax, visa, or store launches — no auto-renewal.',
            perOnce: '/ 7 days',
            passF4: 'Batch rename, 1:1 padding, watermark, AI cutout & unlimited PDF',
            btnBuyPass7d: 'Get 7-Day Pass ($3.90)',
            trustGuarantee: '✔ Instant Pro Access Upon Payment',
            trustCancel: '✔ Cancel Anytime in 1 Click',
            trustCards: '💳 Visa / Mastercard / Apple Pay / Google Pay',
            linkPrivacy: 'Privacy Policy',
            linkTerms: 'Terms of Service',
            btnZoomToggle: '100% Zoom',
            btnZoomReset: 'Reset Zoom',
            planMonthlyTitle: 'Pro Monthly',
            planMonthlyDesc: 'Ideal for online stores, offices, and regular workflows.',
            planYearlyTitle: 'Pro Yearly',
            planYearlyDesc: 'Best for teams & power users — only $3.25/month.',
            proF1: 'Unlimited images per batch',
            proF2: 'Unlimited daily compressions',
            proF3: 'Up to 100 MB per image',
            proF4: 'All Pro business tools & Developer API Key',
            proF5: 'All upcoming formats included',
            perMonth: '/ month',
            perYear: '/ year',
            btnCurrentPlan: 'Current Plan',
            btnFreeStart: 'Start Using Free',
            btnSubscribeMonthly: 'Subscribe $5.90/mo',
            btnSubscribeYearly: 'Subscribe $39/yr (Best)',
            faqTitle: 'Frequently Asked Questions',
            faqLinksTitle: 'Quick Tools',
            linkHome: 'Pixion Home',
            link500: 'Compress Under 500KB',
            link1mb: 'Compress Under 1MB',
            linkRename: 'Batch Rename & JPG',
            linkHeic: 'iPhone HEIC to JPG / WebP',
            linkPdf: 'Merge Images to PDF',
            faq1Q: 'How do I compress multiple photos under 500KB or 1MB?',
            faq1A: 'Drop your images into Pixion, pick a 1-click preset or set your target KB limit (e.g. 500 or 1000 KB), and Pixion automatically optimizes quality and dimensions to stay strictly under the limit.',
            faq2Q: 'Which formats are supported? Does it support iPhone HEIC & transparency?',
            faq2A: 'Supports iPhone .HEIC/.HEIF, JPG, PNG, WebP, BMP, and GIF. Output as JPG, WebP, transparent PNG, or merged PDF — with optional zero-upload local mode and EXIF GPS stripping.',
            faq3Q: 'Can I cancel my subscription anytime?',
            faq3A: 'Yes! Click your account badge in the top bar anytime to cancel auto-renewal in one click and prevent future charges. All payments are non-refundable, and you will keep Pro access until your current expiration date.',
            tabLogin: 'Log In',
            tabRegister: 'Sign Up Free',
            labelName: 'Display Name (Optional)',
            labelEmail: 'Email Address',
            labelPassword: 'Password (min 6 chars)',
            btnSubmitLogin: 'Log In',
            btnSubmitRegister: 'Create Free Account',
            btnForgotLink: 'Forgot password?',
            btnSendResetCode: 'Send Reset Code',
            labelResetCode: 'Reset Code',
            labelNewPassword: 'New Password (min 6 chars)',
            btnConfirmReset: 'Reset Password',
            btnBackToLogin: 'Back to Log In',
            subModalTitle: 'Upgrade or Manage Subscription',
            demoBanner: 'Demo / Sandbox Mode: Without external checkout URLs configured, subscribing activates Pro immediately for testing. Set CHECKOUT_URL_MONTHLY / CHECKOUT_URL_YEARLY env vars for live Stripe or Lemon Squeezy billing.',
            btnCancelSub: 'Cancel Pro Subscription',
            engineReady: 'Smart Compression Engine Ready',
            statReduction: 'Average File Size Reduction',
            statExact: 'Strict Target KB Accuracy',
            statPurge: 'Auto-Purged Temporary Storage',
            featuresEyebrow: 'WORKFLOW FEATURES',
            pricingEyebrow: 'TRANSPARENT PRICING',
            footerDesc: 'Smart batch image compression built for e-commerce stores, photographers, and modern teams. Exact KB caps with crisp quality.',
            footerProduct: 'Product & Plans',
            footerCopy: '© Pixion — Smart Batch Image Compression',
            footerPrivacy: 'Auto-purged temporary storage · Encrypted HTTPS',
        },
        ja: {
            navCompressor: '圧縮ツール',
            navFeatures: '特徴',
            navPricing: '料金プラン',
            navFaq: 'よくある質問',
            btnLogin: 'ログイン',
            btnSignup: '無料登録',
            btnLogout: 'ログアウト',
            heroBadge: '業界相場の半額・超高速一括画像圧縮',
            heroSub: '大量の画像を指定のKB/MB以下に一括圧縮。向きの自動補正、一括リネーム、ZIPダウンロードまでワンクリック。',
            guideStep1: '画像を選択・ドロップ',
            guideStep2: 'プリセットを選ぶ',
            guideStep3: '圧縮してダウンロード',
            step1Title: '画像を追加（ドラッグ＆ドロップまたはクリック）',
            step2Title: '用途プリセットを選ぶだけで自動最適化',
            btnAddMore: '+ 画像を追加',
            btnClearAll: 'すべてクリア',
            btnNewBatch: '次のバッチを圧縮',
            btnShowMarketing: 'Pro会員向けシンプル表示 · 機能・料金・FAQを表示',
            advancedToggle: '詳細設定（リネーム、KB指定、形式/PDF、切り抜き、透かし、EXIF）',
            advTabSpec: 'サイズ・形式',
            advTabDesign: 'スタンプ・透かし',
            advTabPrivacy: 'AI・プライバシー',
            localModeLabel: 'ゼロアップロード・ローカルモード（端末内処理・身分証や契約書に最適）',
            localModeShort: 'ローカル処理',
            localModeOff: 'クラウド処理',
            localModeOn: 'ローカル処理 ✔',
            dropTitle: 'クリックして画像を選択、またはここにドロップ',
            fileNone: 'JPG / PNG / WebP / iPhone HEIC 対応',
            presetDaily500: '標準圧縮 ≤500KB',
            presetCustom: 'カスタム ⚙',
            presetForm: 'フォーム提出 ≤200KB',
            presetVisa: '証明写真 600×600 (PRO)',
            presetEcommerce: 'EC商品 1:1 (PRO)',
            presetSticker: 'LINE / WhatsAppスタンプ',
            presetSeoWebp: 'Web SEO (WebP)',
            presetMergePdf: 'PDF結合 (無料≤3頁)',
            presetPhoto1mb: '高画質 ≤1MB',
            labelPrefix: 'ファイル名連番プレフィックス (PRO)',
            placeholderPrefix: '例: shop → shop_1.jpg（PRO専用・空欄は元の名前）',
            hintPrefix: '空欄の場合は元のファイル名と変換後の拡張子を保持します',
            labelTarget: '目標サイズ上限 (KB)',
            labelFormat: '出力フォーマット',
            fmtJpg: 'JPG（高互換・透過は白背景）',
            fmtWebp: 'WebP（Web最適化・透過維持）',
            fmtAvif: 'AVIF（次世代超高圧縮）',
            fmtPng: 'PNG（透過維持・減色圧縮）',
            fmtGif: 'GIF（アニメーション圧縮）',
            fmtPdf: 'PDF（1つのPDFに結合・無料≤3ページ）',
            removeBgLabel: 'AI自動背景切り抜き（透過または白背景）',
            stickerOutlineLabel: 'スタンプ用白いフチ取りを追加（透過画像に最適）',
            labelStickerCaption: 'スタンプ文字（任意）',
            placeholderStickerCaption: '例: OK! / 了解！',
            linkSticker: 'スタンプ画像作成',
            linkCompressPdf: 'PDFファイル圧縮',
            btnGoogleLogin: 'Googleで続ける',
            orDivider: 'または',
            labelGeometry: 'サイズ・トリミング',
            geoOriginal: '元の縦横比を維持',
            geoMax1600: '長辺 ≤ 1600 px',
            geoMax1200: '長辺 ≤ 1200 px',
            geoSq1000: '1:1 正方形 白余白 (1000×1000) [PRO]',
            geoSq600: '1:1 証明写真 (600×600) [PRO]',
            geoSq512: '1:1 スタンプ規格 (512×512) [PRO]',
            geoCrop1x1: '1:1 中央切り抜き (1000×1000)',
            geoCrop4x5: '4:5 Instagram投稿 (1080×1350)',
            geoCrop9x16: '9:16 ストーリーズ (1080×1920)',
            geoCrop16x9: '16:9 バナー (1600×900)',
            labelWatermarkText: 'テキスト透かし (PRO)',
            placeholderWatermark: '例: @MyShop（PRO専用・空欄はなし）',
            labelWatermarkPos: '透かし位置とロゴ (PRO)',
            wmBottomRight: '右下',
            wmBottomLeft: '左下',
            wmCenter: '中央',
            wmTile: '全面タイル配置',
            btnWmLogo: 'ロゴ (PRO)',
            btnWmLogoClear: 'ロゴ削除',
            stripExifLabel: 'GPS位置情報・撮影日時・カメラEXIFを自動削除',
            stripExifBadge: 'EXIFプライバシー保護 ON',
            stripExifOffBadge: 'EXIFを保持',
            btnStartEmpty: '上で画像を選択してください',
            btnStart: '一括圧縮を開始',
            btnRecompress: '選択画像を再圧縮',
            btnRetryUnmet: '未達・失敗のみ再圧縮',
            btnProcessing: '圧縮中...',
            btnZip: 'まとめてZIPダウンロード',
            btnZipPacking: 'ZIP作成中...',
            btnDownloadPdf: '結合PDFをダウンロード',
            btnPdfPacking: 'PDF作成中...',
            btnDownloadOne: '保存',
            btnCompare: '画質比較',
            btnPreviewSetting: 'プレビュー',
            btnClearSavedInputs: '保存済み文字をクリア',
            compareTitle: '圧縮前後の画質比較',
            compareBefore: '圧縮前',
            compareAfter: '圧縮後',
            btnZoomToggle: '100% 拡大',
            btnZoomReset: 'リセット',
            statusOk: '✔ 完了',
            statusFail: '❌ 失敗',
            metBadge: '✓ 目標内',
            unmetBadge: '⚠ 上限超過（最小画質到達）',
            upgradeLink: 'Proへアップグレード (50% OFF)',
            managePlanLink: 'プラン管理',
            featuresTitle: 'Pixion が選ばれる理由',
            featuresSub: 'EC出品者、フォトグラファー、事務作業向けに設計された高精度圧縮ツール。',
            f1Title: '正確なKB上限制御',
            f1Desc: '二分探索で指定KB以下に収まる最高画質を自動計算します。',
            f2Title: '一括リネーム＆ZIP',
            f2Desc: '連番リネームとZIP一括保存で作業時間を大幅に短縮。',
            f3Title: 'HEIC・WebP・透過PNG',
            f3Desc: 'iPhoneのHEIC写真を直接変換し、透過背景もそのまま維持。',
            f4Title: 'EXIF GPS削除＆自動消去',
            f4Desc: '位置情報を自動削除し、サーバーの一時ファイルも期限後に完全消去。',
            modesTitle: '2つの処理モードの使い分け',
            modeLocalTitle: 'ゼロアップロード・ローカルモード',
            modeLocalDesc: 'JPG / WebP / PNG の圧縮をブラウザ内で完結し、画像をサーバーへ一切送信しません。身分証・パスポート・契約書に最適です。',
            modeCloudTitle: 'Pixion クラウドエンジン',
            modeCloudDesc: '元画像はメモリ上のみで処理してGPS情報を即削除し、出力も期限後に完全消去します。HEIC・PDF結合/圧縮・AVIF・GIF・スタンプ・AI切り抜きに対応。',
            pricingTitle: 'シンプルな料金 — 相場の半額',
            pricingSub: '一般的なツールは月額$11.90。Pixionなら半額でProの全機能が使えます。',
            ribbonBest: '一番人気 · 50% OFF',
            ribbonHalf: '半額割引',
            ribbonPass: '買い切り',
            planFreeTitle: 'フリープラン',
            planFreeDesc: '少量の画像をたまに圧縮したい方に。',
            planFreeF1: '1回最大3枚まで',
            planFreeF2: '1日10枚まで',
            planFreeF3: '1枚最大5 MB',
            planFreeF4: '基本圧縮＆最大3ページPDF結合',
            planPassTitle: '7日間エクスプレスパス',
            planPassDesc: '確定申告・ビザ申請・一時的な作業に最適な買い切りパス。',
            perOnce: '/ 7日間',
            passF4: '連番リネーム・1:1白余白・透かし・AI切り抜き＆無制限PDF',
            btnBuyPass7d: '$3.90で7日間パスを購入',
            planMonthlyTitle: 'Pro 月額プラン',
            planMonthlyDesc: 'EC運営や日常の業務利用に最適。',
            planYearlyTitle: 'Pro 年額プラン',
            planYearlyDesc: 'チームやヘビーユーザーに最適（月額換算$3.25）。',
            proF1: '1回のアップロード枚数無制限',
            proF2: '1日の圧縮回数無制限',
            proF3: '1枚最大100 MBまで対応',
            proF4: '全Proビジネス機能＆API Key利用可',
            proF5: '今後の新機能もすべて利用可能',
            perMonth: '/ 月',
            perYear: '/ 年',
            btnCurrentPlan: '利用中のプラン',
            btnFreeStart: '無料で始める',
            btnSubscribeMonthly: '月額 $5.90 で登録',
            btnSubscribeYearly: '年額 $39 で登録（お得）',
            trustGuarantee: '✔ お支払い後すぐにPro機能を利用可能',
            trustCancel: '✔ いつでもワンクリック解約',
            trustCards: '💳 Visa / Mastercard / Apple Pay / Google Pay',
            faqTitle: 'よくある質問',
            faqLinksTitle: 'クイックツール',
            linkHome: 'Pixion ホーム',
            link500: '500KB以下に圧縮',
            link1mb: '1MB以下に圧縮',
            linkRename: '一括リネーム＆JPG変換',
            linkHeic: 'iPhone HEIC変換',
            linkPdf: '画像をPDFに結合',
            linkPrivacy: 'プライバシーポリシー',
            linkTerms: '利用規約',
            faq1Q: '複数の写真を500KBや1MB以下に一括圧縮できますか？',
            faq1A: 'はい。画像をドロップしてプリセットや目標KBを選ぶだけで、自動的に画質とサイズを最適化します。',
            faq2Q: 'iPhoneのHEICや透過PNGに対応していますか？',
            faq2A: 'HEIC/HEIF、JPG、PNG、WebPなどに対応し、ローカル処理モードやPDF結合も利用できます。',
            faq3Q: 'いつでも解約できますか？',
            faq3A: 'はい、画面右上のアカウントバッジからいつでもワンクリックで自動更新を解約できます。お支払い済みの料金は返金不可となりますが、解約後も現在の有効期限まではPro機能をご利用いただけます。',
            tabLogin: 'ログイン',
            tabRegister: '無料登録',
            labelName: '表示名（任意）',
            labelEmail: 'メールアドレス',
            labelPassword: 'パスワード（6文字以上）',
            btnSubmitLogin: 'ログイン',
            btnSubmitRegister: '無料アカウント作成',
            btnForgotLink: 'パスワードをお忘れですか？',
            btnSendResetCode: '再設定コードを送信',
            labelResetCode: '確認コード',
            labelNewPassword: '新しいパスワード（6文字以上）',
            btnConfirmReset: 'パスワードを更新',
            btnBackToLogin: 'ログインに戻る',
            subModalTitle: 'プランの管理・アップグレード',
            demoBanner: 'デモモード：決済URL未設定のため、クリックすると即座にPro権限がテスト有効化されます。',
            btnCancelSub: 'Proプランを解約する',
            engineReady: '圧縮エンジン待機中',
            statReduction: '平均ファイル削減率',
            statExact: '目標KB達成率',
            statPurge: '一時ファイル自動消去',
            featuresEyebrow: 'WORKFLOW FEATURES',
            pricingEyebrow: 'TRANSPARENT PRICING',
            footerDesc: 'EC事業者・写真家・チーム向けのスマート一括画像圧縮プラットフォーム。',
            footerProduct: '製品・プラン',
            footerCopy: '© Pixion — Smart Batch Image Compression',
            footerPrivacy: '一時データ自動削除 · HTTPS暗号化通信',
        },
        es: {
            navCompressor: 'Compresor',
            navFeatures: 'Funciones',
            navPricing: 'Precios',
            navFaq: 'FAQ',
            btnLogin: 'Iniciar sesión',
            btnSignup: 'Registrarse gratis',
            btnLogout: 'Salir',
            heroBadge: '50% menos que el mercado · Compresión por lotes ultrarrápida',
            heroSub: 'Comprime decenas de imágenes bajo tu límite exacto de KB/MB. Corrige orientación, renombra en lote y descarga en ZIP.',
            guideStep1: 'Sube tus fotos',
            guideStep2: 'Elige un ajuste',
            guideStep3: 'Comprime y descarga',
            step1Title: 'Añadir imágenes (Arrastra o haz clic)',
            step2Title: 'Elige un ajuste predefinido — nosotros hacemos el resto',
            btnAddMore: '+ Añadir más',
            btnClearAll: 'Vaciar todo',
            btnNewBatch: 'Comprimir otro lote',
            btnShowMarketing: 'Vista simplificada Pro · Ver funciones, precios y FAQ',
            advancedToggle: 'Opciones avanzadas (Renombrar, KB, Formato/PDF, Recorte, Marca de agua, EXIF)',
            advTabSpec: 'Tamaño y formato',
            advTabDesign: 'Sticker / Marca',
            advTabPrivacy: 'IA y privacidad',
            localModeLabel: 'Modo local sin subida (Tus archivos nunca salen de tu dispositivo)',
            localModeShort: 'Modo local',
            localModeOff: 'Motor en la nube',
            localModeOn: 'Modo local ✔',
            dropTitle: 'Haz clic para elegir imágenes o arrástralas aquí',
            fileNone: 'Soporta JPG / PNG / WebP / iPhone HEIC',
            presetDaily500: 'Uso diario ≤500KB',
            presetCustom: 'Personalizado ⚙',
            presetForm: 'Formularios ≤200KB',
            presetVisa: 'Pasaporte 600×600 (PRO)',
            presetEcommerce: 'Tienda 1:1 (PRO)',
            presetSticker: 'Sticker WhatsApp / Signal',
            presetSeoWebp: 'Web SEO (WebP)',
            presetMergePdf: 'Unir PDF (Gratis ≤3p)',
            presetPhoto1mb: 'Foto HD ≤1MB',
            labelPrefix: 'Prefijo de archivo secuencial (PRO)',
            placeholderPrefix: 'ej. tienda → tienda_1.jpg (Solo PRO)',
            hintPrefix: 'Déjalo vacío para conservar los nombres originales',
            labelTarget: 'Límite de tamaño (KB)',
            labelFormat: 'Formato de salida',
            fmtJpg: 'JPG (Universal · Fondo blanco)',
            fmtWebp: 'WebP (Más ligero · Mantiene transparencia)',
            fmtAvif: 'AVIF (Compresión ultracompacta)',
            fmtPng: 'PNG (Transparente · Comprimido)',
            fmtGif: 'GIF (Compresión de animación)',
            fmtPdf: 'PDF (Unir en un solo PDF · Gratis ≤3 págs.)',
            removeBgLabel: 'Quitar fondo con IA (Fondo transparente o blanco)',
            stickerOutlineLabel: 'Añadir borde blanco de sticker (ideal para fondo transparente)',
            labelStickerCaption: 'Texto grande de sticker (Opcional)',
            placeholderStickerCaption: 'ej. ¡OK! / Gracias',
            linkSticker: 'Creador de Stickers',
            linkCompressPdf: 'Comprimir archivo PDF',
            btnGoogleLogin: 'Continuar con Google',
            orDivider: 'o',
            labelGeometry: 'Dimensiones y recorte',
            geoOriginal: 'Mantener proporción original',
            geoMax1600: 'Lado máximo ≤ 1600 px',
            geoMax1200: 'Lado máximo ≤ 1200 px',
            geoSq1000: '1:1 Cuadrado relleno (1000×1000) [PRO]',
            geoSq600: '1:1 Foto carnet (600×600) [PRO]',
            geoSq512: '1:1 Sticker WhatsApp / Signal (512×512) [PRO]',
            geoCrop1x1: '1:1 Recorte cuadrado (1000×1000)',
            geoCrop4x5: '4:5 Recorte IG (1080×1350)',
            geoCrop9x16: '9:16 Recorte Story (1080×1920)',
            geoCrop16x9: '16:9 Recorte Banner (1600×900)',
            labelWatermarkText: 'Marca de agua de texto (PRO)',
            placeholderWatermark: 'ej. @MiTienda (Solo PRO)',
            labelWatermarkPos: 'Posición y Logo (PRO)',
            wmBottomRight: 'Abajo derecha',
            wmBottomLeft: 'Abajo izquierda',
            wmCenter: 'Centro',
            wmTile: 'Mosaico antirrobo',
            btnWmLogo: 'Logo (PRO)',
            btnWmLogoClear: 'Quitar Logo',
            stripExifLabel: 'Eliminar ubicación GPS y metadatos EXIF automáticamente',
            stripExifBadge: 'Privacidad EXIF activada',
            stripExifOffBadge: 'Mantener EXIF',
            btnStartEmpty: 'Selecciona imágenes arriba',
            btnStart: 'Iniciar compresión',
            btnRecompress: 'Recomprimir lote',
            btnRetryUnmet: 'Reintentar pendientes/fallos',
            btnProcessing: 'Comprimiendo...',
            btnZip: 'Descargar todo (ZIP)',
            btnZipPacking: 'Creando ZIP...',
            btnDownloadPdf: 'Descargar PDF unido',
            btnPdfPacking: 'Creando PDF...',
            btnDownloadOne: 'Descargar',
            btnCompare: 'Comparar',
            btnPreviewSetting: 'Vista previa',
            btnClearSavedInputs: 'Borrar textos guardados',
            compareTitle: 'Comparación Antes / Después',
            compareBefore: 'Antes',
            compareAfter: 'Después',
            btnZoomToggle: 'Zoom 100%',
            btnZoomReset: 'Restablecer',
            statusOk: '✔ Listo',
            statusFail: '❌ Error',
            metBadge: '✓ Bajo límite',
            unmetBadge: '⚠ Sobre límite (Calidad mínima)',
            upgradeLink: 'Pasar a Pro (50% OFF)',
            managePlanLink: 'Gestionar plan',
            featuresTitle: '¿Por qué elegir Pixion?',
            featuresSub: 'Diseñado para tiendas online, fotógrafos y equipos que necesitan límites exactos de peso.',
            f1Title: 'Control exacto de KB',
            f1Desc: 'Búsqueda binaria para lograr la máxima calidad bajo tu límite de KB.',
            f2Title: 'Renombrado y ZIP',
            f2Desc: 'Añade prefijos secuenciales y descarga todo el lote en un clic.',
            f3Title: 'HEIC, WebP y PNG',
            f3Desc: 'Convierte fotos HEIC de iPhone y conserva la transparencia.',
            f4Title: 'Privacidad EXIF GPS',
            f4Desc: 'Elimina coordenadas GPS y borra archivos temporales automáticamente.',
            modesTitle: '¿Qué modo debo elegir?',
            modeLocalTitle: 'Modo local sin subida',
            modeLocalDesc: 'Procesa JPG / WebP / PNG 100% en tu navegador sin enviar archivos a ningún servidor. Ideal para DNI, pasaportes y contratos.',
            modeCloudTitle: 'Motor en la nube Pixion',
            modeCloudDesc: 'Procesa en memoria RAM eliminando GPS al instante y borra archivos temporales automáticamente. Necesario para HEIC, PDF, AVIF, GIF, Stickers y recorte IA.',
            pricingTitle: 'Precios simples — 50% bajo el mercado',
            pricingSub: 'Otros cobran $11.90/mes. En Pixion obtienes Pro completo a mitad de precio.',
            ribbonBest: 'MEJOR VALOR · 50% OFF',
            ribbonHalf: '50% OFF',
            ribbonPass: 'SIN SUSCRIPCIÓN',
            planFreeTitle: 'Plan Gratis',
            planFreeDesc: 'Ideal para compresiones ocasionales.',
            planFreeF1: 'Hasta 3 imágenes por lote',
            planFreeF2: '10 imágenes al día',
            planFreeF3: 'Hasta 5 MB por imagen',
            planFreeF4: 'Compresión básica y PDF hasta 3 páginas',
            planPassTitle: 'Pase Exprés 7 Días',
            planPassDesc: 'Pago único sin renovación automática para trámites o proyectos puntuales.',
            perOnce: '/ 7 días',
            passF4: 'Renombrado, relleno 1:1, marca de agua, recorte IA y PDF ilimitado',
            btnBuyPass7d: 'Comprar Pase 7 días ($3.90)',
            planMonthlyTitle: 'Pro Mensual',
            planMonthlyDesc: 'Ideal para tiendas y trabajo diario.',
            planYearlyTitle: 'Pro Anual',
            planYearlyDesc: 'La mejor opción para equipos ($3.25/mes).',
            proF1: 'Imágenes ilimitadas por lote',
            proF2: 'Compresiones diarias ilimitadas',
            proF3: 'Hasta 100 MB por imagen',
            proF4: 'Herramientas Pro completas y API Key',
            proF5: 'Todas las futuras funciones incluidas',
            perMonth: '/ mes',
            perYear: '/ año',
            btnCurrentPlan: 'Plan actual',
            btnFreeStart: 'Empezar gratis',
            btnSubscribeMonthly: 'Suscribirse $5.90/mes',
            btnSubscribeYearly: 'Suscribirse $39/año',
            trustGuarantee: '✔ Acceso Pro inmediato tras el pago',
            trustCancel: '✔ Cancela en 1 clic',
            trustCards: '💳 Visa / Mastercard / Apple Pay / Google Pay',
            faqTitle: 'Preguntas frecuentes',
            faqLinksTitle: 'Herramientas rápidas',
            linkHome: 'Inicio Pixion',
            link500: 'Comprimir bajo 500KB',
            link1mb: 'Comprimir bajo 1MB',
            linkRename: 'Renombrar a JPG',
            linkHeic: 'HEIC de iPhone a JPG',
            linkPdf: 'Unir imágenes en PDF',
            linkPrivacy: 'Política de privacidad',
            linkTerms: 'Términos de servicio',
            faq1Q: '¿Cómo comprimo varias fotos por debajo de 500KB o 1MB?',
            faq1A: 'Sube tus imágenes, elige un ajuste o escribe tu límite en KB y Pixion optimizará la calidad automáticamente.',
            faq2Q: '¿Soporta HEIC de iPhone y transparencias?',
            faq2A: 'Sí, soporta HEIC, JPG, PNG, WebP y salida en PDF unido o modo local sin subida.',
            faq3Q: '¿Puedo cancelar en cualquier momento?',
            faq3A: 'Sí, desde tu insignia de cuenta en la barra superior puedes cancelar la renovación automática en un clic para evitar futuros cobros. Los pagos no son reembolsables y conservarás el acceso Pro hasta tu fecha de vencimiento actual.',
            tabLogin: 'Iniciar sesión',
            tabRegister: 'Registrarse',
            labelName: 'Nombre (Opcional)',
            labelEmail: 'Correo electrónico',
            labelPassword: 'Contraseña (mín. 6 caracteres)',
            btnSubmitLogin: 'Entrar',
            btnSubmitRegister: 'Crear cuenta gratis',
            btnForgotLink: '¿Olvidaste tu contraseña?',
            btnSendResetCode: 'Enviar código',
            labelResetCode: 'Código de recuperación',
            labelNewPassword: 'Nueva contraseña (mín. 6 caracteres)',
            btnConfirmReset: 'Restablecer contraseña',
            btnBackToLogin: 'Volver al inicio de sesión',
            subModalTitle: 'Mejorar o gestionar tu plan',
            demoBanner: 'Modo Demo: sin enlaces de pago configurados, suscribirse activa Pro al instante para pruebas.',
            btnCancelSub: 'Cancelar suscripción Pro',
            engineReady: 'Motor de compresión listo',
            statReduction: 'Reducción media de peso',
            statExact: 'Precisión en límite KB',
            statPurge: 'Borrado automático temporal',
            featuresEyebrow: 'WORKFLOW FEATURES',
            pricingEyebrow: 'TRANSPARENT PRICING',
            footerDesc: 'Compresión inteligente de imágenes por lotes para tiendas y equipos modernos.',
            footerProduct: 'Producto y planes',
            footerCopy: '© Pixion — Compresión Inteligente de Imágenes',
            footerPrivacy: 'Almacenamiento temporal autoeliminado · HTTPS',
        }
    };

    const SUPPORTED_LANGS = ['zh', 'en', 'ja', 'es'];

    function detectInitialLanguage() {
        const urlLang = new URLSearchParams(window.location.search).get('lang');
        if (SUPPORTED_LANGS.includes(urlLang)) return urlLang;
        const saved = localStorage.getItem('pixion_lang');
        if (SUPPORTED_LANGS.includes(saved)) return saved;
        const navLang = (navigator.language || navigator.userLanguage || 'en').toLowerCase();
        if (navLang.startsWith('zh')) return 'zh';
        if (navLang.startsWith('ja')) return 'ja';
        if (navLang.startsWith('es')) return 'es';
        return 'en';
    }

    let currentLang = detectInitialLanguage();

    const IMAGE_EXT_REGEX = /\.(jpe?g|png|webp|bmp|gif|tiff?|avif|heic|heif|pdf)$/i;
    const HEIC_EXT_REGEX = /\.(heic|heif|pdf)$/i;
    const CLOUD_ONLY_EXT_REGEX = /\.(heic|heif|pdf)$/i;

    const PLATFORM_PRESETS = {
        daily_500: { size: 500, format: 'jpg', geometry: 'original' },
        form: { size: 200, format: 'jpg', geometry: 'max1200' },
        photo_1mb: { size: 1000, format: 'jpg', geometry: 'max1600' },
        ecommerce: { size: 500, format: 'jpg', geometry: 'sq1000', stickerOutline: false, requiresPro: true },
        sticker: { size: 100, format: 'webp', geometry: 'crop_1x1', stickerOutline: false },
        visa: { size: 240, format: 'jpg', geometry: 'sq600', stickerOutline: false, requiresPro: true },
        seo_webp: { size: 300, format: 'webp', geometry: 'max1600' },
        merge_pdf: { size: 300, format: 'pdf', geometry: 'max1600' },
        custom: null
    };

    const GEOMETRY_MAP = {
        original: { maxDimension: '', squarePad: false, aspectCrop: '' },
        max1600: { maxDimension: '1600', squarePad: false, aspectCrop: '' },
        max1200: { maxDimension: '1200', squarePad: false, aspectCrop: '' },
        sq1000: { maxDimension: '1000', squarePad: true, aspectCrop: '' },
        sq600: { maxDimension: '600', squarePad: true, aspectCrop: '' },
        sq512: { maxDimension: '512', squarePad: true, aspectCrop: '' },
        crop_1x1: { maxDimension: '1000', squarePad: false, aspectCrop: '1:1' },
        crop_4x5: { maxDimension: '', squarePad: false, aspectCrop: '4:5' },
        crop_9x16: { maxDimension: '', squarePad: false, aspectCrop: '9:16' },
        crop_16x9: { maxDimension: '', squarePad: false, aspectCrop: '16:9' }
    };

    const ASPECT_CROP_DIMS = {
        '1:1': [1000, 1000],
        '4:5': [1080, 1350],
        '9:16': [1080, 1920],
        '16:9': [1600, 900]
    };

    let selectedFiles = [];
    let queueObjectUrls = [];
    let resultObjectUrls = [];
    let localOutputs = [];
    let processedFilenames = [];
    let retryableIndices = [];
    let currentBatchId = '';
    let currentPdfUrl = '';
    let isProcessing = false;
    let totalOrigKb = 0;
    let totalNewKb = 0;
    let lastFailedCount = 0;
    let lastUnmetCount = 0;
    let watermarkLogoFile = null;

    let accountState = {
        authenticated: false,
        user: null,
        limits: { max_upload_mb: 5, max_batch_files: 3, max_pdf_merge_pages: 3, daily_limit: 10, daily_used: 0, daily_remaining: 10 },
        billing: { demo_mode: true, monthly_checkout_url: '', yearly_checkout_url: '' }
    };

    // DOM refs
    const heroHeadingEl = document.querySelector('.hero h1');
    const originalZhHeading = heroHeadingEl ? heroHeadingEl.textContent : 'Pixion 批次圖片壓縮中心';
    const langSelect = document.getElementById('lang-select');
    const localModeCheckbox = document.getElementById('local-mode-checkbox');
    const localModeBar = document.querySelector('.local-mode-bar');
    const localModeBadge = document.getElementById('local-mode-badge');
    const dropZone = document.getElementById('drop-zone');
    const fileInput = document.getElementById('file-input');
    const fileCount = document.getElementById('file-count');
    const inlineNotice = document.getElementById('inline-notice');
    const fileQueuePanel = document.getElementById('file-queue-panel');
    const fileQueueSummary = document.getElementById('file-queue-summary');
    const fileQueueGrid = document.getElementById('file-queue-grid');
    const addMoreBtn = document.getElementById('add-more-btn');
    const clearFilesBtn = document.getElementById('clear-files-btn');

    const advancedDrawer = document.getElementById('advanced-drawer');
    const liveSummaryPill = document.getElementById('live-summary-pill');
    const prefixInput = document.getElementById('filename-prefix');
    const targetSizeInput = document.getElementById('target-size-kb');
    const outputFormatSelect = document.getElementById('output-format');
    const geometrySelect = document.getElementById('geometry-preset');
    const watermarkTextInput = document.getElementById('watermark-text');
    const watermarkPosSelect = document.getElementById('watermark-pos');
    const watermarkLogoBtn = document.getElementById('watermark-logo-btn');
    const watermarkLogoLabel = document.getElementById('watermark-logo-label');
    const watermarkLogoInput = document.getElementById('watermark-logo-input');
    const stripExifCheckbox = document.getElementById('strip-exif-checkbox');
    const removeBgCheckbox = document.getElementById('remove-bg-checkbox');
    const stickerOutlineCheckbox = document.getElementById('sticker-outline-checkbox');
    const stickerCaptionInput = document.getElementById('sticker-caption');
    const googleLoginBtn = document.getElementById('google-login-btn');
    const stripExifBadge = document.querySelector('.privacy-badge');
    const platformPills = document.querySelectorAll('.platform-pill');

    const submitBtn = document.getElementById('submit-btn');
    const progressContainer = document.getElementById('progress-container');
    const progressFill = document.getElementById('progress-fill');
    const progressText = document.getElementById('progress-text');
    const actionsHeader = document.getElementById('actions-header');
    const summaryTitle = document.getElementById('summary-title');
    const completionSub = document.getElementById('completion-sub');
    const newBatchBtn = document.getElementById('new-batch-btn');
    const downloadPdfBtn = document.getElementById('download-pdf-btn');
    const downloadZipBtn = document.getElementById('download-zip-btn');
    const resultList = document.getElementById('result-list');
    const quotaText = document.getElementById('quota-text');
    const quotaUpgradeBtn = document.getElementById('quota-upgrade-btn');

    const navGuestActions = document.getElementById('nav-guest-actions');
    const navUserActions = document.getElementById('nav-user-actions');
    const userBadgeBtn = document.getElementById('user-badge-btn');
    const userDisplayName = document.getElementById('user-display-name');
    const userPlanPill = document.getElementById('user-plan-pill');
    const logoutBtn = document.getElementById('logout-btn');

    const authModal = document.getElementById('auth-modal');
    const authForm = document.getElementById('auth-form');
    const forgotForm = document.getElementById('forgot-form');
    const authNameGroup = document.getElementById('auth-name-group');
    const authNameInput = document.getElementById('auth-name');
    const authEmailInput = document.getElementById('auth-email');
    const authPasswordInput = document.getElementById('auth-password');
    const authError = document.getElementById('auth-error');
    const authSubmitBtn = document.getElementById('auth-submit-btn');
    const tabLoginBtn = document.getElementById('tab-login');
    const tabRegisterBtn = document.getElementById('tab-register');
    const openForgotBtn = document.getElementById('open-forgot-btn');
    const backToLoginBtn = document.getElementById('back-to-login-btn');
    const forgotEmailInput = document.getElementById('forgot-email');
    const forgotError = document.getElementById('forgot-error');
    const forgotInfo = document.getElementById('forgot-info');
    const resetTokenInput = document.getElementById('reset-token');
    const resetNewPasswordInput = document.getElementById('reset-new-password');
    const resetConfirmBtn = document.getElementById('reset-confirm-btn');

    const subModal = document.getElementById('sub-modal');
    const subCurrentStatus = document.getElementById('sub-current-status');
    const subDemoBanner = document.getElementById('sub-demo-banner');
    const subCancelBtn = document.getElementById('sub-cancel-btn');
    const subError = document.getElementById('sub-error');

    const compareModal = document.getElementById('compare-modal');
    const compareModalClose = document.getElementById('compare-modal-close');
    const compareTitle = document.getElementById('compare-title');
    const compareStats = document.getElementById('compare-stats');
    const compareStage = document.getElementById('compare-stage');
    const compareBeforeImg = document.getElementById('compare-before-img');
    const compareAfterImg = document.getElementById('compare-after-img');
    const compareBeforeWrap = document.getElementById('compare-before-wrap');
    const compareDivider = document.getElementById('compare-divider');
    const compareRange = document.getElementById('compare-range');
    const compareZoomBtn = document.getElementById('compare-zoom-btn');

    const btnPlanPass7d = document.getElementById('btn-plan-pass7d');
    const btnPlanMonthly = document.getElementById('btn-plan-monthly');
    const btnPlanYearly = document.getElementById('btn-plan-yearly');
    const btnPlanFree = document.getElementById('btn-plan-free');

    const proShowMarketingBtn = document.getElementById('pro-show-marketing-btn');
    let forceShowMarketing = false;
    let authMode = 'login';

    function isUserPro() {
        return Boolean(accountState.user && accountState.user.is_pro);
    }

    function t(key) {
        return (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || I18N.zh[key] || key;
    }

    function generateBatchId() {
        if (window.crypto && typeof window.crypto.randomUUID === 'function') {
            return window.crypto.randomUUID();
        }
        return `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
    }

    function formatSize(kb) {
        if (kb >= 1024) return `${(kb / 1024).toFixed(2)} MB`;
        return `${kb.toFixed(1)} KB`;
    }

    function getTargetSizeKb() {
        const parsed = parseInt(targetSizeInput.value, 10);
        if (Number.isNaN(parsed)) return 500;
        return Math.min(10240, Math.max(50, parsed));
    }

    function isImageFile(file) {
        if (file.type && (file.type.startsWith('image/') || file.type === 'application/pdf')) return true;
        return IMAGE_EXT_REGEX.test(file.name || '');
    }

    function showInlineNotice(message, showUpgrade = false) {
        if (!inlineNotice) return;
        if (!message) {
            inlineNotice.classList.add('hidden');
            inlineNotice.replaceChildren();
            return;
        }
        inlineNotice.replaceChildren();

        const msgSpan = document.createElement('span');
        msgSpan.textContent = message;
        inlineNotice.appendChild(msgSpan);

        if (showUpgrade && !isUserPro()) {
            const actionBtn = document.createElement('button');
            actionBtn.type = 'button';
            actionBtn.className = 'notice-action';
            actionBtn.textContent = t('upgradeLink');
            actionBtn.addEventListener('click', openSubModal);
            inlineNotice.appendChild(actionBtn);
        }

        inlineNotice.classList.remove('hidden');
    }

    function revokeQueueObjectUrls() {
        queueObjectUrls.forEach((url) => {
            try { URL.revokeObjectURL(url); } catch (_) {}
        });
        queueObjectUrls = [];
    }

    function revokeResultObjectUrls() {
        resultObjectUrls.forEach((url) => {
            try { URL.revokeObjectURL(url); } catch (_) {}
        });
        resultObjectUrls = [];
        localOutputs = [];
    }

    function moveQueuedFile(fromIdx, toIdx) {
        if (isProcessing) return;
        if (toIdx < 0 || toIdx >= selectedFiles.length) return;
        const [moved] = selectedFiles.splice(fromIdx, 1);
        selectedFiles.splice(toIdx, 0, moved);
        renderFileQueue();
    }

    function renderFileQueue() {
        revokeQueueObjectUrls();
        if (!fileQueuePanel || !fileQueueGrid || !fileQueueSummary) return;

        if (selectedFiles.length === 0) {
            fileQueuePanel.classList.add('hidden');
            fileQueueGrid.replaceChildren();
            return;
        }

        const totalKb = selectedFiles.reduce((acc, f) => acc + (f.size || 0) / 1024, 0);
        fileQueueSummary.textContent = currentLang === 'en'
            ? `${selectedFiles.length} image(s) queued (${formatSize(totalKb)})`
            : `已加入 ${selectedFiles.length} 張圖片（共 ${formatSize(totalKb)}）`;

        const frag = document.createDocumentFragment();
        selectedFiles.forEach((file, idx) => {
            const item = document.createElement('div');
            item.className = 'queue-item';

            const extMatch = (file.name || '').match(/\.([a-z0-9]+)$/i);
            const extLabel = extMatch ? extMatch[1].toUpperCase().slice(0, 4) : 'IMG';

            const createFallback = () => {
                const fb = document.createElement('div');
                fb.className = 'queue-thumb-fallback';
                fb.textContent = extLabel;
                return fb;
            };

            if (!HEIC_EXT_REGEX.test(file.name || '') && window.URL && typeof URL.createObjectURL === 'function') {
                const objUrl = URL.createObjectURL(file);
                queueObjectUrls.push(objUrl);
                const img = document.createElement('img');
                img.className = 'queue-thumb';
                img.src = objUrl;
                img.alt = file.name;
                img.addEventListener('error', () => img.replaceWith(createFallback()));
                item.appendChild(img);
            } else {
                item.appendChild(createFallback());
            }

            const meta = document.createElement('div');
            meta.className = 'queue-meta';
            const nameSpan = document.createElement('span');
            nameSpan.className = 'queue-name';
            nameSpan.textContent = `#${idx + 1} ${file.name}`;
            nameSpan.title = file.name;
            const sizeSpan = document.createElement('span');
            sizeSpan.className = 'queue-size';
            sizeSpan.textContent = formatSize((file.size || 0) / 1024);
            meta.appendChild(nameSpan);
            meta.appendChild(sizeSpan);

            if (selectedFiles.length > 1) {
                const moveUpBtn = document.createElement('button');
                moveUpBtn.type = 'button';
                moveUpBtn.className = 'queue-remove-btn';
                moveUpBtn.textContent = '↑';
                moveUpBtn.disabled = idx === 0;
                moveUpBtn.title = currentLang === 'en' ? 'Move up' : '上移';
                moveUpBtn.addEventListener('click', () => moveQueuedFile(idx, idx - 1));

                const moveDownBtn = document.createElement('button');
                moveDownBtn.type = 'button';
                moveDownBtn.className = 'queue-remove-btn';
                moveDownBtn.textContent = '↓';
                moveDownBtn.disabled = idx === selectedFiles.length - 1;
                moveDownBtn.title = currentLang === 'en' ? 'Move down' : '下移';
                moveDownBtn.addEventListener('click', () => moveQueuedFile(idx, idx + 1));

                item.appendChild(moveUpBtn);
                item.appendChild(moveDownBtn);
            }

            const removeBtn = document.createElement('button');
            removeBtn.type = 'button';
            removeBtn.className = 'queue-remove-btn';
            removeBtn.textContent = '×';
            removeBtn.title = currentLang === 'en' ? 'Remove' : '移除';
            removeBtn.setAttribute('aria-label', removeBtn.title);
            removeBtn.addEventListener('click', () => removeQueuedFile(idx));

            item.appendChild(meta);
            item.appendChild(removeBtn);
            frag.appendChild(item);
        });

        fileQueueGrid.replaceChildren(frag);
        fileQueuePanel.classList.remove('hidden');
    }

    function removeQueuedFile(index) {
        if (isProcessing) return;
        selectedFiles.splice(index, 1);
        if (selectedFiles.length === 0) showInlineNotice('');
        renderFileCount();
        renderFileQueue();
        updateSubmitButtonState();
    }

    function clearQueuedFiles() {
        if (isProcessing) return;
        selectedFiles = [];
        fileInput.value = '';
        showInlineNotice('');
        renderFileCount();
        renderFileQueue();
        updateSubmitButtonState();
    }

    function updateSubmitButtonState() {
        if (!submitBtn) return;
        if (isProcessing) {
            submitBtn.disabled = true;
            submitBtn.textContent = t('btnProcessing');
            return;
        }
        if (selectedFiles.length === 0) {
            submitBtn.disabled = true;
            submitBtn.textContent = t('btnStartEmpty');
            return;
        }
        submitBtn.disabled = false;
        const n = selectedFiles.length;
        const isPdf = outputFormatSelect.value === 'pdf';
        if (currentLang === 'en') {
            if (isPdf) {
                submitBtn.textContent = `Compress & Merge ${n} Image(s) into PDF`;
            } else {
                submitBtn.textContent = processedFilenames.length > 0
                    ? `Re-compress ${n} Image(s)`
                    : `Compress ${n} Image(s)`;
            }
        } else {
            if (isPdf) {
                submitBtn.textContent = `壓縮並合併這 ${n} 張圖片成 PDF`;
            } else {
                submitBtn.textContent = processedFilenames.length > 0
                    ? `重新壓縮這 ${n} 張圖片`
                    : `開始壓縮 ${n} 張圖片`;
            }
        }
    }

    function updateLocalModeUI() {
        const isLocal = Boolean(localModeCheckbox && localModeCheckbox.checked);
        if (localModeBar) localModeBar.classList.toggle('active', isLocal);
        if (localModeBadge) localModeBadge.textContent = isLocal ? t('localModeOn') : t('localModeOff');
    }

    function updateWatermarkLogoUI() {
        if (!watermarkLogoLabel) return;
        if (watermarkLogoFile) {
            watermarkLogoLabel.textContent = t('btnWmLogoClear');
        } else {
            watermarkLogoLabel.textContent = t('btnWmLogo');
        }
    }

    function updateLiveSummary() {
        if (!liveSummaryPill) return;
        const fmt = (outputFormatSelect.value || 'jpg').toUpperCase();
        const kb = getTargetSizeKb();
        const kbText = kb >= 1000 && kb % 1000 === 0 ? `${kb / 1000} MB` : `${kb} KB`;
        const geoKey = geometrySelect.value || 'original';
        const geoShortMap = {
            zh: {
                original: '保持原比例',
                max1600: '長邊 ≤1600px',
                max1200: '長邊 ≤1200px',
                sq1000: '1:1 補白 (1000×1000)',
                sq600: '1:1 證件 (600×600)',
                sq512: '512×512 貼圖補白',
                crop_1x1: '1:1 裁切 (1000×1000)',
                crop_4x5: '4:5 IG 裁切 (1080×1350)',
                crop_9x16: '9:16 限動裁切 (1080×1920)',
                crop_16x9: '16:9 橫幅裁切 (1600×900)'
            },
            en: {
                original: 'Keep Aspect Ratio',
                max1600: 'Max Edge ≤1600px',
                max1200: 'Max Edge ≤1200px',
                sq1000: '1:1 Padded (1000×1000)',
                sq600: '1:1 ID Photo (600×600)',
                sq512: '512×512 Sticker Pad',
                crop_1x1: '1:1 Crop (1000×1000)',
                crop_4x5: '4:5 IG Crop (1080×1350)',
                crop_9x16: '9:16 Story Crop (1080×1920)',
                crop_16x9: '16:9 Banner Crop (1600×900)'
            }
        };
        const geoText = (geoShortMap[currentLang] && geoShortMap[currentLang][geoKey]) || geoShortMap.zh.original;
        const exifOn = stripExifCheckbox.checked;
        const isLocal = Boolean(localModeCheckbox && localModeCheckbox.checked);
        const prefix = prefixInput.value.trim();
        const wmText = watermarkTextInput ? watermarkTextInput.value.trim() : '';
        const hasAlphaOrSticker = Boolean((removeBgCheckbox && removeBgCheckbox.checked) || (stickerOutlineCheckbox && stickerOutlineCheckbox.checked));

        if (fmt === 'JPG' && hasAlphaOrSticker) {
            showInlineNotice(
                currentLang === 'zh'
                    ? '提示：JPG 不支援透明背景，去背或貼圖外框搭配 JPG 時會自動填滿白底；若需透明背景請改選 WebP 或 PNG。'
                    : 'Tip: JPG does not support transparency — cutout or sticker outlines will use a white background. Choose WebP or PNG to keep transparency.',
                false
            );
        }

        liveSummaryPill.replaceChildren();
        const lead = document.createElement('strong');
        lead.textContent = currentLang === 'en' ? 'Output Preview:' : '輸出預覽：';
        liveSummaryPill.appendChild(lead);

        const parts = currentLang === 'en'
            ? [
                isLocal ? 'Local Zero-Upload' : 'Cloud Engine',
                fmt === 'PDF' ? `Merged PDF (≤${kbText}/page)` : `${fmt} ≤ ${kbText}`,
                geoText,
                (removeBgCheckbox && removeBgCheckbox.checked) ? 'AI Remove BG' : '',
                (isLocal || exifOn) ? 'GPS Stripped' : 'Keep EXIF',
                wmText ? `Watermark: ${wmText}` : '',
                prefix && fmt !== 'PDF' ? `Rename: ${prefix}_1.${fmt.toLowerCase()}` : ''
            ].filter(Boolean)
            : [
                isLocal ? '本機零上傳' : '雲端處理',
                fmt === 'PDF' ? `合併 PDF（每頁 ≤ ${kbText}）` : `轉為 ${fmt} · 上限 ${kbText}`,
                geoText,
                (removeBgCheckbox && removeBgCheckbox.checked) ? 'AI 自動去背' : '',
                (isLocal || exifOn) ? '自動清除 GPS 隱私' : '保留原始 EXIF',
                wmText ? `浮水印: ${wmText}` : '',
                prefix && fmt !== 'PDF' ? `改名 ${prefix}_1.${fmt.toLowerCase()}` : ''
            ].filter(Boolean);

        const detail = document.createElement('span');
        detail.textContent = parts.join(' · ');
        liveSummaryPill.appendChild(detail);

        if (selectedFiles.length > 0 && !HEIC_EXT_REGEX.test(selectedFiles[0].name || '')) {
            const previewBtn = document.createElement('button');
            previewBtn.type = 'button';
            previewBtn.className = 'text-link-btn';
            previewBtn.textContent = t('btnPreviewSetting');
            previewBtn.addEventListener('click', () => openSettingPreviewModal(selectedFiles[0]));
            liveSummaryPill.appendChild(previewBtn);
        }

        if (prefix || wmText || (stickerCaptionInput && stickerCaptionInput.value.trim())) {
            const clearSavedBtn = document.createElement('button');
            clearSavedBtn.type = 'button';
            clearSavedBtn.className = 'text-link-btn danger';
            clearSavedBtn.textContent = t('btnClearSavedInputs');
            clearSavedBtn.addEventListener('click', () => {
                prefixInput.value = '';
                if (watermarkTextInput) watermarkTextInput.value = '';
                if (stickerCaptionInput) stickerCaptionInput.value = '';
                savePrefs();
                updateLiveSummary();
            });
            liveSummaryPill.appendChild(clearSavedBtn);
        }
    }

    function updateCompletionBannerText() {
        if (!actionsHeader || actionsHeader.classList.contains('hidden')) return;
        const extraNote = lastUnmetCount > 0
            ? (currentLang === 'en' ? `，${lastUnmetCount} over cap` : `，${lastUnmetCount} 張仍超標`)
            : '';
        summaryTitle.textContent = currentLang === 'en'
            ? `Done (${processedFilenames.length} succeeded${lastFailedCount > 0 ? `, ${lastFailedCount} failed` : ''}${lastUnmetCount > 0 ? `, ${lastUnmetCount} over cap` : ''})`
            : `完成處理（成功 ${processedFilenames.length} 張${lastFailedCount > 0 ? `，失敗 ${lastFailedCount} 張` : ''}${extraNote}）`;

        if (completionSub) {
            const savedPct = totalOrigKb > 0 ? Math.round((1 - totalNewKb / totalOrigKb) * 100) : 0;
            if (currentLang === 'en') {
                completionSub.textContent = savedPct >= 0
                    ? `Total: ${formatSize(totalOrigKb)} → ${formatSize(totalNewKb)} (Saved ${savedPct}%)`
                    : `Total: ${formatSize(totalOrigKb)} → ${formatSize(totalNewKb)}`;
            } else {
                completionSub.textContent = savedPct >= 0
                    ? `總體積：${formatSize(totalOrigKb)} → ${formatSize(totalNewKb)}（共節省 ${savedPct}%）`
                    : `總體積：${formatSize(totalOrigKb)} → ${formatSize(totalNewKb)}`;
            }
        }
        if (downloadPdfBtn) {
            downloadPdfBtn.classList.toggle('hidden', !currentPdfUrl);
        }
        if (downloadZipBtn) {
            downloadZipBtn.classList.toggle('hidden', processedFilenames.length <= 1 || Boolean(currentPdfUrl));
        }

        let retryBtn = document.getElementById('retry-unmet-btn');
        if (retryableIndices.length > 0 && !isProcessing) {
            if (!retryBtn && newBatchBtn && newBatchBtn.parentElement) {
                retryBtn = document.createElement('button');
                retryBtn.type = 'button';
                retryBtn.id = 'retry-unmet-btn';
                retryBtn.className = 'btn btn-outline';
                retryBtn.addEventListener('click', () => runBatchCompression(retryableIndices));
                newBatchBtn.parentElement.insertBefore(retryBtn, newBatchBtn);
            }
            if (retryBtn) {
                retryBtn.textContent = `${t('btnRetryUnmet')} (${retryableIndices.length})`;
                retryBtn.classList.remove('hidden');
            }
        } else if (retryBtn) {
            retryBtn.classList.add('hidden');
        }
    }

    function applyLanguage() {
        const htmlLangMap = { zh: 'zh-TW', en: 'en', ja: 'ja', es: 'es' };
        document.documentElement.lang = htmlLangMap[currentLang] || 'en';
        if (langSelect) langSelect.value = currentLang;
        if (heroHeadingEl) {
            const headingMap = {
                zh: originalZhHeading,
                en: 'Pixion — Smart Batch Image Compressor',
                ja: 'Pixion — 高精度一括画像圧縮センター',
                es: 'Pixion — Compresor de Imágenes por Lotes'
            };
            heroHeadingEl.textContent = headingMap[currentLang] || headingMap.en;
        }

        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const key = el.getAttribute('data-i18n');
            if (key) el.textContent = t(key);
        });
        document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (key) el.placeholder = t(key);
        });

        authSubmitBtn.textContent = authMode === 'login' ? t('btnSubmitLogin') : t('btnSubmitRegister');
        updateExifBadge();
        updateLocalModeUI();
        updateWatermarkLogoUI();
        renderAccountState();
        renderFileCount();
        renderFileQueue();
        updateLiveSummary();
        updateSubmitButtonState();
        updateCompletionBannerText();
    }

    function renderAccountState() {
        const { authenticated, user, limits, billing } = accountState;
        const isPro = Boolean(user && user.is_pro);
        document.body.classList.toggle('pro-clean-mode', isPro && !forceShowMarketing);

        if (authenticated && user) {
            navGuestActions.classList.add('hidden');
            navUserActions.classList.remove('hidden');
            userDisplayName.textContent = user.name || user.email;
            userPlanPill.textContent = isPro ? 'PRO' : 'FREE';
            userPlanPill.className = `plan-pill ${isPro ? 'pro' : 'free'}`;
        } else {
            navGuestActions.classList.remove('hidden');
            navUserActions.classList.add('hidden');
        }

        if (isPro) {
            quotaText.textContent = currentLang === 'en'
                ? `PRO Plan Active · Unlimited images · Up to ${limits.max_upload_mb} MB/file`
                : `PRO 專業版啟用中 · 無限張數與每日配額 · 單檔上限 ${limits.max_upload_mb} MB`;
            quotaUpgradeBtn.textContent = t('managePlanLink');
        } else {
            const rem = limits.daily_remaining ?? 0;
            const totalDaily = limits.daily_limit ?? 10;
            const maxBatch = limits.max_batch_files ?? 3;
            quotaText.textContent = currentLang === 'en'
                ? `Free Plan: ${rem}/${totalDaily} left today · Max ${maxBatch} files/batch · ${limits.max_upload_mb} MB/file`
                : `免費版：今日剩餘 ${rem} / ${totalDaily} 張 · 單批最多 ${maxBatch} 張 · 單檔上限 ${limits.max_upload_mb} MB`;
            quotaUpgradeBtn.textContent = t('upgradeLink');
        }

        const currentPlan = user ? user.plan : 'free';
        btnPlanFree.textContent = currentPlan === 'free' ? t('btnCurrentPlan') : t('btnFreeStart');
        btnPlanFree.disabled = currentPlan === 'free';
        if (btnPlanPass7d) {
            btnPlanPass7d.textContent = currentPlan === 'pro_pass_7d' ? t('btnCurrentPlan') : t('btnBuyPass7d');
            btnPlanPass7d.disabled = currentPlan === 'pro_pass_7d';
        }
        btnPlanMonthly.textContent = currentPlan === 'pro_monthly' ? t('btnCurrentPlan') : t('btnSubscribeMonthly');
        btnPlanMonthly.disabled = currentPlan === 'pro_monthly';
        btnPlanYearly.textContent = currentPlan === 'pro_yearly' ? t('btnCurrentPlan') : t('btnSubscribeYearly');
        btnPlanYearly.disabled = currentPlan === 'pro_yearly';
        const modalPassBtn = document.getElementById('sub-choose-pass7d');
        const modalMonthlyBtn = document.getElementById('sub-choose-monthly');
        const modalYearlyBtn = document.getElementById('sub-choose-yearly');
        if (modalPassBtn) {
            modalPassBtn.textContent = currentPlan === 'pro_pass_7d' ? t('btnCurrentPlan') : t('btnBuyPass7d');
            modalPassBtn.disabled = currentPlan === 'pro_pass_7d';
        }
        modalMonthlyBtn.textContent = currentPlan === 'pro_monthly' ? t('btnCurrentPlan') : t('btnSubscribeMonthly');
        modalMonthlyBtn.disabled = currentPlan === 'pro_monthly';
        modalYearlyBtn.textContent = currentPlan === 'pro_yearly' ? t('btnCurrentPlan') : t('btnSubscribeYearly');
        modalYearlyBtn.disabled = currentPlan === 'pro_yearly';

        if (isPro && user) {
            const planLabel = user.plan === 'pro_yearly'
                ? t('planYearlyTitle')
                : (user.plan === 'pro_pass_7d' ? t('planPassTitle') : t('planMonthlyTitle'));
            const expDate = user.subscription_expires_at ? user.subscription_expires_at.slice(0, 10) : '';
            subCurrentStatus.textContent = currentLang === 'zh'
                ? `目前方案：${planLabel}（有效期至 ${expDate}）`
                : `Current Plan: ${planLabel} (Valid until ${expDate})`;
            subCancelBtn.classList.remove('hidden');
        } else {
            subCurrentStatus.textContent = currentLang === 'zh'
                ? '目前方案：免費體驗版 (Free)'
                : 'Current Plan: Free Starter';
            subCancelBtn.classList.add('hidden');
        }

        const hasExternalCheckout = Boolean(billing && (billing.pass_7d_checkout_url || billing.monthly_checkout_url || billing.yearly_checkout_url));
        subDemoBanner.classList.toggle('hidden', hasExternalCheckout);
    }

    async function fetchAccountState() {
        try {
            const res = await fetch('/api/auth/me', { headers: { 'X-Lang': currentLang } });
            if (res.ok) {
                accountState = await res.json();
                renderAccountState();
            }
        } catch (_) {}
    }

    function renderFileCount() {
        if (selectedFiles.length === 0) {
            fileCount.textContent = t('fileNone');
            return;
        }
        fileCount.textContent = currentLang === 'en'
            ? `${selectedFiles.length} image(s) ready — drop more or click "Compress" below`
            : `已準備好 ${selectedFiles.length} 張圖片 — 可繼續拖入或直接按下方開始壓縮`;
    }

    function addSelectedFiles(fileList) {
        const incoming = Array.from(fileList || []);
        if (incoming.length === 0) return;

        const validIncoming = incoming.filter(isImageFile);
        const skippedCount = incoming.length - validIncoming.length;

        const existingKeys = new Set(
            selectedFiles.map((f) => `${f.name}__${f.size}__${f.lastModified}`)
        );
        const deduped = validIncoming.filter((f) => {
            const key = `${f.name}__${f.size}__${f.lastModified}`;
            if (existingKeys.has(key)) return false;
            existingKeys.add(key);
            return true;
        });
        const dupCount = validIncoming.length - deduped.length;

        let combined = selectedFiles.concat(deduped);
        const totalAttempted = combined.length;
        let trimmedCount = 0;
        const maxBatch = accountState.limits.max_batch_files;
        if (maxBatch && combined.length > maxBatch) {
            trimmedCount = combined.length - maxBatch;
            combined = combined.slice(0, maxBatch);
        }

        selectedFiles = combined;

        if (trimmedCount > 0) {
            const msg = currentLang === 'zh'
                ? `你剛選取了 ${totalAttempted} 張圖片 — 免費版單批最多 ${maxBatch} 張。升級 Pro（$3.90 7天通行證 或 $5.90/月）即可一鍵壓縮全部！`
                : `You selected ${totalAttempted} images — Free processes ${maxBatch} at a time. Upgrade to Pro ($3.90 7-Day Pass or $5.90/mo) to compress all ${totalAttempted} in 1 click!`;
            showInlineNotice(msg, true);
        } else if (skippedCount > 0 || dupCount > 0) {
            const parts = [];
            if (skippedCount > 0) {
                parts.push(currentLang === 'en' ? `${skippedCount} unsupported file(s) skipped` : `已略過 ${skippedCount} 個不支援檔案`);
            }
            if (dupCount > 0) {
                parts.push(currentLang === 'en' ? `${dupCount} duplicate(s) ignored` : `已略過 ${dupCount} 張重複圖片`);
            }
            showInlineNotice(parts.join(' · '), false);
        } else {
            showInlineNotice('');
        }

        renderFileCount();
        renderFileQueue();
        updateSubmitButtonState();
        updateLiveSummary();
    }

    // Before/After Compare Modal
    function setComparePosition(pct) {
        const clamped = Math.max(0, Math.min(100, Number(pct)));
        if (compareBeforeWrap) compareBeforeWrap.style.clipPath = `inset(0 ${100 - clamped}% 0 0)`;
        if (compareDivider) compareDivider.style.left = `${clamped}%`;
        if (compareRange && Number(compareRange.value) !== clamped) compareRange.value = String(clamped);
    }

    function openCompareModal(beforeUrl, afterUrl, filename, origKb, newKb) {
        if (!compareModal) return;
        compareTitle.textContent = filename;
        const savedPct = origKb > 0 ? Math.round((1 - newKb / origKb) * 100) : 0;
        compareStats.textContent = currentLang === 'en'
            ? `${formatSize(origKb)} → ${formatSize(newKb)} (Saved ${savedPct}%)`
            : `${formatSize(origKb)} → ${formatSize(newKb)}（節省 ${savedPct}%）`;
        compareBeforeImg.src = beforeUrl;
        compareAfterImg.src = afterUrl;
        if (compareStage) compareStage.classList.remove('zoomed');
        if (compareZoomBtn) compareZoomBtn.textContent = t('btnZoomToggle');
        setComparePosition(50);
        compareModal.classList.remove('hidden');
    }

    function closeCompareModal() {
        if (compareModal) compareModal.classList.add('hidden');
    }

    async function openSettingPreviewModal(sampleFile) {
        if (!sampleFile || !compareModal) return;
        try {
            let localLogoBitmap = null;
            if (watermarkLogoFile) {
                try { localLogoBitmap = await loadBitmapOrImage(watermarkLogoFile); } catch (_) {}
            }
            const rawFmt = outputFormatSelect.value;
            const previewFmt = rawFmt === 'pdf' ? 'jpg' : rawFmt;
            const previewBlob = await compressLocallyInBrowser(sampleFile, {
                targetKb: getTargetSizeKb(),
                format: previewFmt,
                geometryKey: geometrySelect.value,
                watermarkText: watermarkTextInput ? watermarkTextInput.value.trim() : '',
                watermarkPos: watermarkPosSelect ? watermarkPosSelect.value : 'bottom_right'
            }, localLogoBitmap);
            if (localLogoBitmap && typeof localLogoBitmap.close === 'function') {
                try { localLogoBitmap.close(); } catch (_) {}
            }
            if (!previewBlob) return;
            const beforeUrl = URL.createObjectURL(sampleFile);
            const afterUrl = URL.createObjectURL(previewBlob);
            resultObjectUrls.push(beforeUrl, afterUrl);
            openCompareModal(
                beforeUrl,
                afterUrl,
                `${currentLang === 'en' ? 'Preview' : '設定預覽'}: ${sampleFile.name}`,
                sampleFile.size / 1024,
                previewBlob.size / 1024
            );
        } catch (err) {
            showInlineNotice(err.message, false);
        }
    }

    function appendSuccessItem(data, origFile, fileIndex = -1) {
        const li = document.createElement('li');
        li.className = 'result-item';

        const infoDiv = document.createElement('div');
        infoDiv.className = 'result-info';

        const nameEl = document.createElement('span');
        nameEl.className = 'result-name';
        nameEl.textContent = data.new_name;

        const metaEl = document.createElement('div');
        metaEl.className = 'result-meta';
        const origKb = data.original_size_kb || 0;
        const newKb = data.size_kb || 0;
        const savedPct = origKb > 0 ? Math.round((1 - newKb / origKb) * 100) : 0;
        const pctLabel = currentLang === 'en'
            ? (savedPct >= 0 ? `Saved ${savedPct}%` : `+${Math.abs(savedPct)}%`)
            : (savedPct >= 0 ? `節省 ${savedPct}%` : `增加 ${Math.abs(savedPct)}%`);
        const isUnmet = data.target_met === false;
        if (isUnmet && fileIndex >= 0 && !retryableIndices.includes(fileIndex)) {
            retryableIndices.push(fileIndex);
            lastUnmetCount++;
        }
        const capHint = isUnmet
            ? ` · ${t('unmetBadge')}`
            : (data.target_met === true ? ` · ${t('metBadge')}` : '');
        metaEl.textContent = `${formatSize(origKb)} → ${formatSize(newKb)} (${pctLabel})${capHint}`;

        infoDiv.appendChild(nameEl);
        infoDiv.appendChild(metaEl);

        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'result-actions';

        if (origFile && !HEIC_EXT_REGEX.test(origFile.name || '') && window.URL && typeof URL.createObjectURL === 'function') {
            const beforeUrl = URL.createObjectURL(origFile);
            resultObjectUrls.push(beforeUrl);
            const compareBtn = document.createElement('button');
            compareBtn.type = 'button';
            compareBtn.className = 'compare-btn';
            compareBtn.textContent = t('btnCompare');
            compareBtn.addEventListener('click', () => {
                openCompareModal(beforeUrl, data.download_url, data.new_name, origKb, newKb);
            });
            actionsDiv.appendChild(compareBtn);
        }

        const dlLink = document.createElement('a');
        dlLink.className = 'download-link';
        dlLink.href = data.download_url;
        dlLink.download = data.new_name;
        dlLink.textContent = t('btnDownloadOne');

        const statusEl = document.createElement('span');
        statusEl.className = isUnmet ? 'status-fail' : 'status-ok';
        statusEl.textContent = isUnmet ? '⚠ 超標' : t('statusOk');

        actionsDiv.appendChild(dlLink);
        actionsDiv.appendChild(statusEl);

        li.appendChild(infoDiv);
        li.appendChild(actionsDiv);
        resultList.appendChild(li);
    }

    function appendErrorItem(filename, errorMessage, fileIndex = -1) {
        if (fileIndex >= 0 && !retryableIndices.includes(fileIndex)) {
            retryableIndices.push(fileIndex);
        }
        const li = document.createElement('li');
        li.className = 'result-item';

        const infoDiv = document.createElement('div');
        infoDiv.className = 'result-info';

        const nameEl = document.createElement('span');
        nameEl.className = 'result-name';
        nameEl.textContent = filename;

        const metaEl = document.createElement('div');
        metaEl.className = 'result-meta';
        metaEl.textContent = errorMessage || t('statusFail');

        infoDiv.appendChild(nameEl);
        infoDiv.appendChild(metaEl);

        const statusEl = document.createElement('span');
        statusEl.className = 'status-fail';
        statusEl.textContent = t('statusFail');

        li.appendChild(infoDiv);
        li.appendChild(statusEl);
        resultList.appendChild(li);
    }

    // Local Zero-Upload Canvas Compression Helpers
    function canvasToBlob(canvas, mime, quality) {
        return new Promise((resolve) => {
            canvas.toBlob((blob) => resolve(blob), mime, quality);
        });
    }

    async function loadBitmapOrImage(file) {
        if (typeof createImageBitmap === 'function') {
            try {
                return await createImageBitmap(file);
            } catch (_) {}
        }
        return new Promise((resolve, reject) => {
            const url = URL.createObjectURL(file);
            const img = new Image();
            img.onload = () => {
                URL.revokeObjectURL(url);
                resolve(img);
            };
            img.onerror = () => {
                URL.revokeObjectURL(url);
                reject(new Error(currentLang === 'en'
                    ? 'Browser cannot decode this image locally (disable Local Mode for HEIC/RAW).'
                    : '瀏覽器無法於本機解碼此格式（HEIC 請關閉本機模式以使用雲端引擎）。'));
            };
            img.src = url;
        });
    }

    function drawWatermarkOnCanvas(ctx, w, h, wmText, wmPos, logoBitmap) {
        const margin = Math.max(14, Math.round(Math.min(w, h) * 0.03));
        if (logoBitmap) {
            const lw = Math.max(48, Math.round(w * 0.18));
            let lh = Math.max(24, Math.round(logoBitmap.height * (lw / Math.max(1, logoBitmap.width))));
            if (lh > h * 0.35) {
                const r = (h * 0.35) / Math.max(1, logoBitmap.height);
                lh = Math.max(24, Math.round(logoBitmap.height * r));
            }
            ctx.save();
            ctx.globalAlpha = 0.65;
            if (wmPos === 'tile') {
                const sx = Math.max(lw + margin * 2, Math.floor(w / 3));
                const sy = Math.max(lh + margin * 2, Math.floor(h / 3));
                for (let ty = margin; ty < h; ty += sy) {
                    for (let tx = margin; tx < w; tx += sx) {
                        ctx.drawImage(logoBitmap, tx, ty, lw, lh);
                    }
                }
            } else if (wmPos === 'bottom_left') {
                ctx.drawImage(logoBitmap, margin, Math.max(0, h - lh - margin), lw, lh);
            } else if (wmPos === 'center') {
                ctx.drawImage(logoBitmap, Math.floor((w - lw) / 2), Math.floor((h - lh) / 2), lw, lh);
            } else {
                ctx.drawImage(logoBitmap, Math.max(0, w - lw - margin), Math.max(0, h - lh - margin), lw, lh);
            }
            ctx.restore();
        }

        if (wmText) {
            const fontSize = Math.max(16, Math.min(64, Math.round(Math.min(w, h) * 0.042)));
            ctx.save();
            ctx.font = `700 ${fontSize}px Inter, -apple-system, sans-serif`;
            ctx.textBaseline = 'top';
            const tw = ctx.measureText(wmText).width;
            const th = fontSize;
            const drawLabel = (px, py) => {
                ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
                ctx.fillText(wmText, px + 1, py + 1);
                ctx.fillStyle = 'rgba(255, 255, 255, 0.70)';
                ctx.fillText(wmText, px, py);
            };
            if (wmPos === 'tile') {
                const sx = Math.max(tw + margin * 3, Math.floor(w / 3));
                const sy = Math.max(th + margin * 4, Math.floor(h / 3));
                let rowIdx = 0;
                for (let ty = margin; ty < h; ty += sy, rowIdx++) {
                    const offsetX = rowIdx % 2 === 1 ? Math.floor(sx / 2) : 0;
                    for (let tx = margin + offsetX; tx < w; tx += sx) {
                        drawLabel(tx, ty);
                    }
                }
            } else if (wmPos === 'bottom_left') {
                drawLabel(margin, Math.max(0, h - th - margin));
            } else if (wmPos === 'center') {
                drawLabel(Math.max(0, Math.floor((w - tw) / 2)), Math.max(0, Math.floor((h - th) / 2)));
            } else {
                drawLabel(Math.max(0, Math.floor(w - tw - margin)), Math.max(0, h - th - margin));
            }
            ctx.restore();
        }
    }

    async function compressLocallyInBrowser(file, options, logoBitmap) {
        const src = await loadBitmapOrImage(file);
        const srcW = src.width || src.naturalWidth;
        const srcH = src.height || src.naturalHeight;

        const geoCfg = GEOMETRY_MAP[options.geometryKey] || GEOMETRY_MAP.original;
        const maxDim = geoCfg.maxDimension ? parseInt(geoCfg.maxDimension, 10) : 0;
        let outW = srcW;
        let outH = srcH;
        let drawMode = 'fit';

        if (geoCfg.aspectCrop && ASPECT_CROP_DIMS[geoCfg.aspectCrop]) {
            [outW, outH] = ASPECT_CROP_DIMS[geoCfg.aspectCrop];
            drawMode = 'crop';
        } else if (geoCfg.squarePad) {
            const side = maxDim || Math.max(srcW, srcH);
            outW = side;
            outH = side;
            drawMode = 'pad';
        } else if (maxDim && Math.max(srcW, srcH) > maxDim) {
            const scale = maxDim / Math.max(srcW, srcH);
            outW = Math.max(1, Math.round(srcW * scale));
            outH = Math.max(1, Math.round(srcH * scale));
        }

        const renderToCanvas = (w, h) => {
            const canvas = document.createElement('canvas');
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext('2d');
            if (options.format === 'jpg') {
                ctx.fillStyle = '#ffffff';
                ctx.fillRect(0, 0, w, h);
            }
            if (drawMode === 'crop') {
                const srcRatio = srcW / srcH;
                const dstRatio = w / h;
                let sx = 0, sy = 0, sw = srcW, sh = srcH;
                if (srcRatio > dstRatio) {
                    sw = Math.round(srcH * dstRatio);
                    sx = Math.floor((srcW - sw) / 2);
                } else {
                    sh = Math.round(srcW / dstRatio);
                    sy = Math.floor((srcH - sh) / 2);
                }
                ctx.drawImage(src, sx, sy, sw, sh, 0, 0, w, h);
            } else if (drawMode === 'pad') {
                const ratio = Math.min(w / srcW, h / srcH, 1);
                const dw = Math.round(srcW * ratio);
                const dh = Math.round(srcH * ratio);
                const dx = Math.floor((w - dw) / 2);
                const dy = Math.floor((h - dh) / 2);
                ctx.drawImage(src, dx, dy, dw, dh);
            } else {
                ctx.drawImage(src, 0, 0, w, h);
            }
            if (options.watermarkText || logoBitmap) {
                drawWatermarkOnCanvas(ctx, w, h, options.watermarkText, options.watermarkPos, logoBitmap);
            }
            return canvas;
        };

        const mime = options.format === 'webp' ? 'image/webp' : (options.format === 'png' ? 'image/png' : 'image/jpeg');
        const targetBytes = options.targetKb * 1024;
        let canvas = renderToCanvas(outW, outH);
        let blob;

        if (mime === 'image/png') {
            blob = await canvasToBlob(canvas, mime);
            let scale = 0.85;
            while (blob && blob.size > targetBytes && scale >= 0.1) {
                const nw = Math.max(16, Math.round(outW * scale));
                const nh = Math.max(16, Math.round(outH * scale));
                canvas = renderToCanvas(nw, nh);
                blob = await canvasToBlob(canvas, mime);
                scale *= 0.8;
            }
        } else {
            blob = await canvasToBlob(canvas, mime, 0.90);
            if (blob && blob.size > targetBytes) {
                let lowBlob = await canvasToBlob(canvas, mime, 0.20);
                if (lowBlob && lowBlob.size <= targetBytes) {
                    let low = 0.21, high = 0.89, best = lowBlob;
                    for (let iter = 0; iter < 7; iter++) {
                        const mid = (low + high) / 2;
                        const cand = await canvasToBlob(canvas, mime, mid);
                        if (cand && cand.size <= targetBytes) {
                            best = cand;
                            low = mid + 0.01;
                        } else {
                            high = mid - 0.01;
                        }
                    }
                    blob = best;
                } else {
                    let scale = Math.min(0.9, Math.max(0.15, Math.sqrt(targetBytes / Math.max((lowBlob && lowBlob.size) || targetBytes, 1)) * 0.95));
                    while (scale >= 0.08) {
                        const nw = Math.max(16, Math.round(outW * scale));
                        const nh = Math.max(16, Math.round(outH * scale));
                        canvas = renderToCanvas(nw, nh);
                        blob = await canvasToBlob(canvas, mime, 0.35);
                        if (blob && blob.size <= targetBytes) break;
                        scale *= 0.8;
                    }
                }
            }
        }

        if (src && typeof src.close === 'function') {
            try { src.close(); } catch (_) {}
        }
        return blob;
    }

    // Minimal Uncompressed ZIP Builder (for Local Mode Multi-File Download)
    const CRC_TABLE = (() => {
        const table = new Uint32Array(256);
        for (let n = 0; n < 256; n++) {
            let c = n;
            for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
            table[n] = c >>> 0;
        }
        return table;
    })();

    function crc32(bytes) {
        let c = 0xffffffff;
        for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
        return (c ^ 0xffffffff) >>> 0;
    }

    async function buildLocalZipBlob(entries) {
        const enc = new TextEncoder();
        const fileParts = [];
        const centralParts = [];
        let offset = 0;

        for (const entry of entries) {
            const nameBytes = enc.encode(entry.name);
            const data = new Uint8Array(await entry.blob.arrayBuffer());
            const crc = crc32(data);

            const lfh = new Uint8Array(30 + nameBytes.length);
            const lv = new DataView(lfh.buffer);
            lv.setUint32(0, 0x04034b50, true);
            lv.setUint16(4, 20, true);
            lv.setUint16(6, 0x0800, true);
            lv.setUint16(8, 0, true);
            lv.setUint32(14, crc, true);
            lv.setUint32(18, data.length, true);
            lv.setUint32(22, data.length, true);
            lv.setUint16(26, nameBytes.length, true);
            lfh.set(nameBytes, 30);

            fileParts.push(lfh, data);

            const cdfh = new Uint8Array(46 + nameBytes.length);
            const cv = new DataView(cdfh.buffer);
            cv.setUint32(0, 0x02014b50, true);
            cv.setUint16(4, 20, true);
            cv.setUint16(6, 20, true);
            cv.setUint16(8, 0x0800, true);
            cv.setUint16(10, 0, true);
            cv.setUint32(16, crc, true);
            cv.setUint32(20, data.length, true);
            cv.setUint32(24, data.length, true);
            cv.setUint16(28, nameBytes.length, true);
            cv.setUint32(42, offset, true);
            cdfh.set(nameBytes, 46);

            centralParts.push(cdfh);
            offset += lfh.length + data.length;
        }

        const centralSize = centralParts.reduce((s, p) => s + p.length, 0);
        const eocd = new Uint8Array(22);
        const ev = new DataView(eocd.buffer);
        ev.setUint32(0, 0x06054b50, true);
        ev.setUint16(8, entries.length, true);
        ev.setUint16(10, entries.length, true);
        ev.setUint32(12, centralSize, true);
        ev.setUint32(16, offset, true);

        return new Blob([...fileParts, ...centralParts, eocd], { type: 'application/zip' });
    }

    function buildSmartZipFilename(targetKb) {
        const d = new Date();
        const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
        return `pixion_${targetKb}kb_${ymd}.zip`;
    }

    // Auth Modal Controls
    function showAuthView(view) {
        if (view === 'forgot') {
            authForm.classList.add('hidden');
            forgotForm.classList.remove('hidden');
            forgotError.classList.add('hidden');
            forgotInfo.classList.add('hidden');
        } else {
            forgotForm.classList.add('hidden');
            authForm.classList.remove('hidden');
            authError.classList.add('hidden');
        }
    }

    function openAuthModal(mode = 'login') {
        authMode = mode;
        showAuthView('auth');
        authForm.reset();
        tabLoginBtn.classList.toggle('active', mode === 'login');
        tabRegisterBtn.classList.toggle('active', mode === 'register');
        authNameGroup.classList.toggle('hidden', mode === 'login');
        authSubmitBtn.textContent = mode === 'login' ? t('btnSubmitLogin') : t('btnSubmitRegister');
        if (openForgotBtn) openForgotBtn.classList.toggle('hidden', mode !== 'login');
        authModal.classList.remove('hidden');
    }

    function closeAuthModal() {
        authModal.classList.add('hidden');
    }

    function openSubModal() {
        if (!accountState.authenticated) {
            openAuthModal('register');
            return;
        }
        subError.classList.add('hidden');
        renderAccountState();
        subModal.classList.remove('hidden');
    }

    function closeSubModal() {
        subModal.classList.add('hidden');
    }

    async function handleSubscribe(planKey) {
        if (!accountState.authenticated) {
            openAuthModal('register');
            return;
        }
        subError.classList.add('hidden');
        try {
            const res = await fetch('/api/subscribe', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'X-Lang': currentLang },
                body: JSON.stringify({ plan: planKey })
            });
            const data = await res.json().catch(() => ({}));
            if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
            if (data.checkout_url) {
                window.location.href = data.checkout_url;
                return;
            }
            accountState = data;
            renderAccountState();
            closeSubModal();
        } catch (err) {
            subError.textContent = err.message;
            subError.classList.remove('hidden');
            openSubModal();
        }
    }

    // Event Listeners
    document.querySelectorAll('.adv-tab-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            const targetTab = btn.dataset.advTab;
            document.querySelectorAll('.adv-tab-btn').forEach((b) => {
                b.classList.toggle('active', b === btn);
            });
            ['spec', 'design', 'privacy'].forEach((name) => {
                const pane = document.getElementById(`adv-pane-${name}`);
                if (pane) pane.classList.toggle('hidden', name !== targetTab);
            });
        });
    });

    if (proShowMarketingBtn) {
        proShowMarketingBtn.addEventListener('click', () => {
            forceShowMarketing = true;
            document.body.classList.remove('pro-clean-mode');
            const feat = document.getElementById('features');
            if (feat) feat.scrollIntoView({ behavior: 'smooth' });
        });
    }

    document.querySelectorAll('a[href="#features"], a[href="#pricing"], a[href="#faq"]').forEach((link) => {
        link.addEventListener('click', (e) => {
            if (document.body.classList.contains('pro-clean-mode')) {
                e.preventDefault();
                forceShowMarketing = true;
                document.body.classList.remove('pro-clean-mode');
                const targetEl = document.querySelector(link.getAttribute('href'));
                if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    if (langSelect) {
        langSelect.addEventListener('change', () => {
            currentLang = SUPPORTED_LANGS.includes(langSelect.value) ? langSelect.value : 'en';
            localStorage.setItem('pixion_lang', currentLang);
            applyLanguage();
        });
    }

    if (localModeCheckbox) {
        localModeCheckbox.addEventListener('change', () => {
            const fmt = outputFormatSelect.value;
            const hasCloudOnlyFile = selectedFiles.some((f) => CLOUD_ONLY_EXT_REGEX.test(f.name || ''));
            const needsCloudStickerOutline = Boolean(stickerOutlineCheckbox && stickerOutlineCheckbox.checked);
            if (localModeCheckbox.checked && (fmt === 'pdf' || fmt === 'avif' || fmt === 'gif' || needsCloudStickerOutline || (removeBgCheckbox && removeBgCheckbox.checked) || hasCloudOnlyFile)) {
                localModeCheckbox.checked = false;
                showInlineNotice(
                    currentLang === 'zh'
                        ? '偵測到佇列或設定含雲端專屬項目（HEIC、PDF、AVIF、GIF、貼圖描邊或 AI 去背），已維持雲端引擎處理。'
                        : 'Cloud-only files or features (HEIC, PDF, AVIF, GIF, sticker outline, AI cutout) detected — staying on Cloud Engine.',
                    false
                );
            }
            updateLocalModeUI();
            updateLiveSummary();
        });
    }

    if (stickerOutlineCheckbox) {
        stickerOutlineCheckbox.addEventListener('change', () => {
            if (stickerOutlineCheckbox.checked && !isUserPro()) {
                stickerOutlineCheckbox.checked = false;
                openSubModal();
                return;
            }
            if (stickerOutlineCheckbox.checked && localModeCheckbox && localModeCheckbox.checked) {
                localModeCheckbox.checked = false;
                updateLocalModeUI();
            }
            setActivePlatformPill('custom');
            updateLiveSummary();
        });
    }
    if (stickerCaptionInput) {
        stickerCaptionInput.addEventListener('input', () => {
            savePrefs();
            updateLiveSummary();
        });
    }

    if (removeBgCheckbox) {
        removeBgCheckbox.addEventListener('change', () => {
            if (removeBgCheckbox.checked && !isUserPro()) {
                removeBgCheckbox.checked = false;
                openSubModal();
                return;
            }
            if (removeBgCheckbox.checked && localModeCheckbox && localModeCheckbox.checked) {
                localModeCheckbox.checked = false;
                updateLocalModeUI();
            }
            updateLiveSummary();
        });
    }

    if (googleLoginBtn) {
        googleLoginBtn.addEventListener('click', () => {
            const googleEnabled = Boolean(accountState.auth_providers && accountState.auth_providers.google);
            if (googleEnabled) {
                window.location.href = '/api/auth/google';
                return;
            }
            authError.textContent = currentLang === 'zh'
                ? '尚未設定 GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET 環境變數。'
                : 'Google OAuth is not configured yet (missing GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET).';
            authError.classList.remove('hidden');
        });
    }

    if (watermarkLogoBtn && watermarkLogoInput) {
        watermarkLogoBtn.addEventListener('click', () => {
            if (watermarkLogoFile) {
                watermarkLogoFile = null;
                watermarkLogoInput.value = '';
                updateWatermarkLogoUI();
                updateLiveSummary();
                return;
            }
            if (!isUserPro()) {
                openSubModal();
                return;
            }
            watermarkLogoInput.click();
        });
        watermarkLogoInput.addEventListener('change', () => {
            const f = watermarkLogoInput.files && watermarkLogoInput.files[0];
            if (f) {
                watermarkLogoFile = f;
                updateWatermarkLogoUI();
                updateLiveSummary();
            }
        });
    }

    if (compareRange) {
        compareRange.addEventListener('input', () => setComparePosition(compareRange.value));
    }
    if (compareStage) {
        let draggingCompare = false;
        const updateFromPointer = (clientX) => {
            const rect = compareStage.getBoundingClientRect();
            const pct = ((clientX - rect.left) / Math.max(1, rect.width)) * 100;
            setComparePosition(Math.round(pct));
        };
        compareStage.addEventListener('mousedown', (e) => { draggingCompare = true; updateFromPointer(e.clientX); });
        window.addEventListener('mousemove', (e) => { if (draggingCompare) updateFromPointer(e.clientX); });
        window.addEventListener('mouseup', () => { draggingCompare = false; });
        compareStage.addEventListener('touchmove', (e) => {
            if (e.touches && e.touches[0]) updateFromPointer(e.touches[0].clientX);
        }, { passive: true });
    }
    if (compareModalClose) compareModalClose.addEventListener('click', closeCompareModal);
    if (compareModal) compareModal.addEventListener('click', (e) => { if (e.target === compareModal) closeCompareModal(); });
    if (compareZoomBtn && compareStage) {
        compareZoomBtn.addEventListener('click', () => {
            const zoomed = compareStage.classList.toggle('zoomed');
            compareZoomBtn.textContent = zoomed ? t('btnZoomReset') : t('btnZoomToggle');
        });
    }

    document.getElementById('open-login-btn').addEventListener('click', () => openAuthModal('login'));
    document.getElementById('open-signup-btn').addEventListener('click', () => openAuthModal('register'));
    document.getElementById('auth-modal-close').addEventListener('click', closeAuthModal);
    document.getElementById('sub-modal-close').addEventListener('click', closeSubModal);
    userBadgeBtn.addEventListener('click', openSubModal);
    quotaUpgradeBtn.addEventListener('click', openSubModal);

    tabLoginBtn.addEventListener('click', () => openAuthModal('login'));
    tabRegisterBtn.addEventListener('click', () => openAuthModal('register'));
    if (openForgotBtn) openForgotBtn.addEventListener('click', () => showAuthView('forgot'));
    if (backToLoginBtn) backToLoginBtn.addEventListener('click', () => openAuthModal('login'));

    authModal.addEventListener('click', (e) => { if (e.target === authModal) closeAuthModal(); });
    subModal.addEventListener('click', (e) => { if (e.target === subModal) closeSubModal(); });

    authForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        authError.classList.add('hidden');
        authSubmitBtn.disabled = true;

        const endpoint = authMode === 'login' ? '/api/auth/login' : '/api/auth/register';
        try {
            const res = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'X-Lang': currentLang },
                body: JSON.stringify({
                    name: authNameInput.value.trim(),
                    email: authEmailInput.value.trim(),
                    password: authPasswordInput.value
                })
            });
            const data = await res.json().catch(() => ({}));
            if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
            accountState = data;
            renderAccountState();
            renderFileCount();
            showInlineNotice('');
            closeAuthModal();
        } catch (err) {
            authError.textContent = err.message;
            authError.classList.remove('hidden');
        } finally {
            authSubmitBtn.disabled = false;
        }
    });

    if (forgotForm) {
        forgotForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            forgotError.classList.add('hidden');
            forgotInfo.classList.add('hidden');
            try {
                const res = await fetch('/api/auth/forgot_password', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', 'X-Lang': currentLang },
                    body: JSON.stringify({ email: forgotEmailInput.value.trim() })
                });
                const data = await res.json().catch(() => ({}));
                if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
                let msg = data.message || '';
                if (data.demo_reset_token) {
                    msg += ` [ ${data.demo_reset_token} ]`;
                    resetTokenInput.value = data.demo_reset_token;
                }
                forgotInfo.textContent = msg;
                forgotInfo.classList.remove('hidden');
            } catch (err) {
                forgotError.textContent = err.message;
                forgotError.classList.remove('hidden');
            }
        });
    }

    if (resetConfirmBtn) {
        resetConfirmBtn.addEventListener('click', async () => {
            forgotError.classList.add('hidden');
            forgotInfo.classList.add('hidden');
            try {
                const res = await fetch('/api/auth/reset_password', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', 'X-Lang': currentLang },
                    body: JSON.stringify({
                        token: resetTokenInput.value.trim(),
                        new_password: resetNewPasswordInput.value
                    })
                });
                const data = await res.json().catch(() => ({}));
                if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
                openAuthModal('login');
                authError.classList.add('hidden');
            } catch (err) {
                forgotError.textContent = err.message;
                forgotError.classList.remove('hidden');
            }
        });
    }

    logoutBtn.addEventListener('click', async () => {
        const res = await fetch('/api/auth/logout', { method: 'POST', headers: { 'X-Lang': currentLang } });
        if (res.ok) {
            accountState = await res.json();
            renderAccountState();
            renderFileCount();
        }
    });

    btnPlanFree.addEventListener('click', () => {
        if (isUserPro()) {
            openSubModal();
        } else {
            document.getElementById('compressor').scrollIntoView({ behavior: 'smooth' });
        }
    });
    if (btnPlanPass7d) btnPlanPass7d.addEventListener('click', () => handleSubscribe('pro_pass_7d'));
    btnPlanMonthly.addEventListener('click', () => handleSubscribe('pro_monthly'));
    btnPlanYearly.addEventListener('click', () => handleSubscribe('pro_yearly'));
    const subChoosePassBtn = document.getElementById('sub-choose-pass7d');
    if (subChoosePassBtn) subChoosePassBtn.addEventListener('click', () => handleSubscribe('pro_pass_7d'));
    document.getElementById('sub-choose-monthly').addEventListener('click', () => handleSubscribe('pro_monthly'));
    document.getElementById('sub-choose-yearly').addEventListener('click', () => handleSubscribe('pro_yearly'));

    subCancelBtn.addEventListener('click', async () => {
        subError.classList.add('hidden');
        try {
            const res = await fetch('/api/cancel_subscription', {
                method: 'POST',
                headers: { 'X-Lang': currentLang }
            });
            const data = await res.json().catch(() => ({}));
            if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
            accountState = data;
            renderAccountState();
        } catch (err) {
            subError.textContent = err.message;
            subError.classList.remove('hidden');
        }
    });

    function updateExifBadge() {
        if (!stripExifBadge || !stripExifCheckbox) return;
        const enabled = stripExifCheckbox.checked;
        stripExifBadge.textContent = enabled ? t('stripExifBadge') : t('stripExifOffBadge');
        stripExifBadge.style.opacity = enabled ? '1' : '0.65';
    }

    function setActivePlatformPill(presetKey) {
        platformPills.forEach((pill) => {
            pill.classList.toggle('active', pill.dataset.preset === presetKey);
        });
    }

    function applyPlatformPreset(presetKey, openDrawerOnCustom = true) {
        const cfg = PLATFORM_PRESETS[presetKey];
        if (cfg && cfg.requiresPro && !isUserPro()) {
            openSubModal();
            return;
        }
        setActivePlatformPill(presetKey);
        if (cfg) {
            targetSizeInput.value = cfg.size;
            outputFormatSelect.value = cfg.format;
            geometrySelect.value = cfg.geometry;
            if (stickerOutlineCheckbox) {
                stickerOutlineCheckbox.checked = Boolean(cfg.stickerOutline) && isUserPro();
            }
            if ((cfg.format === 'pdf' || cfg.stickerOutline) && localModeCheckbox && localModeCheckbox.checked) {
                localModeCheckbox.checked = false;
                updateLocalModeUI();
            }
        } else if (presetKey === 'custom' && openDrawerOnCustom && advancedDrawer) {
            advancedDrawer.open = true;
        }
        savePrefs();
        updateLiveSummary();
        updateSubmitButtonState();
    }

    platformPills.forEach((pill) => {
        pill.addEventListener('click', () => applyPlatformPreset(pill.dataset.preset, true));
    });

    stripExifCheckbox.addEventListener('change', () => {
        updateExifBadge();
        updateLiveSummary();
    });
    outputFormatSelect.addEventListener('change', () => {
        if (['pdf', 'avif', 'gif'].includes(outputFormatSelect.value) && localModeCheckbox && localModeCheckbox.checked) {
            localModeCheckbox.checked = false;
            updateLocalModeUI();
        }
        setActivePlatformPill('custom');
        updateLiveSummary();
        updateSubmitButtonState();
    });
    geometrySelect.addEventListener('change', () => {
        const geoCfg = GEOMETRY_MAP[geometrySelect.value] || GEOMETRY_MAP.original;
        if (geoCfg.squarePad && !isUserPro()) {
            geometrySelect.value = 'original';
            openSubModal();
            return;
        }
        setActivePlatformPill('custom');
        updateLiveSummary();
    });
    prefixInput.addEventListener('input', () => {
        if (prefixInput.value.trim() && !isUserPro()) {
            showInlineNotice(
                currentLang === 'zh'
                    ? '自訂檔案名稱批次自動編號為 Pro 專屬功能（$3.90 起即可解鎖）。'
                    : 'Batch custom filename numbering is a Pro feature (starts at $3.90).',
                true
            );
        }
        savePrefs();
        updateLiveSummary();
    });
    if (watermarkTextInput) {
        watermarkTextInput.addEventListener('input', () => {
            if (watermarkTextInput.value.trim() && !isUserPro()) {
                showInlineNotice(
                    currentLang === 'zh'
                        ? '文字與 Logo 浮水印防盜為 Pro 專屬功能（$3.90 起即可解鎖）。'
                        : 'Text and Logo watermarks are Pro features (starts at $3.90).',
                    true
                );
            }
            savePrefs();
            updateLiveSummary();
        });
    }

    document.querySelectorAll('.preset-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            targetSizeInput.value = btn.dataset.size;
            setActivePlatformPill('custom');
            updateLiveSummary();
        });
    });

    targetSizeInput.addEventListener('change', () => {
        targetSizeInput.value = getTargetSizeKb();
        setActivePlatformPill('custom');
        updateLiveSummary();
    });

    if (addMoreBtn) {
        addMoreBtn.addEventListener('click', () => {
            if (!isProcessing) fileInput.click();
        });
    }

    if (clearFilesBtn) {
        clearFilesBtn.addEventListener('click', clearQueuedFiles);
    }

    if (newBatchBtn) {
        newBatchBtn.addEventListener('click', () => {
            clearQueuedFiles();
            revokeResultObjectUrls();
            processedFilenames = [];
            retryableIndices = [];
            currentPdfUrl = '';
            totalOrigKb = 0;
            totalNewKb = 0;
            lastFailedCount = 0;
            lastUnmetCount = 0;
            resultList.replaceChildren();
            actionsHeader.classList.add('hidden');
            progressContainer.classList.add('hidden');
            progressFill.style.width = '0%';
            updateSubmitButtonState();
            dropZone.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
    }

    dropZone.addEventListener('click', () => {
        if (!isProcessing) fileInput.click();
    });

    dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.classList.add('dragover');
    });

    dropZone.addEventListener('dragleave', (e) => {
        e.preventDefault();
        dropZone.classList.remove('dragover');
    });

    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.classList.remove('dragover');
        if (!isProcessing) addSelectedFiles(e.dataTransfer.files);
    });

    fileInput.addEventListener('change', () => {
        addSelectedFiles(fileInput.files);
        fileInput.value = '';
    });

    async function runBatchCompression(targetIndices = null) {
        if (selectedFiles.length === 0 || isProcessing) return;

        const rawFormat = outputFormatSelect.value;
        const removeBg = Boolean(removeBgCheckbox && removeBgCheckbox.checked);
        const stickerOutline = Boolean(stickerOutlineCheckbox && stickerOutlineCheckbox.checked);
        const stickerCaption = stickerCaptionInput ? stickerCaptionInput.value.trim() : '';
        const prefix = prefixInput.value.trim();
        const wmText = watermarkTextInput ? watermarkTextInput.value.trim() : '';
        const geoCfgCheck = GEOMETRY_MAP[geometrySelect.value] || GEOMETRY_MAP.original;

        if (!isUserPro() && (removeBg || stickerOutline || geoCfgCheck.squarePad || Boolean(prefix) || Boolean(wmText) || Boolean(watermarkLogoFile))) {
            openSubModal();
            return;
        }

        const indicesToRun = Array.isArray(targetIndices) && targetIndices.length > 0
            ? targetIndices.filter((i) => i >= 0 && i < selectedFiles.length)
            : selectedFiles.map((_, idx) => idx);
        if (indicesToRun.length === 0) return;

        const isPartialRetry = Array.isArray(targetIndices) && targetIndices.length > 0;

        isProcessing = true;
        if (!isPartialRetry) {
            revokeResultObjectUrls();
            currentBatchId = generateBatchId();
            processedFilenames = [];
            currentPdfUrl = '';
            totalOrigKb = 0;
            totalNewKb = 0;
            resultList.replaceChildren();
        }
        retryableIndices = [];
        lastFailedCount = 0;
        lastUnmetCount = 0;

        const hasCloudOnlyInput = indicesToRun.some((idx) => CLOUD_ONLY_EXT_REGEX.test((selectedFiles[idx] && selectedFiles[idx].name) || ''));
        let isLocal = Boolean(localModeCheckbox && localModeCheckbox.checked);
        if (isLocal && (['pdf', 'avif', 'gif'].includes(rawFormat) || removeBg || stickerOutline || Boolean(stickerCaption) || hasCloudOnlyInput)) {
            isLocal = false;
            if (localModeCheckbox) localModeCheckbox.checked = false;
            updateLocalModeUI();
        }
        const targetKb = getTargetSizeKb();
        const uploadFormat = rawFormat === 'pdf' ? 'jpg' : rawFormat;
        const wmPos = watermarkPosSelect ? watermarkPosSelect.value : 'bottom_right';
        const total = indicesToRun.length;
        let completed = 0;

        updateSubmitButtonState();
        progressContainer.classList.remove('hidden');
        actionsHeader.classList.add('hidden');
        progressFill.style.width = '0%';
        progressText.textContent = `0 / ${total} (0%)`;

        let localLogoBitmap = null;
        if (isLocal && watermarkLogoFile) {
            try {
                localLogoBitmap = await loadBitmapOrImage(watermarkLogoFile);
            } catch (_) {}
        }

        for (let step = 0; step < total; step++) {
            const i = indicesToRun[step];
            const file = selectedFiles[i];

            if (isLocal) {
                try {
                    const outBlob = await compressLocallyInBrowser(file, {
                        targetKb,
                        format: uploadFormat,
                        geometryKey: geometrySelect.value,
                        watermarkText: wmText,
                        watermarkPos: wmPos
                    }, localLogoBitmap);

                    if (!outBlob) throw new Error('Local encoding failed');
                    const blobUrl = URL.createObjectURL(outBlob);
                    resultObjectUrls.push(blobUrl);

                    const baseName = file.name.replace(/\.[^.]+$/, '') || 'image';
                    const outName = prefix ? `${prefix}_${i + 1}.${uploadFormat}` : `${baseName}.${uploadFormat}`;
                    const origKb = file.size / 1024;
                    const newKb = outBlob.size / 1024;
                    const targetMet = newKb <= targetKb;

                    localOutputs.push({ name: outName, blob: outBlob, url: blobUrl });
                    processedFilenames.push(outName);
                    totalOrigKb += origKb;
                    totalNewKb += newKb;

                    appendSuccessItem({
                        new_name: outName,
                        original_size_kb: origKb,
                        size_kb: newKb,
                        target_met: targetMet,
                        download_url: blobUrl
                    }, file, i);
                } catch (err) {
                    lastFailedCount++;
                    appendErrorItem(file.name, err.message, i);
                }
            } else {
                const maxMb = accountState.limits.max_upload_mb || 5;
                if (file.size > maxMb * 1024 * 1024) {
                    lastFailedCount++;
                    const errMsg = currentLang === 'en'
                        ? `Exceeds current plan limit (${maxMb} MB)`
                        : `超過目前方案單張上限 (${maxMb} MB)`;
                    appendErrorItem(file.name, errMsg, i);
                } else {
                    const geoCfg = GEOMETRY_MAP[geometrySelect.value] || GEOMETRY_MAP.original;
                    const formData = new FormData();
                    formData.append('image', file);
                    formData.append('batch_id', currentBatchId);
                    formData.append('target_size_kb', String(targetKb));
                    formData.append('output_format', uploadFormat);
                    formData.append('strip_exif', stripExifCheckbox.checked ? 'true' : 'false');
                    formData.append('square_pad', geoCfg.squarePad ? 'true' : 'false');
                    if (removeBg) formData.append('remove_bg', 'true');
                    if (stickerOutline) formData.append('sticker_outline', 'true');
                    if (stickerCaption) formData.append('sticker_caption', stickerCaption);
                    if (geoCfg.maxDimension) formData.append('max_dimension', geoCfg.maxDimension);
                    if (geoCfg.aspectCrop) formData.append('aspect_crop', geoCfg.aspectCrop);
                    if (wmText) {
                        formData.append('watermark_text', wmText);
                        formData.append('watermark_pos', wmPos);
                    }
                    if (watermarkLogoFile) {
                        formData.append('watermark_logo', watermarkLogoFile);
                        formData.append('watermark_pos', wmPos);
                    }
                    if (prefix) {
                        formData.append('prefix', prefix);
                        formData.append('index', String(i + 1));
                    }

                    try {
                        const response = await fetch('/upload', {
                            method: 'POST',
                            headers: { 'X-Lang': currentLang },
                            body: formData
                        });
                        const payload = await response.json().catch(() => ({}));
                        if (!response.ok) {
                            if (payload.code === 'PRO_FEATURE_REQUIRED') {
                                showInlineNotice(payload.error, true);
                            }
                            throw new Error(payload.error || `HTTP ${response.status}`);
                        }
                        processedFilenames.push(payload.new_name);
                        totalOrigKb += payload.original_size_kb || 0;
                        totalNewKb += payload.size_kb || 0;
                        appendSuccessItem(payload, file, i);
                        if (payload.account) {
                            accountState = payload.account;
                            renderAccountState();
                        }
                    } catch (err) {
                        lastFailedCount++;
                        appendErrorItem(file.name, err.message, i);
                    }
                }
            }

            completed++;
            const percent = Math.round((completed / total) * 100);
            progressFill.style.width = `${percent}%`;
            progressText.textContent = `${completed} / ${total} (${percent}%)`;
        }

        if (localLogoBitmap && typeof localLogoBitmap.close === 'function') {
            try { localLogoBitmap.close(); } catch (_) {}
        }

        if (!isLocal && rawFormat === 'pdf' && processedFilenames.some((n) => !n.toLowerCase().endsWith('.pdf'))) {
            try {
                const pdfRes = await fetch('/prepare_pdf', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', 'X-Lang': currentLang },
                    body: JSON.stringify({
                        batch_id: currentBatchId,
                        filenames: processedFilenames
                    })
                });
                const pdfPayload = await pdfRes.json().catch(() => ({}));
                if (pdfRes.ok && pdfPayload.download_url) {
                    currentPdfUrl = pdfPayload.download_url;
                } else {
                    showInlineNotice(pdfPayload.error || 'PDF merge failed', pdfPayload.code === 'PRO_FEATURE_REQUIRED');
                }
            } catch (err) {
                showInlineNotice(err.message, false);
            }
        }

        isProcessing = false;
        updateSubmitButtonState();

        if (processedFilenames.length > 0 || retryableIndices.length > 0) {
            actionsHeader.classList.remove('hidden');
            updateCompletionBannerText();
            actionsHeader.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    }

    submitBtn.addEventListener('click', () => runBatchCompression(null));

    if (downloadPdfBtn) {
        downloadPdfBtn.addEventListener('click', () => {
            if (!currentPdfUrl) return;
            const link = document.createElement('a');
            link.style.display = 'none';
            link.href = currentPdfUrl;
            link.download = 'merged_images.pdf';
            document.body.appendChild(link);
            link.click();
            link.remove();
        });
    }

    downloadZipBtn.addEventListener('click', async () => {
        if (processedFilenames.length === 0) return;

        downloadZipBtn.disabled = true;
        downloadZipBtn.textContent = t('btnZipPacking');
        const smartZipName = buildSmartZipFilename(getTargetSizeKb());

        try {
            if (localOutputs.length > 0) {
                const zipBlob = await buildLocalZipBlob(localOutputs);
                const zipUrl = URL.createObjectURL(zipBlob);
                resultObjectUrls.push(zipUrl);
                const link = document.createElement('a');
                link.style.display = 'none';
                link.href = zipUrl;
                link.download = smartZipName;
                document.body.appendChild(link);
                link.click();
                link.remove();
            } else if (currentBatchId) {
                const response = await fetch('/prepare_zip', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', 'X-Lang': currentLang },
                    body: JSON.stringify({
                        batch_id: currentBatchId,
                        filenames: processedFilenames
                    })
                });
                const payload = await response.json().catch(() => ({}));
                if (!response.ok || !payload.download_url) {
                    throw new Error(payload.error || `HTTP ${response.status}`);
                }

                const link = document.createElement('a');
                link.style.display = 'none';
                link.href = payload.download_url;
                link.download = smartZipName;
                document.body.appendChild(link);
                link.click();
                link.remove();
            }
        } catch (err) {
            showInlineNotice(err.message, false);
        } finally {
            downloadZipBtn.disabled = false;
            downloadZipBtn.textContent = t('btnZip');
        }
    });

    function savePrefs() {
        try {
            localStorage.setItem('pixion_prefs', JSON.stringify({
                targetKb: getTargetSizeKb(),
                format: outputFormatSelect.value,
                geometry: geometrySelect.value,
                stripExif: Boolean(stripExifCheckbox.checked),
                localMode: Boolean(localModeCheckbox && localModeCheckbox.checked),
                prefix: prefixInput ? prefixInput.value.trim() : '',
                watermarkText: watermarkTextInput ? watermarkTextInput.value.trim() : '',
                stickerCaption: stickerCaptionInput ? stickerCaptionInput.value.trim() : ''
            }));
        } catch (_) {}
    }

    function restorePrefs() {
        try {
            const raw = localStorage.getItem('pixion_prefs');
            if (!raw) return false;
            const prefs = JSON.parse(raw);
            if (prefs.targetKb) targetSizeInput.value = Math.min(10240, Math.max(50, parseInt(prefs.targetKb, 10) || 500));
            if (prefs.format) outputFormatSelect.value = prefs.format;
            if (prefs.geometry && GEOMETRY_MAP[prefs.geometry]) {
                const geoCfg = GEOMETRY_MAP[prefs.geometry];
                geometrySelect.value = (geoCfg.squarePad && !isUserPro()) ? 'original' : prefs.geometry;
            }
            if (typeof prefs.stripExif === 'boolean') stripExifCheckbox.checked = prefs.stripExif;
            if (typeof prefs.localMode === 'boolean' && localModeCheckbox && outputFormatSelect.value !== 'pdf') {
                localModeCheckbox.checked = prefs.localMode;
            }
            if (prefs.prefix && prefixInput) prefixInput.value = prefs.prefix;
            if (prefs.watermarkText && watermarkTextInput) watermarkTextInput.value = prefs.watermarkText;
            if (prefs.stickerCaption && stickerCaptionInput) stickerCaptionInput.value = prefs.stickerCaption;
            return true;
        } catch (_) {
            return false;
        }
    }

    [targetSizeInput, outputFormatSelect, geometrySelect, stripExifCheckbox, localModeCheckbox].forEach((el) => {
        if (el) el.addEventListener('change', savePrefs);
    });
    platformPills.forEach((pill) => pill.addEventListener('click', savePrefs));
    document.querySelectorAll('.preset-btn').forEach((btn) => btn.addEventListener('click', savePrefs));

    function initDefaultPreset() {
        const path = window.location.pathname || '/';
        const initialKb = parseInt(targetSizeInput.value, 10);
        if (path === '/images-to-pdf') {
            applyPlatformPreset('merge_pdf', false);
        } else if (path === '/sticker-maker') {
            applyPlatformPreset('sticker', false);
            if (advancedDrawer) advancedDrawer.open = true;
        } else if (path === '/compress-to-1mb' || initialKb === 1000) {
            applyPlatformPreset('photo_1mb', false);
        } else if (path === '/batch-rename-jpg') {
            applyPlatformPreset('daily_500', false);
            if (advancedDrawer) advancedDrawer.open = true;
        } else if (initialKb === 200) {
            applyPlatformPreset('form', false);
        } else if (!restorePrefs()) {
            applyPlatformPreset('daily_500', false);
        } else {
            setActivePlatformPill('custom');
        }
    }

    initDefaultPreset();
    applyLanguage();
    fetchAccountState();
});