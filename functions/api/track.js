// Cloudflare Pages Function: POST /api/track
// Lưu lượt truy cập & tệp khách hàng (ẩn danh IP, khu vực, trình duyệt, nguồn) vào Cloudflare D1

import { json } from './_lib/auth.js'
import {
  detectTrafficSource,
  ensureEventsColumns,
  hashVisitor,
  maskIp,
  parseBrowserLabel,
} from './_lib/analytics.js'

const ALLOWED_EVENTS = new Set([
  'page_view',
  'click_zalo',
  'open_qr',
  'estimate_copy',
  'open_demo',
  'open_chat',
  'chat_message',
  'form_submit',
])

export async function onRequestPost({ request, env }) {
  let body
  try {
    body = await request.json()
  } catch {
    return json({ ok: false }, 400)
  }

  const eventType = String(body?.event_type || '').trim()
  if (!ALLOWED_EVENTS.has(eventType)) {
    return json({ ok: false, error: 'Invalid event type' }, 400)
  }

  if (!env?.DB) {
    return json({ ok: true, stored: false, mode: 'no_db' }, 202)
  }

  await ensureEventsColumns(env.DB)

  const path = String(body?.path || '/').slice(0, 120)
  const label = String(body?.label || '').slice(0, 160)
  const referrer = String(body?.referrer || '').slice(0, 200)
  const utmSource = String(body?.utm_source || '').slice(0, 60)
  const device = body?.device === 'mobile' ? 'mobile' : 'desktop'

  const rawIp = request.headers.get('CF-Connecting-IP') || ''
  const userAgent = request.headers.get('User-Agent') || ''
  const cf = request.cf || {}

  const ipMasked = maskIp(rawIp)
  const visitorId = await hashVisitor(rawIp, userAgent)
  const country = String(cf.country || '').slice(0, 8)
  const city = String(cf.city || '').slice(0, 60)
  const browser = parseBrowserLabel(userAgent).slice(0, 60)
  const source = detectTrafficSource(utmSource, referrer).slice(0, 60)

  try {
    await env.DB.prepare(
      `INSERT INTO events
       (event_type, path, label, referrer, device, ip_masked, visitor_id, country, city, browser, source)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
      .bind(eventType, path, label, referrer, device, ipMasked, visitorId, country, city, browser, source)
      .run()
    return json({ ok: true, stored: true })
  } catch (err) {
    console.error('Track insert failed:', err)
    return json({ ok: false }, 500)
  }
}
