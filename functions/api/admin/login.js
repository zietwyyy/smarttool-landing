// Cloudflare Pages Function: /api/admin/login
// GET: kiểm tra trạng thái đăng nhập
// POST: đăng nhập bằng env.ADMIN_PASSWORD (set HttpOnly signed cookie)
// DELETE: đăng xuất

import {
  clearSessionCookie,
  createSessionCookie,
  json,
  timingSafeEqualStr,
  verifyAdmin,
} from '../_lib/auth.js'

export async function onRequestGet({ request, env }) {
  const { configured, authorized } = await verifyAdmin(request, env)
  return json({
    ok: true,
    configured,
    authorized,
    hasDb: Boolean(env?.DB),
    hasTelegram: Boolean(env?.TELEGRAM_BOT_TOKEN && env?.TELEGRAM_CHAT_ID),
    hasGemini: Boolean(env?.GEMINI_API_KEY),
  })
}

export async function onRequestPost({ request, env }) {
  if (!env?.ADMIN_PASSWORD) {
    return json(
      {
        ok: false,
        code: 'NOT_CONFIGURED',
        error: 'Chưa cấu hình biến ADMIN_PASSWORD trong Cloudflare Pages.',
      },
      503
    )
  }

  let body
  try {
    body = await request.json()
  } catch {
    return json({ ok: false, error: 'Dữ liệu không hợp lệ.' }, 400)
  }

  const password = String(body?.password || '')
  if (!password || !timingSafeEqualStr(password, env.ADMIN_PASSWORD)) {
    return json({ ok: false, error: 'Mật khẩu quản trị không đúng.' }, 401)
  }

  const cookie = await createSessionCookie(env)
  return json({ ok: true, authorized: true }, 200, { 'Set-Cookie': cookie })
}

export async function onRequestDelete() {
  return json({ ok: true, authorized: false }, 200, {
    'Set-Cookie': clearSessionCookie(),
  })
}
