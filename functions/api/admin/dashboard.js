// Cloudflare Pages Function: GET /api/admin/dashboard
// Trả thống kê truy cập, chuyển đổi, báo cáo doanh thu & log bot chat từ D1

import { json, verifyAdmin } from '../_lib/auth.js'

export async function onRequestGet({ request, env }) {
  const { configured, authorized } = await verifyAdmin(request, env)
  if (!configured) {
    return json({ ok: false, code: 'NOT_CONFIGURED', error: 'Chưa cấu hình ADMIN_PASSWORD.' }, 503)
  }
  if (!authorized) {
    return json({ ok: false, error: 'Chưa đăng nhập Admin.' }, 401)
  }
  if (!env?.DB) {
    return json({ ok: false, code: 'NO_DB', error: 'Chưa gắn Cloudflare D1 binding (DB).' }, 503)
  }

  try {
    const [countsRes, dailyRes, ordersRes, chatsRes, deviceRes] = await Promise.all([
      env.DB.prepare(
        `SELECT event_type, COUNT(*) as total FROM events
         WHERE created_at >= datetime('now', '-30 days')
         GROUP BY event_type`
      ).all(),
      env.DB.prepare(
        `SELECT substr(created_at, 1, 10) as day, COUNT(*) as views
         FROM events
         WHERE event_type = 'page_view' AND created_at >= datetime('now', '-14 days')
         GROUP BY day
         ORDER BY day ASC`
      ).all(),
      env.DB.prepare(
        'SELECT * FROM orders ORDER BY id DESC LIMIT 200'
      ).all(),
      env.DB.prepare(
        'SELECT id, user_message, bot_reply, mode, created_at FROM chat_logs ORDER BY id DESC LIMIT 40'
      ).all(),
      env.DB.prepare(
        `SELECT device, COUNT(*) as total FROM events
         WHERE event_type = 'page_view' AND created_at >= datetime('now', '-30 days')
         GROUP BY device`
      ).all(),
    ])

    const eventCounts = {}
    for (const row of countsRes.results || []) {
      eventCounts[row.event_type] = Number(row.total)
    }

    const devices = { desktop: 0, mobile: 0 }
    for (const row of deviceRes.results || []) {
      devices[row.device === 'mobile' ? 'mobile' : 'desktop'] = Number(row.total)
    }

    return json({
      ok: true,
      eventCounts,
      devices,
      dailyViews: dailyRes.results || [],
      orders: ordersRes.results || [],
      chatLogs: chatsRes.results || [],
    })
  } catch (err) {
    console.error('Admin dashboard query failed:', err)
    return json({ ok: false, error: 'Lỗi đọc dữ liệu từ D1. Hãy kiểm tra đã chạy schema.sql.' }, 500)
  }
}
