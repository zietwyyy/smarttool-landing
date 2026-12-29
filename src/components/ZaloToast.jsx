import { CheckCircle2, Copy, ExternalLink, X } from 'lucide-react'
import { CONTACT_INFO } from '../data/smarttoolData'

export default function ZaloToast({ notification, onClose }) {
  if (!notification) return null

  const handleCopyAgain = async () => {
    try {
      await navigator.clipboard.writeText(notification.message)
    } catch {
      // Clipboard fallback ignored safely
    }
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 right-4 left-4 sm:left-auto sm:w-[400px] z-[80] rounded-2xl bg-slate-950 text-white border border-teal-500/40 shadow-2xl p-4 animate-fade-slide-up"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <CheckCircle2 className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm font-bold text-white">
              {notification.title || 'Đã copy yêu cầu & đang mở Zalo!'}
            </h4>
            <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">
              Nội dung đã lưu vào clipboard. Nếu trình duyệt chặn tab mới, bấm nút mở Zalo bên
              dưới rồi dán (Ctrl+V) gửi cho <strong className="text-white">{CONTACT_INFO.owner}</strong>.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng thông báo"
          className="text-slate-400 hover:text-white p-1 rounded-lg transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <pre className="mt-3 p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-[11px] font-mono text-slate-200 whitespace-pre-wrap max-h-28 overflow-y-auto">
        {notification.message}
      </pre>

      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          onClick={handleCopyAgain}
          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-100 transition-colors cursor-pointer"
        >
          <Copy className="w-3.5 h-3.5" />
          Copy lại
        </button>
        <a
          href={CONTACT_INFO.zaloUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg accent-gradient accent-gradient-hover text-xs font-semibold text-white transition-colors"
        >
          Mở Zalo ({CONTACT_INFO.zaloPhone})
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  )
}
