import {
  ArrowUpRight,
  Bot,
  Check,
  Clock,
  FileSpreadsheet,
  Globe,
  LayoutDashboard,
} from 'lucide-react'
import { SERVICES } from '../data/smarttoolData'
import { SERVICE_PAGES } from '../data/servicePages'

const ICON_MAP = {
  FileSpreadsheet,
  Globe,
  LayoutDashboard,
  Bot,
}

export default function Services({ onSelectServiceForEstimate, onOpenServicePage }) {
  return (
    <section id="dich-vu" className="scroll-mt-24 py-14 sm:py-18 lg:py-20 bg-[#F8FAFC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <span className="inline-block font-mono text-xs font-semibold uppercase tracking-wider text-teal-700 mb-2">
              // DỊCH VỤ &amp; MODULE CHÍNH
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight">
              Giải pháp gọn nhẹ, đúng nhu cầu thực tế
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-sm">
            Mọi sản phẩm đều báo giá trọn gói trước khi code và bàn giao kèm hướng dẫn rõ ràng.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 lg:gap-5">
          {SERVICES.map((service) => {
            const Icon = ICON_MAP[service.icon] || Globe
            return (
              <article
                key={service.id}
                className={`${service.bentoSpan} group flex flex-col h-full rounded-2xl bg-white border border-slate-200 p-6 hover:border-teal-400 transition-all duration-200`}
              >
                {/* Top Meta Row */}
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-xl bg-slate-950 text-teal-400 flex items-center justify-center shrink-0 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </span>
                    <div>
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                        {service.code}
                      </span>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg font-bold text-[#0F172A] leading-snug">
                          {service.title}
                        </h3>
                        {service.highlightBadge && (
                          <span className="px-2 py-0.5 rounded-md bg-teal-50 border border-teal-200 text-teal-800 text-[10px] font-semibold">
                            {service.highlightBadge}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="inline-flex items-center px-2.5 py-1 rounded-lg accent-gradient text-white font-mono font-bold text-xs">
                      {service.priceLabel}
                    </div>
                    <div className="mt-1 flex items-center justify-end gap-1 text-[11px] font-mono text-slate-500">
                      <Clock className="w-3 h-3" />
                      {service.delivery}
                    </div>
                  </div>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  {service.summary}
                </p>

                {/* Scopes */}
                <ul className="space-y-2 mb-5 pt-4 border-t border-slate-100">
                  {service.scopes.map((scope) => (
                    <li key={scope} className="flex items-start gap-2 text-[13.5px] text-slate-700">
                      <Check className="w-4 h-4 text-teal-600 shrink-0 mt-0.5 stroke-[2.5]" />
                      <span className="leading-snug">{scope}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => onSelectServiceForEstimate(service.id)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-teal-700 group/btn cursor-pointer"
                  >
                    Đưa vào bộ ước tính chi phí
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </button>

                  {(() => {
                    const page = SERVICE_PAGES.find((p) => p.id === service.id)
                    if (!page || !onOpenServicePage) return null
                    return (
                      <a
                        href={`/dich-vu/${page.slug}`}
                        onClick={(e) => {
                          e.preventDefault()
                          onOpenServicePage(page)
                        }}
                        className="text-xs font-mono font-semibold text-slate-500 hover:text-teal-700 underline underline-offset-4 cursor-pointer"
                      >
                        Chi tiết dịch vụ
                      </a>
                    )
                  })()}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
