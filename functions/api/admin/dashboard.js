// Cloudflare Pages Function: GET /api/admin/dashboard
// Trả thống kê truy cập (giờ VN UTC+7), tệp khách hàng, nguồn khách, khu vực, doanh thu & log bot

import { json, verifyAdmin } from '../_lib/auth.js'
import { ensureEventsColumns } from '../_lib/analytics.js'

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

  await ensureEventsColumns(env.DB)

  try {
    const [
      countsRes,
      uniqueRes,
      dailyRes,
      ordersRes,
      chatsRes,
      deviceRes,
      sourcesRes,
      citiesRes,
      browsersRes,
      pagesRes,
      recentRes,
    ] = await Promise.all([
      env.DB.prepare(
        `SELECT event_type, COUNT(*) as total FROM events
         WHERE created_at >= datetime('now', '-30 days')
         GROUP BY event_type`
      ).all(),
      env.DB.prepare(
        `SELECT COUNT(DISTINCT CASE WHEN visitor_id != '' THEN visitor_id ELSE NULL END) as unique_visitors
         FROM events
         WHERE event_type = 'page_view' AND created_at >= datetime('now', '-30 days')`
      ).first(),
      env.DB.prepare(
        `SELECT substr(datetime(created_at, '+7 hours'), 1, 10) as day, COUNT(*) as views
         FROM events
         WHERE event_type = 'page_view' AND created_at >= datetime('now', '-15 days')
         GROUP BY day
         ORDER BY day ASC`
      ).all(),
      env.DB.prepare('SELECT * FROM orders ORDER BY id DESC LIMIT 200').all(),
      env.DB.prepare(
        'SELECT id, user_message, bot_reply, mode, created_at FROM chat_logs ORDER BY id DESC LIMIT 40'
      ).all(),
      env.DB.prepare(
        `SELECT device, COUNT(*) as total FROM events
         WHERE event_type = 'page_view' AND created_at >= datetime('now', '-30 days')
         GROUP BY device`
      ).all(),
      env.DB.prepare(
        `SELECT CASE WHEN source = '' THEN 'Trực tiếp / Trước nâng cấp' ELSE source END as name,
                COUNT(*) as total
         FROM events
         WHERE event_type = 'page_view' AND created_at >= datetime('now', '-30 days')
         GROUP BY name
         ORDER BY total DESC
         LIMIT 8`
      ).all(),
      env.DB.prepare(
        `SELECT CASE
                  WHEN city != '' AND country != '' THEN country || ' · ' || city
                  WHEN country != '' THEN country
                  ELSE 'Chưa xác định'
                END as name,
                COUNT(*) as total
         FROM events
         WHERE event_type = 'page_view' AND created_at >= datetime('now', '-30 days')
         GROUP BY name
         ORDER BY total DESC
         LIMIT 8`
      ).all(),
      env.DB.prepare(
        `SELECT CASE WHEN browser = '' THEN 'Chưa xác định' ELSE browser END as name,
                COUNT(*) as total
         FROM events
         WHERE event_type = 'page_view' AND created_at >= datetime('now', '-30 days')
         GROUP BY name
         ORDER BY total DESC
         LIMIT 8`
      ).all(),
      env.DB.prepare(
        `SELECT CASE WHEN path = '' THEN '/' ELSE path END as name,
                COUNT(*) as total
         FROM events
         WHERE event_type = 'page_view' AND created_at >= datetime('now', '-30 days')
         GROUP BY name
         ORDER BY total DESC
         LIMIT 8`
      ).all(),
      env.DB.prepare(
        `SELECT id, event_type, path, label, device, ip_masked, visitor_id, country, city, browser, source,
                datetime(created_at, '+7 hours') as created_vn
         FROM events
         ORDER BY id DESC
         LIMIT 40`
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
      uniqueVisitors: Number(uniqueRes?.unique_visitors) || 0,
      devices,
      dailyViews: dailyRes.results || [],
      topSources: sourcesRes.results || [],
      topCities: citiesRes.results || [],
      topBrowsers: browsersRes.results || [],
      topPages: pagesRes.results || [],
      recentEvents: recentRes.results || [],
      orders: ordersRes.results || [],
      chatLogs: chatsRes.results || [],
    })
  } catch (err) {
    console.error('Admin dashboard query failed:', err)
    return json({ ok: false, error: 'Lỗi đọc dữ liệu từ D1.' }, 500)
  }
}
