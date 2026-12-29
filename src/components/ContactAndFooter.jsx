import { useEffect, useState } from 'react'
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Globe,
  MessageCircle,
  Send,
  Terminal,
  UserCheck,
} from 'lucide-react'
import { CONTACT_INFO, SERVICES } from '../data/smarttoolData'

export default function ContactAndFooter({ prefillData, onCopyAndOpenZalo }) {
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    service: SERVICES[0].title,
    description: '',
  })
  const [error, setError] = useState('')
  const [submittedData, setSubmittedData] = useState(null)

  useEffect(() => {
    if (prefillData) {
      setForm((prev) => ({
        ...prev,
        service: prefillData.serviceTitle || prev.service,
        description: prefillData.description || prev.description,
      }))
      setSubmittedData(null)
    }
  }, [prefillData])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (error) setError('')
  }

  const buildFormMessage = (data) =>
    [
      `Xin chào ${CONTACT_INFO.owner} (${CONTACT_INFO.brandName})!`,
      'Mình gửi yêu cầu nhanh từ website:',
      `• Họ tên: ${data.fullName || 'Chưa điền'}`,
      `• SĐT/Zalo: ${data.phone || 'Chưa điền'}`,
      `• Dịch vụ: ${data.service}`,
      `• Mô tả: ${data.description || 'Cần tư vấn giải pháp phù hợp.'}`,
    ].join('\n')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.fullName.trim() || !form.phone.trim()) {
      setError('Vui lòng nhập Họ tên và SĐT / Zalo để Nguyễn Huy liên hệ lại.')
      return
    }
    const cleanPhone = form.phone.replace(/\s+/g, '')
    if (!/^[0-9+]{8,13}$/.test(cleanPhone)) {
      setError('Số điện thoại / Zalo chưa đúng định dạng (ví dụ: 0386331428).')
      return
    }

    setSubmittedData({ ...form })
    setError('')
  }

  return (
    <footer
      id="lien-he"
      className="scroll-mt-24 bg-slate-950 text-slate-300 border-t border-slate-800"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        {/* 2-Column Compact Footer Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-slate-800/90 items-start">
          {/* Column 1: Contact Info — Nguyễn Huy / SmartTool */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <a href="#" className="inline-flex items-center gap-2.5 mb-3">
                <span className="w-9 h-9 rounded-lg accent-gradient text-white flex items-center justify-center">
                  <Terminal className="w-5 h-5" />
                </span>
                <span className="font-extrabold text-xl tracking-tight text-white">
                  SMART<span className="text-teal-400">TOOL</span>
                </span>
              </a>
              <p className="text-sm text-slate-400 leading-relaxed max-w-md">
                Nhận code tool tự động hóa Python/Excel, Bot Telegram &amp; API, Landing Page
                0đ phí duy trì Cloudflare và Web quản lý mini theo đúng nhu cầu.
              </p>
            </div>

            <div className="rounded-2xl bg-slate-900 border border-slate-800 p-4 space-y-3 text-sm">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-slate-800 text-teal-400 flex items-center justify-center shrink-0">
                  <UserCheck className="w-4 h-4" />
                </span>
                <div>
                  <div className="text-[11px] font-mono text-slate-400">PHỤ TRÁCH TRỰC TIẾP</div>
                  <div className="font-bold text-white">
                    {CONTACT_INFO.owner} · {CONTACT_INFO.brandName}
                  </div>
                </div>
              </div>

              <a
                href={CONTACT_INFO.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 group rounded-xl p-2 -mx-2 hover:bg-slate-800/70 transition-colors"
              >
                <span className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg accent-gradient text-white flex items-center justify-center shrink-0">
                    <MessageCircle className="w-4 h-4" />
                  </span>
                  <span>
                    <span className="block text-[11px] font-mono text-slate-400">ZALO / SĐT</span>
                    <span className="font-mono font-bold text-teal-300 group-hover:text-teal-200">
                      {CONTACT_INFO.zaloPhone}
                    </span>
                  </span>
                </span>
                <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-teal-300" />
              </a>

              <a
                href={CONTACT_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 group rounded-xl p-2 -mx-2 hover:bg-slate-800/70 transition-colors"
              >
                <span className="flex items-center gap-3 min-w-0">
                  <span className="w-8 h-8 rounded-lg bg-slate-800 text-cyan-400 flex items-center justify-center shrink-0">
                    <Globe className="w-4 h-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] font-mono text-slate-400">FANPAGE</span>
                    <span className="text-xs sm:text-sm font-medium text-slate-200 group-hover:text-cyan-300 truncate block">
                      {CONTACT_INFO.facebookLabel}
                    </span>
                  </span>
                </span>
                <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-cyan-300 shrink-0" />
              </a>

              <div className="flex items-center gap-3 pt-2 border-t border-slate-800">
                <Clock className="w-4 h-4 text-slate-500 shrink-0 ml-2" />
                <span className="text-xs text-slate-400">{CONTACT_INFO.workingHours}</span>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Request Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-teal-400">
                    // QUICK_REQUEST
                  </span>
                  <h3 className="text-lg font-bold text-white">Gửi yêu cầu nhanh</h3>
                </div>
                <span className="text-[11px] font-mono text-slate-400 hidden sm:inline">
                  Phản hồi ≤ 30 phút
                </span>
              </div>

              {submittedData ? (
                <div className="py-5 text-center space-y-3 animate-fade-slide-up">
                  <CheckCircle2 className="w-10 h-10 text-teal-400 mx-auto" />
                  <h4 className="text-base font-bold text-white">
                    Đã ghi nhận yêu cầu của {submittedData.fullName}!
                  </h4>
                  <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
                    {CONTACT_INFO.owner} sẽ liên hệ qua số{' '}
                    <span className="text-white font-mono">{submittedData.phone}</span> sớm nhất.
                    Cần phản hồi ngay? Bấm copy &amp; mở Zalo bên dưới.
                  </p>
                  <div className="flex flex-col sm:flex-row justify-center gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        onCopyAndOpenZalo(
                          buildFormMessage(submittedData),
                          'Đã copy yêu cầu & đang mở Zalo!'
                        )
                      }
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl accent-gradient accent-gradient-hover text-white text-xs font-semibold cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Copy yêu cầu &amp; Mở Zalo
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedData(null)
                        setForm({
                          fullName: '',
                          phone: '',
                          service: SERVICES[0].title,
                          description: '',
                        })
                      }}
                      className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold cursor-pointer"
                    >
                      Gửi yêu cầu khác
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="fullName" className="sr-only">
                        Họ tên
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        value={form.fullName}
                        onChange={handleChange}
                        placeholder="Họ tên của bạn *"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder:text-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-shadow"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="sr-only">
                        SĐT / Zalo
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="SĐT / Zalo *"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder:text-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-shadow"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="service" className="sr-only">
                      Dịch vụ quan tâm
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      style={{ colorScheme: 'dark' }}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-shadow cursor-pointer"
                    >
                      {SERVICES.map((service) => (
                        <option
                          key={service.id}
                          value={service.title}
                          className="bg-slate-900 text-white"
                        >
                          {service.title} ({service.priceLabel})
                        </option>
                      ))}
                      <option
                        value="Tư vấn giải pháp khác theo yêu cầu"
                        className="bg-slate-900 text-white"
                      >
                        Tư vấn giải pháp khác theo yêu cầu
                      </option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="description" className="sr-only">
                      Mô tả ngắn nhu cầu
                    </label>
                    <textarea
                      id="description"
                      name="description"
                      rows={3}
                      value={form.description}
                      onChange={handleChange}
                      placeholder="Mô tả ngắn nhu cầu (vd: gộp file Excel, bot báo đơn Telegram, web kho mini...)"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder:text-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-shadow resize-y"
                    />
                  </div>

                  {error && (
                    <p className="text-xs text-rose-300 bg-rose-500/10 border border-rose-500/30 rounded-lg px-3 py-2">
                      {error}
                    </p>
                  )}

                  <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                    <button
                      type="submit"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl accent-gradient accent-gradient-hover text-white text-sm font-semibold transition-colors cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      Gửi yêu cầu
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onCopyAndOpenZalo(
                          buildFormMessage(form),
                          'Đã copy yêu cầu & đang mở Zalo!'
                        )
                      }
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-100 text-sm font-semibold transition-colors cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4 text-teal-400" />
                      Copy &amp; Mở Zalo
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 font-mono">
          <span>
            © {new Date().getFullYear()} {CONTACT_INFO.brandName} · {CONTACT_INFO.owner}
          </span>
          <span>Nhận làm trực tiếp · Không qua trung gian</span>
        </div>
      </div>
    </footer>
  )
}
