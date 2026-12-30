// Cloudflare Pages Function: POST /api/track
// Lưu lượt truy cập & sự kiện chuyển đổi vào Cloudflare D1 (binding: env.DB)

import { json } from './_lib/auth.js'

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
    // D1 not bound yet — accept silently so client never logs network errors
    return json({ ok: true, stored: false, mode: 'no_db' }, 202)
  }

  const path = String(body?.path || '/').slice(0, 120)
  const label = String(body?.label || '').slice(0, 160)
  const referrer = String(body?.referrer || '').slice(0, 200)
  const device = body?.device === 'mobile' ? 'mobile' : 'desktop'

  try {
    await env.DB.prepare(
      'INSERT INTO events (event_type, path, label, referrer, device) VALUES (?, ?, ?, ?, ?)'
    )
      .bind(eventType, path, label, referrer, device)
      .run()
    return json({ ok: true, stored: true })
  } catch (err) {
    console.error('Track insert failed:', err)
    return json({ ok: false }, 500)
  }
}
