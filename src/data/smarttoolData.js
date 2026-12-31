export const CONTACT_INFO = {
  brand: 'SMARTTOOL',
  brandName: 'SmartTool',
  owner: 'Nguyễn Việt Huy',
  role: 'Founder SmartTool · Tool, Bot & Web Developer',
  tagline: 'Code Tool Tự Động, Bot & Web Quản Lý Theo Đúng Nhu Cầu',
  // Đặt file ảnh chân dung tại public/avatar.jpg rồi đổi thành '/avatar.jpg' để hiển thị ngay
  avatarUrl: null,
  zaloPhone: '0386331428',
  zaloDisplay: '0386 331 428',
  zaloUrl: 'https://zalo.me/0386331428',
  telUrl: 'tel:0386331428',
  facebookUrl: 'https://facebook.com/smarttoolcode',
  facebookLabel: 'facebook.com/smarttoolcode',
  githubUrl: 'https://github.com/zietwyyy',
  githubLabel: 'github.com/zietwyyy',
  siteUrl: 'https://smarttoolcode.pages.dev',
  workingHours: '08:00 – 22:00 (Thứ 2 – Chủ Nhật)',
}

export const PAYMENT_INFO = {
  bankName: 'MB Bank',
  bankShort: 'MB',
  bankBin: '970422',
  accountNumber: '79888886868686',
  accountDisplay: '7988 8886 8686 86',
  accountName: 'NGUYEN VIET HUY',
  staticQrImage: '/mb-qr.png',
  defaultNote: 'SMARTTOOL',
}

export const DEVELOPER_STACK = [
  'Python',
  'Pandas / OpenPyXL',
  'React + Tailwind',
  'Node.js',
  'Telegram Bot API',
  'Cloudflare Pages',
  'PostgreSQL',
  'Webhook / REST API',
]

export const formatVND = (amount) => {
  if (amount >= 1_000_000) {
    const tr = amount / 1_000_000
    const formatted = Number.isInteger(tr) ? tr.toString() : tr.toFixed(1).replace(/\.0$/, '')
    return `${formatted}tr`
  }
  return `${Math.round(amount / 1_000)}k`
}

export const formatVNDFull = (amount) => {
  return new Intl.NumberFormat('vi-VN').format(amount) + 'đ'
}

export const SERVICES = [
  {
    id: 'excel-tool',
    code: 'MOD-01',
    title: 'Tool Python / Excel',
    priceLabel: 'Từ 300k',
    minPrice: 300_000,
    maxPrice: 700_000,
    delivery: '1–2 ngày',
    icon: 'FileSpreadsheet',
    bentoSpan: 'md:col-span-7',
    summary:
      'Tự động hóa xử lý bảng tính, gộp/lọc file dữ liệu lớn, tách báo cáo và chuyển đổi định dạng chỉ với 1 click.',
    scopes: [
      'Gộp, tách, lọc & đối chiếu hàng chục file Excel/CSV tự động',
      'Chuẩn hóa dữ liệu, xóa trùng lặp, tạo báo cáo tổng hợp định kỳ',
      'Đóng gói file chạy .exe tiện lợi (không cần cài Python) hoặc Macro/VBA',
      'Kèm hướng dẫn sử dụng chi tiết bằng hình ảnh / video ngắn',
    ],
  },
  {
    id: 'telegram-bot',
    code: 'MOD-02',
    title: 'Bot Telegram & Tự động hóa',
    priceLabel: 'Từ 500k',
    minPrice: 500_000,
    maxPrice: 1_200_000,
    delivery: '2–3 ngày',
    icon: 'Bot',
    bentoSpan: 'md:col-span-5',
    summary:
      'Bot thông báo đơn hàng, đồng bộ API giữa Google Sheet, Website, CRM và tự động hóa tác vụ lặp lại 24/7.',
    scopes: [
      'Bắn thông báo đơn hàng mới, lịch nhắc trực tiếp qua Telegram',
      'Tích hợp Webhook / REST API với Website, Google Sheet, CRM',
      'Chạy tự động theo lịch (Cronjob) và ghi log xử lý lỗi rõ ràng',
      'Hỗ trợ triển khai cloud hoặc VPS tiết kiệm chi phí',
    ],
  },
  {
    id: 'landing-web',
    code: 'MOD-03',
    title: 'Web / Landing Page',
    priceLabel: 'Từ 700k',
    minPrice: 700_000,
    maxPrice: 1_500_000,
    delivery: '2–3 ngày',
    icon: 'Globe',
    highlightBadge: '0đ phí Cloudflare',
    bentoSpan: 'md:col-span-5',
    summary:
      'Landing Page bán hàng, giới thiệu dịch vụ hoặc profile tốc độ cao, chuẩn SEO và tối ưu hiển thị mobile.',
    scopes: [
      'Bố cục hiện đại, rõ ràng, tối ưu chuyển đổi Zalo / Form nhanh',
      'Triển khai Cloudflare Pages — 0đ phí duy trì hosting hàng tháng',
      'SSL HTTPS sẵn sàng, gắn form về Telegram / Google Sheet',
      'Dễ dàng cập nhật nội dung & hỗ trợ gắn tên miền riêng',
    ],
  },
  {
    id: 'inventory-web',
    code: 'MOD-04',
    title: 'Phần mềm quản lý kho / bán hàng mini',
    priceLabel: 'Từ 2.5tr',
    minPrice: 2_500_000,
    maxPrice: 4_500_000,
    delivery: '4–7 ngày',
    icon: 'LayoutDashboard',
    bentoSpan: 'md:col-span-7',
    summary:
      'Hệ thống web quản lý nhập-xuất-tồn, đơn hàng, công nợ và doanh thu gọn nhẹ, dùng mượt trên máy tính & điện thoại.',
    scopes: [
      'Quản lý danh mục sản phẩm, phiếu nhập/xuất, cảnh báo sắp hết hàng',
      'Phân quyền tài khoản (Admin / Nhân viên) và lưu vết lịch sử thao tác',
      'Dashboard thống kê doanh thu, tồn kho theo ngày / tháng trực quan',
      'Sao lưu dữ liệu an toàn, hỗ trợ xuất báo cáo Excel nhanh chóng',
    ],
  },
]

