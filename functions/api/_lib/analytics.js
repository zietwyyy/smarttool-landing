// Safe idempotent schema migration helper for Cloudflare D1
// Ensures audience analytics columns exist even on already-created databases

let schemaChecked = false

const NEW_COLUMNS = [
  "ALTER TABLE events ADD COLUMN ip_masked TEXT DEFAULT ''",
  "ALTER TABLE events ADD COLUMN visitor_id TEXT DEFAULT ''",
  "ALTER TABLE events ADD COLUMN country TEXT DEFAULT ''",
  "ALTER TABLE events ADD COLUMN city TEXT DEFAULT ''",
  "ALTER TABLE events ADD COLUMN browser TEXT DEFAULT ''",
  "ALTER TABLE events ADD COLUMN source TEXT DEFAULT ''",
]

export async function ensureEventsColumns(db) {
  if (!db || schemaChecked) return
  for (const sql of NEW_COLUMNS) {
    try {
      await db.prepare(sql).run()
    } catch {
      // Column already exists or SQLite harmless duplicate error
    }
  }
  schemaChecked = true
}

export function maskIp(rawIp = '') {
  const ip = String(rawIp || '').trim()
  if (!ip) return ''
  // IPv4: keep first 2 octets, mask last 2 (e.g. 14.161.xxx.xxx)
  if (ip.includes('.') && !ip.includes(':')) {
    const parts = ip.split('.')
    if (parts.length === 4) return `${parts[0]}.${parts[1]}.xxx.xxx`
  }
  // IPv6: keep first 2 groups
  if (ip.includes(':')) {
    const parts = ip.split(':')
    return `${parts.slice(0, 2).join(':')}:xxxx`
  }
  return ''
}

export async function hashVisitor(ip = '', ua = '') {
  const raw = `${ip}|${ua}|smarttool_v1`
  const data = new TextEncoder().encode(raw)
  const buf = await crypto.subtle.digest('SHA-256', data)
  const hex = Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
  return `KH-${hex.slice(0, 6).toUpperCase()}`
}

export function parseBrowserLabel(ua = '') {
  const s = String(ua || '')
  let app = 'Browser'
  if (/Zalo/i.test(s)) app = 'Zalo App'
  else if (/FBAN|FBAV|FB_IAB/i.test(s)) app = 'Facebook App'
  else if (/Instagram/i.test(s)) app = 'Instagram'
  else if (/Edg\//i.test(s)) app = 'Edge'
  else if (/CocCoc/i.test(s)) app = 'Cốc Cốc'
  else if (/Chrome\//i.test(s) && !/Chromium/i.test(s)) app = 'Chrome'
  else if (/Firefox\//i.test(s)) app = 'Firefox'
  else if (/Safari\//i.test(s) && !/Chrome/i.test(s)) app = 'Safari'

  let os = ''
  if (/iPhone|iPad/i.test(s)) os = 'iOS'
  else if (/Android/i.test(s)) os = 'Android'
  else if (/Windows/i.test(s)) os = 'Windows'
  else if (/Macintosh|Mac OS X/i.test(s)) os = 'macOS'
  else if (/Linux/i.test(s)) os = 'Linux'

  return os ? `${app} · ${os}` : app
}

export function detectTrafficSource(utmSource = '', referrer = '') {
  const utm = String(utmSource || '').trim()
  if (utm) {
    if (/fb|facebook/i.test(utm)) return `Facebook (${utm})`
    if (/zalo/i.test(utm)) return `Zalo (${utm})`
    if (/tiktok/i.test(utm)) return `TikTok (${utm})`
    if (/yt|youtube/i.test(utm)) return `YouTube (${utm})`
    return utm.slice(0, 40)
  }

  const ref = String(referrer || '').trim().toLowerCase()
  if (!ref) return 'Trực tiếp / App'
  if (ref.includes('smarttoolcode.pages.dev')) return 'Nội bộ web'
  if (ref.includes('facebook.com') || ref.includes('fb.com') || ref.includes('l.facebook')) return 'Facebook'
  if (ref.includes('messenger.com')) return 'Messenger'
  if (ref.includes('zalo.me') || ref.includes('chat.zalo')) return 'Zalo'
  if (ref.includes('google.')) return 'Google'
  if (ref.includes('github.com')) return 'GitHub'
  if (ref.includes('tiktok.com')) return 'TikTok'
  if (ref.includes('youtube.com') || ref.includes('youtu.be')) return 'YouTube'

  try {
    return new URL(referrer).hostname.replace(/^www\./, '').slice(0, 40)
  } catch {
    return 'Khác'
  }
}
