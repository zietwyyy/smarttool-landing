import { useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft,
  CalendarClock,
  CheckCircle2,
  Clock,
  Coffee,
  MapPin,
  MessageCircle,
  Minus,
  Navigation,
  Phone,
  Plus,
  ShoppingBag,
  Sparkles,
  Wifi,
  X,
} from 'lucide-react'
import { CONTACT_INFO } from '../data/smarttoolData'

const MENU_CATEGORIES = [
  { id: 'all', label: 'Tất cả' },
  { id: 'coffee', label: 'Cà phê' },
  { id: 'tea', label: 'Trà trái cây' },
  { id: 'bakery', label: 'Đá xay & Bánh' },
]

const MENU_ITEMS = [
  {
    id: 'cf-den',
    cat: 'coffee',
    name: 'Cà phê đen đá rang mộc',
    desc: 'Robusta & Arabica rang vừa, hậu ngọt dịu, ít chua.',
    price: 25_000,
    tag: 'Bán chạy',
    accent: 'from-amber-900 to-stone-900',
  },
  {
    id: 'cf-sua',
    cat: 'coffee',
    name: 'Cà phê sữa đá Sài Gòn',
    desc: 'Đậm vị phin truyền thống hòa quyện sữa đặc béo nhẹ.',
    price: 29_000,
    tag: 'Yêu thích',
    accent: 'from-amber-800 to-amber-950',
  },
  {
    id: 'bac-xiu',
    cat: 'coffee',
    name: 'Bạc xỉu kem muối',
    desc: 'Ngọt dịu, lớp kem muối mặn nhẹ béo mịn trên mặt.',
    price: 35_000,
    tag: 'Món mới',
    accent: 'from-orange-700 to-amber-900',
  },
  {
    id: 'cf-dua',
    cat: 'coffee',
    name: 'Cold Brew cam sả',
    desc: 'Ủ lạnh 16 tiếng, thanh mát thơm tinh dầu cam tươi.',
    price: 42_000,
    tag: null,
    accent: 'from-amber-600 to-orange-900',
  },
  {
    id: 'tra-dao',
    cat: 'tea',
    name: 'Trà đào cam sả',
    desc: 'Trà ô long ủ nóng, đào giòn miếng lớn & sả tươi.',
    price: 38_000,
    tag: 'Bán chạy',
    accent: 'from-orange-500 to-amber-700',
  },
  {
    id: 'tra-vai',
    cat: 'tea',
    name: 'Trà vải hoa hồng',
    desc: 'Hương vải dịu mát, vị chua nhẹ giải nhiệt buổi chiều.',
    price: 39_000,
    tag: null,
    accent: 'from-rose-500 to-orange-600',
  },
  {
    id: 'matcha',
    cat: 'bakery',
    name: 'Matcha Latte đá xay',
    desc: 'Bột matcha nguyên chất, sữa tươi thanh trùng mát lạnh.',
    price: 45_000,
    tag: 'Yêu thích',
    accent: 'from-emerald-600 to-teal-800',
  },
  {
    id: 'croissant',
    cat: 'bakery',
    name: 'Bánh sừng bò bơ Pháp',
    desc: 'Nướng ấm mỗi sáng, vỏ giòn ngàn lớp thơm bơ.',
    price: 32_000,
    tag: null,
    accent: 'from-yellow-600 to-amber-800',
  },
]

const HIGHLIGHTS = [
  {
    icon: Coffee,
    title: 'Rang xay mộc mỗi tuần',
    desc: 'Không tẩm hương liệu, giữ vị thơm tự nhiên và dễ chịu khi uống mỗi ngày.',
  },
  {
    icon: Wifi,
    title: 'Wifi mạnh · Ổ cắm từng bàn',
    desc: 'Không gian yên tĩnh phù hợp học bài, làm việc laptop hoặc gặp gỡ bạn bè.',
  },
  {
    icon: Clock,
    title: 'Đặt trước lấy liền',
    desc: 'Chọn món ngay trên web trước khi tới quán — không phải xếp hàng chờ giờ cao điểm.',
  },
]

const fmtMoney = (n) => new Intl.NumberFormat('vi-VN').format(n) + 'đ'