export const ESTIMATOR_ADDONS = [
  {
    id: 'auth-role',
    label: 'Phân quyền tài khoản',
    desc: 'Admin, nhân viên, đăng nhập bảo mật & nhật ký thao tác',
    minAdd: 400_000,
    maxAdd: 700_000,
    daysAdd: 1,
    icon: 'ShieldCheck',
  },
  {
    id: 'export-report',
    label: 'Xuất Excel / PDF',
    desc: 'In phiếu, xuất báo cáo theo mẫu sẵn bằng 1 nút bấm',
    minAdd: 250_000,
    maxAdd: 450_000,
    daysAdd: 0.5,
    icon: 'FileDown',
  },
  {
    id: 'notify-bot',
    label: 'Thông báo Telegram / Zalo',
    desc: 'Gửi cảnh báo tức thì khi có đơn hàng, lỗi hoặc dữ liệu mới',
    minAdd: 300_000,
    maxAdd: 500_000,
    daysAdd: 0.5,
    icon: 'BellRing',
  },
  {
    id: 'mobile-ui',
    label: 'Giao diện mobile',
    desc: 'Tối ưu thao tác cảm ứng trên điện thoại & máy tính bảng',
    minAdd: 350_000,
    maxAdd: 600_000,
    daysAdd: 1,
    icon: 'Smartphone',
  },
]

export const PROJECT_FILTERS = [
  { id: 'all', label: 'Tất cả' },
  { id: 'warehouse', label: 'Web Quản Lý' },
  { id: 'excel', label: 'Tool Excel' },
  { id: 'telegram', label: 'Bot Telegram' },
  { id: 'landing', label: 'Landing Page' },
]

