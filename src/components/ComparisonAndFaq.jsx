import { useState } from 'react'
import { Check, ChevronDown, HelpCircle, Minus, Scale } from 'lucide-react'
import { COMPARISON_ROWS, FAQ_ITEMS } from '../data/smarttoolData'

export default function ComparisonAndFaq() {
  const [openFaqId, setOpenFaqId] = useState(FAQ_ITEMS[0].id)

  return (
    <section
      id="faq"
      className="scroll-mt-24 py-14 sm:py-18 lg:py-20 bg-[#F8FAFC] border-t border-slate-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 lg:space-y-14">
        {/* Part 1: Cost Comparison Bento Table */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-teal-700 mb-2">
                <Scale className="w-3.5 h-3.5" />
                // SO SÁNH CHI PHÍ
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight">
                Thuê phần mềm hàng tháng vs. Code riêng 1 lần
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-sm">
              Với cá nhân và đội nhóm nhỏ, làm đúng tính năng cần dùng thường tiết kiệm hơn nhiều
              trong dài hạn.
            </p>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden">
            {/* Desktop Header */}
            <div className="hidden md:grid grid-cols-12 bg-slate-50 border-b border-slate-200 text-xs font-mono uppercase tracking-wider">
              <div className="col-span-3 px-5 py-3.5 text-slate-500 font-semibold">Tiêu chí</div>
              <div className="col-span-4 px-5 py-3.5 text-slate-500 font-semibold border-l border-slate-200">
                Thuê tool / SaaS bên ngoài
              </div>
              <div className="col-span-5 px-5 py-3.5 text-teal-800 bg-teal-50/70 font-bold border-l border-teal-200/70">
                Code riêng tại SmartTool
              </div>
            </div>

            <div className="divide-y divide-slate-200">
              {COMPARISON_ROWS.map((row) => (
                <div key={row.aspect} className="grid grid-cols-1 md:grid-cols-12">
                  <div className="md:col-span-3 px-5 py-3.5 md:py-4 font-bold text-sm text-[#0F172A] bg-slate-50/60 md:bg-transparent">
                    {row.aspect}
                  </div>
                  <div className="md:col-span-4 px-5 py-3 md:py-4 text-sm text-slate-600 md:border-l border-slate-200 flex items-start gap-2">
                    <Minus className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                    <span>{row.saas}</span>
                  </div>
                  <div className="md:col-span-5 px-5 py-3.5 md:py-4 text-sm text-slate-800 bg-teal-50/40 md:border-l border-teal-200/70 flex items-start gap-2 font-medium">
                    <Check className="w-4 h-4 text-teal-600 shrink-0 mt-0.5 stroke-[2.5]" />
                    <span>{row.smarttool}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Part 2: FAQ Accordion */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div className="lg:col-span-4">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-teal-700 mb-2">
              <HelpCircle className="w-3.5 h-3.5" />
              // HỎI ĐÁP NHANH (FAQ)
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight mb-3">
              Những câu hỏi khách thường hỏi trước khi đặt làm
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Nếu bạn còn thắc mắc về chi phí tên miền, cách bảo mật file hay luồng xử lý riêng,
              cứ nhắn Zalo để mình giải đáp ngay.
            </p>
          </div>

          <div className="lg:col-span-8 space-y-2.5">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id
              return (
                <div
                  key={item.id}
                  className={`rounded-2xl bg-white border transition-colors ${
                    isOpen ? 'border-teal-400' : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-sm sm:text-[15px] font-bold text-[#0F172A] leading-snug">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-4.5 h-4.5 text-teal-600 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pt-3 text-sm text-slate-600 leading-relaxed border-t border-slate-100 animate-fade-slide-up">
                      {item.answer}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
