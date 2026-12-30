// Shared auth helpers for Cloudflare Pages Functions (/api/admin/*)
// Signed HMAC-SHA256 HttpOnly cookie using env.ADMIN_PASSWORD + optional env.ADMIN_SESSION_SECRET

const COOKIE_NAME = 'smarttool_admin_session'
const SESSION_TTL_SEC = 60 * 60 * 24 * 7 // 7 days

const encoder = new TextEncoder()

const toHex = (buffer) =>
  Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')

async function signValue(secret, payload) {
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  )
  const sig = await crypto.subtle.sign('HMAC', key, encoder.encode(payload))
  return toHex(sig)
}

function parseCookies(cookieHeader = '') {
  const out = {}
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=')
    if (idx === -1) continue
    const key = part.slice(0, idx).trim()
    const val = part.slice(idx + 1).trim()
    out[key] = decodeURIComponent(val)
  }
  return out
}

export function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...extraHeaders,
    },
  })
}

export async function createSessionCookie(env) {
  const secret = env.ADMIN_SESSION_SECRET || env.ADMIN_PASSWORD
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SEC
  const payload = `admin.${exp}`
  const sig = await signValue(secret, payload)
  const token = `${payload}.${sig}`
  return `${COOKIE_NAME}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Secure; Max-Age=${SESSION_TTL_SEC}`
}

export function clearSessionCookie() {
  return `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Secure; Max-Age=0`
}

export async function verifyAdmin(request, env) {
  if (!env?.ADMIN_PASSWORD) {
    return { configured: false, authorized: false }
  }
  const secret = env.ADMIN_SESSION_SECRET || env.ADMIN_PASSWORD
  const cookies = parseCookies(request.headers.get('Cookie') || '')
  const token = cookies[COOKIE_NAME]
  if (!token) return { configured: true, authorized: false }

  const parts = token.split('.')
  if (parts.length !== 3) return { configured: true, authorized: false }

  const [role, expStr, providedSig] = parts
  const exp = Number(expStr)
  if (role !== 'admin' || !Number.isFinite(exp) || exp < Math.floor(Date.now() / 1000)) {
    return { configured: true, authorized: false }
  }

  const expectedSig = await signValue(secret, `${role}.${expStr}`)
  if (expectedSig.length !== providedSig.length) {
    return { configured: true, authorized: false }
  }

  // Constant-time comparison
  let diff = 0
  for (let i = 0; i < expectedSig.length; i++) {
    diff |= expectedSig.charCodeAt(i) ^ providedSig.charCodeAt(i)
  }
  return { configured: true, authorized: diff === 0 }
}

export function timingSafeEqualStr(a = '', b = '') {
  const x = String(a)
  const y = String(b)
  const len = Math.max(x.length, y.length)
  let diff = x.length ^ y.length
  for (let i = 0; i < len; i++) {
    diff |= (x.charCodeAt(i) || 0) ^ (y.charCodeAt(i) || 0)
  }
  return diff === 0
}
