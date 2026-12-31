import { useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft,
  CalendarClock,
  Check,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react'
import { CONTACT_INFO } from '../data/smarttoolData'

const SERVICE_TABS = [
  { id: 'all', label: 'Tất cả dịch vụ' },
  { id: 'nail', label: 'Nail & Sơn gel' },
  { id: 'spa', label: 'Spa & Gội dưỡng sinh' },
  { id: 'hair', label: 'Tóc & Tạo kiểu' },
]

const SHOWCASE_CARDS = [
  {
    id: 'nail',
    label: 'NAIL STUDIO',
    title: 'Nail Design & Sơn Gel Hàn',
    desc: 'Form móng gọn đẹp, màu sơn bền 3–4 tuần, dụng cụ tiệt trùng riêng từng khách.',
    image: '/projects/beauty/beauty-nail.jpg',
    fromPrice: 'Từ 120.000đ',
  },
  {
    id: 'spa',
    label: 'SPA & DƯỠNG SINH',
    title: 'Gội Đầu Dưỡng Sinh & Chăm Da',
    desc: 'Thảo dược ấm dịu, massage cổ vai gáy giảm căng thẳng sau giờ làm.',
    image: '/projects/beauty/beauty-spa.jpg',
    fromPrice: 'Từ 150.000đ',
  },
  {
    id: 'hair',
    label: 'HAIR SALON',
    title: 'Cắt Tạo Kiểu & Phục Hồi Tóc',
    desc: 'Tư vấn dáng tóc hợp khuôn mặt, tạo kiểu tự nhiên dễ chăm tại nhà.',
    image: '/projects/beauty/beauty-hair.jpg',
    fromPrice: 'Từ 180.000đ',
  },
]

const PRICE_LIST = [
  { id: 'n1', cat: 'nail', name: 'Cắt da, tạo form & sơn gel trơn', duration: '45 phút', price: 120_000, tag: 'Phổ biến' },
  { id: 'n2', cat: 'nail', name: 'Sơn gel mắt mèo / tráng gương Hàn', duration: '60 phút', price: 190_000, tag: 'Yêu thích' },
  { id: 'n3', cat: 'nail', name: 'Úp móng gel + vẽ design nhẹ (2–4 ngón)', duration: '90 phút', price: 290_000, tag: null },
  { id: 's1', cat: 'spa', name: 'Gội đầu dưỡng sinh thảo dược cơ bản', duration: '45 phút', price: 150_000, tag: 'Phổ biến' },
  { id: 's2', cat: 'spa', name: 'Gội dưỡng sinh chuyên sâu + massage cổ vai gáy', duration: '75 phút', price: 260_000, tag: 'Bán chạy' },
  { id: 's3', cat: 'spa', name: 'Liệu trình chăm sóc da cấp ẩm phục hồi', duration: '60 phút', price: 320_000, tag: null },
  { id: 'h1', cat: 'hair', name: 'Cắt tóc thiết kế theo dáng mặt + gội sấy', duration: '50 phút', price: 180_000, tag: 'Phổ biến' },
  { id: 'h2', cat: 'hair', name: 'Hấp phục hồi Collagen mềm mượt', duration: '60 phút', price: 280_000, tag: null },
  { id: 'h3', cat: 'hair', name: 'Uốn sóng lơi / Nhuộm màu thời trang (trọn gói)', duration: '150 phút', price: 650_000, tag: 'Combo hot' },
]

const TIME_SLOTS = ['09:00', '10:30', '13:30', '15:00', '17:00', '18:30', '20:00']

const GALLERY_PHOTOS = [
  { src: '/projects/beauty/beauty-hero.jpg', caption: 'Không gian sảnh đón khách & khu làm nail tông kem ấm áp' },
  { src: '/projects/beauty/beauty-nail.jpg', caption: 'Mẫu sơn gel nude bóng nhẹ nhàng, tinh tế' },
  { src: '/projects/beauty/beauty-spa.jpg', caption: 'Khu gội đầu dưỡng sinh & chăm sóc da thư giãn' },
  { src: '/projects/beauty/beauty-hair.jpg', caption: 'Gương vòm & bàn tạo kiểu tóc tối giản hiện đại' },
]

const fmtMoney = (n) => new Intl.NumberFormat('vi-VN').format(n) + 'đ'

export default function BeautyTemplatePage({ onBackHome, onOrderTemplate, onCopyAndOpenZalo }) {
  const [activeTab, setActiveTab] = useState('all')
  const [selectedIds, setSelectedIds] = useState(['n1', 's2'])
  const [bookingDate, setBookingDate] = useState(() => {
    const d = new Date()
    return d.toISOString().slice(0, 10)
  })
  const [bookingTime, setBookingTime] = useState('15:00')
  const [guestName, setGuestName] = useState('')
  const [guestPhone, setGuestPhone] = useState('')
  const [note, setNote] = useState('')
  const [submitted, setSubmitted] = useState(null)
  const [lightbox, setLightbox] = useState(null)

  useEffect(() => {
    document.title = 'Luna Beauty — Mẫu Web Spa, Nail & Cắt Tóc (SmartTool Demo)'
    window.scrollTo({ top: 0 })
    return () => {
      document.title = 'SmartTool — Nguyễn Việt Huy · Code Tool Tự Động, Bot & Web Quản Lý'
    }
  }, [])

  const visiblePrices = useMemo(() => {
    if (activeTab === 'all') return PRICE_LIST
    return PRICE_LIST.filter((p) => p.cat === activeTab)
  }, [activeTab])

  const selectedServices = useMemo(
    () => PRICE_LIST.filter((item) => selectedIds.includes(item.id)),
    [selectedIds]
  )

  const totalEstimate = useMemo(
    () => selectedServices.reduce((sum, s) => sum + s.price, 0),
    [selectedServices]
  )

  const toggleService = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const handleBook = (e) => {
    e.preventDefault()
    if (!guestName.trim() || !guestPhone.trim()) return
    const code = `LB-${String(Math.floor(1000 + Math.random() * 9000))}`
    setSubmitted({
      code,
      name: guestName.trim(),
      phone: guestPhone.trim(),
      date: bookingDate,
      time: bookingTime,
      services: selectedServices,
      total: totalEstimate,
      note: note.trim(),
    })
  }

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: '#FAF6F2', color: '#261C1B' }}
    >
      {/* Subtle SmartTool Demo Bar */}
      <div
        className="w-full text-xs px-4 py-2 flex flex-wrap items-center justify-between gap-2"
        style={{ backgroundColor: '#0F172A', color: '#E2E8F0' }}
      >
        <div className="flex flex-wrap items-center gap-2">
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
            Mẫu web live: <strong>Spa · Nail · Hair Studio (0đ hosting Cloudflare)</strong> — thay
            ảnh, logo &amp; bảng giá thật của tiệm bạn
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
          Làm web giống mẫu (từ 800K)
        </button>
      </div>

      {/* Boutique Navbar */}
      <header
        className="sticky top-0 z-30 border-b backdrop-blur-md"
        style={{
          backgroundColor: 'rgba(250, 246, 242, 0.94)',
          borderColor: '#E9DDD5',
        }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a href="#beauty-top" className="inline-flex items-center gap-2.5">
            <span
              className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm"
              style={{ backgroundColor: '#261C1B', color: '#E9C9B6' }}
            >
              LB
            </span>
            <div>
              <div className="font-extrabold text-base tracking-wide leading-none" style={{ color: '#261C1B' }}>
                LUNA BEAUTY
              </div>
              <div className="text-[10px] tracking-[0.18em] uppercase mt-0.5" style={{ color: '#9E6E63' }}>
                Spa · Nail · Hair
              </div>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium" style={{ color: '#5A4541' }}>
            <a href="#beauty-services" className="hover:opacity-70">
              Dịch vụ
            </a>
            <a href="#beauty-prices" className="hover:opacity-70">
              Bảng giá
            </a>
            <a href="#beauty-gallery" className="hover:opacity-70">
              Hình ảnh
            </a>
            <a href="#beauty-booking" className="hover:opacity-70">
              Đặt lịch
            </a>
          </nav>

          <a
            href="#beauty-booking"
            className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-opacity hover:opacity-90"
            style={{ backgroundColor: '#B4695D', color: '#FFFFFF' }}
          >
            <CalendarClock className="w-4 h-4" />
            <span>Đặt lịch</span>
            {selectedIds.length > 0 && (
              <span
                className="ml-0.5 px-1.5 py-0.5 rounded-full text-[10.5px] font-mono leading-none"
                style={{ backgroundColor: 'rgba(255,255,255,0.24)', color: '#FFFFFF' }}
              >
                {selectedIds.length}
              </span>
            )}
          </a>
        </div>
      </header>

      <main id="beauty-top" className="flex-1">
        {/* Hero */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-12 sm:pt-12 sm:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold border"
                style={{
                  backgroundColor: '#FFFFFF',
                  borderColor: '#E9DDD5',
                  color: '#8E4E43',
                }}
              >
                <Sparkles className="w-3.5 h-3.5" style={{ color: '#B4695D' }} />
                Không gian làm đẹp thư giãn · Mở cửa 09:00 – 21:00
              </div>

              <h1
                className="text-3xl sm:text-5xl font-extrabold leading-[1.12] tracking-tight"
                style={{ color: '#261C1B' }}
              >
                Nâng niu vẻ đẹp tự nhiên của bạn trong từng buổi hẹn.
              </h1>

              <p className="text-base leading-relaxed max-w-lg" style={{ color: '#6E5651' }}>
                Chăm sóc trọn gói <strong>Nail Design, Gội đầu dưỡng sinh, Spa &amp; Tạo kiểu tóc</strong>.
                Xem ảnh thật, tham khảo bảng giá rõ ràng và đặt lịch trước để không phải chờ đợi.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href="#beauty-booking"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold shadow-sm transition-transform hover:-translate-y-0.5"
                  style={{ backgroundColor: '#261C1B', color: '#FAF6F2' }}
                >
                  <CalendarClock className="w-4 h-4" style={{ color: '#E9C9B6' }} />
                  Đặt lịch giữ chỗ
                </a>
                <a
                  href="#beauty-prices"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold border"
                  style={{ backgroundColor: '#FFFFFF', borderColor: '#DCCAC0', color: '#261C1B' }}
                >
                  Xem bảng giá dịch vụ
                </a>
              </div>

              <div
                className="grid grid-cols-3 gap-3 pt-4 border-t"
                style={{ borderColor: '#E9DDD5' }}
              >
                <div>
                  <div className="text-xs font-bold" style={{ color: '#261C1B' }}>
                    Tiệt trùng riêng
                  </div>
                  <div className="text-[11px] mt-0.5" style={{ color: '#7D6560' }}>
                    Dụng cụ sạch từng khách
                  </div>
                </div>
                <div>
                  <div className="text-xs font-bold" style={{ color: '#261C1B' }}>
                    Giá minh bạch
                  </div>
                  <div className="text-[11px] mt-0.5" style={{ color: '#7D6560' }}>
                    Báo rõ trước khi làm
                  </div>
                </div>
                <div>
                  <div className="text-xs font-bold" style={{ color: '#261C1B' }}>
                    Báo lịch Telegram
                  </div>
                  <div className="text-[11px] mt-0.5" style={{ color: '#7D6560' }}>
                    Tiệm xác nhận trong 5p
                  </div>
                </div>
              </div>
            </div>

            {/* Hero Editorial Photo */}
            <div className="lg:col-span-6">
              <div className="relative">
                <div
                  className="rounded-[2rem] overflow-hidden border shadow-xl"
                  style={{ borderColor: '#E9DDD5', backgroundColor: '#FFFFFF' }}
                >
                  <img
                    src="/projects/beauty/beauty-hero.jpg"
                    alt="Không gian boutique Luna Beauty Spa Nail Hair"
                    className="w-full h-[320px] sm:h-[420px] object-cover block"
                  />
                </div>
                <div
                  className="hidden sm:flex items-center gap-3 absolute -bottom-4 -left-4 rounded-2xl px-4 py-3 border shadow-lg"
                  style={{ backgroundColor: '#FFFFFF', borderColor: '#E9DDD5' }}
                >
                  <span
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: '#F3E7E2', color: '#B4695D' }}
                  >
                    <ShieldCheck className="w-5 h-5" />
                  </span>
                  <div>
                    <div className="text-xs font-bold" style={{ color: '#261C1B' }}>
                      Đặt lịch online · Không chờ lâu
                    </div>
                    <div className="text-[11px]" style={{ color: '#7D6560' }}>
                      Chọn dịch vụ &amp; giờ rảnh ngay trên điện thoại
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3 Core Services Visual Cards */}
        <section
          id="beauty-services"
          className="scroll-mt-20 py-14 sm:py-16 border-t border-b"
          style={{ backgroundColor: '#FFFFFF', borderColor: '#E9DDD5' }}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-xl mx-auto mb-10">
              <div className="font-mono text-[11px] font-bold tracking-[0.2em] uppercase mb-2" style={{ color: '#B4695D' }}>
                DỊCH VỤ CHÍNH
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold" style={{ color: '#261C1B' }}>
                Đẹp chỉn chu từ móng tay, mái tóc đến làn da
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {SHOWCASE_CARDS.map((card) => (
                <article
                  key={card.id}
                  className="group rounded-3xl overflow-hidden border flex flex-col"
                  style={{ backgroundColor: '#FAF6F2', borderColor: '#E9DDD5' }}
                >
                  <button
                    type="button"
                    onClick={() => setLightbox({ src: card.image, caption: card.title })}
                    className="block overflow-hidden cursor-zoom-in"
                  >
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-56 object-cover block transition-transform duration-500 group-hover:scale-105"
                    />
                  </button>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-mono text-[10.5px] font-bold tracking-wider" style={{ color: '#B4695D' }}>
                        {card.label}
                      </span>
                      <span className="font-mono text-xs font-bold" style={{ color: '#261C1B' }}>
                        {card.fromPrice}
                      </span>
                    </div>
                    <h3 className="text-lg font-extrabold leading-snug mb-2" style={{ color: '#261C1B' }}>
                      {card.title}
                    </h3>
                    <p className="text-sm leading-relaxed flex-1" style={{ color: '#6E5651' }}>
                      {card.desc}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab(card.id)
                        document.getElementById('beauty-prices')?.scrollIntoView({ behavior: 'smooth' })
                      }}
                      className="mt-4 pt-3 border-t text-left text-xs font-bold cursor-pointer hover:underline"
                      style={{ borderColor: '#E9DDD5', color: '#B4695D' }}
                    >
                      Xem chi tiết bảng giá →
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Price List */}
        <section id="beauty-prices" className="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <div className="font-mono text-[11px] font-bold tracking-[0.2em] uppercase mb-1.5" style={{ color: '#B4695D' }}>
                BẢNG GIÁ THAM KHẢO
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold" style={{ color: '#261C1B' }}>
                Chọn dịch vụ để đặt lịch nhanh
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {SERVICE_TABS.map((t) => {
                const active = activeTab === t.id
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setActiveTab(t.id)}
                    className="px-4 py-2 rounded-full text-xs font-semibold border cursor-pointer transition-colors"
                    style={
                      active
                        ? { backgroundColor: '#261C1B', borderColor: '#261C1B', color: '#FFFFFF' }
                        : { backgroundColor: '#FFFFFF', borderColor: '#E9DDD5', color: '#5A4541' }
                    }
                  >
                    {t.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div
            className="rounded-3xl border overflow-hidden divide-y"
            style={{ backgroundColor: '#FFFFFF', borderColor: '#E9DDD5', divideColor: '#F3E7E2' }}
          >
            {visiblePrices.map((item) => {
              const chosen = selectedIds.includes(item.id)
              return (
                <div
                  key={item.id}
                  onClick={() => toggleService(item.id)}
                  className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer transition-colors"
                  style={{
                    backgroundColor: chosen ? '#FDF5F2' : '#FFFFFF',
                    borderColor: '#F0E5DE',
                  }}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className="mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0"
                      style={
                        chosen
                          ? { backgroundColor: '#B4695D', borderColor: '#B4695D', color: '#FFFFFF' }
                          : { backgroundColor: '#FAF6F2', borderColor: '#D6C2B8' }
                      }
                    >
                      {chosen && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-sm sm:text-base" style={{ color: '#261C1B' }}>
                          {item.name}
                        </span>
                        {item.tag && (
                          <span
                            className="px-2 py-0.5 rounded-full text-[10px] font-bold"
                            style={{ backgroundColor: '#F3E7E2', color: '#944D41' }}
                          >
                            {item.tag}
                          </span>
                        )}
                      </div>
                      <div className="text-xs mt-0.5 inline-flex items-center gap-1" style={{ color: '#8A6F69' }}>
                        <Clock className="w-3 h-3" />
                        {item.duration}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4 pl-8 sm:pl-0 shrink-0">
                    <span className="font-mono text-base font-extrabold" style={{ color: '#B4695D' }}>
                      {fmtMoney(item.price)}
                    </span>
                    <span
                      className="text-xs font-semibold px-3 py-1 rounded-full"
                      style={
                        chosen
                          ? { backgroundColor: '#B4695D', color: '#FFFFFF' }
                          : { backgroundColor: '#F3E7E2', color: '#5A4541' }
                      }
                    >
                      {chosen ? 'Đã chọn' : '+ Chọn'}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>

          {selectedServices.length > 0 && (
            <div
              className="mt-4 rounded-2xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 border"
              style={{ backgroundColor: '#261C1B', borderColor: '#261C1B', color: '#FAF6F2' }}
            >
              <div className="text-xs sm:text-sm">
                Đã chọn <strong>{selectedServices.length} dịch vụ</strong> · Tạm tính:{' '}
                <strong className="font-mono text-base" style={{ color: '#F0C7B5' }}>
                  {fmtMoney(totalEstimate)}
                </strong>
              </div>
              <a
                href="#beauty-booking"
                className="px-4 py-2 rounded-full text-xs font-bold"
                style={{ backgroundColor: '#B4695D', color: '#FFFFFF' }}
              >
                Tiếp tục đặt lịch →
              </a>
            </div>
          )}
        </section>

        {/* Lookbook / Space Gallery */}
        <section
          id="beauty-gallery"
          className="scroll-mt-20 py-14 sm:py-16 border-t"
          style={{ backgroundColor: '#F4ECE6', borderColor: '#E9DDD5' }}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
              <div>
                <div className="font-mono text-[11px] font-bold tracking-[0.2em] uppercase mb-1.5" style={{ color: '#B4695D' }}>
                  HÌNH ẢNH KHÔNG GIAN &amp; MẪU
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold" style={{ color: '#261C1B' }}>
                  Góc nhìn thực tế tại tiệm
                </h2>
              </div>
              <span className="text-xs" style={{ color: '#7D6560' }}>
                Ảnh minh họa mẫu — thay 100% bằng ảnh thật của tiệm bạn
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {GALLERY_PHOTOS.map((photo) => (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => setLightbox(photo)}
                  className="group rounded-2xl overflow-hidden border text-left cursor-zoom-in"
                  style={{ backgroundColor: '#FFFFFF', borderColor: '#E9DDD5' }}
                >
                  <div className="overflow-hidden">
                    <img
                      src={photo.src}
                      alt={photo.caption}
                      className="w-full h-48 object-cover block transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="px-3.5 py-2.5 text-xs leading-snug" style={{ color: '#5A4541' }}>
                    {photo.caption}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Booking Form + Studio Info */}
        <section
          id="beauty-booking"
          className="scroll-mt-20 py-14 sm:py-16 border-t"
          style={{ backgroundColor: '#FAF6F2', borderColor: '#E9DDD5' }}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Booking Form */}
            <div
              className="lg:col-span-7 rounded-3xl border p-6 sm:p-7"
              style={{ backgroundColor: '#FFFFFF', borderColor: '#E9DDD5' }}
            >
              <div className="font-mono text-[11px] font-bold tracking-[0.2em] uppercase mb-1.5" style={{ color: '#B4695D' }}>
                ĐẶT LỊCH HẸN TRỰC TUYẾN (DEMO)
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold mb-1.5" style={{ color: '#261C1B' }}>
                Giữ lịch đẹp, không phải chờ lâu
              </h2>
              <p className="text-xs sm:text-sm mb-5" style={{ color: '#6E5651' }}>
                Khi triển khai thật cho tiệm, mỗi lịch khách đặt sẽ{' '}
                <strong>tự báo thẳng về Telegram chủ tiệm</strong> kèm tên, SĐT, dịch vụ &amp; khung giờ.
              </p>

              {submitted ? (
                <div
                  className="rounded-2xl border p-5 space-y-2.5"
                  style={{ backgroundColor: '#F0FDF4', borderColor: '#BBF7D0', color: '#14532D' }}
                >
                  <div className="flex items-center gap-2 font-extrabold text-base">
                    <CheckCircle2 className="w-5 h-5" style={{ color: '#16A34A' }} />
                    Đã giữ lịch demo #{submitted.code}!
                  </div>
                  <div className="text-sm space-y-1">
                    <div>
                      Khách: <strong>{submitted.name}</strong> · {submitted.phone}
                    </div>
                    <div>
                      Thời gian: <strong>{submitted.time}</strong> ngày <strong>{submitted.date}</strong>
                    </div>
                    {submitted.services.length > 0 && (
                      <div>
                        Dịch vụ: {submitted.services.map((s) => s.name).join(', ')} —{' '}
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
                    Đặt thử lịch khác
                  </button>
                </div>
              ) : (
                <form onSubmit={handleBook} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="Họ tên của bạn *"
                      className="w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none"
                      style={{ backgroundColor: '#FAF6F2', borderColor: '#DCCAC0', color: '#261C1B' }}
                    />
                    <input
                      type="tel"
                      required
                      value={guestPhone}
                      onChange={(e) => setGuestPhone(e.target.value)}
                      placeholder="Số điện thoại / Zalo *"
                      className="w-full px-4 py-2.5 rounded-xl border text-sm font-mono focus:outline-none"
                      style={{ backgroundColor: '#FAF6F2', borderColor: '#DCCAC0', color: '#261C1B' }}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
                    <div>
                      <label className="block text-xs font-semibold mb-1" style={{ color: '#6E5651' }}>
                        Chọn ngày hẹn
                      </label>
                      <input
                        type="date"
                        value={bookingDate}
                        onChange={(e) => setBookingDate(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border text-sm font-mono focus:outline-none"
                        style={{ backgroundColor: '#FAF6F2', borderColor: '#DCCAC0', color: '#261C1B' }}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1" style={{ color: '#6E5651' }}>
                        Khung giờ mong muốn
                      </label>
                      <div className="flex flex-wrap gap-1.5">
                        {TIME_SLOTS.map((slot) => {
                          const active = bookingTime === slot
                          return (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => setBookingTime(slot)}
                              className="px-2.5 py-1.5 rounded-lg font-mono text-xs font-semibold border cursor-pointer"
                              style={
                                active
                                  ? { backgroundColor: '#B4695D', borderColor: '#B4695D', color: '#FFFFFF' }
                                  : { backgroundColor: '#FAF6F2', borderColor: '#E9DDD5', color: '#5A4541' }
                              }
                            >
                              {slot}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  </div>

                  <input
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Ghi chú (vd: chọn màu pastel, làm chung 2 người, yêu cầu kỹ thuật viên...)"
                    className="w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none"
                    style={{ backgroundColor: '#FAF6F2', borderColor: '#DCCAC0', color: '#261C1B' }}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <div className="text-xs" style={{ color: '#6E5651' }}>
                      {selectedServices.length > 0 ? (
                        <>
                          Đã chọn <strong>{selectedServices.length} dịch vụ</strong> ·{' '}
                          <strong className="font-mono" style={{ color: '#B4695D' }}>
                            {fmtMoney(totalEstimate)}
                          </strong>
                        </>
                      ) : (
                        'Bạn có thể chọn trước dịch vụ ở bảng giá phía trên'
                      )}
                    </div>
                    <button
                      type="submit"
                      className="px-6 py-3 rounded-full text-sm font-bold cursor-pointer"
                      style={{ backgroundColor: '#261C1B', color: '#FAF6F2' }}
                    >
                      Xác nhận đặt lịch demo
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Studio Contact Card */}
            <div
              className="lg:col-span-5 rounded-3xl p-6 sm:p-7 space-y-4"
              style={{ backgroundColor: '#261C1B', color: '#FAF6F2' }}
            >
              <div className="font-mono text-[11px] font-bold tracking-[0.2em] uppercase" style={{ color: '#E9C9B6' }}>
                THÔNG TIN TIỆM MẪU
              </div>
              <h3 className="text-xl font-extrabold">Ghé Luna Beauty hôm nay</h3>
              <div className="space-y-3 text-sm" style={{ color: '#E7DCD6' }}>
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 shrink-0 mt-1" style={{ color: '#E9C9B6' }} />
                  <span>68 Đường mẫu, Quận 1 / TP. Thủ Đức (thay bằng địa chỉ thật của tiệm)</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 shrink-0" style={{ color: '#E9C9B6' }} />
                  <span>09:00 – 21:00 (Thứ 2 – Chủ Nhật)</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 shrink-0" style={{ color: '#E9C9B6' }} />
                  <span className="font-mono">0900 000 000 (Hotline mẫu)</span>
                </div>
              </div>

              <a
                href="https://maps.google.com/?q=Ho+Chi+Minh+City"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full text-sm font-bold mt-1"
                style={{ backgroundColor: '#B4695D', color: '#FFFFFF' }}
              >
                <Navigation className="w-4 h-4" />
                Mở chỉ đường Google Maps
              </a>

              <div className="pt-4 border-t text-xs space-y-2" style={{ borderColor: 'rgba(255,255,255,0.12)', color: '#D8C9C2' }}>
                <p>Bạn là chủ tiệm Spa / Nail / Salon tóc muốn làm 1 trang đẹp như mẫu này?</p>
                <button
                  type="button"
                  onClick={() =>
                    onCopyAndOpenZalo(
                      `Xin chào ${CONTACT_INFO.owner} (SmartTool)! Mình vừa xem mẫu web Spa/Nail/Hair Luna Beauty (${CONTACT_INFO.siteUrl}/mau-web/spa-nail-hair) và muốn đặt làm 1 trang tương tự.`,
                      'Đã copy yêu cầu & đang mở Zalo!'
                    )
                  }
                  className="inline-flex items-center gap-1.5 font-bold underline cursor-pointer"
                  style={{ color: '#2DD4BF' }}
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  Nhắn Zalo {CONTACT_INFO.zaloDisplay} (trọn gói từ 800K · 0đ hosting)
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-xs px-4" style={{ backgroundColor: '#1B1312', color: '#BFAEA7' }}>
        © 2026 Luna Beauty (Trang mẫu demo — hình ảnh minh họa) · Thiết kế 0đ hosting Cloudflare bởi{' '}
        <button
          type="button"
          onClick={onBackHome}
          className="font-bold underline cursor-pointer"
          style={{ color: '#2DD4BF' }}
        >
          SmartToolCode ({CONTACT_INFO.owner})
        </button>
      </footer>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 p-4 flex items-center justify-center"
          style={{ backgroundColor: 'rgba(27, 19, 18, 0.92)' }}
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            aria-label="Đóng ảnh"
            onClick={() => setLightbox(null)}
            className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center cursor-pointer"
            style={{ backgroundColor: 'rgba(255,255,255,0.14)', color: '#FFFFFF' }}
          >
            <X className="w-5 h-5" />
          </button>
          <figure className="max-w-4xl w-full space-y-2" onClick={(e) => e.stopPropagation()}>
            <img
              src={lightbox.src}
              alt={lightbox.caption}
              className="w-full h-auto max-h-[82vh] object-contain rounded-2xl"
            />
            <figcaption className="text-center text-xs" style={{ color: '#E7DCD6' }}>
              {lightbox.caption}
            </figcaption>
          </figure>
        </div>
      )}
    </div>
  )
}
