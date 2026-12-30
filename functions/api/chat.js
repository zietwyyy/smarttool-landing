// Cloudflare Pages Function: POST /api/chat
// Bot CSKH tự động cho SmartTool (Nguyễn Huy)
// - Nếu có biến môi trường GEMINI_API_KEY trên Cloudflare: trả lời bằng AI tự nhiên
// - Ưu tiên model nhanh & ổn định trên free tier: gemini-2.5-flash-lite -> gemini-2.5-flash -> gemini-2.0-flash-lite -> gemini-2.0-flash
// - Nếu API tạm lỗi/quá tải (503/429): trả mode "rule_fallback" ngay để client dùng kịch bản CSKH 0đ
// - Nếu có binding D1 (env.DB): tự lưu log câu hỏi để Nguyễn Huy xem trong /admin

import { json } from './_lib/auth.js'

const GEMINI_MODELS = [
  { id: 'gemini-2.5-flash-lite', noThinking: true },
  { id: 'gemini-2.5-flash', noThinking: true },
  { id: 'gemini-flash-latest', noThinking: false },
  { id: 'gemini-2.0-flash-lite', noThinking: false },
]

const SYSTEM_PROMPT = `Bạn là trợ lý CSKH tự động của SmartTool — dịch vụ nhận code tool, bot và web quản lý trực tiếp bởi Nguyễn Huy (không qua trung gian).
Phong cách trả lời: thân thiện, ngắn gọn (2-5 dòng), tiếng Việt tự nhiên, thực tế, không hứa hẹn quá đà, không dùng markdown dấu ** đậm.
Thông tin chính thức (CHỈ dùng đúng thông tin này):
- Tool Python / Excel: từ 300k (1–2 ngày), đóng gói .exe chạy offline bảo mật.
- Bot Telegram & API tự động: từ 500k (2–3 ngày).
- Landing Page: từ 700k (2–3 ngày), triển khai Cloudflare Pages 0đ phí hosting/tháng, HTTPS miễn phí.
- Web quản lý kho / bán hàng mini: từ 2.5tr (4–7 ngày), có phân quyền Admin/Nhân viên.
- Thanh toán: dự án dưới 700k test ổn trả 1 lần; dự án lớn chia 2 đợt minh bạch.
- Thông tin thanh toán VietQR: MB Bank, STK 79888886868686, Chủ TK NGUYEN VIET HUY (chỉ chuyển khoản sau khi chốt báo giá).
- Liên hệ trực tiếp: Zalo/SĐT 0386331428 (https://zalo.me/0386331428), Fanpage https://facebook.com/smarttoolcode.
- Giờ hỗ trợ: 08:00 – 22:00 (Thứ 2 – Chủ Nhật).
Nếu khách có yêu cầu đặc thù cần báo giá chính xác, hãy mời khách bấm "Để lại SĐT tư vấn" hoặc nhắn trực tiếp Zalo 0386331428.`

export async function onRequestPost({ request, env }) {
  let body
  try {
    body = await request.json()
  } catch {
    return json({ ok: false, error: 'Invalid JSON' }, 400)
  }

  const message = String(body?.message || '').trim().slice(0, 600)
  const sessionId = String(body?.sessionId || '').slice(0, 64)
  const fallbackReply = String(body?.fallbackReply || '').slice(0, 1200)

  if (!message) {
    return json({ ok: false, error: 'Tin nhắn trống.' }, 400)
  }

  let reply = ''
  let mode = 'rule'
  let usedModel = ''
  let lastAiStatus = 0

  if (env?.GEMINI_API_KEY) {
    for (const model of GEMINI_MODELS) {
      try {
        const generationConfig = {
          temperature: 0.4,
          maxOutputTokens: 280,
        }
        if (model.noThinking) {
          generationConfig.thinkingConfig = { thinkingBudget: 0 }
        }

        const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${model.id}:generateContent`
        const aiRes = await fetch(apiUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': env.GEMINI_API_KEY,
          },
          signal: AbortSignal.timeout(7000),
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
            contents: [{ role: 'user', parts: [{ text: message }] }],
            generationConfig,
          }),
        })

        lastAiStatus = aiRes.status

        if (aiRes.ok) {
          const data = await aiRes.json()
          const aiText = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim()
          if (aiText) {
            reply = aiText
            mode = 'ai'
            usedModel = model.id
            break
          }
        } else if (aiRes.status === 401 || aiRes.status === 403) {
          break
        }
      } catch (err) {
        console.error(`Gemini chat error (${model.id}):`, err)
      }
    }
  }

  const logReply = reply || fallbackReply

  if (env?.DB && logReply) {
    try {
      await env.DB.prepare(
        'INSERT INTO chat_logs (session_id, user_message, bot_reply, mode) VALUES (?, ?, ?, ?)'
      )
        .bind(sessionId, message, logReply, mode)
        .run()
    } catch (err) {
      console.error('Chat log insert failed:', err)
    }
  }

  if (mode === 'ai') {
    return json({ ok: true, mode: 'ai', model: usedModel, reply })
  }
  return json({
    ok: true,
    mode: 'rule_fallback',
    aiStatus: lastAiStatus || null,
    reply: null,
  })
}

// Temporary safe diagnostic helper: shows status per model (never exposes API key)
export async function onRequestGet({ env }) {
  if (!env?.GEMINI_API_KEY) return json({ ok: false, hasGemini: false })
  try {
    const res = await fetch('https://generativelanguage.googleapis.com/v1beta/models', {
      headers: { 'x-goog-api-key': env.GEMINI_API_KEY },
      signal: AbortSignal.timeout(6000),
    })
    if (!res.ok) return json({ ok: false, listStatus: res.status })
    const data = await res.json()
    const flashModels = (data.models || [])
      .filter((m) => (m.supportedGenerationMethods || []).includes('generateContent'))
      .map((m) => m.name.replace('models/', ''))
      .filter((name) => /flash/i.test(name))
      .slice(0, 12)
    return json({ ok: true, flashModels })
  } catch (err) {
    return json({ ok: false, error: String(err?.message || 'fetch failed') })
  }
}
