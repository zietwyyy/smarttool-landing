// Lightweight privacy-friendly client analytics tracker
// Sends non-blocking events to /api/track (stored in Cloudflare D1 when bound).
// Supports ?utm_source=... tracking and an owner self-exclude toggle.

const LOCAL_EVENTS_KEY = 'smarttool_local_events_v1'
const SESSION_KEY = 'smarttool_chat_session_v1'
const IGNORE_OWNER_KEY = 'smarttool_ignore_owner_v1'

export function isOwnerIgnored() {
  try {
    return localStorage.getItem(IGNORE_OWNER_KEY) === '1'
  } catch {
    return false
  }
}

export function setOwnerIgnored(value) {
  try {
    if (value) localStorage.setItem(IGNORE_OWNER_KEY, '1')
    else localStorage.removeItem(IGNORE_OWNER_KEY)
  } catch {
    // Ignore storage errors
  }
}

export function getChatSessionId() {
  try {
    let sid = sessionStorage.getItem(SESSION_KEY)
    if (!sid) {
      sid = `st_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`
      sessionStorage.setItem(SESSION_KEY, sid)
    }
    return sid
  } catch {
    return 'st_anon'
  }
}

export function getLocalEvents() {
  try {
    const raw = localStorage.getItem(LOCAL_EVENTS_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function trackEvent(eventType, label = '') {
  if (typeof window === 'undefined') return
  // Skip owner self-visits when toggled ON inside /admin
  if (isOwnerIgnored()) return

  const isMobile = window.innerWidth < 768
  const params = new URLSearchParams(window.location.search)
  const utmSource = params.get('utm_source') || params.get('utm') || ''

  const entry = {
    event_type: eventType,
    path: window.location.pathname || '/',
    label: String(label || '').slice(0, 120),
    referrer: document.referrer ? document.referrer.slice(0, 180) : '',
    utm_source: String(utmSource || '').slice(0, 60),
    device: isMobile ? 'mobile' : 'desktop',
    created_at: new Date().toISOString(),
  }

  // Record locally so Demo/Local Admin mode sees real clicks on this browser
  try {
    const existing = getLocalEvents()
    existing.unshift(entry)
    localStorage.setItem(LOCAL_EVENTS_KEY, JSON.stringify(existing.slice(0, 300)))
  } catch {
    // Ignore storage quota errors
  }

  // Non-blocking send to Cloudflare Pages Function /api/track
  try {
    const body = JSON.stringify(entry)
    if (navigator.sendBeacon) {
      const blob = new Blob([body], { type: 'application/json' })
      navigator.sendBeacon('/api/track', blob)
    } else {
      fetch('/api/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
        keepalive: true,
      }).catch(() => {})
    }
  } catch {
    // Never interrupt UX
  }
}