export default function CafeTemplatePage({ onBackHome, onOrderTemplate, onCopyAndOpenZalo }) {
  const [category, setCategory] = useState('all')
  const [cart, setCart] = useState({ 'cf-sua': 1, 'tra-dao': 1 })
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [mode, setMode] = useState('table') // table | takeaway
  const [customerName, setCustomerName] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')
  const [visitTime, setVisitTime] = useState('19:30 hôm nay')
  const [guestCount, setGuestCount] = useState('2 người')
  const [note, setNote] = useState('')
  const [submitted, setSubmitted] = useState(null)

  useEffect(() => {
    document.title = 'Mộc Cafe — Mẫu Landing Page Quán Cafe / Quán Ăn (SmartTool Demo)'
    window.scrollTo({ top: 0 })
    return () => {
      document.title = 'SmartTool — Nguyễn Việt Huy · Code Tool Tự Động, Bot & Web Quản Lý'
    }
  }, [])

  const visibleMenu = useMemo(() => {
    if (category === 'all') return MENU_ITEMS
    return MENU_ITEMS.filter((item) => item.cat === category)
  }, [category])

  const cartEntries = useMemo(() => {
    return Object.entries(cart)
      .filter(([, qty]) => qty > 0)
      .map(([id, qty]) => {
        const item = MENU_ITEMS.find((m) => m.id === id)
        return item ? { ...item, qty, subtotal: item.price * qty } : null
      })
      .filter(Boolean)
  }, [cart])

  const cartCount = useMemo(() => cartEntries.reduce((s, e) => s + e.qty, 0), [cartEntries])
  const cartTotal = useMemo(() => cartEntries.reduce((s, e) => s + e.subtotal, 0), [cartEntries])

  const updateQty = (id, delta) => {
    setCart((prev) => {
      const next = Math.max(0, (prev[id] || 0) + delta)
      if (next === 0) {
        const copy = { ...prev }
        delete copy[id]
        return copy
      }
      return { ...prev, [id]: next }
    })
  }

  const handleSubmitOrder = (e) => {
    e.preventDefault()
    if (!customerName.trim() || !customerPhone.trim()) return
    const orderCode = `MC-${String(Math.floor(1000 + Math.random() * 9000))}`
    setSubmitted({
      code: orderCode,
      mode,
      name: customerName.trim(),
      phone: customerPhone.trim(),
      visitTime: visitTime.trim() || 'Sớm nhất',
      guestCount,
      note: note.trim(),
      items: cartEntries,
      total: cartTotal,
    })
  }

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: '#FDF8F3', color: '#2C1A12' }}
    >
      {/* Subtle SmartTool Demo Banner */}
      <div
        className="w-full text-xs px-4 py-2 flex flex-wrap items-center justify-between gap-2"
        style={{ backgroundColor: '#0F172A', color: '#E2E8F0' }}
      >
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1 font-semibold hover:underline cursor-pointer"
            style={{ color: '#2DD4BF' }}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Về SmartTool
          </button>
          <span style={{ color: '#64748B' }}>|</span>
          <span>
            Bản mẫu sống: <strong>Web Quán Cafe / Quán Ăn (0đ hosting Cloudflare)</strong> — thay tên,
            menu &amp; ảnh thật theo quán bạn
          </span>
        </div>
        <button
          type="button"
          onClick={onOrderTemplate}
          className="px-3 py-1 rounded-full font-semibold cursor-pointer"
          style={{
            background: 'linear-gradient(135deg, #0284C7 0%, #0D9488 100%)',
            color: '#FFFFFF',
          }}
        >
          Làm web giống mẫu (từ 700K)
        </button>
      </div>

      {/* Cafe Navbar */}
      <header
        className="sticky top-0 z-30 border-b backdrop-blur-md"
        style={{
          backgroundColor: 'rgba(253, 248, 243, 0.94)',
          borderColor: '#E7D8C9',
        }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a href="#cafe-top" className="inline-flex items-center gap-2.5">
            <span
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: '#3B2318', color: '#F59E0B' }}
            >
              <Coffee className="w-5 h-5" />
            </span>
            <div>
              <div className="font-extrabold text-base leading-none tracking-tight" style={{ color: '#2C1A12' }}>
                Mộc Cafe
              </div>
              <div className="text-[10.5px] font-medium" style={{ color: '#8C6A52' }}>
                Rang mộc · Thủ Đức
              </div>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold" style={{ color: '#5C4030' }}>
            <a href="#cafe-menu" className="hover:opacity-75">
              Menu
            </a>
            <a href="#cafe-space" className="hover:opacity-75">
              Không gian
            </a>
            <a href="#cafe-booking" className="hover:opacity-75">
              Đặt bàn
            </a>
            <a href="#cafe-map" className="hover:opacity-75">
              Chỉ đường
            </a>
          </nav>

          <button
            type="button"
            onClick={() => {
              setSubmitted(null)
              setDrawerOpen(true)
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-bold cursor-pointer transition-transform active:scale-95"
            style={{ backgroundColor: '#3B2318', color: '#FDF8F3' }}
          >
            <ShoppingBag className="w-4 h-4" style={{ color: '#FBBF24' }} />
            <span>Giỏ món</span>
            {cartCount > 0 && (
              <span
                className="px-1.5 py-0.5 rounded-full text-[11px] font-mono leading-none"
                style={{ backgroundColor: '#D97706', color: '#FFFFFF' }}
              >
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </header>

      <main id="cafe-top" className="flex-1">
        {/* Hero */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-12 sm:pt-14 sm:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold border"
                style={{
                  backgroundColor: '#FFFBEB',
                  borderColor: '#FDE68A',
                  color: '#92400E',
                }}
              >
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: '#16A34A' }} />
                Đang mở cửa hôm nay · 06:30 – 22:30 (Tên quán &amp; menu mẫu demo)
              </div>

              <h1
                className="text-3xl sm:text-5xl font-extrabold leading-[1.12] tracking-tight"
                style={{ color: '#2C1A12' }}
              >
                Cà phê rang mộc mỗi sáng, góc nhỏ bình yên để làm việc &amp; trò chuyện.
              </h1>

              <p className="text-base sm:text-lg leading-relaxed max-w-xl" style={{ color: '#6B4F3E' }}>
                Xem menu trực quan, chọn món đặt trước hoặc giữ bàn trong 15 giây — chủ quán nhận
                thông báo ngay trên Telegram mà không tốn phí app trung gian.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href="#cafe-menu"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold transition-transform hover:-translate-y-0.5"
                  style={{ backgroundColor: '#B45309', color: '#FFFFFF' }}
                >
                  <Coffee className="w-4 h-4" />
                  Xem menu &amp; chọn món
                </a>
                <a
                  href="#cafe-booking"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold border"
                  style={{
                    backgroundColor: '#FFFFFF',
                    borderColor: '#D6C3B0',
                    color: '#2C1A12',
                  }}
                >
                  <CalendarClock className="w-4 h-4" style={{ color: '#B45309' }} />
                  Đặt bàn trước
                </a>
              </div>

              <div className="grid grid-cols-3 gap-3 max-w-md pt-3">
                <div
                  className="rounded-2xl p-3 border"
                  style={{ backgroundColor: '#FFFFFF', borderColor: '#E7D8C9' }}
                >
                  <div className="font-mono text-lg font-extrabold" style={{ color: '#B45309' }}>
                    25k+
                  </div>
                  <div className="text-[11px]" style={{ color: '#785A47' }}>
                    Giá đồ uống
                  </div>
                </div>
                <div
                  className="rounded-2xl p-3 border"
                  style={{ backgroundColor: '#FFFFFF', borderColor: '#E7D8C9' }}
                >
                  <div className="font-mono text-lg font-extrabold" style={{ color: '#2C1A12' }}>
                    100%
                  </div>
                  <div className="text-[11px]" style={{ color: '#785A47' }}>
                    Hạt rang mộc
                  </div>
                </div>
                <div
                  className="rounded-2xl p-3 border"
                  style={{ backgroundColor: '#FFFFFF', borderColor: '#E7D8C9' }}
                >
                  <div className="font-mono text-lg font-extrabold" style={{ color: '#15803D' }}>
                    Free
                  </div>
                  <div className="text-[11px]" style={{ color: '#785A47' }}>
                    Wifi &amp; gửi xe
                  </div>
                </div>
              </div>
            </div>

            {/* Warm Coffee Showcase Card */}
            <div className="lg:col-span-5">
              <div
                className="rounded-3xl p-6 sm:p-7 shadow-xl relative overflow-hidden"
                style={{
                  background: 'linear-gradient(145deg, #3B2318 0%, #1F120C 100%)',
                  color: '#FDF8F3',
                }}
              >
                <div
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold mb-4"
                  style={{ backgroundColor: 'rgba(251, 191, 36, 0.16)', color: '#FCD34D' }}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Combo sáng bán chạy
                </div>
                <h2 className="text-2xl font-extrabold leading-snug">
                  Cà phê sữa đá + Bánh sừng bò bơ Pháp
                </h2>
                <p className="text-sm mt-2 leading-relaxed" style={{ color: '#D6C3B0' }}>
                  Nướng ấm nóng mỗi sáng 06:30 – 10:30. Đặt trước trên web đến quán nhận ngay.
                </p>

                <div className="flex items-end justify-between mt-6 pt-5 border-t" style={{ borderColor: 'rgba(255,255,255,0.12)' }}>
                  <div>
                    <div className="text-xs line-through" style={{ color: '#A89080' }}>
                      61.000đ
                    </div>
                    <div className="font-mono text-3xl font-extrabold" style={{ color: '#FBBF24' }}>
                      49.000đ
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      updateQty('cf-sua', 1)
                      updateQty('croissant', 1)
                      setSubmitted(null)
                      setDrawerOpen(true)
                    }}
                    className="px-4 py-2.5 rounded-full text-xs font-bold cursor-pointer"
                    style={{ backgroundColor: '#F59E0B', color: '#1F120C' }}
                  >
                    + Thêm combo
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Menu Section */}
        <section
          id="cafe-menu"
          className="scroll-mt-20 py-12 sm:py-16 border-t border-b"
          style={{ backgroundColor: '#FFFFFF', borderColor: '#E7D8C9' }}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <div className="font-mono text-xs font-bold uppercase tracking-wider mb-1" style={{ color: '#B45309' }}>
                  THỰC ĐƠN MẪU
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold" style={{ color: '#2C1A12' }}>
                  Chọn món yêu thích của bạn
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {MENU_CATEGORIES.map((c) => {
                  const active = category === c.id
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setCategory(c.id)}
                      className="px-4 py-2 rounded-full text-xs font-bold border cursor-pointer transition-colors"
                      style={
                        active
                          ? { backgroundColor: '#3B2318', borderColor: '#3B2318', color: '#FFFFFF' }
                          : { backgroundColor: '#FDF8F3', borderColor: '#E7D8C9', color: '#5C4030' }
                      }
                    >
                      {c.label}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {visibleMenu.map((item) => {
                const qty = cart[item.id] || 0
                return (
                  <div
                    key={item.id}
                    className="rounded-2xl border overflow-hidden flex flex-col"
                    style={{ backgroundColor: '#FDF8F3', borderColor: '#E7D8C9' }}
                  >
                    <div
                      className={`h-28 bg-gradient-to-br ${item.accent} p-4 flex flex-col justify-between relative`}
                    >
                      <div className="flex justify-between items-start">
                        <Coffee className="w-6 h-6 text-white/80" />
                        {item.tag && (
                          <span
                            className="px-2 py-0.5 rounded-full text-[10px] font-bold"
                            style={{ backgroundColor: 'rgba(255,255,255,0.9)', color: '#3B2318' }}
                          >
                            {item.tag}
                          </span>
                        )}
                      </div>
                      <div className="font-mono text-base font-extrabold text-white">
                        {fmtMoney(item.price)}
                      </div>
                    </div>

                    <div className="p-4 flex-1 flex flex-col">
                      <h3 className="font-bold text-sm leading-snug" style={{ color: '#2C1A12' }}>
                        {item.name}
                      </h3>
                      <p className="text-xs mt-1.5 leading-relaxed flex-1" style={{ color: '#6B4F3E' }}>
                        {item.desc}
                      </p>

                      <div className="mt-4 pt-3 border-t flex items-center justify-between" style={{ borderColor: '#E7D8C9' }}>
                        {qty === 0 ? (
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, 1)}
                            className="w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold cursor-pointer"
                            style={{ backgroundColor: '#3B2318', color: '#FFFFFF' }}
                          >
                            <Plus className="w-3.5 h-3.5" />
                            Chọn món
                          </button>
                        ) : (
                          <div className="w-full flex items-center justify-between rounded-xl p-1" style={{ backgroundColor: '#EFE4D8' }}>
                            <button
                              type="button"
                              onClick={() => updateQty(item.id, -1)}
                              aria-label="Bớt 1"
                              className="w-7 h-7 rounded-lg flex items-center justify-center cursor-pointer"
                              style={{ backgroundColor: '#FFFFFF', color: '#2C1A12' }}
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="font-mono text-sm font-bold" style={{ color: '#2C1A12' }}>
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQty(item.id, 1)}
                              aria-label="Thêm 1"
                              className="w-7 h-7 rounded-lg flex items-center justify-center cursor-pointer"
                              style={{ backgroundColor: '#B45309', color: '#FFFFFF' }}
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Space / Highlights */}
        <section id="cafe-space" className="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="text-center max-w-xl mx-auto mb-8">
            <div className="font-mono text-xs font-bold uppercase tracking-wider mb-1" style={{ color: '#B45309' }}>
              KHÔNG GIAN &amp; TIỆN ÍCH
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold" style={{ color: '#2C1A12' }}>
              Lý do khách ghé lại mỗi ngày
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {HIGHLIGHTS.map((h) => {
              const Icon = h.icon
              return (
                <div
                  key={h.title}
                  className="rounded-2xl border p-6"
                  style={{ backgroundColor: '#FFFFFF', borderColor: '#E7D8C9' }}
                >
                  <span
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                    style={{ backgroundColor: '#FEF3C7', color: '#B45309' }}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <h3 className="font-bold text-base mb-1.5" style={{ color: '#2C1A12' }}>
                    {h.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: '#6B4F3E' }}>
                    {h.desc}
                  </p>
                </div>
              )
            })}
          </div>
        </section>

        {/* Quick Booking & Map */}
        <section
          id="cafe-booking"
          className="scroll-mt-20 py-12 sm:py-16 border-t"
          style={{ backgroundColor: '#F5ECE2', borderColor: '#E7D8C9' }}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Booking Form */}
            <div
              className="lg:col-span-7 rounded-3xl border p-6 sm:p-7"
              style={{ backgroundColor: '#FFFFFF', borderColor: '#E7D8C9' }}
            >
              <div className="font-mono text-xs font-bold uppercase tracking-wider mb-1" style={{ color: '#B45309' }}>
                ĐẶT BÀN &amp; ĐẶT MÓN TRƯỚC (DEMO)
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold mb-2" style={{ color: '#2C1A12' }}>
                Giữ chỗ nhanh trong 15 giây
              </h2>
              <p className="text-xs sm:text-sm mb-5" style={{ color: '#6B4F3E' }}>
                Đây là bản demo tương tác. Khi làm web thật cho quán của bạn, mỗi đơn đặt sẽ{' '}
                <strong>tự bắn thông báo về Telegram chủ quán</strong> trong 2 giây.
              </p>

              {submitted ? (
                <div
                  className="rounded-2xl border p-5 space-y-2.5"
                  style={{ backgroundColor: '#F0FDF4', borderColor: '#BBF7D0', color: '#14532D' }}
                >
                  <div className="flex items-center gap-2 font-extrabold text-base">
                    <CheckCircle2 className="w-5 h-5" style={{ color: '#16A34A' }} />
                    Đã tạo đơn demo #{submitted.code}!
                  </div>
                  <div className="text-sm space-y-1">
                    <div>
                      Khách: <strong>{submitted.name}</strong> · {submitted.phone}
                    </div>
                    <div>
                      Hình thức: <strong>{submitted.mode === 'table' ? `Đặt bàn (${submitted.guestCount})` : 'Mang đi'}</strong> · {submitted.visitTime}
                    </div>
                    {submitted.items.length > 0 && (
                      <div>
                        Món đã chọn: {submitted.items.map((i) => `${i.name} (x${i.qty})`).join(', ')} —{' '}
                        <strong className="font-mono">{fmtMoney(submitted.total)}</strong>
                      </div>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="mt-2 px-4 py-2 rounded-full text-xs font-bold cursor-pointer"
                    style={{ backgroundColor: '#16A34A', color: '#FFFFFF' }}
                  >
                    Thử đặt đơn khác
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmitOrder} className="space-y-4">
                  <div className="grid grid-cols-2 gap-2 p-1 rounded-xl" style={{ backgroundColor: '#F5ECE2' }}>
                    <button
                      type="button"
                      onClick={() => setMode('table')}
                      className="py-2 rounded-lg text-xs font-bold cursor-pointer"
                      style={
                        mode === 'table'
                          ? { backgroundColor: '#3B2318', color: '#FFFFFF' }
                          : { color: '#5C4030' }
                      }
                    >
                      Ngồi tại quán
                    </button>
                    <button
                      type="button"
                      onClick={() => setMode('takeaway')}
                      className="py-2 rounded-lg text-xs font-bold cursor-pointer"
                      style={
                        mode === 'takeaway'
                          ? { backgroundColor: '#3B2318', color: '#FFFFFF' }
                          : { color: '#5C4030' }
                      }
                    >
                      Đặt mang đi
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Tên của bạn *"
                      className="w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none"
                      style={{ backgroundColor: '#FDF8F3', borderColor: '#D6C3B0', color: '#2C1A12' }}
                    />
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="Số điện thoại *"
                      className="w-full px-3.5 py-2.5 rounded-xl border text-sm font-mono focus:outline-none"
                      style={{ backgroundColor: '#FDF8F3', borderColor: '#D6C3B0', color: '#2C1A12' }}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={visitTime}
                      onChange={(e) => setVisitTime(e.target.value)}
                      placeholder="Giờ ghé (vd: 19:30 hôm nay)"
                      className="w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none"
                      style={{ backgroundColor: '#FDF8F3', borderColor: '#D6C3B0', color: '#2C1A12' }}
                    />
                    {mode === 'table' && (
                      <select
                        value={guestCount}
                        onChange={(e) => setGuestCount(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none"
                        style={{ backgroundColor: '#FDF8F3', borderColor: '#D6C3B0', color: '#2C1A12' }}
                      >
                        <option value="1–2 người">1–2 người</option>
                        <option value="2 người">2 người</option>
                        <option value="3–4 người">3–4 người</option>
                        <option value="Nhóm 5–8 người">Nhóm 5–8 người</option>
                      </select>
                    )}
                  </div>

                  <input
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Ghi chú (ít đường, ít đá, bàn gần ổ cắm...)"
                    className="w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none"
                    style={{ backgroundColor: '#FDF8F3', borderColor: '#D6C3B0', color: '#2C1A12' }}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <div className="text-xs" style={{ color: '#6B4F3E' }}>
                      Đang chọn: <strong>{cartCount} món</strong>{' '}
                      {cartTotal > 0 && <span className="font-mono font-bold">({fmtMoney(cartTotal)})</span>}
                    </div>
                    <button
                      type="submit"
                      className="px-6 py-3 rounded-full text-sm font-bold cursor-pointer"
                      style={{ backgroundColor: '#B45309', color: '#FFFFFF' }}
                    >
                      Gửi yêu cầu đặt demo
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Map & Contact Card */}
            <div
              id="cafe-map"
              className="lg:col-span-5 rounded-3xl p-6 sm:p-7 space-y-4"
              style={{ backgroundColor: '#3B2318', color: '#FDF8F3' }}
            >
              <div className="font-mono text-xs font-bold uppercase tracking-wider" style={{ color: '#FBBF24' }}>
                ĐỊA CHỈ &amp; GIỜ MỞ CỬA
              </div>
              <h3 className="text-xl font-extrabold">Ghé Mộc Cafe hôm nay</h3>
              <div className="space-y-3 text-sm" style={{ color: '#E7D8C9' }}>
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 shrink-0 mt-1" style={{ color: '#FBBF24' }} />
                  <span>128 Đường mẫu, P. Linh Xuân, TP. Thủ Đức (thay bằng địa chỉ thật của quán)</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 shrink-0" style={{ color: '#FBBF24' }} />
                  <span>06:30 – 22:30 (Tất cả các ngày)</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 shrink-0" style={{ color: '#FBBF24' }} />
                  <span className="font-mono">0900 000 000 (Hotline mẫu)</span>
                </div>
              </div>

              <a
                href="https://maps.google.com/?q=Thu+Duc+Ho+Chi+Minh"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full text-sm font-bold mt-2"
                style={{ backgroundColor: '#F59E0B', color: '#1F120C' }}
              >
                <Navigation className="w-4 h-4" />
                Mở chỉ đường Google Maps
              </a>

              <div className="pt-4 border-t text-xs space-y-2" style={{ borderColor: 'rgba(255,255,255,0.12)', color: '#D6C3B0' }}>
                <p>Bạn là chủ quán cafe / quán ăn muốn làm 1 trang y chang thế này?</p>
                <button
                  type="button"
                  onClick={() =>
                    onCopyAndOpenZalo(
                      `Xin chào ${CONTACT_INFO.owner} (SmartTool)! Mình vừa xem mẫu web Quán Cafe (${CONTACT_INFO.siteUrl}/mau-web/quan-cafe) và muốn đặt làm 1 trang tương tự.`,
                      'Đã copy yêu cầu & đang mở Zalo!'
                    )
                  }
                  className="inline-flex items-center gap-1.5 font-bold underline cursor-pointer"
                  style={{ color: '#2DD4BF' }}
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  Nhắn Zalo {CONTACT_INFO.zaloDisplay} (trọn gói từ 700K · 0đ hosting)
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-xs px-4" style={{ backgroundColor: '#1F120C', color: '#C4B0A2' }}>
        © 2026 Mộc Cafe (Trang mẫu demo) · Thiết kế &amp; triển khai 0đ hosting Cloudflare bởi{' '}
        <button
          type="button"
          onClick={onBackHome}
          className="font-bold underline cursor-pointer"
          style={{ color: '#2DD4BF' }}
        >
          SmartToolCode ({CONTACT_INFO.owner})
        </button>
      </footer>

      {/* Slide-over Cart Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          style={{ backgroundColor: 'rgba(15, 23, 42, 0.55)' }}
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="w-full max-w-md h-full flex flex-col shadow-2xl"
            style={{ backgroundColor: '#FDF8F3', color: '#2C1A12' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="px-5 py-4 border-b flex items-center justify-between"
              style={{ borderColor: '#E7D8C9', backgroundColor: '#FFFFFF' }}
            >
              <div className="font-extrabold text-base flex items-center gap-2">
                <ShoppingBag className="w-5 h-5" style={{ color: '#B45309' }} />
                Giỏ món của bạn ({cartCount})
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer"
                style={{ backgroundColor: '#F5ECE2', color: '#2C1A12' }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              {cartEntries.length === 0 ? (
                <div className="text-center py-12 text-sm" style={{ color: '#8C6A52' }}>
                  Chưa có món nào trong giỏ. Chọn món ở thực đơn nhé!
                </div>
              ) : (
                cartEntries.map((entry) => (
                  <div
                    key={entry.id}
                    className="rounded-2xl border p-3.5 flex items-center justify-between gap-3"
                    style={{ backgroundColor: '#FFFFFF', borderColor: '#E7D8C9' }}
                  >
                    <div className="min-w-0">
                      <div className="font-bold text-sm truncate">{entry.name}</div>
                      <div className="font-mono text-xs mt-0.5" style={{ color: '#B45309' }}>
                        {fmtMoney(entry.price)} × {entry.qty} = {fmtMoney(entry.subtotal)}
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => updateQty(entry.id, -1)}
                        className="w-7 h-7 rounded-lg border flex items-center justify-center cursor-pointer"
                        style={{ borderColor: '#D6C3B0' }}
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="font-mono text-sm font-bold w-5 text-center">{entry.qty}</span>
                      <button
                        type="button"
                        onClick={() => updateQty(entry.id, 1)}
                        className="w-7 h-7 rounded-lg flex items-center justify-center cursor-pointer"
                        style={{ backgroundColor: '#B45309', color: '#FFFFFF' }}
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="p-5 border-t space-y-3" style={{ borderColor: '#E7D8C9', backgroundColor: '#FFFFFF' }}>
              <div className="flex items-center justify-between text-sm">
                <span style={{ color: '#6B4F3E' }}>Tạm tính:</span>
                <span className="font-mono text-xl font-extrabold" style={{ color: '#B45309' }}>
                  {fmtMoney(cartTotal)}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false)
                  const el = document.getElementById('cafe-booking')
                  if (el) el.scrollIntoView({ behavior: 'smooth' })
                }}
                className="w-full py-3 rounded-full text-sm font-bold cursor-pointer"
                style={{ backgroundColor: '#3B2318', color: '#FFFFFF' }}
              >
                Chuyển tới xác nhận đặt món / giữ bàn
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
