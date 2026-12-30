// Cloudflare Pages Function: /api/admin/orders
// CRUD đơn hàng & doanh thu trong D1 (bắt buộc đăng nhập Admin)

import { json, verifyAdmin } from '../_lib/auth.js'

const VALID_STATUSES = new Set([
  'new',
  'quoted',
  'deposited',
  'in_progress',
  'completed',
  'cancelled',
])

export async function onRequestPost({ request, env }) {
  const { configured, authorized } = await verifyAdmin(request, env)
  if (!configured || !authorized) return json({ ok: false, error: 'Unauthorized' }, 401)
  if (!env?.DB) return json({ ok: false, code: 'NO_DB' }, 503)

  let body
  try {
    body = await request.json()
  } catch {
    return json({ ok: false, error: 'Invalid JSON' }, 400)
  }

  const customerName = String(body?.customer_name || '').trim().slice(0, 120)
  if (!customerName) return json({ ok: false, error: 'Thiếu tên khách hàng.' }, 400)

  const orderCode =
    String(body?.order_code || '').trim().slice(0, 32) ||
    `ST-${Date.now().toString().slice(-5)}`
  const phone = String(body?.phone || '').trim().slice(0, 30)
  const service = String(body?.service || 'Tool Python / Excel').trim().slice(0, 120)
  const source = String(body?.source || 'Zalo').trim().slice(0, 40)
  const status = VALID_STATUSES.has(body?.status) ? body.status : 'new'
  const totalAmount = Math.max(0, Math.round(Number(body?.total_amount) || 0))
  const paidAmount = Math.max(0, Math.round(Number(body?.paid_amount) || 0))
  const dueDate = String(body?.due_date || '').trim().slice(0, 20)
  const note = String(body?.note || '').trim().slice(0, 500)

  try {
    const res = await env.DB.prepare(
      `INSERT INTO orders
       (order_code, customer_name, phone, service, source, status, total_amount, paid_amount, due_date, note)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
      .bind(orderCode, customerName, phone, service, source, status, totalAmount, paidAmount, dueDate, note)
      .run()

    const created = await env.DB.prepare('SELECT * FROM orders WHERE id = ?')
      .bind(res.meta.last_row_id)
      .first()

    return json({ ok: true, order: created }, 201)
  } catch (err) {
    console.error('Order create error:', err)
    return json({ ok: false, error: 'Không tạo được đơn hàng (có thể trùng mã đơn).' }, 500)
  }
}

export async function onRequestPatch({ request, env }) {
  const { configured, authorized } = await verifyAdmin(request, env)
  if (!configured || !authorized) return json({ ok: false, error: 'Unauthorized' }, 401)
  if (!env?.DB) return json({ ok: false, code: 'NO_DB' }, 503)

  let body
  try {
    body = await request.json()
  } catch {
    return json({ ok: false, error: 'Invalid JSON' }, 400)
  }

  const id = Number(body?.id)
  if (!Number.isFinite(id)) return json({ ok: false, error: 'Thiếu ID đơn hàng.' }, 400)

  const customerName =
    body?.customer_name !== undefined ? String(body.customer_name).trim().slice(0, 120) : null
  const phone = body?.phone !== undefined ? String(body.phone).trim().slice(0, 30) : null
  const service = body?.service !== undefined ? String(body.service).trim().slice(0, 120) : null
  const source = body?.source !== undefined ? String(body.source).trim().slice(0, 40) : null
  const status = VALID_STATUSES.has(body?.status) ? body.status : null
  const totalAmount =
    body?.total_amount !== undefined ? Math.max(0, Math.round(Number(body.total_amount) || 0)) : null
  const paidAmount =
    body?.paid_amount !== undefined ? Math.max(0, Math.round(Number(body.paid_amount) || 0)) : null
  const note = body?.note !== undefined ? String(body.note).slice(0, 500) : null

  try {
    const existing = await env.DB.prepare('SELECT * FROM orders WHERE id = ?').bind(id).first()
    if (!existing) return json({ ok: false, error: 'Không tìm thấy đơn hàng.' }, 404)

    await env.DB.prepare(
      `UPDATE orders
       SET customer_name = ?, phone = ?, service = ?, source = ?,
           status = ?, total_amount = ?, paid_amount = ?, note = ?,
           updated_at = datetime('now')
       WHERE id = ?`
    )
      .bind(
        customerName || existing.customer_name,
        phone ?? existing.phone,
        service || existing.service,
        source || existing.source,
        status ?? existing.status,
        totalAmount ?? existing.total_amount,
        paidAmount ?? existing.paid_amount,
        note ?? existing.note,
        id
      )
      .run()

    const updated = await env.DB.prepare('SELECT * FROM orders WHERE id = ?').bind(id).first()
    return json({ ok: true, order: updated })
  } catch (err) {
    console.error('Order update error:', err)
    return json({ ok: false, error: 'Lỗi cập nhật đơn hàng.' }, 500)
  }
}

export async function onRequestDelete({ request, env }) {
  const { configured, authorized } = await verifyAdmin(request, env)
  if (!configured || !authorized) return json({ ok: false, error: 'Unauthorized' }, 401)
  if (!env?.DB) return json({ ok: false, code: 'NO_DB' }, 503)

  const url = new URL(request.url)
  const id = Number(url.searchParams.get('id'))
  if (!Number.isFinite(id)) return json({ ok: false, error: 'Thiếu ID đơn hàng.' }, 400)

  try {
    await env.DB.prepare('DELETE FROM orders WHERE id = ?').bind(id).run()
    return json({ ok: true })
  } catch (err) {
    console.error('Order delete error:', err)
    return json({ ok: false, error: 'Lỗi xóa đơn hàng.' }, 500)
  }
}
