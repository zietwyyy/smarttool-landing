import { useEffect, useState } from 'react'
import { Menu, MessageCircle, Terminal, X } from 'lucide-react'
import { CONTACT_INFO } from '../data/smarttoolData'
import ThemeToggle from './ThemeToggle'

const NAV_LINKS = [
  { label: 'Dịch vụ', href: '#dich-vu' },
  { label: 'Báo giá', href: '#bao-gia' },
  { label: 'Dự án mẫu', href: '#du-an' },
  { label: 'Giới thiệu', href: '#gioi-thieu' },
  { label: 'FAQ', href: '#faq' },
]

export default function Navbar({ onZaloClick }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLinkClick = () => setMobileOpen(false)

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-200 ${
        mobileOpen
          ? 'bg-white border-b border-slate-200'
          : scrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-slate-200'
            : 'bg-white border-b border-slate-200/80'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <a
          href="#"
          className="inline-flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-lg"
        >
          <span className="w-8 h-8 rounded-lg bg-slate-950 text-teal-400 border border-slate-800 flex items-center justify-center transition-colors group-hover:border-teal-500">
            <Terminal className="w-4 h-4" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-extrabold text-lg tracking-tight text-slate-900">
              SMART<span className="accent-text-gradient">TOOL</span>
            </span>
            <span className="text-[10px] font-mono text-slate-500 mt-0.5 hidden sm:block">
              by {CONTACT_INFO.owner}
            </span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Menu chính" className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3 py-1.5 text-sm font-medium text-slate-600 hover:text-slate-950 rounded-lg hover:bg-slate-100 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-2">
          <ThemeToggle />
          <a
            href={CONTACT_INFO.zaloUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              e.preventDefault()
              onZaloClick(
                `Xin chào ${CONTACT_INFO.owner} (SmartTool)! Mình muốn trao đổi nhu cầu làm tool / bot / web quản lý.`,
                'Đang mở Zalo Nguyễn Việt Huy'
              )
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg accent-gradient accent-gradient-hover text-white text-sm font-semibold transition-all duration-200 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            Zalo {CONTACT_INFO.zaloPhone}
          </a>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-4.5 h-4.5" /> : <Menu className="w-4.5 h-4.5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 animate-fade-slide-up">
          <nav className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="px-3.5 py-2.5 text-sm font-medium text-slate-700 hover:text-teal-700 hover:bg-slate-50 rounded-lg transition-colors"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                onZaloClick(
                  `Xin chào ${CONTACT_INFO.owner} (SmartTool)! Mình muốn trao đổi nhu cầu làm tool / bot / web quản lý.`,
                  'Đang mở Zalo Nguyễn Việt Huy'
                )
              }}
              className="mt-2 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg accent-gradient text-white text-sm font-semibold cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              Liên hệ Zalo ({CONTACT_INFO.zaloDisplay})
            </button>
          </nav>
        </div>
      )}
    </header>
  )
}
