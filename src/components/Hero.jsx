import { useState } from 'react'
import {
  Activity,
  ArrowRight,
  Bot,
  Calculator,
  Check,
  FileSpreadsheet,
  FolderGit2,
  Globe,
  LayoutDashboard,
  RotateCw,
  Terminal,
} from 'lucide-react'
import { CONTACT_INFO } from '../data/smarttoolData'

const QUICK_PRICES = [
  { icon: FileSpreadsheet, label: 'Tool Excel / Python', price: 'từ 300k' },
  { icon: Bot, label: 'Bot thông báo / API', price: 'từ 500k' },
  { icon: Globe, label: 'Landing Page Cloudflare', price: 'từ 700k' },
  { icon: LayoutDashboard, label: 'Web quản lý mini', price: 'từ 2.5tr' },
]

const TERMINAL_LOGS = [
  {
    cmd: 'excel_filter.exe --input orders_T12.xlsx --dedupe',
    result: '✔ Lọc 1.240 dòng Excel: 2.3s',
    detail: 'clean_rows=1222 | duplicates_removed=18',
    color: 'text-teal-400',
  },
  {
    cmd: 'node bot-worker.js --push telegram-group',
    result: '✔ Đẩy báo cáo Telegram: Thành công',
    detail: 'webhook=200 OK | latency=0.6s',
    color: 'text-cyan-400',
  },
  {
    cmd: 'rbac-guard --verify admin,staff --audit on',
    result: '✔ Phân quyền tài khoản: Sẵn sàng',
    detail: 'roles=3 | session=TLS1.3 | log=active',
    color: 'text-emerald-400',
  },
]

export default function Hero() {
  const [runKey, setRunKey] = useState(0)

  return (
    <section className="relative pt-24 pb-12 sm:pt-28 sm:pb-16 bg-[#F8FAFC] bg-bento-dots border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Bento 2-column Hero container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-stretch">
          {/* Left Copy Bento Card */}
          <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 lg:p-9 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-teal-50 border border-teal-200 text-teal-800 text-xs font-semibold mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-600" />
                <span>Nhận làm trực tiếp · Không qua trung gian</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0F172A] tracking-tight leading-[1.18] mb-4">
                Code Tool Tự Động, Bot &amp;{' '}
                <span className="accent-text-gradient">Web Quản Lý</span> Theo Đúng Nhu Cầu
              </h1>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6 max-w-2xl">
                Phụ trách kỹ thuật trực tiếp bởi <strong className="text-slate-900">{CONTACT_INFO.owner}</strong>{' '}
                ({CONTACT_INFO.brandName}). Sản phẩm gọn nhẹ, chạy đúng quy trình thực tế — báo
                giá rõ ngay từ đầu, hỗ trợ 0đ phí duy trì hosting Cloudflare.
              </p>

              {/* Starting Price Bento Chips */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-7">
                {QUICK_PRICES.map(({ icon: Icon, label, price }) => (
                  <div
                    key={label}
                    className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-teal-300 transition-colors"
                  >
                    <span className="inline-flex items-center gap-2 text-xs sm:text-sm text-slate-700 font-medium">
                      <Icon className="w-4 h-4 text-sky-600 shrink-0" />
                      {label}
                    </span>
                    <span className="font-mono text-xs font-bold text-teal-700 shrink-0">
                      {price}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-5 border-t border-slate-100">
              <a
                href="#bao-gia"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl accent-gradient accent-gradient-hover text-white font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5"
              >
                <Calculator className="w-4 h-4" />
                Tự Tính Báo Giá
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#du-an"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white border border-slate-300 hover:border-slate-900 hover:bg-slate-50 text-slate-900 font-semibold text-sm transition-all duration-200"
              >
                <FolderGit2 className="w-4 h-4" />
                Xem Dự Án Mẫu
              </a>
            </div>
          </div>

          {/* Right Technical Terminal / Mini Dashboard Bento Column */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {/* Terminal Window */}
            <div className="flex-1 rounded-2xl bg-slate-950 text-slate-100 border border-slate-800 overflow-hidden flex flex-col">
              {/* Top Bar */}
              <div className="px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <Terminal className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                  <span className="font-mono text-[11px] text-slate-300 truncate">
                    smarttool@prod:~/pipeline
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setRunKey((k) => k + 1)}
                  title="Chạy lại log"
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-700 text-[10px] font-mono text-slate-300 hover:text-white transition-colors cursor-pointer shrink-0"
                >
                  <RotateCw className="w-3 h-3" />
                  Run
                </button>
              </div>

              {/* Log Stream */}
              <div key={runKey} className="p-4 sm:p-5 font-mono text-xs space-y-4 flex-1">
                <div className="text-[11px] text-slate-500">
                  # SmartTool Runtime v2.6 · direct-build mode
                </div>

                {TERMINAL_LOGS.map((entry, idx) => (
                  <div
                    key={entry.result}
                    style={{ animationDelay: `${idx * 140}ms` }}
                    className="space-y-1 animate-log-reveal"
                  >
                    <div className="text-[11px] text-slate-400 truncate">
                      <span className="text-sky-500">$</span> {entry.cmd}
                    </div>
                    <div className={`font-semibold text-[12.5px] ${entry.color}`}>
                      {entry.result}
                    </div>
                    <div className="text-[10.5px] text-slate-500 pl-3.5">{entry.detail}</div>
                  </div>
                ))}

                <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
                  <span className="text-slate-400">
                    <span className="text-teal-400">$</span> awaiting next_task
                    <span className="inline-block w-1.5 h-3.5 bg-teal-400 ml-1 align-middle animate-blink" />
                  </span>
                  <span className="inline-flex items-center gap-1 text-emerald-400 font-semibold">
                    <Activity className="w-3 h-3" />
                    OK
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Compact Bento Metric Strip */}
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl bg-white border border-slate-200 p-3.5">
                <div className="font-mono text-lg font-extrabold text-slate-900">2–5d</div>
                <div className="text-[11px] text-slate-500 mt-0.5">Bàn giao nhanh</div>
              </div>
              <div className="rounded-xl bg-white border border-slate-200 p-3.5">
                <div className="font-mono text-lg font-extrabold accent-text-gradient">0đ</div>
                <div className="text-[11px] text-slate-500 mt-0.5">Host Cloudflare</div>
              </div>
              <div className="rounded-xl bg-white border border-slate-200 p-3.5">
                <div className="font-mono text-lg font-extrabold text-teal-700 flex items-center gap-1">
                  <Check className="w-4 h-4 stroke-[3]" />
                  1:1
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5">Làm trực tiếp</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
