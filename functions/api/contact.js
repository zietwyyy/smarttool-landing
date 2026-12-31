// Cloudflare Pages Function: POST /api/contact
// Tự động đẩy yêu cầu từ form website về Telegram của Nguyễn Việt Huy (SmartTool)
// Cấu hình biến môi trường trong Cloudflare Pages -> Settings -> Environment variables:
//   - TELEGRAM_BOT_TOKEN
//   - TELEGRAM_CHAT_ID

const escapeHtml = (value = '') =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')

const jsonResponse = (payload, status = 200) =>
  new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  })

export async function onRequestPost(context) {
  const { request, env } = context

  let body
  try {
    body = await request.json()
  } catch {
    return jsonResponse({ ok: false, error: 'Dữ liệu gửi lên không hợp lệ.' }, 400)
  }

  const fullName = String(body?.fullName || '').trim().slice(0, 120)
  const phone = String(body?.phone || '').trim().slice(0, 30)
  const service = String(body?.service || '').trim().slice(0, 140)
  const description = String(body?.description || '').trim().slice(0, 2000)
  const sourceUrl = String(body?.sourceUrl || 'https://smarttoolcode.pages.dev/').trim().slice(0, 200)

  if (!fullName || !phone) {
    return jsonResponse(
      { ok: false, error: 'Vui lòng nhập đầy đủ Họ tên và SĐT / Zalo.' },
      400
    )
  }

  const cleanPhone = phone.replace(/\s+/g, '')
  if (!/^[0-9+]{8,15}$/.test(cleanPhone)) {
    return jsonResponse(
      { ok: false, error: 'Số điện thoại / Zalo chưa đúng định dạng.' },
      400
    )
  }

  const botToken = env?.TELEGRAM_BOT_TOKEN
  const chatId = env?.TELEGRAM_CHAT_ID
  const sourceLabel = service.toLowerCase().includes('bot chat') ? 'Bot Chat' : 'Website'

  let savedToDb = false
  if (env?.DB) {
    try {
      const orderCode = `ST-${Date.now().toString().slice(-5)}`
      await env.DB.prepare(
        `INSERT INTO orders
         (order_code, customer_name, phone, service, source, status, total_amount, paid_amount, note)
         VALUES (?, ?, ?, ?, ?, 'new', 0, 0, ?)`
      )
        .bind(
          orderCode,
          fullName,
          cleanPhone,
          service || 'Tư vấn theo yêu cầu',
          sourceLabel,
          description || 'Khách gửi từ website'
        )
        .run()
      savedToDb = true
    } catch (dbErr) {
      console.error('D1 lead insert failed:', dbErr)
    }
  }

  // Graceful response when Cloudflare Telegram env vars haven't been configured yet
  if (!botToken || !chatId) {
    if (savedToDb) {
      return jsonResponse({
        ok: true,
        savedToDb: true,
        sentToTelegram: false,
        message: 'Đã lưu yêu cầu vào trang quản trị /admin.',
      }, 200)
    }
    return jsonResponse(
      {
        ok: false,
        code: 'NOT_CONFIGURED',
        error: 'Kênh Telegram tự động & D1 chưa được bật trên Cloudflare.',
      },
      503
    )
  }

  const timestamp = new Intl.DateTimeFormat('vi-VN', {
    dateStyle: 'short',
    timeStyle: 'medium',
    timeZone: 'Asia/Ho_Chi_Minh',
  }).format(new Date())

  const telegramMessage = [
    '<b>🔔 YÊU CẦU MỚI TỪ SMARTTOOL</b>',
    '────────────────────',
    `<b>• Họ tên:</b> ${escapeHtml(fullName)}`,
    `<b>• SĐT / Zalo:</b> <code>${escapeHtml(cleanPhone)}</code>`,
    `<b>• Dịch vụ:</b> ${escapeHtml(service || 'Tư vấn theo yêu cầu')}`,
    `<b>• Mô tả:</b>\n${escapeHtml(description || 'Khách chưa ghi mô tả chi tiết.')}`,
    '────────────────────',
    `<i>⏱ ${escapeHtml(timestamp)} · ${escapeHtml(sourceUrl)}</i>`,
  ].join('\n')

  try {
    const tgRes = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: telegramMessage,
        parse_mode: 'HTML',
        disable_web_page_preview: true,
      }),
    })

    if (!tgRes.ok) {
      const errText = await tgRes.text()
      console.error('Telegram API error:', tgRes.status, errText)
      if (savedToDb) {
        return jsonResponse({
          ok: true,
          savedToDb: true,
          sentToTelegram: false,
          message: 'Đã lưu vào /admin (Telegram tạm lỗi).',
        }, 200)
      }
      return jsonResponse(
        { ok: false, error: 'Không thể chuyển tiếp tới Telegram lúc này. Vui lòng nhắn Zalo.' },
        502
      )
    }

    return jsonResponse(
      {
        ok: true,
        savedToDb,
        sentToTelegram: true,
        message: 'Đã gửi yêu cầu tới Telegram của Nguyễn Việt Huy.',
      },
      200
    )
  } catch (err) {
    console.error('Telegram fetch failed:', err)
    if (savedToDb) {
      return jsonResponse({
        ok: true,
        savedToDb: true,
        sentToTelegram: false,
        message: 'Đã lưu vào /admin (Telegram tạm lỗi).',
      }, 200)
    }
    return jsonResponse(
      { ok: false, error: 'Lỗi kết nối Telegram. Vui lòng thử lại hoặc nhắn Zalo trực tiếp.' },
      502
    )
  }
}
