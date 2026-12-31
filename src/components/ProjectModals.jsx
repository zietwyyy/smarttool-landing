import { useEffect, useState } from 'react'
import {
  Bot,
  Check,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileSpreadsheet,
  MessageCircle,
  Monitor,
  Play,
  Plus,
  Send,
  Shield,
  Smartphone,
  Tablet,
  X,
} from 'lucide-react'

function ModalShell({ title, subtitle, onClose, children, maxWidth = 'max-w-3xl' }) {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className={`w-full ${maxWidth} max-h-[92vh] flex flex-col rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden animate-fade-slide-up`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 sm:px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-start justify-between gap-4 shrink-0">
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">{title}</h3>
            {subtitle && <p className="text-xs sm:text-sm text-slate-500 mt-0.5">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hộp thoại"
            className="w-8 h-8 rounded-lg border border-slate-200 bg-white text-slate-500 hover:text-slate-900 hover:bg-slate-100 flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-6 overflow-y-auto">{children}</div>
      </div>
    </div>
  )
}

function WarehouseDemo() {
  const [role, setRole] = useState('admin')
  const [items, setItems] = useState([
    { id: 'SP-01', name: 'Chuột không dây Logitech', stock: 42, unit: 'Cái' },
    { id: 'SP-02', name: 'Cáp sạc nhanh Type-C 1m', stock: 12, unit: 'Sợi' },
    { id: 'SP-03', name: 'Balo Laptop 15.6 inch', stock: 5, unit: 'Chiếc' },
  ])
  const [lastLog, setLastLog] = useState('Sẵn sàng thao tác phiếu nhập / xuất.')

  const adjustStock = (id, delta) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item
        const nextStock = Math.max(0, item.stock + delta)
        setLastLog(
          `${role === 'admin' ? 'Admin' : 'Nhân viên'} vừa ${
            delta > 0 ? 'NHẬP +5' : 'XUẤT -1'
          } mã ${item.id} (${item.name}) → tồn mới: ${nextStock}`
        )
        return { ...item, stock: nextStock }
      })
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 border border-slate-200 p-3">
        <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-700">
          <Shield className="w-4 h-4 text-teal-600" />
          Chế độ phân quyền:
        </div>
        <div className="inline-flex rounded-lg bg-slate-200/80 p-1">
          <button
            type="button"
            onClick={() => setRole('admin')}
            className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
              role === 'admin' ? 'bg-slate-950 text-white' : 'text-slate-600'
            }`}
          >
            Admin (Nhập &amp; Xuất)
          </button>
          <button
            type="button"
            onClick={() => setRole('staff')}
            className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
              role === 'staff' ? 'bg-teal-600 text-white' : 'text-slate-600'
            }`}
          >
            Nhân viên (Chỉ xuất)
          </button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full text-xs sm:text-sm text-left">
          <thead className="bg-slate-100 text-slate-600 text-[11px] uppercase">
            <tr>
              <th className="px-3 py-2.5 whitespace-nowrap">Mã</th>
              <th className="px-3 py-2.5">Sản phẩm</th>
              <th className="px-3 py-2.5 text-center whitespace-nowrap">Tồn</th>
              <th className="px-3 py-2.5 text-right whitespace-nowrap">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {items.map((item) => (
              <tr key={item.id} className="hover:bg-slate-50">
                <td className="px-3 py-2.5 font-mono text-xs text-slate-500 whitespace-nowrap">
                  {item.id}
                </td>
                <td className="px-3 py-2.5 font-medium text-slate-900">{item.name}</td>
                <td className="px-3 py-2.5 text-center whitespace-nowrap">
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold ${
                      item.stock <= 5
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    {item.stock} {item.unit}
                  </span>
                </td>
                <td className="px-3 py-2.5 text-right whitespace-nowrap">
                  <div className="inline-flex items-center gap-1">
                    <button
                      type="button"
                      disabled={role !== 'admin'}
                      onClick={() => adjustStock(item.id, 5)}
                      className="px-2 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed text-white text-[11px] font-semibold transition-colors cursor-pointer"
                    >
                      +5
                    </button>
                    <button
                      type="button"
                      onClick={() => adjustStock(item.id, -1)}
                      className="px-2 py-1 rounded-lg bg-slate-900 hover:bg-slate-700 text-white text-[11px] font-semibold transition-colors cursor-pointer"
                    >
                      -1
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="rounded-xl bg-slate-950 text-slate-200 px-4 py-2.5 text-xs font-mono">
        <span className="text-teal-400 font-semibold">[Audit Log]</span> {lastLog}
      </div>
    </div>
  )
}

function ExcelMergerDemo() {
  const [status, setStatus] = useState('idle')
  const files = [
    { name: 'Shopee_Thang12_P1.xlsx', rows: 420 },
    { name: 'Shopee_Thang12_P2.xlsx', rows: 385 },
    { name: 'TikTokShop_Thang12.csv', rows: 290 },
  ]

  const runMerge = () => {
    setStatus('running')
    window.setTimeout(() => setStatus('done'), 900)
  }

  return (
    <div className="space-y-4">
      <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2">
        <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
          Danh sách file đầu vào (mô phỏng)
        </div>
        {files.map((file) => (
          <div
            key={file.name}
            className="flex items-center justify-between gap-2 rounded-lg bg-white border border-slate-200 px-3 py-2 text-sm"
          >
            <span className="inline-flex items-center gap-2 font-mono text-xs text-slate-800 truncate">
              <FileSpreadsheet className="w-4 h-4 text-emerald-600 shrink-0" />
              {file.name}
            </span>
            <span className="text-xs text-slate-500 shrink-0">{file.rows} dòng</span>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={runMerge}
        disabled={status === 'running'}
        className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl accent-gradient accent-gradient-hover disabled:opacity-60 text-white font-semibold text-sm transition-colors cursor-pointer"
      >
        <Play className="w-4 h-4 fill-current" />
        {status === 'running' ? 'Đang lọc trùng & gộp file...' : 'Chạy thử Tool Gộp & Lọc Excel'}
      </button>

      {status === 'done' && (
        <div className="rounded-xl bg-slate-950 text-slate-100 p-4 space-y-2 animate-fade-slide-up">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
            <CheckCircle2 className="w-4 h-4" />
            Hoàn tất trong 0.9 giây!
          </div>
          <div className="grid grid-cols-3 gap-2 pt-1 text-center">
            <div className="rounded-lg bg-slate-900 p-2.5">
              <div className="text-base font-extrabold text-white">1,095</div>
              <div className="text-[11px] text-slate-400">Tổng dòng gốc</div>
            </div>
            <div className="rounded-lg bg-slate-900 p-2.5">
              <div className="text-base font-extrabold text-rose-400">18</div>
              <div className="text-[11px] text-slate-400">Đã lọc trùng</div>
            </div>
            <div className="rounded-lg bg-slate-900 p-2.5">
              <div className="text-base font-extrabold text-emerald-400">1,077</div>
              <div className="text-[11px] text-slate-400">Dòng sạch</div>
            </div>
          </div>
          <div className="text-[11px] font-mono text-teal-300 pt-1">
            → Output: BaoCao_TongHop_Thang12_Clean.xlsx
          </div>
        </div>
      )}
    </div>
  )
}

function TelegramBotDemo() {
  const [orders, setOrders] = useState([
    {
      id: 'DH-8841',
      customer: 'Lê Thị Hoa',
      total: '540.000đ',
      product: 'Đèn bàn học LED chống cận',
      status: 'confirmed',
    },
  ])

  const sendFakeOrder = () => {
    const num = 8842 + orders.length
    const samples = [
      { customer: 'Nguyễn Minh Đức', product: 'Bàn phím cơ không dây', total: '1.150.000đ' },
      { customer: 'Phạm Thùy Linh', product: 'Giá đỡ Laptop nhôm', total: '380.000đ' },
      { customer: 'Võ Hoàng Anh', product: 'Hub USB-C 7 trong 1', total: '620.000đ' },
    ]
    const pick = samples[orders.length % samples.length]
    setOrders((prev) => [{ id: `DH-${num}`, ...pick, status: 'pending' }, ...prev])
  }

  const updateOrderStatus = (id, status) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)))
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700">
          <Bot className="w-4 h-4 text-teal-600" />
          Khung chat Telegram (mô phỏng)
        </div>
        <button
          type="button"
          onClick={sendFakeOrder}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl accent-gradient accent-gradient-hover text-white text-xs font-semibold transition-colors cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          Giả lập đơn mới
        </button>
      </div>

      <div className="rounded-xl bg-slate-950 p-4 space-y-3 max-h-80 overflow-y-auto">
        {orders.map((order) => (
          <div
            key={order.id}
            className="rounded-xl bg-slate-900 border border-slate-800 p-3.5 space-y-2 animate-fade-slide-up"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-teal-400">
                <Send className="w-3 h-3 inline mr-1" />
                ĐƠN MỚI #{order.id}
              </span>
              <span
                className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                  order.status === 'confirmed'
                    ? 'bg-emerald-500/20 text-emerald-300'
                    : 'bg-amber-500/20 text-amber-300'
                }`}
              >
                {order.status === 'confirmed' ? 'Đã xác nhận' : 'Chờ xử lý'}
              </span>
            </div>
            <div className="text-xs text-slate-200 leading-relaxed">
              Khách: <strong>{order.customer}</strong>
              <br />
              SP: {order.product}
              <br />
              Tổng tiền: <span className="text-emerald-400 font-semibold">{order.total}</span>
            </div>
            <button
              type="button"
              disabled={order.status === 'confirmed'}
              onClick={() => updateOrderStatus(order.id, 'confirmed')}
              className="w-full py-1.5 rounded-lg accent-gradient disabled:bg-emerald-700/50 disabled:bg-none disabled:text-emerald-200 text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              {order.status === 'confirmed' ? '✓ Đã đồng bộ Sheet' : 'Xác nhận đơn'}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

function LandingPreviewDemo({ project }) {
  return (
    <div className="space-y-3">
      <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
        <img
          src={project.image || '/projects/landing-desktop.png'}
          alt={project.title}
          className="w-full h-auto block"
        />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
        <span>Đang chạy thực tế 0đ/tháng trên Cloudflare Pages + D1 + Gemini AI.</span>
        {project.demoUrl && (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-teal-700 hover:underline"
          >
            Mở tab mới <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    </div>
  )
}

const DEVICES = [
  { id: 'desktop', label: 'Desktop', icon: Monitor, widthClass: 'max-w-full' },
  { id: 'tablet', label: 'Tablet', icon: Tablet, widthClass: 'max-w-[540px]' },
  { id: 'mobile', label: 'Mobile', icon: Smartphone, widthClass: 'max-w-[360px]' },
]

export function ProjectDetailModal({ project, onClose, onOpenDemo, onSendZalo }) {
  if (!project) return null

  return (
    <ModalShell
      title={project.title}
      subtitle={`${project.category} · Chi phí tham khảo ${project.priceRange}`}
      onClose={onClose}
      maxWidth="max-w-2xl"
    >
      <div className="space-y-5">
        {project.image && (
          <div className="rounded-xl overflow-hidden border border-slate-200">
            <img src={project.image} alt={project.title} className="w-full h-auto object-cover" />
          </div>
        )}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-teal-50 border border-teal-200 text-teal-800 font-semibold">
            <Clock className="w-3.5 h-3.5" />
            Thời gian bàn giao: {project.duration}
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-cyan-50 border border-cyan-200 text-cyan-800 font-semibold">
            {project.metrics}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
              Bài toán khách hàng
            </h4>
            <p className="text-sm text-slate-700 leading-relaxed">{project.challenge}</p>
          </div>
          <div className="rounded-xl bg-teal-50/70 border border-teal-200/80 p-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-teal-800 mb-1.5">
              Giải pháp SmartTool
            </h4>
            <p className="text-sm text-slate-700 leading-relaxed">{project.solution}</p>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-bold text-slate-900 mb-2.5">Tính năng chính</h4>
          <ul className="space-y-2">
            {project.features.map((feat) => (
              <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-700">
                <span className="mt-0.5 w-4.5 h-4.5 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3 stroke-[2.5]" />
                </span>
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={() => {
              onClose()
              onOpenDemo(project)
            }}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-900 font-semibold text-sm transition-colors cursor-pointer"
          >
            <Play className="w-4 h-4 fill-current" />
            Xem Demo đa thiết bị
          </button>
          <button
            type="button"
            onClick={() => {
              onClose()
              onSendZalo(
                `Xin chào Nguyễn Việt Huy (SmartTool)! Mình quan tâm dự án mẫu "${project.title}" (khoảng giá ${project.priceRange}). Nhờ tư vấn giúp mình nhé!`,
                'Đã copy yêu cầu & đang mở Zalo!'
              )
            }}
            className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl accent-gradient accent-gradient-hover text-white font-semibold text-sm transition-colors cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            Copy yêu cầu &amp; Mở Zalo
          </button>
        </div>
      </div>
    </ModalShell>
  )
}

export function ProjectDemoModal({ project, onClose, onSendZalo }) {
  const [device, setDevice] = useState('desktop')

  useEffect(() => {
    if (project) setDevice('desktop')
  }, [project])

  if (!project) return null

  const activeDevice = DEVICES.find((d) => d.id === device) || DEVICES[0]

  return (
    <ModalShell
      title={`Demo trực tiếp: ${project.title}`}
      subtitle="Chuyển nhanh giữa Desktop / Tablet / Mobile để xem độ gọn gàng của giao diện."
      onClose={onClose}
      maxWidth="max-w-4xl"
    >
      <div className="space-y-4">
        {/* Device Switcher Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200">
          <div className="inline-flex rounded-xl bg-slate-100 border border-slate-200 p-1">
            {DEVICES.map((d) => {
              const Icon = d.icon
              const active = d.id === device
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setDevice(d.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    active ? 'bg-slate-950 text-teal-300 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{d.label}</span>
                </button>
              )
            })}
          </div>
          <span className="font-mono text-[11px] text-slate-400">
            viewport: {device === 'desktop' ? '100%' : device === 'tablet' ? '540px' : '360px'}
          </span>
        </div>

        {/* Responsive Preview Frame */}
        <div className="rounded-2xl bg-slate-100 border border-slate-200 p-3 sm:p-5">
          <div
            className={`mx-auto transition-all duration-300 ${activeDevice.widthClass} ${
              device !== 'desktop'
                ? 'rounded-2xl bg-white border-2 border-slate-300 shadow-lg p-3 sm:p-4'
                : ''
            }`}
          >
            {project.thumbnailType === 'warehouse' && <WarehouseDemo />}
            {project.thumbnailType === 'excel' && <ExcelMergerDemo />}
            {project.thumbnailType === 'telegram' && <TelegramBotDemo />}
            {project.thumbnailType === 'landing' && <LandingPreviewDemo project={project} />}
          </div>
        </div>

        <div className="pt-3 border-t border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <p className="text-xs text-slate-500">
            * Giao diện &amp; luồng xử lý thực tế sẽ được tùy biến 100% theo quy trình riêng của bạn.
          </p>
          <button
            type="button"
            onClick={() => {
              onClose()
              onSendZalo(
                `Xin chào Nguyễn Việt Huy (SmartTool)! Mình vừa thử Demo "${project.title}" và muốn đặt làm theo quy trình riêng.`,
                'Đã copy yêu cầu & đang mở Zalo!'
              )
            }}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl accent-gradient accent-gradient-hover text-white text-sm font-semibold shrink-0 transition-colors cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            Đặt làm ngay qua Zalo
          </button>
        </div>
      </div>
    </ModalShell>
  )
}
