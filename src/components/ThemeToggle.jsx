import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { getStoredTheme, setTheme } from '../utils/theme'

export default function ThemeToggle({ darkHeader = false }) {
  const [theme, setThemeState] = useState(getStoredTheme)

  useEffect(() => {
    const onThemeSync = (e) => {
      if (e.detail === 'dark' || e.detail === 'light') setThemeState(e.detail)
    }
    window.addEventListener('smarttool-theme-change', onThemeSync)
    return () => window.removeEventListener('smarttool-theme-change', onThemeSync)
  }, [])

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    setThemeState(next)
    window.dispatchEvent(new CustomEvent('smarttool-theme-change', { detail: next }))
  }

  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggle}
      title={isDark ? 'Chuyển sang giao diện Sáng' : 'Chuyển sang giao diện Tối'}
      aria-label={isDark ? 'Chuyển sang giao diện Sáng' : 'Chuyển sang giao diện Tối'}
      className={`inline-flex items-center justify-center w-9 h-9 rounded-lg border transition-colors cursor-pointer shrink-0 ${
        darkHeader
          ? 'bg-slate-900 border-slate-700 text-amber-300 hover:border-teal-400'
          : 'bg-white border-slate-200 text-slate-700 hover:border-teal-400 hover:text-teal-700'
      }`}
    >
      {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
    </button>
  )
}
