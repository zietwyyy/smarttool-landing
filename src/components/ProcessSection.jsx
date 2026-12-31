import {
  ArrowRight,
  MessageSquareText,
  ShieldCheck,
  TerminalSquare,
} from 'lucide-react'
import { PROCESS_STEPS } from '../data/smarttoolData'

const STEP_ICONS = {
  MessageSquareText,
  TerminalSquare,
  ShieldCheck,
}

export default function ProcessSection() {
  return (
    <section
      id="quy-trinh"
      className="scroll-mt-24 py-14 sm:py-18 lg:py-20 bg-white border-t border-slate-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <span className="inline-block font-mono text-xs font-semibold uppercase tracking-wider text-teal-700 mb-2">
              // QUY TRÌNH 3 BƯỚC MINH BẠCH
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight">
              Rõ ràng từ lúc trao đổi đến khi vận hành
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-sm">
            Làm việc trực tiếp cùng Nguyễn Việt Huy — kiểm tra bản chạy thử trước khi bàn giao chính
            thức.
          </p>
        </div>

        {/* 3-Step Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5">
          {PROCESS_STEPS.map((item, idx) => {
            const Icon = STEP_ICONS[item.icon] || TerminalSquare
            return (
              <div
                key={item.step}
                className="group relative flex flex-col h-full rounded-2xl bg-[#F8FAFC] border border-slate-200 p-6 hover:bg-white hover:border-teal-400 transition-all duration-200"
              >
                <div className="flex items-center justify-between gap-2 mb-5">
                  <div className="flex items-center gap-2.5">
                    <span className="w-10 h-10 rounded-xl bg-slate-950 text-teal-400 flex items-center justify-center group-hover:bg-teal-600 group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="font-mono text-xs font-bold text-slate-500">
                      {item.code}
                    </span>
                  </div>
                  <span className="font-mono text-2xl font-extrabold text-slate-200 group-hover:text-teal-200 transition-colors">
                    {item.step}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[#0F172A] mb-2 leading-snug flex items-center gap-2">
                  <span>{item.title}</span>
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed mb-5 flex-1">
                  {item.desc}
                </p>

                <div className="pt-3.5 border-t border-slate-200/80 flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold text-teal-700 bg-teal-50 border border-teal-200 px-2.5 py-1 rounded-md">
                    {item.tag}
                  </span>
                  {idx < PROCESS_STEPS.length - 1 && (
                    <ArrowRight className="w-4 h-4 text-slate-400 hidden md:block" />
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
