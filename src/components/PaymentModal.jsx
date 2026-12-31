import { useEffect, useMemo, useState } from 'react'
import {
  Check,
  Copy,
  Download,
  MessageCircle,
  QrCode,
  ShieldAlert,
  X,
} from 'lucide-react'
import { CONTACT_INFO, PAYMENT_INFO, formatVNDFull } from '../data/smarttoolData'

const QUICK_AMOUNTS = [
  { label: 'QR gốc', value: 0 },
  { label: '300k', value: 300_000 },
  { label: '500k', value: 500_000 },
  { label: '700k', value: 700_000 },
  { label: '1tr', value: 1_000_000 },
]

export default function PaymentModal({ isOpen, onClose, onCopyAndOpenZalo, initialPreset = null }) {
  const [amount, setAmount] = useState(0)
  const [customAmount, setCustomAmount] = useState('')
  const [note, setNote] = useState(PAYMENT_INFO.defaultNote)
  const [copiedField, setCopiedField] = useState(null)
  const [qrFallback, setQrFallback] = useState(false)

  useEffect(() => {
    if (!isOpen) return
    if (initialPreset && typeof initialPreset.amount === 'number' && initialPreset.amount > 0) {
      setAmount(initialPreset.amount)
      setCustomAmount(String(initialPreset.amount))
      setNote(initialPreset.note || PAYMENT_INFO.defaultNote)
    } else {
      setAmount(0)
      setCustomAmount('')
      setNote(initialPreset?.note || PAYMENT_INFO.defaultNote)
    }
  }, [isOpen, initialPreset])

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  const effectiveAmount = useMemo(() => {
    if (customAmount.trim() !== '') {
      const parsed = Number(customAmount.replace(/[^0-9]/g, ''))
      return Number.isFinite(parsed) && parsed > 0 ? parsed : 0
    }
    return amount
  }, [amount, customAmount])

  const sanitizedNote = useMemo(() => {
    const cleaned = note.trim().replace(/\s+/g, ' ').slice(0, 50)
    return cleaned || PAYMENT_INFO.defaultNote
  }, [note])

  const qrSrc = useMemo(() => {
    if (effectiveAmount === 0 && sanitizedNote === PAYMENT_INFO.defaultNote) {
      return PAYMENT_INFO.staticQrImage
    }
    if (qrFallback) return PAYMENT_INFO.staticQrImage

    const params = new URLSearchParams()
    if (effectiveAmount > 0) params.set('amount', String(effectiveAmount))
    params.set('addInfo', sanitizedNote)
    params.set('accountName', PAYMENT_INFO.accountName)
    return `https://img.vietqr.io/image/${PAYMENT_INFO.bankShort}-${PAYMENT_INFO.accountNumber}-compact2.png?${params.toString()}`
  }, [effectiveAmount, sanitizedNote, qrFallback])

  useEffect(() => {
    setQrFallback(false)
  }, [effectiveAmount, sanitizedNote])

  if (!isOpen) return null

  const copyValue = async (field, value) => {
    try {
      await navigator.clipboard.writeText(value)
    } catch {
      // Safe fallback
    }
    setCopiedField(field)
    window.setTimeout(() => setCopiedField(null), 1800)
  }

  const confirmMessage = [
    `Xin chào ${CONTACT_INFO.owner} (${CONTACT_INFO.brandName})!`,
    'Mình đã chuyển khoản đặt cọc / thanh toán qua MB Bank:',
    `• STK: ${PAYMENT_INFO.accountNumber} (${PAYMENT_INFO.accountName})`,
    effectiveAmount > 0
      ? `• Số tiền: ${formatVNDFull(effectiveAmount)}`
      : '• Số tiền: (mình gửi kèm ảnh biên lai)',
    `• Nội dung CK: ${sanitizedNote}`,
    'Nhờ bạn kiểm tra xác nhận giúp mình nhé!',
  ].join('\n')

  return (
    <div
      className="fixed inset-0 z-[75] flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="payment-modal-title"
    >
      <div
        className="w-full max-w-2xl max-h-[92vh] flex flex-col rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden animate-fade-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 bg-slate-950 text-white border-b border-slate-800 flex items-start justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-lg accent-gradient flex items-center justify-center shrink-0">
              <QrCode className="w-5 h-5 text-white" />
            </span>
            <div>
              <h3 id="payment-modal-title" className="text-base sm:text-lg font-bold leading-snug">
                Thanh toán / Đặt cọc VietQR
              </h3>
              <p className="text-xs text-slate-400 font-mono">
                {PAYMENT_INFO.bankName} · {PAYMENT_INFO.accountName}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ thanh toán"
            className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-700 text-slate-400 hover:text-white flex items-center justify-center shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
          {/* Safety Notice / Preset Banner */}
          {initialPreset?.label ? (
            <div className="flex items-start gap-2.5 rounded-xl bg-teal-50 border border-teal-200 px-3.5 py-2.5 text-xs text-teal-900 leading-relaxed">
              <QrCode className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
              <span>
                Đang tạo sẵn mã QR cho <strong>{initialPreset.label}</strong> (
                <strong className="font-mono">{formatVNDFull(initialPreset.amount)}</strong>). Chuyển
                xong bấm nút <strong>Xác nhận qua Zalo</strong> để nhận link file ngay!
              </span>
            </div>
          ) : (
            <div className="flex items-start gap-2.5 rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-2.5 text-xs text-amber-900 leading-relaxed">
              <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span>
                Vui lòng <strong>chỉ chuyển khoản / đặt cọc sau khi đã thống nhất báo giá</strong>{' '}
                trực tiếp qua Zalo <strong className="font-mono">{CONTACT_INFO.zaloPhone}</strong>.
              </span>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
            {/* Left: QR Image */}
            <div className="md:col-span-5 flex flex-col items-center">
              <div className="w-full max-w-[260px] rounded-2xl bg-[#F8FAFC] border border-slate-200 p-2.5">
                <img
                  src={qrSrc}
                  alt={`Mã VietQR ${PAYMENT_INFO.bankName} - ${PAYMENT_INFO.accountNumber} - ${PAYMENT_INFO.accountName}`}
                  onError={() => setQrFallback(true)}
                  className="w-full h-auto rounded-xl bg-white"
                />
              </div>
              <a
                href={PAYMENT_INFO.staticQrImage}
                download={`VietQR-MB-${PAYMENT_INFO.accountNumber}.png`}
                className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-teal-700 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                Tải ảnh QR MB Bank gốc
              </a>
              <span className="mt-1 text-[10.5px] text-slate-400 text-center">
                {effectiveAmount > 0 && !qrFallback
                  ? `Mã QR tự điền ${formatVNDFull(effectiveAmount)}`
                  : 'Quét bằng mọi app ngân hàng / Ví điện tử'}
              </span>
            </div>

            {/* Right: Bank Info + Amount + Note */}
            <div className="md:col-span-7 space-y-4">
              {/* Bank Account Card */}
              <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-4 space-y-2.5 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs text-slate-500">Ngân hàng</span>
                  <span className="font-bold text-[#0F172A]">{PAYMENT_INFO.bankName} (Napas 24/7)</span>
                </div>
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-200">
                  <span className="text-xs text-slate-500">Chủ tài khoản</span>
                  <span className="font-mono font-bold text-[#0F172A]">
                    {PAYMENT_INFO.accountName}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-200">
                  <div>
                    <div className="text-xs text-slate-500">Số tài khoản</div>
                    <div className="font-mono text-base font-extrabold text-teal-700 tracking-wide">
                      {PAYMENT_INFO.accountNumber}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyValue('stk', PAYMENT_INFO.accountNumber)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer shrink-0"
                  >
                    {copiedField === 'stk' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        Đã copy
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy STK
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Quick Amounts */}
              <div>
                <div className="text-xs font-semibold text-slate-700 mb-2">
                  Chọn nhanh số tiền (tuỳ chọn)
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_AMOUNTS.map((item) => {
                    const active = customAmount.trim() === '' && amount === item.value
                    return (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => {
                          setCustomAmount('')
                          setAmount(item.value)
                        }}
                        className={`px-3 py-1.5 rounded-lg font-mono text-xs font-semibold border transition-colors cursor-pointer ${
                          active
                            ? 'accent-gradient text-white border-transparent'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-teal-400'
                        }`}
                      >
                        {item.label}
                      </button>
                    )
                  })}
                </div>
                <input
                  type="text"
                  inputMode="numeric"
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  placeholder="Hoặc nhập số tiền khác (vd: 450000)"
                  className="mt-2 w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-sm font-mono text-slate-900 placeholder:font-sans placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              {/* Transfer Note */}
              <div>
                <label htmlFor="transfer-note" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Nội dung chuyển khoản (khuyên ghi kèm SĐT/Zalo)
                </label>
                <div className="flex gap-2">
                  <input
                    id="transfer-note"
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="SMARTTOOL 0912345678"
                    className="flex-1 min-w-0 px-3 py-2 rounded-xl bg-white border border-slate-200 text-sm font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                  <button
                    type="button"
                    onClick={() => copyValue('note', sanitizedNote)}
                    className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 inline-flex items-center gap-1 cursor-pointer shrink-0"
                  >
                    {copiedField === 'note' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        OK
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Confirm CTA */}
              <button
                type="button"
                onClick={() => {
                  onClose()
                  onCopyAndOpenZalo(
                    confirmMessage,
                    'Đã copy thông tin CK & đang mở Zalo!'
                  )
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl accent-gradient accent-gradient-hover text-white text-sm font-semibold transition-all cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                Đã chuyển khoản · Xác nhận qua Zalo
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
