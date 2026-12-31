import { useEffect } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  Clock,
  HelpCircle,
  MessageCircle,
  Phone,
  QrCode,
  Terminal,
} from 'lucide-react'
import { CONTACT_INFO, PROJECTS } from '../data/smarttoolData'
import { SERVICE_PAGES } from '../data/servicePages'
import ThemeToggle from './ThemeToggle'

export default function ServiceDetailPage({
  servicePage,
  onBackHome,
  onOpenService,
  onOpenProject,
  onOpenPayment,
  onCopyAndOpenZalo,
}) {
  const relatedProject = PROJECTS.find((p) => p.slug === servicePage.relatedProjectSlug)
  const otherServices = SERVICE_PAGES.filter((s) => s.id !== servicePage.id)
  const pageUrl = `${CONTACT_INFO.siteUrl}/dich-vu/${servicePage.slug}`

  useEffect(() => {
    document.title = servicePage.seoTitle
    const metaDesc = document.querySelector('meta[name="description"]')
    const prevDesc = metaDesc?.getAttribute('content') || ''
    if (metaDesc) metaDesc.setAttribute('content', servicePage.seoDescription)
    window.scrollTo({ top: 0 })
    return () => {
      document.title = 'SmartToolCode — Nguyễn Việt Huy · Code Tool Tự Động, Bot & Web Quản Lý'
      if (metaDesc && prevDesc) metaDesc.setAttribute('content', prevDesc)
    }
  }, [servicePage])

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      {/* Sticky Header */}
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
            <button
              type="button"
              onClick={() =>
                onCopyAndOpenZalo(
                  `Xin chào ${CONTACT_INFO.owner} (SmartToolCode)! Mình cần tư vấn dịch vụ "${servicePage.h1}" (${pageUrl}).`,
                  'Đã copy yêu cầu & đang mở Zalo!'
                )
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg accent-gradient accent-gradient-hover text-white text-xs sm:text-sm font-semibold cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span className="hidden sm:inline">Nhắn Zalo</span>
              <span className="sm:hidden">Zalo</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="rounded-2xl bg-white border border-slate-200 px-5 py-3.5 flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-slate-500"
        >
          <button type="button" onClick={onBackHome} className="hover:text-teal-700 cursor-pointer">
            Trang chủ
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span>Dịch vụ</span>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="font-semibold text-[#0F172A]">{servicePage.shortTitle}</span>
        </nav>

        {/* Main 2-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <article className="lg:col-span-8 space-y-6">
            {/* Hero block */}
            <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-teal-50 border border-teal-200 text-teal-800 text-xs font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-600" />
                {servicePage.badge}
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-[36px] font-extrabold text-[#0F172A] tracking-tight leading-tight">
                {servicePage.h1}
              </h1>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {servicePage.intro}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-mono text-slate-600">
                <span className="inline-flex items-center gap-1.5 font-bold text-teal-700">
                  {servicePage.priceLabel}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-sky-600" />
                  Bàn giao dự kiến: {servicePage.delivery}
                </span>
                <span>Phụ trách: {CONTACT_INFO.owner}</span>
              </div>
            </div>

            {/* Use Cases */}
            <section className="space-y-4">
              <h2 className="text-lg sm:text-xl font-extrabold text-[#0F172A]">
                Các bài toán thực tế nhận làm phổ biến nhất
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {servicePage.useCases.map((uc, idx) => (
                  <div
                    key={uc.title}
                    className="rounded-2xl bg-white border border-slate-200 p-5 hover:border-teal-400 transition-colors"
                  >
                    <div className="font-mono text-[11px] font-bold text-teal-700 mb-1.5">
                      0{idx + 1}
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-[#0F172A] mb-1.5 leading-snug">
                      {uc.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{uc.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Packages */}
            <section className="space-y-4">
              <h2 className="text-lg sm:text-xl font-extrabold text-[#0F172A]">
                Bảng giá &amp; phạm vi tham khảo
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {servicePage.packages.map((pkg, i) => (
                  <div
                    key={pkg.name}
                    className={`rounded-2xl p-6 border flex flex-col ${
                      i === 1
                        ? 'bg-slate-950 text-white border-slate-800'
                        : 'bg-white text-[#0F172A] border-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-bold text-base">{pkg.name}</span>
                      <span
                        className={`font-mono text-[11px] px-2 py-0.5 rounded-md ${
                          i === 1 ? 'bg-slate-800 text-teal-300' : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {pkg.time}
                      </span>
                    </div>
                    <div
                      className={`font-mono text-2xl font-extrabold mb-4 ${
                        i === 1 ? 'text-teal-400' : 'text-teal-700'
                      }`}
                    >
                      {pkg.price}
                    </div>
                    <ul className="space-y-2.5 text-sm flex-1 mb-5">
                      {pkg.items.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              i === 1 ? 'text-teal-400' : 'text-teal-600'
                            }`}
                          />
                          <span className={i === 1 ? 'text-slate-300' : 'text-slate-700'}>
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() =>
                        onCopyAndOpenZalo(
                          `Xin chào ${CONTACT_INFO.owner} (SmartToolCode)! Mình quan tâm gói "${pkg.name}" (${pkg.price}) trong dịch vụ ${servicePage.shortTitle}.`,
                          'Đã copy gói dịch vụ & đang mở Zalo!'
                        )
                      }
                      className={`w-full py-2.5 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer ${
                        i === 1
                          ? 'accent-gradient accent-gradient-hover text-white'
                          : 'bg-slate-950 hover:bg-slate-800 text-white'
                      }`}
                    >
                      Nhận báo giá gói này
                    </button>
                  </div>
                ))}
              </div>
            </section>

            {/* Related Project Case Study */}
            {relatedProject && (
              <section className="rounded-2xl bg-white border border-slate-200 overflow-hidden">
                <div className="grid grid-cols-1 sm:grid-cols-12 items-center">
                  {relatedProject.image && (
                    <div className="sm:col-span-5">
                      <img
                        src={relatedProject.image}
                        alt={relatedProject.title}
                        className="w-full h-48 sm:h-full object-cover border-b sm:border-b-0 sm:border-r border-slate-200"
                      />
                    </div>
                  )}
                  <div className="sm:col-span-7 p-5 sm:p-6 space-y-2.5">
                    <span className="font-mono text-[11px] font-bold text-teal-700 uppercase">
                      // DỰ ÁN MẪU LIÊN QUAN
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-[#0F172A]">
                      {relatedProject.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {relatedProject.shortDesc}
                    </p>
                    <button
                      type="button"
                      onClick={() => onOpenProject(relatedProject)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-900 pt-1 cursor-pointer"
                    >
                      Xem chi tiết Case Study
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </section>
            )}

            {/* Service FAQ */}
            <section className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 space-y-4">
              <h2 className="text-base sm:text-lg font-bold text-[#0F172A] flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-teal-600" />
                Câu hỏi thường gặp về {servicePage.shortTitle}
              </h2>
              <div className="divide-y divide-slate-100">
                {servicePage.faqs.map((faq) => (
                  <div key={faq.q} className="py-3.5 first:pt-0 last:pb-0">
                    <h3 className="text-sm font-bold text-[#0F172A] mb-1">{faq.q}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </section>
          </article>

          {/* Right Sticky CTA Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
            <div className="rounded-2xl bg-slate-950 text-white border border-slate-800 p-6 space-y-4">
              <div className="font-mono text-[11px] text-teal-400 uppercase font-semibold">
                // TRAO ĐỔI TRỰC TIẾP 1-1
              </div>
              <h3 className="text-lg font-extrabold leading-snug">
                Gửi bài toán hoặc file mẫu — nhận báo giá rõ trong 30 phút
              </h3>
              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() =>
                    onCopyAndOpenZalo(
                      `Xin chào ${CONTACT_INFO.owner} (SmartToolCode)! Mình muốn báo giá dịch vụ ${servicePage.shortTitle}.`,
                      'Đã copy lời chào & đang mở Zalo!'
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
                <div>✔ Làm bản chạy thử / demo kiểm tra</div>
                <div>✔ Bảo hành sửa lỗi miễn phí 30 ngày</div>
              </div>
            </div>
          </aside>
        </div>

        {/* Internal Links to Other Services */}
        <section className="pt-6 border-t border-slate-200">
          <h2 className="text-xl font-extrabold text-[#0F172A] mb-4">Các dịch vụ khác tại SmartToolCode</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {otherServices.map((srv) => (
              <button
                key={srv.id}
                type="button"
                onClick={() => onOpenService(srv)}
                className="text-left rounded-2xl bg-white border border-slate-200 p-5 hover:border-teal-400 transition-colors cursor-pointer flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="font-mono text-[11px] font-bold text-teal-700 mb-1">
                    {srv.code} · {srv.priceLabel}
                  </div>
                  <div className="font-bold text-sm text-[#0F172A] leading-snug mb-1.5">
                    {srv.h1}
                  </div>
                  <p className="text-xs text-slate-500 line-clamp-2">{srv.intro}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-sky-700">
                  Xem trang dịch vụ
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
