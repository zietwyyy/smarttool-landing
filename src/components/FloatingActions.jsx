import { useEffect, useState } from 'react'
import { ArrowUp, MessageCircle } from 'lucide-react'
import { CONTACT_INFO } from '../data/smarttoolData'

export default function FloatingActions({ onCopyAndOpenZalo }) {
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 480)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2">
      {showTop && (
        <button
          type="button"
          aria-label="Lên đầu trang"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="w-10 h-10 rounded-xl bg-white border border-slate-200 text-slate-700 hover:text-slate-950 hover:border-teal-400 shadow-md flex items-center justify-center transition-all cursor-pointer animate-fade-slide-up"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      <button
        type="button"
        onClick={() =>
          onCopyAndOpenZalo(
            `Xin chào ${CONTACT_INFO.owner} (SmartTool)! Mình muốn tư vấn nhanh về nhu cầu code tool / bot / web.`,
            'Đang mở Zalo Nguyễn Việt Huy!'
          )
        }
        className="inline-flex items-center gap-2 pl-3.5 pr-4 py-2.5 rounded-full accent-gradient accent-gradient-hover text-white text-xs sm:text-sm font-semibold shadow-lg shadow-teal-900/20 hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white" />
        </span>
        <MessageCircle className="w-4 h-4" />
        <span className="hidden sm:inline">Nhắn {CONTACT_INFO.owner}</span>
        <span className="sm:hidden">Zalo</span>
      </button>
    </div>
  )
}
