import { useEffect, useState } from 'react'
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Globe,
  Loader2,
  MessageCircle,
  QrCode,
  Send,
  Terminal,
  UserCheck,
} from 'lucide-react'
import { CONTACT_INFO, PAYMENT_INFO, SERVICES } from '../data/smarttoolData'
import { trackEvent } from '../utils/analytics'

const GitHubMark = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.25 3.33.95.1-.74.4-1.25.73-1.53-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.23 2.75.11 3.04.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.68.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
  </svg>
)

export default function ContactAndFooter({
  prefillData,
  onCopyAndOpenZalo,
  onCopyPhone,
  onOpenPayment,
  onOpenPolicy,
  onOpenAdmin,
}) {
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    service: SERVICES[0].title,
    description: '',
  })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitResult, setSubmitResult] = useState(null) // { data, deliveredToTelegram }
  const [copiedPhone, setCopiedPhone] = useState(false)

  useEffect(() => {
    if (prefillData) {
      setForm((prev) => ({
        ...prev,
        service: prefillData.serviceTitle || prev.service,
        description: prefillData.description || prev.description,
      }))
      setSubmitResult(null)
    }
  }, [prefillData])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (error) setError('')
  }

  const handleCopyPhone = async (e) => {
    e.preventDefault()
    e.stopPropagation()
    await onCopyPhone(CONTACT_INFO.zaloPhone)
    setCopiedPhone(true)
    window.setTimeout(() => setCopiedPhone(false), 1800)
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

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.fullName.trim() || !form.phone.trim()) {
      setError('Vui lòng nhập Họ tên và SĐT / Zalo để Nguyễn Việt Huy liên hệ lại.')
      return
    }
    const cleanPhone = form.phone.replace(/\s+/g, '')
    if (!/^[0-9+]{8,15}$/.test(cleanPhone)) {
      setError('Số điện thoại / Zalo chưa đúng định dạng (ví dụ: 0386331428).')
      return
    }

    setError('')
    setSubmitting(true)
    trackEvent('form_submit', form.service)

    const payload = {
      ...form,
      phone: cleanPhone,
      sourceUrl: window.location.href,
    }

    const saveLocalFallback = () => {
      try {
        const key = 'smarttool_admin_orders_local_v1'
        const raw = localStorage.getItem(key)
        const list = raw ? JSON.parse(raw) : []
        const entry = {
          id: Date.now(),
          order_code: `ST-${Date.now().toString().slice(-5)}`,
          customer_name: form.fullName.trim(),
          phone: cleanPhone,
          service: form.service,
          source: 'Website',
          status: 'new',
          total_amount: 0,
          paid_amount: 0,
          due_date: '',
          note: form.description.trim() || 'Khách gửi từ form Footer.',
          created_at: new Date().toISOString(),
        }
        localStorage.setItem(key, JSON.stringify([entry, ...(Array.isArray(list) ? list : [])]))
      } catch {
        // Ignore storage errors
      }
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (res.ok) {
        const resData = await res.json().catch(() => ({}))
        setSubmitResult({
          data: { ...form },
          deliveredToTelegram: Boolean(resData.sentToTelegram),
          savedToDb: Boolean(resData.savedToDb),
        })
      } else {
        saveLocalFallback()
        setSubmitResult({ data: { ...form }, deliveredToTelegram: false, savedToDb: false })
      }
    } catch {
      saveLocalFallback()
      setSubmitResult({ data: { ...form }, deliveredToTelegram: false })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <footer
      id="lien-he"
      className="scroll-mt-24 bg-slate-950 text-slate-300 border-t border-slate-800"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        {/* 2-Column Compact Footer Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-slate-800/90 items-start">
          {/* Column 1: Contact Info — Nguyễn Việt Huy / SmartTool */}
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

            <div className="rounded-2xl bg-slate-900 border border-slate-800 p-4 space-y-2.5 text-sm">
              <div className="flex items-center gap-3 p-1">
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

              <div className="flex items-center justify-between gap-2 group rounded-xl p-2 hover:bg-slate-800/70 transition-colors">
                <a
                  href={CONTACT_INFO.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 flex-1 min-w-0"
                >
                  <span className="w-8 h-8 rounded-lg accent-gradient text-white flex items-center justify-center shrink-0">
                    <MessageCircle className="w-4 h-4" />
                  </span>
                  <span>
                    <span className="block text-[11px] font-mono text-slate-400">ZALO / SĐT</span>
                    <span className="font-mono font-bold text-teal-300 group-hover:text-teal-200">
                      {CONTACT_INFO.zaloPhone}
                    </span>
                  </span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  aria-label="Sao chép số điện thoại"
                  className="px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-700 hover:border-teal-400 text-[11px] font-mono text-slate-200 inline-flex items-center gap-1 cursor-pointer shrink-0"
                >
                  {copiedPhone ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      Đã copy
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3 text-teal-400" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <a
                href={CONTACT_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 group rounded-xl p-2 hover:bg-slate-800/70 transition-colors"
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

              <a
                href={CONTACT_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 group rounded-xl p-2 hover:bg-slate-800/70 transition-colors"
              >
                <span className="flex items-center gap-3 min-w-0">
                  <span className="w-8 h-8 rounded-lg bg-slate-800 text-slate-200 flex items-center justify-center shrink-0">
                    <GitHubMark className="w-4 h-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] font-mono text-slate-400">GITHUB</span>
                    <span className="text-xs sm:text-sm font-medium text-slate-200 group-hover:text-white truncate block">
                      {CONTACT_INFO.githubLabel}
                    </span>
                  </span>
                </span>
                <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-white shrink-0" />
              </a>

              <button
                type="button"
                onClick={onOpenPayment}
                className="w-full flex items-center justify-between gap-3 rounded-xl p-2 bg-slate-950/70 border border-slate-800 hover:border-teal-500/60 transition-colors cursor-pointer text-left group"
              >
                <span className="flex items-center gap-3 min-w-0">
                  <span className="w-8 h-8 rounded-lg bg-teal-500/15 text-teal-400 border border-teal-500/30 flex items-center justify-center shrink-0">
                    <QrCode className="w-4 h-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] font-mono text-slate-400">
                      THANH TOÁN / ĐẶT CỌC
                    </span>
                    <span className="text-xs sm:text-sm font-mono font-bold text-white group-hover:text-teal-300 truncate block">
                      {PAYMENT_INFO.bankName} · {PAYMENT_INFO.accountNumber}
                    </span>
                  </span>
                </span>
                <span className="px-2 py-1 rounded-md bg-slate-800 text-[10.5px] font-semibold text-teal-300 shrink-0">
                  Mở QR
                </span>
              </button>

              <div className="flex items-center gap-3 pt-2 border-t border-slate-800 px-2">
                <Clock className="w-4 h-4 text-slate-500 shrink-0" />
                <span className="text-xs text-slate-400">{CONTACT_INFO.workingHours}</span>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Request Form (Connected to /api/contact Telegram Function) */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-teal-400">
                    // QUICK_REQUEST · TELEGRAM_RELAY
                  </span>
                  <h3 className="text-lg font-bold text-white">Gửi yêu cầu nhanh</h3>
                </div>
                <span className="text-[11px] font-mono text-slate-400 hidden sm:inline">
                  Phản hồi ≤ 30 phút
                </span>
              </div>

              {submitResult ? (
                <div className="py-5 text-center space-y-3 animate-fade-slide-up">
                  <CheckCircle2 className="w-10 h-10 text-teal-400 mx-auto" />
                  <h4 className="text-base font-bold text-white">
                    {submitResult.deliveredToTelegram
                      ? `Đã gửi thẳng tới Telegram của ${CONTACT_INFO.owner}!`
                      : submitResult.savedToDb
                        ? `Đã lưu yêu cầu vào hệ thống quản trị!`
                        : `Đã ghi nhận yêu cầu của ${submitResult.data.fullName}!`}
                  </h4>
                  <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
                    {submitResult.deliveredToTelegram || submitResult.savedToDb ? (
                      <>
                        Cảm ơn <strong className="text-white">{submitResult.data.fullName}</strong>.
                        Mình đã nhận được thông tin và sẽ phản hồi tới số{' '}
                        <span className="text-white font-mono">{submitResult.data.phone}</span> sớm
                        nhất.
                      </>
                    ) : (
                      <>
                        Thông tin đã lưu cục bộ. Để chắc chắn {CONTACT_INFO.owner} nhận ngay lập
                        tức, bấm nút <strong className="text-white">Copy yêu cầu &amp; Mở Zalo</strong>{' '}
                        bên dưới nhé!
                      </>
                    )}
                  </p>
                  <div className="flex flex-col sm:flex-row justify-center gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        onCopyAndOpenZalo(
                          buildFormMessage(submitResult.data),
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
                        setSubmitResult(null)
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
                      disabled={submitting}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl accent-gradient accent-gradient-hover disabled:opacity-70 text-white text-sm font-semibold transition-colors cursor-pointer"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Đang gửi...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Gửi yêu cầu
                        </>
                      )}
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

        {/* Bottom Copyright & Policies Line */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span className="font-mono">
            © {new Date().getFullYear()} {CONTACT_INFO.brandName} · {CONTACT_INFO.owner}
          </span>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5">
            <button
              type="button"
              onClick={() => onOpenPolicy('warranty')}
              className="hover:text-teal-400 transition-colors cursor-pointer"
            >
              Bảo hành
            </button>
            <button
              type="button"
              onClick={() => onOpenPolicy('privacy')}
              className="hover:text-teal-400 transition-colors cursor-pointer"
            >
              Bảo mật
            </button>
            <button
              type="button"
              onClick={() => onOpenPolicy('payment')}
              className="hover:text-teal-400 transition-colors cursor-pointer"
            >
              Cọc &amp; Hoàn tiền
            </button>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="font-mono text-slate-600 hover:text-teal-400 transition-colors cursor-pointer"
            >
              Admin
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
