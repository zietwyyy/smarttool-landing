import { useEffect } from 'react'
import { Check, ShieldCheck, X } from 'lucide-react'
import { CONTACT_INFO, POLICIES } from '../data/smarttoolData'

export default function PolicyModal({ isOpen, activePolicyId, onSelectPolicy, onClose }) {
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

  if (!isOpen) return null

  const current = POLICIES.find((p) => p.id === activePolicyId) || POLICIES[0]

  return (
    <div
      className="fixed inset-0 z-[75] flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] flex flex-col rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden animate-fade-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 sm:px-6 py-4 bg-slate-950 text-white border-b border-slate-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-teal-400" />
            <div>
              <h3 className="text-base font-bold leading-snug">Chính sách &amp; Cam kết SmartTool</h3>
              <p className="text-[11px] font-mono text-slate-400">
                Phụ trách: {CONTACT_INFO.owner} · {CONTACT_INFO.zaloPhone}
              </p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Đóng"
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-700 text-slate-400 hover:text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-5 sm:px-6 pt-4 pb-2 flex flex-wrap gap-2 border-b border-slate-100">
          {POLICIES.map((pol) => {
            const active = pol.id === current.id
            return (
              <button
                key={pol.id}
                type="button"
                onClick={() => onSelectPolicy(pol.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  active
                    ? 'accent-gradient text-white border-transparent'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-300'
                }`}
              >
                {pol.title}
              </button>
            )
          })}
        </div>

        <div className="p-5 sm:p-6 overflow-y-auto space-y-4">
          <h4 className="text-lg font-bold text-[#0F172A]">{current.title}</h4>
          <ul className="space-y-3">
            {current.items.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                <span className="mt-0.5 w-5 h-5 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3 stroke-[2.5]" />
                </span>
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
          <p className="text-xs text-slate-500 pt-3 border-t border-slate-100">
            Cập nhật lần cuối: 30/12/2026. Mọi thắc mắc vui lòng liên hệ trực tiếp Zalo{' '}
            <strong className="text-slate-700">{CONTACT_INFO.zaloPhone}</strong>.
          </p>
        </div>
      </div>
    </div>
  )
}
