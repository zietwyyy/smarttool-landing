import { BadgeCheck, Headphones, Quote, Star, Zap } from 'lucide-react'
import { COMMITMENTS, TESTIMONIALS } from '../data/smarttoolData'

const COMMIT_ICONS = {
  BadgeCheck,
  Zap,
  Headphones,
}

export default function ReviewsAndCommitments() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-slate-50 border-t border-slate-200/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20">
        {/* Part 1: 3-Step Commitments */}
        <div>
          <div className="max-w-2xl mb-10">
            <span className="inline-block px-3 py-1 rounded-full bg-sky-100 text-sky-700 text-xs font-semibold uppercase tracking-wider mb-3">
              Cam kết 3 bước
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
              3 lý do khách hàng chọn SmartTool
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Làm việc gọn gàng, nói rõ chi phí và đồng hành đến khi bạn vận hành trơn tru.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {COMMITMENTS.map((item) => {
              const Icon = COMMIT_ICONS[item.icon] || BadgeCheck
              return (
                <div
                  key={item.step}
                  className="group relative rounded-2xl bg-white border border-slate-200 p-6 sm:p-7 hover:border-sky-300 hover:shadow-lg hover:shadow-slate-900/5 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 border border-sky-100 flex items-center justify-center group-hover:bg-sky-600 group-hover:text-white transition-colors duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="font-mono text-2xl font-extrabold text-slate-200 group-hover:text-sky-200 transition-colors">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Part 2: Customer Feedback */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <span className="inline-block px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-700 text-xs font-semibold uppercase tracking-wider mb-3">
                Đánh giá thực tế
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Khách hàng nói gì sau khi bàn giao
              </h2>
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 shadow-xs self-start sm:self-auto">
              <div className="flex items-center gap-0.5 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-sm font-bold text-slate-900">5.0/5</span>
              <span className="text-xs text-slate-500">mức độ hài lòng</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((review) => (
              <figure
                key={review.id}
                className="flex flex-col h-full rounded-2xl bg-white border border-slate-200 p-6 shadow-xs hover:border-sky-200 hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-0.5" aria-label={`${review.rating} sao`}>
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-slate-200" />
                </div>

                <blockquote className="text-sm text-slate-700 leading-relaxed mb-5 flex-1">
                  “{review.content}”
                </blockquote>

                <figcaption className="pt-4 border-t border-slate-100 flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full bg-slate-900 text-white text-sm font-bold flex items-center justify-center shrink-0">
                    {review.name.split(' ').slice(-1)[0][0]}
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-slate-900 truncate">{review.name}</div>
                    <div className="text-xs text-slate-500 truncate">{review.role}</div>
                    <div className="text-[11px] font-medium text-sky-600 mt-0.5 truncate">
                      {review.service}
                    </div>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
