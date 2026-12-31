import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  Clock,
  Copy,
  ExternalLink,
  Layers,
  MessageCircle,
  PackageCheck,
  Phone,
  Play,
  QrCode,
  Share2,
  Target,
  Terminal,
  Users,
  X,
} from 'lucide-react'
import { CONTACT_INFO, PROJECTS } from '../data/smarttoolData'
import ThemeToggle from './ThemeToggle'

export default function ProjectDetailPage({
  project,
  onBackHome,
  onOpenProject,
  onOpenDemo,
  onOpenPayment,
  onCopyAndOpenZalo,
}) {
  const [copiedLink, setCopiedLink] = useState(false)
  const [lightboxSrc, setLightboxSrc] = useState(null)

  const shareUrl = `${CONTACT_INFO.siteUrl}/du-an/${project.slug}`
  const relatedProjects = PROJECTS.filter((p) => p.id !== project.id).slice(0, 3)

  useEffect(() => {
    document.title = `${project.title} — SmartTool`
    window.scrollTo({ top: 0 })
    return () => {
      document.title = 'SmartTool — Nguyễn Việt Huy · Code Tool Tự Động, Bot & Web Quản Lý'
    }
  }, [project])

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
    } catch {
      // Safe fallback
    }
    setCopiedLink(true)
    window.setTimeout(() => setCopiedLink(false), 1800)
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      {/* Simple Sticky Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-slate-950 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Về trang chủ</span>
            <span className="sm:hidden">Trang chủ</span>
          </button>

          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 cursor-pointer"
          >
            <span className="w-7 h-7 rounded-lg bg-slate-950 text-teal-400 flex items-center justify-center">
              <Terminal className="w-3.5 h-3.5" />
            </span>
            <span className="font-extrabold text-base tracking-tight">
              SMART<span className="accent-text-gradient">TOOL</span>
            </span>
          </button>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href={CONTACT_INFO.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                e.preventDefault()
                onCopyAndOpenZalo(
                  `Xin chào ${CONTACT_INFO.owner} (SmartTool)! Mình đang xem dự án "${project.title}" (${shareUrl}) và muốn tư vấn làm bản tương tự.`,
                  'Đã copy link dự án & đang mở Zalo!'
                )
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg accent-gradient accent-gradient-hover text-white text-xs sm:text-sm font-semibold cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span className="hidden sm:inline">Nhắn Zalo</span>
              <span className="sm:hidden">Zalo</span>
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10">
        {/* Breadcrumb Header */}
        <div className="rounded-2xl bg-white border border-slate-200 px-5 py-4 flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-slate-500">
          <button type="button" onClick={onBackHome} className="hover:text-teal-700 cursor-pointer">
            Trang chủ
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-slate-600">Dự án mẫu</span>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="font-semibold text-[#0F172A] truncate">{project.title}</span>
        </div>

        {/* Title & 2-Column Case Study Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Main Content */}
          <article className="lg:col-span-8 space-y-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                <span className="px-2.5 py-1 rounded-md bg-teal-50 border border-teal-200 text-teal-800 font-bold">
                  {project.code}
                </span>
                <span className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 font-sans font-semibold">
                  {project.category}
                </span>
                <span
                  className={`px-2.5 py-1 rounded-md font-sans font-semibold border ${
                    project.isSample
                      ? 'bg-sky-50 border-sky-200 text-sky-800'
                      : 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  }`}
                >
                  {project.badgeText || (project.isSample ? 'Bản mẫu tham khảo' : 'Dự án thực tế Live')}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
                {project.title}
              </h1>

              <p className="text-base text-slate-600 leading-relaxed">{project.shortDesc}</p>
            </div>

            {/* Metadata Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-xl bg-white border border-slate-200 p-3.5">
                <div className="text-[11px] font-mono text-slate-400">ĐỐI TƯỢNG</div>
                <div className="text-xs sm:text-sm font-bold text-[#0F172A] mt-0.5 leading-snug">
                  {project.clientType}
                </div>
              </div>
              <div className="rounded-xl bg-white border border-slate-200 p-3.5">
                <div className="text-[11px] font-mono text-slate-400">THỜI GIAN</div>
                <div className="text-xs sm:text-sm font-bold text-[#0F172A] mt-0.5 inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-teal-600" />
                  {project.duration}
                </div>
              </div>
              <div className="rounded-xl bg-white border border-slate-200 p-3.5">
                <div className="text-[11px] font-mono text-slate-400">CHI PHÍ THAM KHẢO</div>
                <div className="text-xs sm:text-sm font-mono font-bold text-teal-700 mt-0.5">
                  {project.priceRange}
                </div>
              </div>
              <div className="rounded-xl bg-white border border-slate-200 p-3.5">
                <div className="text-[11px] font-mono text-slate-400">PHỤ TRÁCH</div>
                <div className="text-xs sm:text-sm font-bold text-[#0F172A] mt-0.5">
                  {CONTACT_INFO.owner}
                </div>
              </div>
            </div>

            {/* Gallery Screenshots */}
            {project.gallery && project.gallery.length > 0 && (
              <div className="space-y-4">
                <figure className="rounded-2xl bg-white border border-slate-200 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setLightboxSrc(project.gallery[0])}
                    className="block w-full text-left cursor-zoom-in group"
                  >
                    <img
                      src={project.gallery[0].src}
                      alt={project.gallery[0].caption}
                      className="w-full h-auto block transition-transform duration-300 group-hover:scale-[1.01]"
                    />
                  </button>
                  <figcaption className="px-4 py-3 text-xs text-slate-600 bg-slate-50 border-t border-slate-200">
                    {project.gallery[0].caption}{' '}
                    <span className="text-slate-400">(Bấm ảnh để phóng to)</span>
                  </figcaption>
                </figure>

                {project.gallery.length > 1 && (
                  <div
                    className={`grid gap-4 ${
                      project.gallery.length === 3 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'
                    }`}
                  >
                    {project.gallery.slice(1).map((shot) => (
                      <figure
                        key={shot.src}
                        className="rounded-2xl bg-white border border-slate-200 overflow-hidden flex flex-col"
                      >
                        <button
                          type="button"
                          onClick={() => setLightboxSrc(shot)}
                          className="flex-1 flex items-center justify-center w-full text-left cursor-zoom-in group bg-slate-950 overflow-hidden"
                        >
                          <img
                            src={shot.src}
                            alt={shot.caption}
                            className="w-full h-full object-contain block transition-transform duration-300 group-hover:scale-[1.01]"
                          />
                        </button>
                        <figcaption className="px-4 py-3 text-xs text-slate-600 bg-slate-50 border-t border-slate-200 mt-auto">
                          {shot.caption}{' '}
                          <span className="text-slate-400">(Bấm ảnh để phóng to)</span>
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Direct Purchase Packages (for ready-to-buy products like PRJ-05) */}
            {project.purchasePackages && project.purchasePackages.length > 0 && (
              <section className="rounded-2xl bg-white border-2 border-teal-500/50 p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="font-mono text-[11px] font-bold text-teal-700 uppercase">
                      // MUA &amp; NHẬN LINK TẠO BẢN SAO NGAY
                    </div>
                    <h2 className="text-lg sm:text-xl font-extrabold text-[#0F172A] mt-0.5">
                      Chọn gói phù hợp · Dùng trọn đời 0đ/tháng
                    </h2>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.purchasePackages.map((pkg) => (
                    <div
                      key={pkg.id}
                      className={`flex flex-col rounded-2xl border p-4 sm:p-5 ${
                        pkg.recommended
                          ? 'bg-teal-50/70 border-teal-400'
                          : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-sm font-bold text-[#0F172A]">{pkg.name}</span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-semibold shrink-0 ${
                            pkg.recommended
                              ? 'bg-teal-600 text-white'
                              : 'bg-slate-200 text-slate-700'
                          }`}
                        >
                          {pkg.badge}
                        </span>
                      </div>

                      <div className="font-mono text-2xl font-extrabold text-teal-700 mb-3">
                        {pkg.priceLabel}
                      </div>

                      <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 mb-4 flex-1">
                        {pkg.perks.map((perk) => (
                          <li key={perk} className="flex items-start gap-2">
                            <Check className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                            <span>{perk}</span>
                          </li>
                        ))}
                      </ul>

                      <button
                        type="button"
                        onClick={() =>
                          onOpenPayment({
                            amount: pkg.price,
                            note: pkg.transferNote,
                            label: `${pkg.name} — ${project.code}`,
                            trackLabel: pkg.id,
                          })
                        }
                        className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer transition-all ${
                          pkg.recommended
                            ? 'accent-gradient accent-gradient-hover text-white'
                            : 'bg-slate-950 hover:bg-slate-800 text-white'
                        }`}
                      >
                        <QrCode className="w-4 h-4" />
                        Mua gói {pkg.priceLabel} (QR MB)
                      </button>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-xs text-slate-600 leading-relaxed">
                  <strong>Cách nhận file (nhanh trong vài phút):</strong> ① Bấm{' '}
                  <strong>Mua gói</strong> → quét mã VietQR MB Bank (đã điền sẵn số tiền &amp; nội
                  dung) → ② Bấm <strong>Xác nhận qua Zalo {CONTACT_INFO.zaloDisplay}</strong> gửi
                  kèm ảnh bill → ③ Nhận ngay <strong>link Tạo bản sao Google Sheet</strong> + hướng
                  dẫn chi tiết (hoặc lịch cài hộ qua Ultraview/Zalo).
                </div>
              </section>
            )}

            {/* Demo Preview Callout */}
            <div className="rounded-2xl bg-teal-50 border border-teal-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="font-mono text-[11px] font-bold text-teal-800 uppercase">
                  // BẢN DEMO {project.code}
                </div>
                <div className="text-sm sm:text-base font-bold text-[#0F172A] mt-0.5">
                  Xem thử giao diện trên Desktop, Tablet &amp; Mobile
                </div>
              </div>

              <div className="flex flex-wrap gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onOpenDemo(project)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl accent-gradient accent-gradient-hover text-white text-xs sm:text-sm font-semibold cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  Xem Demo tương tác
                </button>
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-teal-300 text-teal-900 hover:bg-teal-100/60 text-xs sm:text-sm font-semibold"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Mở Live
                  </a>
                )}
              </div>
            </div>

            {/* Challenge & Solution */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white border border-slate-200 p-5">
                <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 mb-2">
                  // BÀI TOÁN THỰC TẾ
                </h2>
                <p className="text-sm text-slate-700 leading-relaxed">{project.challenge}</p>
              </div>
              <div className="rounded-2xl bg-white border border-teal-200 p-5">
                <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-teal-700 mb-2">
                  // GIẢI PHÁP SMARTTOOL
                </h2>
                <p className="text-sm text-slate-700 leading-relaxed">{project.solution}</p>
              </div>
            </div>

            {/* Features */}
            <section className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6">
              <h2 className="text-base sm:text-lg font-bold text-[#0F172A] flex items-center gap-2 mb-4">
                <Target className="w-5 h-5 text-teal-600" />
                Các tính năng chính
              </h2>
              <ul className="space-y-2.5">
                {project.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 stroke-[2.5]" />
                    </span>
                    <span className="leading-relaxed">{feat}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Target Audience */}
            <section className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6">
              <h2 className="text-base sm:text-lg font-bold text-[#0F172A] flex items-center gap-2 mb-4">
                <Users className="w-5 h-5 text-sky-600" />
                Giải pháp này phù hợp với ai?
              </h2>
              <ul className="space-y-2">
                {(project.targetAudience || []).map((aud) => (
                  <li key={aud} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-teal-600 shrink-0" />
                    <span className="leading-relaxed">{aud}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Architecture & Deliverables */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <section className="rounded-2xl bg-white border border-slate-200 p-5">
                <h2 className="text-sm font-bold text-[#0F172A] flex items-center gap-2 mb-3">
                  <Layers className="w-4.5 h-4.5 text-teal-600" />
                  Nền tảng &amp; công nghệ
                </h2>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
                  {(project.architecture || []).map((item) => (
                    <li key={item} className="leading-relaxed">
                      • {item}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="rounded-2xl bg-white border border-slate-200 p-5">
                <h2 className="text-sm font-bold text-[#0F172A] flex items-center gap-2 mb-3">
                  <PackageCheck className="w-4.5 h-4.5 text-sky-600" />
                  Hạng mục bàn giao
                </h2>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
                  {(project.deliverables || []).map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            {/* White-label / Build similar pitch */}
            <section className="rounded-2xl bg-slate-950 text-white border border-slate-800 p-6 space-y-3">
              <h2 className="text-lg font-bold">Xây dựng phiên bản tương tự cho riêng bạn</h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Toàn bộ giao diện, tên cột Excel, luồng duyệt đơn và phân quyền đều được{' '}
                <strong className="text-white">tùy biến lại 100%</strong> theo đúng quy trình thực
                tế của bạn — không ép dùng khung cứng. Trao đổi trực tiếp cùng {CONTACT_INFO.owner},
                báo giá rõ trước khi code.
              </p>
              <div className="flex flex-wrap gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    onCopyAndOpenZalo(
                      `Xin chào ${CONTACT_INFO.owner} (SmartTool)! Mình muốn xây dựng bản tương tự dự án "${project.title}" (${project.priceRange}).`,
                      'Đã copy yêu cầu & đang mở Zalo!'
                    )
                  }
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl accent-gradient accent-gradient-hover text-white text-sm font-semibold cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  Nhận báo giá bản tương tự
                </button>
                <a
                  href={CONTACT_INFO.telUrl}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-100 text-sm font-semibold"
                >
                  <Phone className="w-4 h-4 text-teal-400" />
                  Gọi {CONTACT_INFO.zaloPhone}
                </a>
              </div>
            </section>

            {/* Share Bar */}
            <div className="rounded-2xl bg-white border border-slate-200 px-5 py-4 flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700">
                <Share2 className="w-4 h-4 text-teal-600" />
                Chia sẻ dự án này:
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 cursor-pointer"
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      Đã copy link
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy link dự án
                    </>
                  )}
                </button>
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1877F2] text-white text-xs font-semibold hover:opacity-90"
                >
                  Chia sẻ Facebook
                </a>
              </div>
            </div>
          </article>

          {/* Right STICKY CTA Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
            <div className="rounded-2xl bg-slate-950 text-white border border-slate-800 p-6 space-y-4">
              <div className="font-mono text-[11px] text-teal-400 uppercase font-semibold">
                // TƯ VẤN TRỰC TIẾP 1-1
              </div>
              <h3 className="text-lg font-extrabold leading-snug">
                Cần làm sản phẩm tương tự theo đúng nhu cầu của bạn?
              </h3>
              <div className="flex items-center gap-3 pt-1">
                <div className="w-11 h-11 rounded-xl accent-gradient flex items-center justify-center font-mono font-extrabold text-white shrink-0">
                  NH
                </div>
                <div>
                  <div className="font-bold text-sm text-white">{CONTACT_INFO.owner}</div>
                  <div className="font-mono text-xs text-teal-300">{CONTACT_INFO.zaloDisplay}</div>
                </div>
              </div>

              <div className="space-y-2.5 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    onCopyAndOpenZalo(
                      `Xin chào ${CONTACT_INFO.owner} (SmartTool)! Mình vừa xem "${project.title}" (${shareUrl}) và muốn tư vấn báo giá.`,
                      'Đã copy yêu cầu & đang mở Zalo!'
                    )
                  }
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl accent-gradient accent-gradient-hover text-white text-sm font-semibold cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  Copy &amp; Nhắn Zalo
                </button>
                <a
                  href={CONTACT_INFO.telUrl}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white text-sm font-semibold"
                >
                  <Phone className="w-4 h-4 text-teal-400" />
                  Gọi ngay {CONTACT_INFO.zaloPhone}
                </a>
                <button
                  type="button"
                  onClick={onOpenPayment}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-teal-500/40 text-teal-300 text-xs font-semibold cursor-pointer"
                >
                  <QrCode className="w-4 h-4" />
                  Xem mã QR đặt cọc (MB Bank)
                </button>
              </div>

              <div className="pt-3 border-t border-slate-800 text-[11px] text-slate-400 space-y-1">
                <div>✔ Báo giá trọn gói trước khi code</div>
                <div>✔ Bảo hành sửa lỗi miễn phí 30 ngày</div>
                <div>✔ Không qua trung gian, phản hồi ≤ 30 phút</div>
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200 p-5">
              <div className="text-xs font-mono font-semibold text-slate-400 uppercase mb-2.5">
                Tech stack
              </div>
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-mono text-xs font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>

        {/* Related Projects */}
        <section className="pt-6 border-t border-slate-200">
          <div className="flex items-center justify-between gap-2 mb-5">
            <h2 className="text-xl font-extrabold text-[#0F172A]">Các dự án mẫu khác</h2>
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-teal-700 hover:text-teal-900 cursor-pointer"
            >
              Xem tất cả
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {relatedProjects.map((rel) => (
              <button
                key={rel.id}
                type="button"
                onClick={() => onOpenProject(rel)}
                className="text-left group rounded-2xl bg-white border border-slate-200 overflow-hidden hover:border-teal-400 transition-colors cursor-pointer flex flex-col"
              >
                {rel.image && (
                  <img
                    src={rel.image}
                    alt={rel.title}
                    className="w-full h-36 object-cover border-b border-slate-200 group-hover:scale-[1.02] transition-transform"
                  />
                )}
                <div className="p-4 flex-1 flex flex-col">
                  <div className="font-mono text-[10.5px] text-teal-700 font-semibold mb-1">
                    {rel.code} · {rel.priceRange}
                  </div>
                  <div className="font-bold text-sm text-[#0F172A] leading-snug">{rel.title}</div>
                </div>
              </button>
            ))}
          </div>
        </section>
      </main>

      {/* Lightbox Modal for full-screen screenshot zoom */}
      {lightboxSrc && (
        <div
          className="fixed inset-0 z-[85] bg-slate-950/90 p-4 flex items-center justify-center"
          onClick={() => setLightboxSrc(null)}
        >
          <button
            type="button"
            aria-label="Đóng ảnh"
            onClick={() => setLightboxSrc(null)}
            className="absolute top-4 right-4 w-10 h-10 rounded-xl bg-slate-800 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <figure className="max-w-5xl w-full space-y-2" onClick={(e) => e.stopPropagation()}>
            <img
              src={lightboxSrc.src}
              alt={lightboxSrc.caption}
              className="w-full h-auto max-h-[82vh] object-contain rounded-xl"
            />
            <figcaption className="text-center text-xs text-slate-300">
              {lightboxSrc.caption}
            </figcaption>
          </figure>
        </div>
      )}
    </div>
  )
}