export const PROJECTS = [
  {
    id: 'sheet-telegram-shop',
    slug: 'google-sheet-quan-ly-don-hang-bao-telegram',
    code: 'PRJ-05',
    isSample: false,
    badgeText: 'Sản phẩm có sẵn · Chạy thật',
    featured: true,
    filterKey: 'telegram',
    title: 'Google Sheet Quản lý đơn hàng & Tự báo Telegram',
    category: 'Google Sheet + Apps Script',
    thumbnailType: 'telegram',
    image: '/projects/sheet-dashboard.png',
    demoUrl: null,
    priceRange: '79k – 149k',
    duration: 'Bàn giao ngay (5–10p cài)',
    clientType: 'Shop online / Quán nhỏ / Bán hàng FB·Zalo·TikTok',
    shortDesc:
      'Giải pháp thay thế phần mềm tính phí tháng: nhập đơn trên Google Sheet tự sinh mã, tự tính Thành tiền & Còn nợ, tự bắn tin báo đơn mới + trạng thái + báo cáo doanh thu 21h mỗi ngày về Telegram.',
    tags: ['Google Sheet', 'Apps Script', 'Telegram Bot', '0đ/tháng'],
    metrics: 'Dùng trọn đời · 0đ phí hàng tháng',
    challenge:
      'Nhiều chủ shop nhỏ bán trên Facebook, Zalo, TikTok ghi đơn bằng sổ tay hoặc file Excel thường nên dễ quên ai đã cọc/còn nợ, không biết lời hay lỗ theo từng kênh bán, và ngại chi 200k–500k/tháng cho phần mềm quản lý.',
    solution:
      'Đóng gói trọn bộ Google Sheet 4 tab (Tổng quan, Đơn hàng, Thu chi, Cài đặt) gắn mã Apps Script chạy miễn phí trên tài khoản Google của chính shop. Chỉ cần 1 click khởi tạo tự động là dùng được ngay trên máy tính & điện thoại.',
    features: [
      'Tab Tổng quan tự cập nhật 4 KPI (Doanh thu hôm nay, tháng này, Đã thu, Lợi nhuận ước tính) + thống kê theo trạng thái & kênh bán',
      'Tự sinh mã đơn DH-0001, tự điền ngày, tự tính Thành tiền & Còn nợ/COD (đơn Hủy tự loại khỏi doanh thu)',
      'Bắn tin Telegram tức thì khi nhập đủ đơn mới và khi đổi trạng thái đơn (nhắc nhẹ nếu Hoàn thành mà vẫn còn nợ)',
      'Đúng 21h mỗi tối tự gửi Báo cáo cuối ngày: số đơn, doanh thu, đã thu, còn nợ, chi phí, lợi nhuận & doanh thu từng kênh',
      'Có nút Lưu Token/Chat ID ẩn (Script Properties) để chia sẻ bảng cho nhân viên nhập đơn an toàn',
    ],
    targetAudience: [
      'Shop quần áo, mỹ phẩm, đồ ăn vặt, phụ kiện bán qua Facebook / Zalo / TikTok / Shopee',
      'Quán cafe, tiệm dịch vụ nhỏ muốn theo dõi đơn hàng & thu chi mà không tốn phí phần mềm',
      'Người cần tùy biến thêm quản lý tồn kho, phòng trọ, học viên, lịch hẹn spa (nhận chỉnh từ 250k)',
    ],
    architecture: [
      'Giao diện & lưu trữ: Google Sheets 4 tab (dùng mượt trên cả điện thoại lẫn máy tính)',
      'Tự động hóa: Google Apps Script cài installable trigger báo đơn tức thì & trigger hẹn giờ 21h (Asia/Ho_Chi_Minh)',
      'Thông báo: Telegram Bot API riêng của từng shop, có khóa chống gửi trùng & ẩn token an toàn',
    ],
    deliverables: [
      'Gói Tự dùng (79.000đ): Trọn bộ mã nguồn Code.gs + hướng dẫn cài chi tiết từng bước (5–10 phút)',
      'Gói Cài hộ tận nơi (149.000đ): Cài sẵn toàn bộ & kết nối Telegram qua Zalo / Ultraview xong mới bàn giao',
      'Gói Tùy chỉnh theo shop (250k – 500k): Thêm tồn kho, hoa hồng CTV hoặc nối Google Form / Landing Page',
    ],
    purchasePackages: [
      {
        id: 'sheet-79k',
        name: 'Gói Tự dùng trọn đời',
        price: 79_000,
        priceLabel: '79.000đ',
        transferNote: 'SMARTTOOL SHEET 79K',
        badge: 'Tự cài 5–10p',
        recommended: false,
        perks: [
          'Link Tạo bản sao Google Sheet (4 tab + code sẵn)',
          'Kèm file Code.gs & hướng dẫn cài từng bước',
          'Dùng trọn đời, 0đ phí duy trì hàng tháng',
        ],
      },
      {
        id: 'sheet-149k',
        name: 'Gói Cài hộ tận nơi',
        price: 149_000,
        priceLabel: '149.000đ',
        transferNote: 'SMARTTOOL SHEET 149K',
        badge: 'Khuyên dùng',
        recommended: true,
        perks: [
          'Toàn bộ gói Tự dùng + hỗ trợ cài qua Zalo/Ultraview',
          'Tạo & kết nối bot Telegram xong mới bàn giao',
          'Chỉnh sẵn tên shop & hướng dẫn dùng 1-1',
        ],
      },
    ],
    gallery: [
      {
        src: '/projects/sheet-dashboard.png',
        caption: 'Ảnh chụp thật tab Tổng quan: 4 thẻ KPI, trạng thái đơn và doanh thu theo kênh bán (Facebook / Zalo / TikTok / Shopee).',
      },
      {
        src: '/projects/sheet-telegram-order.jpg',
        caption: 'Ảnh chụp thật Telegram: kết nối thành công và nổ tin Đơn hàng mới #DH-0009 tự tính Thành tiền & Còn nợ.',
      },
      {
        src: '/projects/sheet-telegram-summary.jpg',
        caption: 'Ảnh chụp thật Telegram: cập nhật trạng thái (nhắc nợ tự động) và Báo cáo cuối ngày đầy đủ lời/lỗ theo kênh.',
      },
    ],
  },
  {
    id: 'excel-merger-exe',
    slug: 'tool-gop-va-loc-trung-excel-offline-exe',
    code: 'PRJ-06',
    isSample: false,
    badgeText: 'Sản phẩm có sẵn · File .EXE',
    featured: true,
    filterKey: 'excel',
    title: 'Tool Gộp & Lọc Trùng Nhiều File Excel / CSV (.exe)',
    category: 'Tool Windows Offline',
    thumbnailType: 'excel',
    image: '/projects/excel-merger-report.png',
    demoUrl: null,
    priceRange: '99k – 199k',
    duration: 'Bàn giao ngay (file .exe)',
    clientType: 'Shop Shopee·TikTok / Kế toán / Văn phòng',
    shortDesc:
      'Phần mềm Windows chạy 100% offline (không cần cài Python): bấm 1 nút gộp hàng chục file .xlsx/.xlsm/.csv khác thứ tự cột, lọc trùng theo Mã đơn hoặc SĐT, giữ nguyên số 0 đầu SĐT và xuất báo cáo tổng hợp đẹp.',
    tags: ['Windows .EXE', 'Python', 'OpenPyXL', '100% Offline'],
    metrics: 'Gộp 50 file trong < 1 giây · 0đ/tháng',
    challenge:
      'Chủ shop Shopee / TikTok / Facebook và nhân viên kế toán mỗi tuần phải mở hàng chục file Excel rời rạc (tên/thứ tự cột lộn xộn, nhiều dòng trống, trùng mã đơn hoặc SĐT), copy-paste thủ công mất 1–2 tiếng và rất dễ tính sai hoặc mất số 0 đầu số điện thoại.',
    solution:
      'Đóng gói sẵn 1 file chạy Windows SmartTool-Excel-Merger.exe duy nhất (23.5 MB, không cần cài Python hay gửi dữ liệu lên mạng). Tự căn chỉnh cột theo tên tiêu đề, chuẩn hóa khoảng trắng, lọc trùng thông minh và tách riêng dòng trùng sang sheet Dong_Trung để đối soát.',
    features: [
      'Gộp cùng lúc nhiều file .xlsx, .xlsm, .csv (hoặc quét nguyên 1 thư mục) kể cả khi thứ tự cột khác nhau',
      'Lọc trùng theo cột tùy chọn (Mã đơn, SĐT...) hoặc theo toàn bộ dòng; tách dòng trùng sang sheet riêng Dong_Trung',
      'Giữ nguyên số 0 đầu số điện thoại & tự chuyển chuỗi số CSV thành số thật để Excel tự tính SUM',
      'Tạo sẵn sheet Tong_Hop (4 KPI dòng gốc / sạch / trùng / trống, thống kê từng file nguồn & tự cộng tổng cột số)',
      'Chạy 100% offline trên Windows — bảo mật tuyệt đối file doanh thu, bảng lương và danh sách khách hàng',
    ],
    targetAudience: [
      'Chủ shop Shopee / TikTok Shop / Lazada cần gộp & đối soát đơn hàng từ nhiều nguồn',
      'Nhân viên kế toán, hành chính, sales cần gộp file danh sách khách hàng / lead Google Maps và lọc trùng SĐT',
      'Người không rành code muốn bấm 1 nút ra file Excel sạch đẹp, không phụ thuộc mạng hay phí tháng',
    ],
    architecture: [
      'Giao diện desktop: Python Tkinter thiết kế tiếng Việt rõ ràng, dễ dùng cho người không chuyên IT',
      'Lõi xử lý bảng tính: OpenPyXL + bộ đọc CSV đa bảng mã (UTF-8 BOM / CP1258) bảo toàn tiếng Việt & SĐT',
      'Đóng gói phát hành: PyInstaller xuất 1 file .exe duy nhất chạy offline trên Windows 10/11',
    ],
    deliverables: [
      'Gói Tự dùng (99.000đ): File chạy SmartTool-Excel-Merger.exe + bộ 3 file mẫu test + hướng dẫn chi tiết',
      'Gói Cài & chỉnh mẫu (199.000đ): Test trực tiếp trên bộ file thực tế của shop/công ty qua Zalo / Ultraview',
      'Gói Tùy chỉnh sâu (350k – 650k): Map tên cột khác nhau, đối chiếu tiền COD lệch, xuất mẫu kế toán riêng',
    ],
    purchasePackages: [
      {
        id: 'excel-99k',
        name: 'Gói Tự dùng trọn đời (.exe)',
        price: 99_000,
        priceLabel: '99.000đ',
        transferNote: 'SMARTTOOL EXCEL 99K',
        badge: 'Dùng offline',
        recommended: false,
        perks: [
          'File SmartTool-Excel-Merger.exe (chạy ngay, khỏi cài Python)',
          'Kèm bộ file mẫu test & hướng dẫn sử dụng chi tiết',
          'Dùng trọn đời trên máy Windows, 0đ phí tháng',
        ],
      },
      {
        id: 'excel-199k',
        name: 'Gói Test & chỉnh mẫu thực tế',
        price: 199_000,
        priceLabel: '199.000đ',
        transferNote: 'SMARTTOOL EXCEL 199K',
        badge: 'Khuyên dùng',
        recommended: true,
        perks: [
          'Toàn bộ gói Tự dùng + hỗ trợ qua Zalo / Ultraview',
          'Chạy thử & kiểm tra khớp trên file thật của shop/công ty',
          'Tinh chỉnh nhẹ cột lọc trùng / cột cộng tổng theo nhu cầu',
        ],
      },
    ],
    gallery: [
      {
        src: '/projects/excel-merger-report.png',
        caption: 'Kết quả thật xuất từ tool trên bộ 3 file mẫu (Shopee + TikTok + CSV): 14 dòng gốc → 9 sạch · 3 trùng tách riêng · 2 trống bỏ, tự cộng SL = 15 & Thành tiền = 3,690,000.',
      },
      {
        src: '/projects/excel-merger-ui.png',
        caption: 'Ảnh chụp thật giao diện Windows SmartTool-Excel-Merger.exe (tiếng Việt, chạy 100% offline).',
      },
    ],
  },
  {
    id: 'beauty-landing-template',
    slug: 'mau-landing-page-spa-nail-cat-toc-dat-lich',
    code: 'PRJ-07',
    isSample: false,
    badgeText: 'Mẫu web Live · Mở xem thật',
    featured: true,
    filterKey: 'landing',
    title: 'Landing Page Spa · Nail · Salon Tóc (Hình ảnh & Đặt lịch)',
    category: 'Web / Landing Page',
    thumbnailType: 'landing',
    image: '/projects/beauty-template-desktop.png',
    demoUrl: '/mau-web/spa-nail-hair',
    priceRange: '800k – 1.5tr',
    duration: '2–3 ngày bàn giao',
    clientType: 'Tiệm Nail / Spa / Gội dưỡng sinh / Salon tóc',
    shortDesc:
      'Mẫu web làm đẹp tông kem – hồng đất sang trọng (bấm Mở Live xem & đặt lịch thử ngay): trưng bày ảnh không gian/mẫu nail sắc nét, bảng giá lọc theo nhóm, chọn giờ hẹn online & bản đồ chỉ đường. Chạy 0đ hosting Cloudflare.',
    tags: ['React', 'Cloudflare 0đ', 'Lookbook + Đặt lịch', 'Telegram'],
    metrics: '0đ phí hosting · Tối ưu khoe ảnh & chốt lịch',
    challenge:
      'Các tiệm Spa, Nail, Gội đầu dưỡng sinh và Salon tóc có rất nhiều hình ảnh đẹp nhưng đăng Facebook/TikTok dễ trôi bài, khách khó tìm lại bảng giá đầy đủ, hay nhắn hỏi "giá sao, còn lịch không" lặp đi lặp lại mỗi ngày.',
    solution:
      'Xây dựng trang web boutique riêng cho tiệm: trưng bày bộ ảnh mẫu & không gian rõ nét (có phóng to), bảng giá minh bạch lọc theo nhóm (Nail / Spa / Tóc), khách tự chọn dịch vụ + khung giờ rảnh đặt trước — chủ tiệm nhận lịch thẳng về Telegram.',
    features: [
      'Thiết kế tông kem – hồng đất tinh tế, nổi bật hình ảnh thực tế của tiệm (có phóng to ảnh xem kỹ mẫu)',
      '3 khối dịch vụ chính kèm bảng giá lọc theo nhóm (Nail & Sơn gel / Spa & Gội dưỡng sinh / Tóc & Tạo kiểu)',
      'Khách tự chọn nhiều dịch vụ, xem tạm tính ngay trên trang và chọn ngày + khung giờ rảnh để đặt lịch',
      'Báo lịch hẹn tức thì về Telegram chủ tiệm + sẵn nút chỉ đường Google Maps & Zalo, 0đ phí hosting/tháng',
    ],
    targetAudience: [
      'Tiệm Nail, Mi, Gội đầu dưỡng sinh muốn khoe bộ ảnh mẫu đẹp & bảng giá gọn gàng gửi khách',
      'Spa mini, thẩm mỹ viện nhỏ, salon tóc muốn có link gắn bio TikTok / Facebook / Google Maps tăng uy tín',
      'Chủ tiệm muốn khách tự đặt khung giờ trước, giảm bớt tình trạng trả lời tin nhắn hỏi giá lặp lại',
    ],
    architecture: [
      'Frontend: React + Tailwind CSS tối ưu tốc độ tải ảnh đẹp & mượt trên điện thoại iPhone/Android',
      'Tách biệt giao diện thương hiệu: dễ thay 100% ảnh thật, logo, màu sắc, tên dịch vụ của tiệm bạn',
      'Hosting & API: Cloudflare Pages 0đ/tháng + Pages Functions bắn lịch hẹn thẳng về Telegram',
    ],
    deliverables: [
      'Gói Cơ bản (800.000đ): Thay 100% tên tiệm, ảnh thật, bảng giá, địa chỉ Maps & deploy Cloudflare 0đ',
      'Gói Full (1.500.000đ): Kèm nối form đặt lịch về Telegram + Google Sheet lưu khách & mã VietQR đặt cọc',
      'Hỗ trợ tối ưu dung lượng ảnh đẹp sắc nét & bảo hành kỹ thuật 30 ngày sau bàn giao',
    ],
    purchasePackages: [
      {
        id: 'beauty-800k',
        name: 'Gói Web Hình ảnh & Bảng giá',
        price: 800_000,
        priceLabel: '800.000đ',
        transferNote: 'SMARTTOOL WEB SPA 800K',
        badge: '0đ hosting',
        recommended: false,
        perks: [
          'Thay 100% logo, ảnh thật, bảng giá & địa chỉ Maps',
          'Gallery phóng to mẫu đẹp, mượt trên điện thoại',
          'Deploy sẵn Cloudflare Pages 0đ phí duy trì/tháng',
        ],
      },
      {
        id: 'beauty-1500k',
        name: 'Gói Full + Đặt lịch Telegram',
        price: 1_500_000,
        priceLabel: '1.500.000đ',
        transferNote: 'SMARTTOOL WEB SPA 1TR5',
        badge: 'Khuyên dùng',
        recommended: true,
        perks: [
          'Toàn bộ gói Cơ bản + nối lịch hẹn về Telegram chủ tiệm',
          'Tích hợp Google Sheet quản lý khách & QR đặt cọc',
          'Hỗ trợ gắn tên miền riêng & bảo hành 30 ngày',
        ],
      },
    ],
    gallery: [
      {
        src: '/projects/beauty-template-desktop.png',
        caption: 'Ảnh chụp thật trang mẫu sống Luna Beauty — Spa, Nail & Hair tại /mau-web/spa-nail-hair.',
      },
      {
        src: '/projects/beauty/beauty-hero.jpg',
        caption: 'Ảnh không gian boutique tông kem – hồng đất ấm áp (ảnh minh họa mẫu, thay bằng ảnh thật của tiệm).',
      },
      {
        src: '/projects/beauty/beauty-spa.jpg',
        caption: 'Ảnh dịch vụ gội đầu dưỡng sinh thảo dược & chăm sóc da thư giãn.',
      },
    ],
  },
  {
    id: 'warehouse-rbac',
    slug: 'he-thong-quan-ly-nhap-xuat-va-phan-quyen',
    code: 'PRJ-01',
    isSample: true,
    filterKey: 'warehouse',
    title: 'Hệ thống quản lý nhập-xuất & phân quyền',
    category: 'Web Quản Lý Mini',
    thumbnailType: 'warehouse',
    image: '/projects/warehouse-desktop.png',
    demoUrl: null,
    priceRange: '2.8tr – 3.9tr',
    duration: '5 ngày',
    clientType: 'Cửa hàng / Kho vật tư nhỏ',
    shortDesc:
      'Quản lý tồn kho đa chi nhánh, lập phiếu nhập/xuất, kiểm soát quyền hạn nhân viên và thống kê doanh thu trực quan.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'RBAC'],
    metrics: 'Giảm sai sót tồn kho rõ rệt',
    challenge:
      'Nhiều cửa hàng và kho vật tư nhỏ đang quản lý hàng trăm mã hàng bằng nhiều file Excel rời rạc giữa nhiều nhân viên, dễ lệch số liệu nhập–xuất và khó biết ai đã chỉnh sửa phiếu.',
    solution:
      'SmartTool thiết kế web app gọn nhẹ chạy thẳng trên trình duyệt (dùng tốt cả máy tính & điện thoại), tách rõ quyền Admin và Nhân viên kho, tự động trừ tồn khi xuất phiếu và lưu vết toàn bộ lịch sử thao tác.',
    features: [
      'Đăng nhập & phân quyền chi tiết: Chủ shop, Quản lý kho, Nhân viên bán hàng',
      'Tạo phiếu nhập/xuất nhanh, tự động tính giá vốn & cảnh báo tồn kho tối thiểu',
      'Xuất báo cáo nhập–xuất–tồn ra file Excel chỉ với 1 click',
      'Giao diện responsive chuẩn mobile giúp kiểm kho trực tiếp bằng điện thoại',
    ],
    targetAudience: [
      'Chủ shop phụ kiện, điện tử, thời trang hoặc kho vật tư 1–3 chi nhánh',
      'Đội ngũ nhỏ muốn thoát cảnh chia sẻ nhiều file Excel dễ lệch số',
      'Người cần phân quyền rõ Admin / Nhân viên nhưng không muốn trả phí SaaS hàng tháng',
    ],
    architecture: [
      'Giao diện: React + Tailwind CSS tốc độ cao, tối ưu thao tác nhanh trên điện thoại & desktop',
      'Backend & Phân quyền: Node.js REST API + RBAC middleware kiểm soát chặt quyền theo vai trò',
      'Cơ sở dữ liệu: PostgreSQL hoặc Cloudflare D1 (tối ưu chi phí vận hành theo quy mô)',
    ],
    deliverables: [
      'Web app deploy sẵn kèm HTTPS bảo mật',
      'Tài khoản Admin & mẫu phân quyền nhân viên',
      'Hướng dẫn sử dụng & hỗ trợ sửa lỗi 30 ngày sau bàn giao',
    ],
    gallery: [
      {
        src: '/projects/warehouse-desktop.png',
        caption: 'Bản mẫu tham khảo: Dashboard tồn kho, cảnh báo sắp hết hàng và nhật ký phân quyền Admin / Nhân viên.',
      },
    ],
  },
  {
    id: 'excel-merger',
    slug: 'tool-loc-va-gop-file-excel-tu-dong',
    code: 'PRJ-02',
    isSample: true,
    filterKey: 'excel',
    title: 'Tool lọc & gộp file Excel tự động',
    category: 'Tool Python / Excel',
    thumbnailType: 'excel',
    image: '/projects/excel-desktop.png',
    demoUrl: null,
    priceRange: '350k – 650k',
    duration: '2 ngày',
    clientType: 'Kế toán / Vận hành TMĐT',
    shortDesc:
      'Gộp hàng chục file báo cáo bán hàng từ nhiều nguồn, tự lọc dữ liệu trùng, chuẩn hóa cột và xuất file tổng hợp trong 2.3 giây.',
    tags: ['Python', 'Pandas', 'OpenPyXL', 'File .EXE'],
    metrics: 'Tiết kiệm hàng giờ thao tác lặp lại',
    challenge:
      'Bộ phận kế toán / vận hành sàn TMĐT mỗi tuần phải tổng hợp thủ công 20–40 file Excel xuất từ Shopee, TikTok Shop và đơn vị vận chuyển với tên cột không đồng nhất.',
    solution:
      'Xây dựng công cụ desktop kéo–thả (.exe) không yêu cầu cài đặt môi trường Python. Tự động nhận diện cột chuẩn, lọc dòng trùng mã đơn, cảnh báo lệch tiền COD và xuất file báo cáo có định dạng sẵn.',
    features: [
      'Xử lý đồng thời 50+ file .xlsx / .csv chỉ trong vài giây',
      'Tự động phát hiện trùng mã đơn, thiếu số điện thoại hoặc lệch tiền thu hộ',
      'Ghi log rõ ràng những dòng lỗi sang sheet riêng để nhân viên kiểm tra nhanh',
      'Chạy 100% offline trên Windows, bảo mật tuyệt đối dữ liệu nội bộ',
    ],
    targetAudience: [
      'Chủ shop Shopee / TikTok Shop / Lazada cần đối soát đơn & phí vận chuyển',
      'Nhân viên kế toán, hành chính hay tổng hợp báo cáo từ nhiều chi nhánh',
      'Người không rành code nhưng muốn bấm 1 nút là ra file Excel sạch đẹp',
    ],
    architecture: [
      'Core xử lý dữ liệu: Python + Pandas tối ưu đọc/gộp hàng nghìn dòng trong vài giây',
      'Định dạng xuất báo cáo: OpenPyXL tự kẻ bảng, tô màu cảnh báo và gắn công thức SUM',
      'Đóng gói phát hành: PyInstaller xuất 1 file .exe chạy ngay trên Windows không cần cài thêm',
    ],
    deliverables: [
      'File chạy .exe hoàn chỉnh dùng offline trên Windows',
      'Cấu hình chuẩn hóa đúng theo mẫu file Excel thực tế của bạn',
      'Video ngắn / tài liệu hướng dẫn thao tác chi tiết',
    ],
    gallery: [
      {
        src: '/projects/excel-desktop.png',
        caption: 'Bản mẫu tham khảo: Giao diện nạp nhiều file .xlsx/.csv, tùy chọn lọc trùng và log kết quả 2.3s.',
      },
    ],
  },
  {
    id: 'telegram-order-bot',
    slug: 'bot-thong-bao-don-hang-telegram',
    code: 'PRJ-03',
    isSample: true,
    filterKey: 'telegram',
    title: 'Bot thông báo đơn hàng Telegram',
    category: 'Bot & Tự Động Hóa',
    thumbnailType: 'telegram',
    image: '/projects/telegram-desktop.png',
    demoUrl: null,
    priceRange: '550k – 950k',
    duration: '2 ngày',
    clientType: 'Shop online / Dịch vụ tư vấn',
    shortDesc:
      'Tự động bắn tin nhắn chi tiết mỗi khi có đơn hàng mới từ Website/Google Sheet vào nhóm Telegram kèm nút xác nhận trạng thái.',
    tags: ['Node.js', 'Telegram API', 'Webhook', 'Sheet'],
    metrics: 'Phản hồi đơn dưới 2 giây',
    challenge:
      'Chủ shop thường bỏ lỡ đơn hàng đặt ngoài giờ hành chính trên Landing Page hoặc Google Form vì phải mở bảng tính kiểm tra thủ công liên tục.',
    solution:
      'Thiết lập Webhook kết nối trực tiếp Form website và Google Sheet tới Telegram Bot. Nhân viên nhận thông báo ngay lập tức và có thể bấm nút xác nhận trạng thái ngay trong khung chat.',
    features: [
      'Gửi đầy đủ tên khách, SĐT, sản phẩm, giá trị đơn & nguồn truy cập',
      'Nút bấm tương tác ngay trong Telegram: Xác nhận đơn, Đã giao, Hủy đơn',
      'Tự động đồng bộ trạng thái ngược lại Google Sheet / Database báo cáo',
      'Báo cáo tổng kết số đơn & doanh thu tự động cuối ngày lúc 21:00',
    ],
    targetAudience: [
      'Shop bán hàng qua Landing Page, Google Form hoặc website cá nhân',
      'Đội ngũ tư vấn dịch vụ cần bắt lead ngay khi khách để lại SĐT',
      'Chủ doanh nghiệp nhỏ muốn nhận báo cáo tổng kết cuối ngày tự động trên điện thoại',
    ],
    architecture: [
      'Kết nối sự kiện: Webhook / Cloudflare Workers tiếp nhận đơn tức thì 24/7',
      'Kênh thông báo: Telegram Bot API (gửi tin HTML rõ ràng, không tốn phí SMS)',
      'Lưu trữ & đồng bộ: Google Sheets API hoặc Cloudflare D1 lưu vết mọi yêu cầu',
    ],
    deliverables: [
      'Bot Telegram riêng do chính bạn nắm giữ Token',
      'Kết nối live vào form website hoặc Google Sheet hiện có',
      'Hướng dẫn tự thêm/bớt người nhận thông báo trong nhóm',
    ],
    gallery: [
      {
        src: '/projects/telegram-desktop.png',
        caption: 'Bản mẫu tham khảo: Sơ đồ luồng Webhook 24/7 và giao diện tin báo đơn + báo cáo tổng kết cuối ngày.',
      },
    ],
  },
  {
    id: 'smarttool-landing-case',
    slug: 'landing-page-cloudflare-0d-form-telegram-ai',
    code: 'PRJ-04',
    isSample: false,
    filterKey: 'landing',
    title: 'Landing Page 0đ hosting + Form Telegram & Bot AI',
    category: 'Web / Landing Page',
    thumbnailType: 'landing',
    image: '/projects/landing-desktop.png',
    demoUrl: 'https://smarttoolcode.pages.dev/',
    priceRange: '700k – 1.5tr+',
    duration: '2–3 ngày',
    clientType: 'Dự án thực tế của SmartTool',
    shortDesc:
      'Chính là hệ thống bạn đang xem: Bento Grid tốc độ cao, chuẩn SEO, chạy 0đ trên Cloudflare Pages, tích hợp D1, Telegram Relay, VietQR và Bot AI.',
    tags: ['React', 'Tailwind', 'Cloudflare D1', 'Gemini AI'],
    metrics: '0đ phí duy trì hosting/tháng',
    challenge:
      'Nhiều cá nhân và cửa hàng muốn có web dịch vụ chuyên nghiệp, tự tính báo giá nhanh, quản lý đơn hàng gọn và nhận khách qua Zalo/Telegram nhưng không muốn tốn phí thuê server hàng tháng.',
    solution:
      'Xây dựng kiến trúc hiện đại với React + Vite triển khai trên Cloudflare Pages kèm Serverless Functions (/api/contact, /api/chat, /api/admin/*), D1 SQLite miễn phí, VietQR MB Bank và tối ưu SEO/OpenGraph.',
    features: [
      'Tốc độ tải nhanh, chuẩn mobile, có sẵn ảnh bìa og-image cho Zalo / Messenger',
      '0đ chi phí hosting & HTTPS tự động trên hạ tầng Cloudflare Pages',
      'Công cụ tự ước tính chi phí, mã QR thanh toán động & Bot CSKH AI 24/7',
      'Trang quản trị /admin bảo mật: theo dõi lượt truy cập, đơn hàng & công nợ',
    ],
    targetAudience: [
      'Freelancer, chủ shop, spa, dịch vụ kỹ thuật muốn có web bán hàng chuyên nghiệp 0đ hosting',
      'Người cần nhận thông tin khách thẳng về Telegram thay vì kiểm tra email thủ công',
      'Đội nhóm muốn tích hợp luôn báo giá nhanh, QR đặt cọc và trang quản trị mini',
    ],
    architecture: [
      'Frontend: React + Vite + Tailwind CSS, thiết kế Bento Grid tối ưu tốc độ & SEO kỹ thuật',
      'Serverless API: Cloudflare Pages Functions nối Telegram Bot API & Gemini 3.1 Flash Lite',
      'Database: Cloudflare D1 (SQLite) lưu sự kiện truy cập, đơn hàng và nhật ký chat',
    ],
    deliverables: [
      'Website live trên Cloudflare Pages kèm HTTPS miễn phí',
      'Đủ bộ favicon SVG, apple-touch-icon, ảnh bìa chia sẻ og-image 1200×630',
      'Khai báo sẵn robots.txt, sitemap.xml & dữ liệu cấu trúc JSON-LD',
    ],
    gallery: [
      {
        src: '/projects/landing-desktop.png',
        caption: 'Ảnh chụp thực tế trang smarttoolcode.pages.dev trên máy tính (Bento Grid + Terminal chạy log).',
      },
      {
        src: '/og-image.png',
        caption: 'Ảnh bìa chia sẻ OpenGraph 1200×630 tối ưu hiển thị trên Messenger, Facebook và Zalo.',
      },
    ],
  },
]

