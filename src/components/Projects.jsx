import {
  Bot,
  Eye,
  FileSpreadsheet,
  LayoutDashboard,
  Play,
  TrendingUp,
} from 'lucide-react'
import { PROJECTS } from '../data/smarttoolData'

function ProjectThumbnail({ type }) {
  if (type === 'warehouse') {
    return (
      <div className="h-44 bg-slate-950 p-4 flex flex-col justify-between relative overflow-hidden">
        <div className="flex items-center justify-between text-[11px] font-mono">
          <span className="inline-flex items-center gap-1.5 text-teal-400 font-semibold">
            <LayoutDashboard className="w-3.5 h-3.5" />
            kho-mini.app
          </span>
          <span className="px-1.5 py-0.5 rounded bg-teal-500/15 text-teal-300 text-[10px]">
            RBAC
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 my-2">
          <div className="rounded-lg bg-slate-900 p-2 border border-slate-800">
            <div className="text-[10px] text-slate-400">Nhập</div>
            <div className="font-mono text-sm font-bold text-white">+142</div>
          </div>
          <div className="rounded-lg bg-slate-900 p-2 border border-slate-800">
            <div className="text-[10px] text-slate-400">Xuất</div>
            <div className="font-mono text-sm font-bold text-cyan-400">-98</div>
          </div>
          <div className="rounded-lg bg-slate-900 p-2 border border-slate-800">
            <div className="text-[10px] text-slate-400">Cảnh báo</div>
            <div className="font-mono text-sm font-bold text-amber-400">3 mã</div>
          </div>
        </div>

        <div className="rounded-lg bg-slate-900 border border-slate-800 px-2.5 py-2 space-y-1 font-mono text-[10px]">
          <div className="flex items-center justify-between text-slate-300">
            <span>SP-012 · Cáp Type-C</span>
            <span className="text-emerald-400">184</span>
          </div>
          <div className="flex items-center justify-between text-slate-300">
            <span>SP-045 · Tai nghe BT</span>
            <span className="text-amber-400">4 (thấp)</span>
          </div>
        </div>
      </div>
    )
  }

  if (type === 'excel') {
    return (
      <div className="h-44 bg-slate-950 p-4 flex flex-col justify-between relative overflow-hidden">
        <div className="flex items-center justify-between text-[11px] font-mono">
          <span className="inline-flex items-center gap-1.5 text-emerald-400 font-semibold">
            <FileSpreadsheet className="w-3.5 h-3.5" />
            excel_filter.exe
          </span>
          <span className="text-slate-500">Pandas</span>
        </div>

        <div className="space-y-2 my-2">
          <div className="flex items-center justify-between rounded-lg bg-slate-900 border border-slate-800 px-2.5 py-1.5 text-[10.5px] text-slate-200 font-mono">
            <span>orders_T12.xlsx</span>
            <span className="text-cyan-400">1,240 dòng</span>
          </div>
          <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
            <div className="h-full w-full rounded-full accent-gradient" />
          </div>
          <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
            <div className="rounded-lg bg-teal-500/10 border border-teal-500/25 px-2.5 py-1.5 text-teal-300">
              ✔ Sạch: 1,222
            </div>
            <div className="rounded-lg bg-rose-500/10 border border-rose-500/25 px-2.5 py-1.5 text-rose-300">
              − Trùng: 18
            </div>
          </div>
        </div>

        <div className="text-[10px] font-mono text-slate-400 flex items-center justify-between">
          <span>output_clean.xlsx</span>
          <span className="text-emerald-400">2.3s</span>
        </div>
      </div>
    )
  }

  return (
    <div className="h-44 bg-slate-950 p-4 flex flex-col justify-between relative overflow-hidden">
      <div className="flex items-center justify-between text-[11px] font-mono">
        <span className="inline-flex items-center gap-1.5 text-cyan-400 font-semibold">
          <Bot className="w-3.5 h-3.5" />
          @SmartOrderBot
        </span>
        <span className="px-1.5 py-0.5 rounded bg-cyan-500/15 text-cyan-300 text-[10px]">
          200 OK
        </span>
      </div>

      <div className="rounded-lg bg-slate-900 border border-slate-800 p-3 space-y-1.5 my-2">
        <div className="font-mono text-[11px] font-bold text-teal-400">[NEW] #DH-8842</div>
        <div className="text-[10.5px] text-slate-200 leading-relaxed">
          Khách: <strong>Trần Minh Quân</strong>
          <br />
          Giá trị: <span className="font-mono text-emerald-400 font-semibold">890.000đ</span> · Sheet OK
        </div>
        <div className="grid grid-cols-2 gap-1.5 pt-1">
          <span className="text-center py-1 rounded accent-gradient text-[10px] font-semibold text-white">
            Xác nhận đơn
          </span>
          <span className="text-center py-1 rounded bg-slate-800 text-[10px] font-medium text-slate-300">
            Mở Sheet
          </span>
        </div>
      </div>

      <div className="text-[10px] text-slate-400 flex items-center justify-between font-mono">
        <span>Latency</span>
        <span className="text-emerald-400">0.6s</span>
      </div>
    </div>
  )
}

export default function Projects({ onViewDetails, onOpenDemo }) {
  return (
    <section id="du-an" className="scroll-mt-24 py-14 sm:py-18 lg:py-20 bg-[#F8FAFC] border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <span className="inline-block font-mono text-xs font-semibold uppercase tracking-wider text-teal-700 mb-2">
              // DỰ ÁN TIÊU BIỂU
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight">
              Xem chi tiết &amp; chạy thử demo ngay trên trang
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-sm">
            Ba bài toán thực tế được đặt làm nhiều nhất cho chủ shop, kế toán và kho vận.
          </p>
        </div>

        {/* 3-Column Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col h-full rounded-2xl bg-white border border-slate-200 overflow-hidden hover:border-teal-400 transition-all duration-200"
            >
              {/* Thumbnail */}
              <div className="overflow-hidden border-b border-slate-200">
                <div className="transition-transform duration-300 group-hover:scale-[1.02]">
                  <ProjectThumbnail type={project.thumbnailType} />
                </div>
              </div>

              {/* Body */}
              <div className="flex flex-col flex-1 p-5">
                <div className="flex items-center justify-between gap-2 text-[11px] mb-2 font-mono">
                  <span className="px-2 py-0.5 rounded bg-teal-50 border border-teal-200 text-teal-800 font-semibold">
                    {project.code}
                  </span>
                  <span className="font-semibold text-slate-500">{project.priceRange}</span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-[#0F172A] leading-snug mb-2">
                  {project.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                  {project.shortDesc}
                </p>

                {/* Outcome Badge */}
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200/80 px-2.5 py-1 rounded-lg mb-3.5 self-start">
                  <TrendingUp className="w-3.5 h-3.5 shrink-0 text-teal-600" />
                  {project.metrics}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-mono text-[10.5px] font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="mt-auto grid grid-cols-[1.35fr_1fr] gap-2 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => onViewDetails(project)}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 hover:border-slate-900 text-[#0F172A] text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5 shrink-0" />
                    Xem chi tiết
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenDemo(project)}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl accent-gradient accent-gradient-hover text-white text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer"
                  >
                    <Play className="w-3 h-3 fill-current shrink-0" />
                    Demo
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
