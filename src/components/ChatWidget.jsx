import { useEffect, useRef, useState } from 'react'
import {
  ArrowUp,
  Bot,
  Calculator,
  CheckCircle2,
  MessageCircle,
  PhoneCall,
  QrCode,
  Send,
  Sparkles,
  X,
} from 'lucide-react'
import { CONTACT_INFO, PAYMENT_INFO } from '../data/smarttoolData'
import { getChatSessionId, trackEvent } from '../utils/analytics'

const QUICK_REPLIES = [
  { label: 'Bảng giá khởi điểm', query: 'Cho mình hỏi bảng giá các dịch vụ' },
  { label: 'Thời gian bàn giao', query: 'Làm mất bao lâu thì xong?' },
  { label: 'Phí duy trì Cloudflare', query: 'Web có tốn phí duy trì hàng tháng không?' },
  { label: 'Thanh toán & cọc QR', query: 'Cách thanh toán và đặt cọc như thế nào?' },
  { label: 'Bảo mật file Excel', query: 'Dữ liệu Excel có được bảo mật không?' },
  { label: 'Để lại SĐT tư vấn', query: '__LEAD_FORM__' },
]

const LOCAL_ORDERS_KEY = 'smarttool_admin_orders_local_v1'

function saveLeadToLocalAdmin({ name, phone, service, note, source }) {
  try {
    const raw = localStorage.getItem(LOCAL_ORDERS_KEY)
    const list = raw ? JSON.parse(raw) : []
    const entry = {
      id: Date.now(),
      order_code: `ST-${Date.now().toString().slice(-5)}`,
      customer_name: name,
      phone,
      service,
      source,
      status: 'new',
      total_amount: 0,
      paid_amount: 0,
      due_date: '',
      note,
      created_at: new Date().toISOString(),
    }
    localStorage.setItem(LOCAL_ORDERS_KEY, JSON.stringify([entry, ...(Array.isArray(list) ? list : [])]))
  } catch {
    // Ignore storage errors
  }
}

const FALLBACK_REPLIES = [
  `Mình chưa hiểu rõ lắm ý bạn. Bạn thử nói cụ thể hơn cần làm Tool Excel, Bot Telegram, Landing Page hay Web quản lý — hoặc để lại SĐT để ${CONTACT_INFO.owner} gọi tư vấn trực tiếp nhé!`,
  `Câu này cần ${CONTACT_INFO.owner} xem trực tiếp mới báo chính xác được. Bạn bấm "Để lại SĐT tư vấn" hoặc nhắn thẳng Zalo ${CONTACT_INFO.zaloPhone} là nhanh nhất nhé!`,
]