export const PROCESS_STEPS = [
  {
    step: '01',
    code: 'STEP_01',
    title: 'Gửi mô tả & xem demo',
    desc: 'Bạn gửi ngắn gọn bài toán, file Excel mẫu hoặc luồng công việc hiện tại qua Zalo. Nguyễn Việt Huy trao đổi trực tiếp, không qua trung gian và gửi ý tưởng / bản demo mẫu tương ứng.',
    tag: 'Phản hồi trong 30 phút',
    icon: 'MessageSquareText',
  },
  {
    step: '02',
    code: 'STEP_02',
    title: 'Làm bản chạy thử & báo giá rõ',
    desc: 'Thống nhất phạm vi tính năng, báo giá trọn gói minh bạch trước khi triển khai. Làm bản chạy thử để bạn kiểm tra thực tế và tinh chỉnh sát nhu cầu sử dụng.',
    tag: 'Không phát sinh phí ẩn',
    icon: 'TerminalSquare',
  },
  {
    step: '03',
    code: 'STEP_03',
    title: 'Bàn giao & hỗ trợ kỹ thuật',
    desc: 'Bàn giao đầy đủ tool/source hoặc triển khai lên Cloudflare (0đ phí hosting), kèm hướng dẫn chi tiết. Đồng hành hỗ trợ sửa lỗi và nâng cấp khi công việc mở rộng.',
    tag: 'Bàn giao nhanh 2–5 ngày',
    icon: 'ShieldCheck',
  },
]

