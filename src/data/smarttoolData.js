export const CONTACT_INFO = {
  brand: 'SMARTTOOL',
  brandName: 'SmartTool',
  owner: 'Nguyễn Huy',
  role: 'Founder SmartTool · Tool, Bot & Web Developer',
  tagline: 'Code Tool Tự Động, Bot & Web Quản Lý Theo Đúng Nhu Cầu',
  // Đặt file ảnh chân dung tại public/avatar.jpg rồi đổi thành '/avatar.jpg' để hiển thị ngay
  avatarUrl: null,
  zaloPhone: '0386331428',
  zaloDisplay: '0386 331 428',
  zaloUrl: 'https://zalo.me/0386331428',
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
    id: 'warehouse-rbac',
    code: 'PRJ-01',
    filterKey: 'warehouse',
    title: 'Hệ thống quản lý nhập-xuất & phân quyền',
    category: 'Web Quản Lý Mini',
    thumbnailType: 'warehouse',
    // Khi có ảnh chụp màn hình thật, bỏ vào public/projects/ và khai báo: image: '/projects/kho.png'
    image: null,
    // Link live/video demo thật (nếu có): demoUrl: 'https://...'
    demoUrl: null,
    priceRange: '2.8tr – 3.9tr',
    duration: '5 ngày',
    shortDesc:
      'Quản lý tồn kho đa chi nhánh, lập phiếu nhập/xuất, kiểm soát quyền hạn nhân viên và thống kê doanh thu trực quan.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'RBAC'],
    metrics: 'Giảm 70% sai sót tồn kho',
    challenge:
      'Khách hàng đang quản lý hơn 600 mã hàng bằng nhiều file Excel rời rạc giữa 3 nhân viên, thường xuyên bị lệch số liệu nhập-xuất và khó biết ai đã chỉnh sửa phiếu.',
    solution:
      'SmartTool xây dựng web app gọn nhẹ chạy trên trình duyệt, phân tách rõ quyền Admin và Nhân viên kho, tự động trừ tồn khi xuất phiếu và lưu vết toàn bộ lịch sử thao tác.',
    features: [
      'Đăng nhập & phân quyền chi tiết: Chủ shop, Quản lý kho, Nhân viên bán hàng',
      'Tạo phiếu nhập/xuất nhanh, tự động tính giá vốn & cảnh báo tồn kho tối thiểu',
      'Xuất báo cáo nhập-xuất-tồn ra file Excel chỉ với 1 click',
      'Giao diện chuẩn mobile giúp kiểm kho trực tiếp bằng điện thoại',
    ],
  },
  {
    id: 'excel-merger',
    code: 'PRJ-02',
    filterKey: 'excel',
    title: 'Tool lọc & gộp file Excel tự động',
    category: 'Tool Python / Excel',
    thumbnailType: 'excel',
    image: null,
    demoUrl: null,
    priceRange: '350k – 650k',
    duration: '2 ngày',
    shortDesc:
      'Gộp hàng chục file báo cáo bán hàng từ nhiều nguồn, tự lọc dữ liệu trùng, chuẩn hóa cột và xuất file tổng hợp trong 2.3 giây.',
    tags: ['Python', 'Pandas', 'OpenPyXL', 'File .EXE'],
    metrics: 'Tiết kiệm 10 giờ/tuần',
    challenge:
      'Bộ phận kế toán mỗi tuần phải tổng hợp thủ công 25–40 file Excel xuất từ sàn TMĐT và đơn vị vận chuyển với tên cột không đồng nhất.',
    solution:
      'Phát triển công cụ desktop kéo-thả (.exe) không yêu cầu cài đặt môi trường. Tự động nhận diện cột chuẩn, lọc dòng trùng mã đơn, tính chênh lệch phí và xuất file báo cáo có định dạng sẵn.',
    features: [
      'Xử lý đồng thời 50+ file .xlsx / .csv chỉ trong vài giây',
      'Tự động phát hiện trùng mã đơn, thiếu số điện thoại hoặc lệch tiền thu hộ',
      'Ghi log rõ ràng những dòng lỗi để nhân viên kiểm tra nhanh',
      'Chạy offline trên Windows, bảo mật dữ liệu nội bộ tuyệt đối',
    ],
  },
  {
    id: 'telegram-order-bot',
    code: 'PRJ-03',
    filterKey: 'telegram',
    title: 'Bot thông báo đơn hàng Telegram',
    category: 'Bot & Tự Động Hóa',
    thumbnailType: 'telegram',
    image: null,
    demoUrl: null,
    priceRange: '550k – 950k',
    duration: '2 ngày',
    shortDesc:
      'Tự động bắn tin nhắn chi tiết mỗi khi có đơn hàng mới từ Website/Google Sheet vào nhóm Telegram kèm nút xác nhận trạng thái.',
    tags: ['Node.js', 'Telegram API', 'Webhook', 'Sheet'],
    metrics: 'Phản hồi đơn dưới 2 giây',
    challenge:
      'Chủ shop thường bỏ lỡ đơn hàng đặt ngoài giờ hành chính trên Landing Page vì phải mở Google Sheet kiểm tra thủ công liên tục.',
    solution:
      'Thiết lập Webhook kết nối trực tiếp Form website và Google Sheet tới Telegram Bot. Nhân viên nhận thông báo ngay lập tức và có thể bấm nút "Xác nhận" ngay trong khung chat.',
    features: [
      'Gửi đầy đủ tên khách, SĐT, sản phẩm, giá trị đơn & nguồn truy cập',
      'Nút bấm tương tác ngay trong Telegram: Xác nhận đơn, Đã giao, Hủy đơn',
      'Tự động đồng bộ trạng thái ngược lại Google Sheet báo cáo',
      'Báo cáo tổng kết số đơn & doanh thu tự động lúc 21:00 mỗi ngày',
    ],
  },
  {
    id: 'smarttool-landing-case',
    code: 'PRJ-04',
    filterKey: 'landing',
    title: 'Landing Page 0đ hosting + Form báo Telegram',
    category: 'Web / Landing Page',
    thumbnailType: 'landing',
    image: null,
    demoUrl: 'https://smarttoolcode.pages.dev/',
    priceRange: '700k – 1.4tr',
    duration: '2–3 ngày',
    shortDesc:
      'Chính là trang web bạn đang xem: Bento Grid tốc độ cao, chuẩn SEO, chạy 0đ trên Cloudflare Pages và tích hợp sẵn Function bắn đơn về Telegram.',
    tags: ['React', 'Tailwind', 'Cloudflare Pages', 'SEO'],
    metrics: '0đ phí duy trì hosting/tháng',
    challenge:
      'Nhiều cá nhân và cửa hàng muốn có web giới thiệu dịch vụ chuyên nghiệp, tự tính báo giá nhanh và nhận khách qua Zalo/Telegram nhưng không muốn tốn phí server hàng tháng.',
    solution:
      'Xây dựng kiến trúc tĩnh với React + Vite triển khai trên Cloudflare Pages kèm Serverless Function (/api/contact) chuyển tiếp form thẳng vào Telegram, tối ưu OpenGraph & JSON-LD.',
    features: [
      'Tốc độ tải nhanh, chuẩn mobile, có sẵn ảnh bìa og-image cho Zalo / Messenger',
      '0đ chi phí hosting & HTTPS tự động trên hạ tầng Cloudflare',
      'Công cụ tự ước tính chi phí tương tác, copy yêu cầu gửi thẳng Zalo',
      'Chuẩn SEO kỹ thuật: sitemap.xml, robots.txt, JSON-LD, PWA manifest',
    ],
  },
]