function buildRuleReply(rawText, fallbackTurn = 0) {
  const text = rawText.toLowerCase().trim()

  // Greetings
  if (/^(alo|alô|chào|xin chào|hi|hello|hey|ad ơi|shop ơi|huy ơi|bạn ơi|có ai|cho hỏi|em ơi|anh ơi)\b/.test(text) && text.length <= 28) {
    return {
      text: `Chào bạn! Mình nghe đây 😊\nBạn đang cần làm mảng nào để mình tư vấn nhanh nhé?\n• Tool Python / Excel (từ 300k)\n• Bot Telegram & API (từ 500k)\n• Landing Page 0đ hosting (từ 700k)\n• Web quản lý kho / bán hàng mini (từ 2.5tr)`,
      actions: [
        { type: 'estimator', label: 'Tự tính báo giá' },
        { type: 'lead', label: 'Để lại SĐT tư vấn' },
      ],
    }
  }

  // General "hỏi" / "tư vấn"
  if (/^(hỏi|tư vấn|cần tư vấn|giúp|nhờ|hỗ trợ|muốn làm)\b/.test(text) || /^.*(muốn hỏi|cần hỏi|hỏi tí|hỏi chút).*$/.test(text)) {
    return {
      text: 'Bạn cứ hỏi thoải mái nhé! Ví dụ bạn có thể gõ:\n• "Gộp file Excel giá sao?"\n• "Làm Landing Page mất mấy ngày?"\n• "Cách thanh toán QR"\nHoặc mô tả ngắn công việc bạn muốn tự động hóa.',
      actions: [
        { type: 'estimator', label: 'Xem bảng ước tính' },
        { type: 'lead', label: 'Để lại SĐT' },
      ],
    }
  }

  // Thanks / OK
  if (/^(ok|oki|okay|cảm ơn|cam on|thank|thanks|được rồi|tốt|tuyệt|rõ rồi|hiểu rồi)\b/.test(text) && text.length <= 32) {
    return {
      text: `Cảm ơn bạn đã ghé SmartTool! Khi nào cần bắt đầu làm hoặc gửi file mẫu xem trước, cứ nhắn Zalo ${CONTACT_INFO.zaloPhone} (${CONTACT_INFO.owner}) bất cứ lúc nào nhé 🙌`,
      actions: [{ type: 'zalo', label: 'Mở Zalo Nguyễn Việt Huy' }],
    }
  }

  if (/(giá|bao nhiêu|chi phí|tiền|báo giá|cost|price)/.test(text)) {
    return {
      text: [
        'Giá khởi điểm minh bạch tại SmartTool:',
        '• Tool Python / Excel: từ 300k (1–2 ngày)',
        '• Bot Telegram / API: từ 500k (2–3 ngày)',
        '• Landing Page (0đ host Cloudflare): từ 700k (2–3 ngày)',
        '• Web quản lý kho / bán hàng mini: từ 2.5tr (4–7 ngày)',
        'Bạn có thể bấm nút bên dưới để tự ước tính chi phí ngay nhé!',
      ].join('\n'),
      actions: [{ type: 'estimator', label: 'Tự tính báo giá' }],
    }
  }

  if (/(bao lâu|thời gian|mấy ngày|nhanh|tiến độ|deadline)/.test(text)) {
    return {
      text: 'Thời gian bàn giao thông thường:\n• Tool Excel / Python nhỏ: 1–2 ngày\n• Bot Telegram hoặc Landing Page: 2–3 ngày\n• Web quản lý mini có phân quyền: 4–7 ngày\nMình luôn gửi bản chạy thử để bạn kiểm tra trước khi bàn giao.',
      actions: [{ type: 'zalo', label: 'Hỏi tiến độ qua Zalo' }],
    }
  }

  if (/(cloudflare|hosting|server|duy trì|hàng tháng|tên miền|domain|free|miễn phí)/.test(text)) {
    return {
      text: 'Với Landing Page / Web tĩnh triển khai trên Cloudflare Pages, phí hosting là 0đ/tháng kèm HTTPS miễn phí. Bạn chỉ tốn chi phí nếu tự mua thêm tên miền riêng (ví dụ .io.vn, .com, .vn) hoặc cần server riêng cho hệ thống backend lớn.',
      actions: [{ type: 'estimator', label: 'Ước tính Landing Page' }],
    }
  }

  if (/(thanh toán|chuyển khoản|cọc|qr|vietqr|mb|ngân hàng|stk)/.test(text)) {
    return {
      text: `Dự án nhỏ dưới 700k: test demo ổn mới thanh toán 1 lần.\nDự án lớn hơn: chia 2 đợt minh bạch.\nThông tin chính chủ: ${PAYMENT_INFO.bankName} · STK ${PAYMENT_INFO.accountNumber} (${PAYMENT_INFO.accountName}).\nLưu ý: chỉ chuyển khoản sau khi đã thống nhất báo giá qua Zalo ${CONTACT_INFO.zaloPhone}!`,
      actions: [{ type: 'qr', label: 'Mở mã QR MB Bank' }],
    }
  }

  if (/(bảo mật|lộ dữ liệu|offline|exe|an toàn|source)/.test(text)) {
    return {
      text: 'Tool Python/Excel đóng gói dạng .exe chạy hoàn toàn offline trên máy tính của bạn nên dữ liệu nội bộ không gửi ra ngoài. Khi trao đổi, bạn chỉ cần gửi file mẫu đã ẩn tên khách / thông tin nhạy cảm.',
      actions: [{ type: 'lead', label: 'Để lại SĐT để tư vấn' }],
    }
  }

  if (/(liên hệ|zalo|sđt|số điện thoại|facebook|fanpage|người làm|nguyễn việt huy|nguyễn huy)/.test(text)) {
    return {
      text: `Bạn trao đổi trực tiếp 1-1 với ${CONTACT_INFO.owner} (không qua trung gian):\n• Zalo / SĐT: ${CONTACT_INFO.zaloPhone}\n• Fanpage: ${CONTACT_INFO.facebookLabel}\n• Giờ hỗ trợ: ${CONTACT_INFO.workingHours}`,
      actions: [
        { type: 'zalo', label: 'Mở Zalo ngay' },
        { type: 'lead', label: 'Để lại SĐT' },
      ],
    }
  }

  if (/(excel|gộp|lọc|csv|báo cáo|file)/.test(text)) {
    return {
      text: 'Mình chuyên code tool Python / Excel đóng gói .exe: gộp hàng chục file, lọc trùng mã đơn, chuẩn hóa cột, xuất báo cáo 1 click (từ 300k, bàn giao 1–2 ngày). Bạn gửi mô tả hoặc để lại SĐT mình tư vấn sát file mẫu của bạn nhé!',
      actions: [
        { type: 'lead', label: 'Để lại SĐT / Mô tả' },
        { type: 'estimator', label: 'Tính giá nhanh' },
      ],
    }
  }

  if (/(bot|telegram|api|webhook|tự động|thông báo)/.test(text)) {
    return {
      text: 'Bot Telegram thông báo đơn hàng, đồng bộ Google Sheet / Website / Webhook thường có giá từ 500k (2–3 ngày). Có sẵn nút bấm xác nhận đơn ngay trong khung chat Telegram!',
      actions: [
        { type: 'lead', label: 'Để lại SĐT / Mô tả' },
        { type: 'zalo', label: 'Nhắn Zalo Nguyễn Việt Huy' },
      ],
    }
  }

  if (/(kho|bán hàng|phần mềm|quản lý|nhập xuất|phân quyền|web)/.test(text)) {
    return {
      text: 'Web quản lý kho / bán hàng mini có phân quyền Admin–Nhân viên, phiếu nhập/xuất, cảnh báo tồn thấp và báo cáo Excel có giá khởi điểm từ 2.5tr (4–7 ngày). Bạn có thể để lại SĐT để xem bản demo và nhận báo giá sát nhu cầu!',
      actions: [
        { type: 'estimator', label: 'Tự tính chi phí' },
        { type: 'lead', label: 'Để lại SĐT tư vấn' },
      ],
    }
  }

  return {
    text: FALLBACK_REPLIES[fallbackTurn % FALLBACK_REPLIES.length],
    actions: [
      { type: 'lead', label: 'Để lại SĐT tư vấn' },
      { type: 'zalo', label: 'Mở Zalo trực tiếp' },
    ],
  }
}