export const COMPARISON_ROWS = [
  {
    aspect: 'Chi phí sử dụng',
    saas: 'Trả phí định kỳ 200k – 1.5tr/tháng, càng dùng lâu càng tốn',
    smarttool: 'Đầu tư 1 lần duy nhất từ 300k, Landing Page 0đ hosting Cloudflare',
  },
  {
    aspect: 'Mức độ khớp nghiệp vụ',
    saas: 'Đóng gói sẵn, dư nhiều nút không dùng nhưng thiếu đúng thứ cần',
    smarttool: 'Code đúng luồng file Excel, quy trình bán hàng/kho của riêng bạn',
  },
  {
    aspect: 'Quyền chủ động dữ liệu',
    saas: 'Phụ thuộc nền tảng bên thứ 3, khó tùy biến xuất báo cáo riêng',
    smarttool: 'Tool .exe chạy offline bảo mật hoặc database/code bạn toàn quyền nắm giữ',
  },
  {
    aspect: 'Hỗ trợ khi gặp vướng mắc',
    saas: 'Qua tổng đài / ticket chờ phản hồi',
    smarttool: 'Nhắn Zalo trực tiếp Nguyễn Việt Huy — không qua trung gian, xử lý gọn',
  },
]

export const FAQ_ITEMS = [
  {
    id: 'faq-payment',
    question: 'Thanh toán và chia đợt như thế nào?',
    answer:
      'Với tool nhỏ dưới 700k, bạn xem bản chạy thử/demo ổn rồi thanh toán 1 lần khi bàn giao. Với dự án lớn hơn (bot phức tạp, web quản lý mini), hai bên thường chia 2 đợt minh bạch: cọc nhỏ để bắt đầu triển khai, phần còn lại thanh toán sau khi nghiệm thu đúng yêu cầu.',
  },
  {
    id: 'faq-hosting',
    question: 'Landing Page và Web có tốn phí duy trì hàng tháng không?',
    answer:
      'Với Landing Page và Web tĩnh triển khai trên Cloudflare Pages, chi phí hosting là 0đ/tháng kèm HTTPS miễn phí và không giới hạn băng thông thông thường. Bạn chỉ phát sinh chi phí khi tự muốn mua thêm tên miền riêng (như .com, .vn, .io.vn) hoặc dùng VPS cho hệ thống backend/database lớn.',
  },
  {
    id: 'faq-security',
    question: 'Dữ liệu Excel và thông tin kinh doanh của tôi có được bảo mật không?',
    answer:
      'Có. Các tool Python/Excel đóng gói dạng .exe chạy hoàn toàn offline trên máy tính của bạn nên dữ liệu nội bộ không gửi lên bất kỳ server ngoài nào. Khi gửi yêu cầu làm tool, bạn chỉ cần gửi file mẫu đã ẩn tên khách/thông tin nhạy cảm.',
  },
  {
    id: 'faq-delivery',
    question: 'Khi bàn giao tôi nhận được những gì?',
    answer:
      'Tùy loại sản phẩm: tool desktop (.exe không cần cài Python) hoặc web đã deploy sẵn trên Cloudflare/server, kèm tài liệu hoặc video ngắn hướng dẫn sử dụng chi tiết. Nếu cần bàn giao mã nguồn để nội bộ tự quản lý, mình thống nhất rõ ngay từ bước báo giá.',
  },
  {
    id: 'faq-support',
    question: 'Sau khi bàn giao có được bảo hành và sửa lỗi không?',
    answer:
      'Có. Trong phạm vi tính năng đã thống nhất ban đầu, SmartTool hỗ trợ sửa lỗi miễn phí 30 ngày nếu phát sinh trục trặc khi sử dụng thực tế. Trường hợp bạn muốn bổ sung tính năng mới hoặc đổi cấu trúc file đầu vào, mình sẽ báo chi phí nâng cấp rất nhẹ nhàng.',
  },
  {
    id: 'faq-timeline',
    question: 'Mất bao lâu để hoàn thành và có được xem thử trước không?',
    answer:
      'Tool Excel/Python đơn giản thường xong trong 1–2 ngày; Bot Telegram hoặc Landing Page khoảng 2–3 ngày; Web quản lý mini khoảng 4–7 ngày. Trước khi chốt bàn giao, mình luôn gửi bản chạy thử / link preview để bạn test trực tiếp trên máy và điện thoại.',
  },
]