export const PROCESS_STEPS = [
  {
    step: '01',
    code: 'STEP_01',
    title: 'Gửi mô tả & xem demo',
    desc: 'Bạn gửi ngắn gọn bài toán, file Excel mẫu hoặc luồng công việc hiện tại qua Zalo. Nguyễn Huy trao đổi trực tiếp, không qua trung gian và gửi ý tưởng / bản demo mẫu tương ứng.',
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
    smarttool: 'Nhắn Zalo trực tiếp Nguyễn Huy — không qua trung gian, xử lý gọn',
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
      'Có. Trong phạm vi tính năng đã thống nhất ban đầu, SmartTool hỗ trợ sửa lỗi miễn phí nếu phát sinh trục trặc khi sử dụng thực tế. Trường hợp bạn muốn bổ sung tính năng mới hoặc đổi cấu trúc file đầu vào, mình sẽ báo chi phí nâng cấp rất nhẹ nhàng.',
  },
  {
    id: 'faq-timeline',
    question: 'Mất bao lâu để hoàn thành và có được xem thử trước không?',
    answer:
      'Tool Excel/Python đơn giản thường xong trong 1–2 ngày; Bot Telegram hoặc Landing Page khoảng 2–3 ngày; Web quản lý mini khoảng 4–7 ngày. Trước khi chốt bàn giao, mình luôn gửi bản chạy thử / link preview để bạn test trực tiếp trên máy và điện thoại.',
  },
]