export default function ChatWidget({ onOpenPayment, onCopyAndOpenZalo }) {
  const [open, setOpen] = useState(false)
  const [showTop, setShowTop] = useState(false)
  const [input, setInput] = useState('')
  const [sending, setSending] = useState(false)
  const [showLeadForm, setShowLeadForm] = useState(false)
  const [leadForm, setLeadForm] = useState({ name: '', phone: '', note: '' })
  const [leadStatus, setLeadStatus] = useState(null) // null | 'sending' | 'sent' | 'fallback'
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'bot',
      mode: 'rule',
      text: `Chào bạn! Mình là trợ lý tự động của ${CONTACT_INFO.owner} (${CONTACT_INFO.brandName}). Mình có thể báo giá nhanh, giải đáp thời gian bàn giao, phí Cloudflare 0đ hoặc gửi mã QR thanh toán 24/7.`,
      actions: [],
    },
  ])
  const scrollRef = useRef(null)
  const fallbackCountRef = useRef(0)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 480)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (open && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, open, showLeadForm, leadStatus])

  const handleToggleOpen = () => {
    const next = !open
    setOpen(next)
    if (next) trackEvent('open_chat', 'widget')
  }

  const handleAction = (type) => {
    if (type === 'estimator') {
      setOpen(false)
      const el = document.getElementById('bao-gia')
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    } else if (type === 'qr') {
      setOpen(false)
      onOpenPayment()
    } else if (type === 'zalo') {
      onCopyAndOpenZalo(
        `Xin chào ${CONTACT_INFO.owner} (SmartTool)! Mình vừa trao đổi với bot trên web và muốn tư vấn thêm.`,
        'Đang mở Zalo Nguyễn Việt Huy!'
      )
    } else if (type === 'lead') {
      setShowLeadForm(true)
      setLeadStatus(null)
    }
  }

  const sendMessage = async (textToSend) => {
    const trimmed = textToSend.trim()
    if (!trimmed || sending) return

    if (trimmed === '__LEAD_FORM__') {
      setShowLeadForm(true)
      setLeadStatus(null)
      return
    }

    const userMsg = {
      id: `u_${Date.now()}`,
      role: 'user',
      text: trimmed,
    }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setSending(true)
    trackEvent('chat_message', trimmed.slice(0, 60))

    const ruleResult = buildRuleReply(trimmed, fallbackCountRef.current)
    if (FALLBACK_REPLIES.includes(ruleResult.text)) {
      fallbackCountRef.current += 1
    }

    // Try Cloudflare Pages Function /api/chat (uses Gemini AI if GEMINI_API_KEY is configured)
    let botReplyText = ruleResult.text
    let botMode = 'rule'

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          sessionId: getChatSessionId(),
          fallbackReply: ruleResult.text,
        }),
      })
      if (res.ok) {
        const data = await res.json()
        if (data?.mode === 'ai' && data?.reply) {
          botReplyText = data.reply
          botMode = 'ai'
        }
      }
    } catch {
      // Static preview or offline fallback seamlessly uses rule engine
    }

    setMessages((prev) => [
      ...prev,
      {
        id: `b_${Date.now()}`,
        role: 'bot',
        mode: botMode,
        text: botReplyText,
        actions: ruleResult.actions || [],
      },
    ])
    setSending(false)
  }

  const submitLead = async (e) => {
    e.preventDefault()
    if (!leadForm.name.trim() || !leadForm.phone.trim()) return
    setLeadStatus('sending')
    trackEvent('form_submit', 'chat_lead')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: leadForm.name.trim(),
          phone: leadForm.phone.trim(),
          service: 'Yêu cầu từ Bot Chat CSKH',
          description: leadForm.note.trim() || 'Khách để lại SĐT từ Bot Chat trên website.',
          sourceUrl: window.location.href,
        }),
      })
      if (res.ok) {
        setLeadStatus('sent')
      } else {
        saveLeadToLocalAdmin({
          name: leadForm.name.trim(),
          phone: leadForm.phone.trim(),
          service: 'Yêu cầu từ Bot Chat CSKH',
          source: 'Bot Chat',
          note: leadForm.note.trim() || 'Khách để lại SĐT từ Bot Chat trên website.',
        })
        setLeadStatus('fallback')
      }
    } catch {
      saveLeadToLocalAdmin({
        name: leadForm.name.trim(),
        phone: leadForm.phone.trim(),
        service: 'Yêu cầu từ Bot Chat CSKH',
        source: 'Bot Chat',
        note: leadForm.note.trim() || 'Khách để lại SĐT từ Bot Chat trên website.',
      })
      setLeadStatus('fallback')
    }
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2.5">
      {/* Chat Window */}
      {open && (
        <div
          role="dialog"
          aria-label="Trợ lý CSKH tự động SmartTool"
          className="w-[calc(100vw-2rem)] sm:w-[370px] h-[510px] max-h-[78vh] rounded-2xl bg-white border border-slate-200 shadow-2xl shadow-slate-950/20 flex flex-col overflow-hidden animate-fade-slide-up"
        >
          {/* Header */}
          <div className="px-4 py-3 bg-slate-950 text-white border-b border-slate-800 flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-9 h-9 rounded-xl accent-gradient flex items-center justify-center shrink-0">
                <Bot className="w-5 h-5 text-white" />
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-sm font-bold leading-tight">
                  <span className="truncate">Trợ lý SmartTool</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                </div>
                <div className="text-[11px] font-mono text-slate-400 truncate">
                  CSKH 24/7 · {CONTACT_INFO.owner}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                title="Mở Zalo trực tiếp"
                onClick={() => handleAction('zalo')}
                className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-700 text-teal-400 hover:bg-slate-800 flex items-center justify-center cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Đóng khung chat"
                onClick={() => setOpen(false)}
                className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-700 text-slate-400 hover:text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-[#F8FAFC]"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed whitespace-pre-line ${
                    msg.role === 'user'
                      ? 'accent-gradient text-white rounded-br-sm'
                      : 'bg-white border border-slate-200 text-slate-800 rounded-bl-sm'
                  }`}
                >
                  {msg.mode === 'ai' && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-mono text-teal-700 font-semibold mb-1 block">
                      <Sparkles className="w-3 h-3" />
                      AI Assistant
                    </span>
                  )}
                  {msg.text}
                </div>

                {msg.actions && msg.actions.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-1.5 max-w-[90%]">
                    {msg.actions.map((act) => (
                      <button
                        key={act.label}
                        type="button"
                        onClick={() => handleAction(act.type)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-teal-50 border border-teal-200 text-teal-800 hover:bg-teal-100 text-[11px] font-semibold transition-colors cursor-pointer"
                      >
                        {act.type === 'estimator' && <Calculator className="w-3 h-3" />}
                        {act.type === 'qr' && <QrCode className="w-3 h-3" />}
                        {act.type === 'zalo' && <MessageCircle className="w-3 h-3" />}
                        {act.type === 'lead' && <PhoneCall className="w-3 h-3" />}
                        {act.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {sending && (
              <div className="text-[11px] font-mono text-slate-400 px-2">
                Đang trả lời...
              </div>
            )}

            {/* Quick Lead Hand-off Card inside Chat */}
            {showLeadForm && (
              <div className="rounded-xl bg-white border border-teal-300 p-3.5 space-y-2.5 animate-fade-slide-up">
                {leadStatus === 'sent' || leadStatus === 'fallback' ? (
                  <div className="text-center space-y-2 py-1">
                    <CheckCircle2 className="w-7 h-7 text-teal-600 mx-auto" />
                    <div className="text-xs font-bold text-slate-900">
                      {leadStatus === 'sent'
                        ? `Đã báo thẳng Telegram cho ${CONTACT_INFO.owner}!`
                        : 'Đã ghi nhận thông tin!'}
                    </div>
                    {leadStatus === 'fallback' && (
                      <button
                        type="button"
                        onClick={() =>
                          onCopyAndOpenZalo(
                            `Xin chào ${CONTACT_INFO.owner}!\n• Tên: ${leadForm.name}\n• SĐT/Zalo: ${leadForm.phone}\n• Nhu cầu: ${leadForm.note || 'Cần tư vấn'}`,
                            'Đã copy thông tin & đang mở Zalo!'
                          )
                        }
                        className="w-full py-2 rounded-lg accent-gradient text-white text-xs font-semibold cursor-pointer"
                      >
                        Copy &amp; Mở Zalo ngay
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setShowLeadForm(false)
                        setLeadForm({ name: '', phone: '', note: '' })
                        setLeadStatus(null)
                      }}
                      className="text-[11px] text-slate-500 hover:underline cursor-pointer"
                    >
                      Đóng form này
                    </button>
                  </div>
                ) : (
                  <form onSubmit={submitLead} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-900">
                        Để lại SĐT để Nguyễn Việt Huy gọi / nhắn Zalo
                      </span>
                      <button
                        type="button"
                        onClick={() => setShowLeadForm(false)}
                        className="text-slate-400 hover:text-slate-700 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <input
                      type="text"
                      required
                      value={leadForm.name}
                      onChange={(e) => setLeadForm((p) => ({ ...p, name: e.target.value }))}
                      placeholder="Tên của bạn *"
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                    <input
                      type="tel"
                      required
                      value={leadForm.phone}
                      onChange={(e) => setLeadForm((p) => ({ ...p, phone: e.target.value }))}
                      placeholder="SĐT / Zalo *"
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                    <input
                      type="text"
                      value={leadForm.note}
                      onChange={(e) => setLeadForm((p) => ({ ...p, note: e.target.value }))}
                      placeholder="Nhu cầu ngắn (vd: tool gộp Excel)"
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                    <button
                      type="submit"
                      disabled={leadStatus === 'sending'}
                      className="w-full py-2 rounded-lg accent-gradient text-white text-xs font-semibold cursor-pointer disabled:opacity-70"
                    >
                      {leadStatus === 'sending' ? 'Đang gửi...' : 'Gửi ngay cho Nguyễn Việt Huy'}
                    </button>
                  </form>
                )}
              </div>
            )}

            {/* Quick Reply Chips */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {QUICK_REPLIES.map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={() => sendMessage(chip.query)}
                  className="px-2.5 py-1 rounded-full bg-white border border-slate-200 hover:border-teal-400 text-[11px] font-medium text-slate-700 hover:text-teal-800 transition-colors cursor-pointer"
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault()
              sendMessage(input)
            }}
            className="p-2.5 bg-white border-t border-slate-200 flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Hỏi giá, thời gian, QR thanh toán..."
              className="flex-1 min-w-0 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
            <button
              type="submit"
              disabled={!input.trim() || sending}
              aria-label="Gửi tin nhắn"
              className="w-9 h-9 rounded-xl accent-gradient text-white flex items-center justify-center shrink-0 disabled:opacity-50 cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Triggers (clean stacked corner) */}
      <div className="flex items-center gap-2">
        {showTop && !open && (
          <button
            type="button"
            aria-label="Lên đầu trang"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-10 h-10 rounded-full bg-white border border-slate-200 text-slate-700 hover:text-slate-950 hover:border-teal-400 shadow-md flex items-center justify-center transition-all cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}

        <button
          type="button"
          onClick={handleToggleOpen}
          className="inline-flex items-center gap-2 pl-3.5 pr-4 py-2.5 rounded-full accent-gradient accent-gradient-hover text-white text-xs sm:text-sm font-semibold shadow-lg shadow-teal-900/25 hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
        >
          {open ? (
            <>
              <X className="w-4 h-4" />
              <span>Đóng chat</span>
            </>
          ) : (
            <>
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white" />
              </span>
              <Bot className="w-4 h-4" />
              <span className="hidden sm:inline">Bot CSKH 24/7</span>
              <span className="sm:hidden">Chat</span>
            </>
          )}
        </button>
      </div>
    </div>
  )
}