export const POLICIES = [
  {
    id: 'warranty',
    title: 'Chính sách bảo hành & sửa lỗi',
    items: [
      'Hỗ trợ sửa lỗi miễn phí 30 ngày sau bàn giao đối với mọi lỗi phát sinh trong phạm vi tính năng đã chốt ban đầu.',
      'Các yêu cầu mở rộng tính năng mới, thay đổi cấu trúc file đầu vào hoặc đổi giao diện lớn sẽ được báo chi phí bổ sung rõ ràng trước khi làm.',
      'Thời gian phản hồi kỹ thuật trong giờ hỗ trợ (08:00 – 22:00) thông qua Zalo chính chủ 0386 331 428.',
    ],
  },
  {
    id: 'privacy',
    title: 'Cam kết bảo mật dữ liệu',
    items: [
      'SmartTool không chia sẻ, mua bán hay công khai file Excel, danh sách khách hàng, số điện thoại hoặc dữ liệu nghiệp vụ bạn gửi để làm tool.',
      'Các tool Python / Excel đóng gói .exe chạy hoàn toàn offline trên máy tính của bạn; dữ liệu không truyền qua bên thứ 3.',
      'Với tính năng Telegram / AI / Database, các khóa bí mật (token, API key, mật khẩu Admin) được lưu trong biến môi trường mã hóa trên tài khoản Cloudflare của bạn.',
      'Website ghi nhận thống kê truy cập ẩn danh cơ bản (khu vực, trình duyệt, nguồn giới thiệu, IP đã che 1 phần dạng 14.161.xxx.xxx) chỉ để cải thiện dịch vụ — không thu thập tên/SĐT khi bạn chưa tự điền form.',
    ],
  },
  {
    id: 'payment',
    title: 'Quy định đặt cọc & hoàn tiền',
    items: [
      'Dự án nhỏ dưới 700k: khách xem bản chạy thử ổn định rồi thanh toán 1 lần khi bàn giao.',
      'Dự án từ 700k trở lên: thường chia 2 đợt minh bạch (cọc trước 30–50% để triển khai, thanh toán phần còn lại sau khi nghiệm thu).',
      'Chỉ chuyển khoản vào duy nhất tài khoản chính chủ MB Bank · STK 79888886868686 · NGUYEN VIET HUY sau khi đã chốt báo giá qua Zalo 0386 331 428.',
      'Nếu SmartTool không thể hoàn thành đúng phạm vi kỹ thuật đã cam kết, hai bên thống nhất hoàn trả phần tiền cọc tương ứng chưa thực hiện.',
    ],
  },
]
