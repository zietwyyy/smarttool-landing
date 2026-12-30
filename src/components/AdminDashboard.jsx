import { useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft,
  BarChart3,
  Bot,
  Database,
  Download,
  Eye,
  Lock,
  LogOut,
  MessageCircle,
  Plus,
  RefreshCw,
  ShieldCheck,
  Terminal,
  Trash2,
  Wallet,
  X,
} from 'lucide-react'
import { CONTACT_INFO, SERVICES, formatVNDFull } from '../data/smarttoolData'
import { getLocalEvents } from '../utils/analytics'

const LOCAL_ORDERS_KEY = 'smarttool_admin_orders_local_v1'

const STATUS_META = {
  new: { label: 'Mới liên hệ', cls: 'bg-slate-100 text-slate-700 border-slate-200' },
  quoted: { label: 'Đã báo giá', cls: 'bg-sky-50 text-sky-700 border-sky-200' },
  deposited: { label: 'Đã cọc', cls: 'bg-amber-50 text-amber-800 border-amber-200' },
  in_progress: { label: 'Đang làm', cls: 'bg-cyan-50 text-cyan-800 border-cyan-200' },
  completed: { label: 'Hoàn thành', cls: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
  cancelled: { label: 'Hủy', cls: 'bg-rose-50 text-rose-700 border-rose-200' },
}

const SAMPLE_LOCAL_ORDERS = [
  {
    id: 101,
    order_code: 'ST-DEMO1',
    customer_name: 'Đơn mẫu — Gộp file Excel',
    phone: '09xx.xxx.111',
    service: 'Tool Python / Excel',
    source: 'Zalo',
    status: 'completed',
    total_amount: 500_000,
    paid_amount: 500_000,
    due_date: '',
    note: 'Dữ liệu mẫu local — nối D1 để đồng bộ thật.',
    created_at: new Date().toISOString(),
  },
  {
    id: 102,
    order_code: 'ST-DEMO2',
    customer_name: 'Đơn mẫu — Bot báo đơn Telegram',
    phone: '09xx.xxx.222',
    service: 'Bot Telegram & Tự động hóa',
    source: 'Website',
    status: 'deposited',
    total_amount: 800_000,
    paid_amount: 400_000,
    due_date: '',
    note: 'Đã cọc 50% qua MB Bank.',
    created_at: new Date().toISOString(),
  },
]

function loadLocalOrders() {
  try {
    const raw = localStorage.getItem(LOCAL_ORDERS_KEY)
    if (!raw) return SAMPLE_LOCAL_ORDERS
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : SAMPLE_LOCAL_ORDERS
  } catch {
    return SAMPLE_LOCAL_ORDERS
  }
}

function saveLocalOrders(orders) {
  try {
    localStorage.setItem(LOCAL_ORDERS_KEY, JSON.stringify(orders))
  } catch {
    // Ignore storage errors
  }
}

function buildLocalStats() {
  const events = getLocalEvents()
  const eventCounts = {}
  const devices = { desktop: 0, mobile: 0 }
  const dayMap = {}

  for (const ev of events) {
    eventCounts[ev.event_type] = (eventCounts[ev.event_type] || 0) + 1
    if (ev.event_type === 'page_view') {
      devices[ev.device === 'mobile' ? 'mobile' : 'desktop'] += 1
      const day = String(ev.created_at || '').slice(0, 10)
      if (day) dayMap[day] = (dayMap[day] || 0) + 1
    }
  }

  const dailyViews = Object.entries(dayMap)
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-14)
    .map(([day, views]) => ({ day, views }))

  return { eventCounts, devices, dailyViews }
}

function exportOrdersCsv(orders) {
  const headers = [
    'Mã đơn',
    'Khách hàng',
    'SĐT/Zalo',
    'Dịch vụ',
    'Nguồn',
    'Trạng thái',
    'Tổng tiền (VND)',
    'Đã thu (VND)',
    'Còn lại (VND)',
    'Ghi chú',
  ]
  const escapeCsv = (val) => `"${String(val ?? '').replaceAll('"', '""')}"`
  const rows = orders.map((o) =>
    [
      o.order_code,
      o.customer_name,
      o.phone,
      o.service,
      o.source,
      STATUS_META[o.status]?.label || o.status,
      o.total_amount,
      o.paid_amount,
      Math.max(0, (o.total_amount || 0) - (o.paid_amount || 0)),
      o.note,
    ]
      .map(escapeCsv)
      .join(',')
  )
  const csv = '\uFEFF' + [headers.map(escapeCsv).join(','), ...rows].join('\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `smarttool-doanh-thu-${new Date().toISOString().slice(0, 10)}.csv`
  a.click()
  URL.revokeObjectURL(url)
}

export default function AdminDashboard({ onBackHome }) {
  const [authState, setAuthState] = useState({
    checking: true,
    configured: false,
    authorized: false,
    hasDb: false,
    hasTelegram: false,
    hasGemini: false,
  })
  const [mode, setMode] = useState('remote') // remote | local
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [tab, setTab] = useState('overview') // overview | orders | chats
  const [loading, setLoading] = useState(false)
  const [statusFilter, setStatusFilter] = useState('all')
  const [showAddOrder, setShowAddOrder] = useState(false)
  const [newOrder, setNewOrder] = useState({
    customer_name: '',
    phone: '',
    service: SERVICES[0].title,
    source: 'Zalo',
    status: 'new',
    total_amount: '',
    paid_amount: '',
    note: '',
  })

  const [dashboard, setDashboard] = useState({
    eventCounts: {},
    devices: { desktop: 0, mobile: 0 },
    dailyViews: [],
    orders: [],
    chatLogs: [],
  })

  const checkSession = async () => {
    try {
      const res = await fetch('/api/admin/login')
      if (!res.ok) throw new Error('No API')
      const data = await res.json()
      setAuthState({
        checking: false,
        configured: Boolean(data.configured),
        authorized: Boolean(data.authorized),
        hasDb: Boolean(data.hasDb),
        hasTelegram: Boolean(data.hasTelegram),
        hasGemini: Boolean(data.hasGemini),
      })
      if (data.authorized) {
        if (data.hasDb) {
          setMode('remote')
          await loadRemoteDashboard()
        } else {
          setMode('local')
          loadLocalMode()
        }
      }
    } catch {
      setAuthState({
        checking: false,
        configured: false,
        authorized: false,
        hasDb: false,
        hasTelegram: false,
        hasGemini: false,
      })
    }
  }

  const loadLocalMode = () => {
    const stats = buildLocalStats()
    setDashboard({
      ...stats,
      orders: loadLocalOrders(),
      chatLogs: [],
    })
  }

  const loadRemoteDashboard = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/admin/dashboard')
      if (res.ok) {
        const data = await res.json()
        setDashboard({
          eventCounts: data.eventCounts || {},
          devices: data.devices || { desktop: 0, mobile: 0 },
          dailyViews: data.dailyViews || [],
          orders: data.orders || [],
          chatLogs: data.chatLogs || [],
        })
      } else {
        setMode('local')
        loadLocalMode()
      }
    } catch {
      setMode('local')
      loadLocalMode()
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    document.title = 'Admin — SmartTool'
    checkSession()
    return () => {
      document.title = 'SmartTool — Nguyễn Huy · Code Tool Tự Động, Bot & Web Quản Lý'
    }
  }, [])

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoginError('')
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })
      const data = await res.json()
      if (!res.ok) {
        setLoginError(data.error || 'Đăng nhập thất bại.')
        return
      }
      setPassword('')
      await checkSession()
    } catch {
      setLoginError('Không kết nối được API đăng nhập. Bạn có thể dùng chế độ Demo / Local.')
    }
  }

  const enterLocalDemo = () => {
    setMode('local')
    setAuthState((prev) => ({ ...prev, authorized: true }))
    loadLocalMode()
  }

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/login', { method: 'DELETE' })
    } catch {
      // Ignore
    }
    setAuthState((prev) => ({ ...prev, authorized: false }))
    setPassword('')
  }

  const handleCreateOrder = async (e) => {
    e.preventDefault()
    if (!newOrder.customer_name.trim()) return

    const payload = {
      ...newOrder,
      total_amount: Number(String(newOrder.total_amount).replace(/[^0-9]/g, '')) || 0,
      paid_amount: Number(String(newOrder.paid_amount).replace(/[^0-9]/g, '')) || 0,
    }

    if (mode === 'remote') {
      const res = await fetch('/api/admin/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (res.ok) {
        const data = await res.json()
        setDashboard((prev) => ({ ...prev, orders: [data.order, ...prev.orders] }))
      }
    } else {
      const created = {
        ...payload,
        id: Date.now(),
        order_code: `ST-${Date.now().toString().slice(-5)}`,
        created_at: new Date().toISOString(),
      }
      const next = [created, ...dashboard.orders]
      saveLocalOrders(next)
      setDashboard((prev) => ({ ...prev, orders: next }))
    }

    setNewOrder({
      customer_name: '',
      phone: '',
      service: SERVICES[0].title,
      source: 'Zalo',
      status: 'new',
      total_amount: '',
      paid_amount: '',
      note: '',
    })
    setShowAddOrder(false)
  }

  const handleUpdateOrderStatus = async (id, status) => {
    if (mode === 'remote') {
      const res = await fetch('/api/admin/orders', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status }),
      })
      if (res.ok) {
        const data = await res.json()
        setDashboard((prev) => ({
          ...prev,
          orders: prev.orders.map((o) => (o.id === id ? data.order : o)),
        }))
      }
    } else {
      const next = dashboard.orders.map((o) => (o.id === id ? { ...o, status } : o))
      saveLocalOrders(next)
      setDashboard((prev) => ({ ...prev, orders: next }))
    }
  }

  const handleDeleteOrder = async (id) => {
    if (mode === 'remote') {
      const res = await fetch(`/api/admin/orders?id=${id}`, { method: 'DELETE' })
      if (!res.ok) return
    }
    const next = dashboard.orders.filter((o) => o.id !== id)
    if (mode === 'local') saveLocalOrders(next)
    setDashboard((prev) => ({ ...prev, orders: next }))
  }

  const revenueStats = useMemo(() => {
    const active = dashboard.orders.filter((o) => o.status !== 'cancelled')
    const totalContract = active.reduce((s, o) => s + (Number(o.total_amount) || 0), 0)
    const collected = active.reduce((s, o) => s + (Number(o.paid_amount) || 0), 0)
    const pendingDebt = Math.max(0, totalContract - collected)
    const completedCount = dashboard.orders.filter((o) => o.status === 'completed').length
    return { totalContract, collected, pendingDebt, completedCount, totalOrders: active.length }
  }, [dashboard.orders])

  const filteredOrders = useMemo(() => {
    if (statusFilter === 'all') return dashboard.orders
    return dashboard.orders.filter((o) => o.status === statusFilter)
  }, [dashboard.orders, statusFilter])

  const maxDailyViews = Math.max(1, ...dashboard.dailyViews.map((d) => Number(d.views) || 0))
  const ec = dashboard.eventCounts
  const totalActions =
    (ec.click_zalo || 0) +
    (ec.open_qr || 0) +
    (ec.estimate_copy || 0) +
    (ec.form_submit || 0) +
    (ec.open_chat || 0)

  if (authState.checking) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-300 flex items-center justify-center font-mono text-sm">
        Đang kiểm tra phiên quản trị...
      </div>
    )
  }

  if (!authState.authorized) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] bg-bento-dots flex items-center justify-center p-4">
        <div className="w-full max-w-md rounded-2xl bg-white border border-slate-200 shadow-xl p-6 sm:p-8 space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-slate-950 text-teal-400 flex items-center justify-center">
                <Lock className="w-4.5 h-4.5" />
              </span>
              <div>
                <h1 className="text-lg font-extrabold text-slate-900">SmartTool Admin</h1>
                <p className="text-xs font-mono text-slate-500">Quản trị · {CONTACT_INFO.owner}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onBackHome}
              className="text-xs font-semibold text-slate-500 hover:text-slate-900 inline-flex items-center gap-1 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Trang chủ
            </button>
          </div>

          {authState.configured ? (
            <form onSubmit={handleLogin} className="space-y-3">
              <div>
                <label htmlFor="admin-pw" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Mật khẩu quản trị (ADMIN_PASSWORD)
                </label>
                <input
                  id="admin-pw"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Nhập mật khẩu Admin..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
              {loginError && (
                <p className="text-xs text-rose-600 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
                  {loginError}
                </p>
              )}
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl accent-gradient accent-gradient-hover text-white text-sm font-semibold cursor-pointer"
              >
                Đăng nhập Admin
              </button>
            </form>
          ) : (
            <div className="space-y-4">
              <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-900 leading-relaxed space-y-1.5">
                <div className="font-bold">Chưa bật mật khẩu server-side (ADMIN_PASSWORD)</div>
                <p>
                  Để bảo mật khi online, hãy thêm biến <code className="font-mono font-semibold">ADMIN_PASSWORD</code>{' '}
                  và gắn Cloudflare D1 (<code className="font-mono font-semibold">DB</code>) trong
                  Cloudflare Pages → Settings.
                </p>
              </div>
              <button
                type="button"
                onClick={enterLocalDemo}
                className="w-full py-3 rounded-xl accent-gradient accent-gradient-hover text-white text-sm font-semibold cursor-pointer"
              >
                Xem trước Admin (Chế độ Demo / Local)
              </button>
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      {/* Top Admin Bar */}
      <header className="sticky top-0 z-30 bg-slate-950 text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-15 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-8 h-8 rounded-lg accent-gradient flex items-center justify-center shrink-0">
              <Terminal className="w-4 h-4 text-white" />
            </span>
            <div className="min-w-0">
              <div className="font-extrabold text-sm sm:text-base tracking-tight truncate">
                SMART<span className="text-teal-400">TOOL</span> Admin
              </div>
              <div className="text-[10px] font-mono text-slate-400 hidden sm:block">
                {mode === 'remote' ? '● Cloudflare D1 Live' : '● Chế độ Demo / LocalStorage'}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => (mode === 'remote' ? loadRemoteDashboard() : loadLocalMode())}
              className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 hover:border-teal-400 text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Làm mới</span>
            </button>
            <button
              type="button"
              onClick={onBackHome}
              className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 hover:border-slate-500 text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Về web</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="px-2.5 py-1.5 rounded-lg bg-rose-500/15 border border-rose-500/30 text-rose-300 hover:bg-rose-500/25 text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Thoát</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Local Mode Banner */}
        {mode === 'local' && (
          <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-xs sm:text-sm text-amber-900 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <strong>Chế độ Demo / Local:</strong> Đang hiển thị lượt click thật trên trình duyệt
              này và đơn hàng lưu tạm trong <code className="font-mono">localStorage</code>. Gắn{' '}
              <code className="font-mono">Cloudflare D1 (DB)</code> +{' '}
              <code className="font-mono">ADMIN_PASSWORD</code> để đồng bộ mọi thiết bị.
            </div>
          </div>
        )}

        {/* System Integrations Status Strip */}
        <div className="flex flex-wrap gap-2 text-[11px] font-mono">
          <span className={`px-2.5 py-1 rounded-md border inline-flex items-center gap-1.5 ${authState.hasDb ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-white border-slate-200 text-slate-500'}`}>
            <Database className="w-3 h-3" />
            D1 Database: {authState.hasDb ? 'Connected' : 'Chưa gắn'}
          </span>
          <span className={`px-2.5 py-1 rounded-md border inline-flex items-center gap-1.5 ${authState.hasTelegram ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-white border-slate-200 text-slate-500'}`}>
            <MessageCircle className="w-3 h-3" />
            Telegram Relay: {authState.hasTelegram ? 'Connected' : 'Chưa gắn'}
          </span>
          <span className={`px-2.5 py-1 rounded-md border inline-flex items-center gap-1.5 ${authState.hasGemini ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-white border-slate-200 text-slate-500'}`}>
            <Bot className="w-3 h-3" />
            Bot CSKH: {authState.hasGemini ? 'Gemini AI' : 'Rule Engine 0đ'}
          </span>
          <span className={`px-2.5 py-1 rounded-md border inline-flex items-center gap-1.5 ${authState.configured ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-white border-slate-200 text-slate-500'}`}>
            <ShieldCheck className="w-3 h-3" />
            Admin Auth: {authState.configured ? 'Protected' : 'Demo Local'}
          </span>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5">
            <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
              <span>Lượt truy cập (30d)</span>
              <Eye className="w-4 h-4 text-sky-600 shrink-0" />
            </div>
            <div className="font-mono text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#0F172A]">
              {ec.page_view || 0}
            </div>
            <div className="text-[11px] font-mono text-slate-500 mt-1">
              PC: {dashboard.devices.desktop} · Mobile: {dashboard.devices.mobile}
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5">
            <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
              <span>Tương tác khách</span>
              <BarChart3 className="w-4 h-4 text-teal-600 shrink-0" />
            </div>
            <div className="font-mono text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#0F172A]">
              {totalActions}
            </div>
            <div className="text-[11px] font-mono text-slate-500 mt-1">
              Zalo: {ec.click_zalo || 0} · QR: {ec.open_qr || 0} · Chat: {ec.open_chat || 0}
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5">
            <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
              <span>Doanh thu đã thu</span>
              <Wallet className="w-4 h-4 text-emerald-600 shrink-0" />
            </div>
            <div className="font-mono text-lg sm:text-2xl lg:text-3xl font-extrabold text-teal-700 break-all">
              {formatVNDFull(revenueStats.collected)}
            </div>
            <div className="text-[11px] font-mono text-slate-500 mt-1">
              {revenueStats.completedCount}/{revenueStats.totalOrders} đơn hoàn thành
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5">
            <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
              <span>Công nợ cần thu</span>
              <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0" />
            </div>
            <div className="font-mono text-lg sm:text-2xl lg:text-3xl font-extrabold text-amber-700 break-all">
              {formatVNDFull(revenueStats.pendingDebt)}
            </div>
            <div className="text-[11px] font-mono text-slate-500 mt-1">
              Tổng hợp đồng: {formatVNDFull(revenueStats.totalContract)}
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'overview', label: 'Tổng quan & Biểu đồ' },
              { id: 'orders', label: `Đơn hàng & Doanh thu (${dashboard.orders.length})` },
              { id: 'chats', label: `Nhật ký Bot CSKH (${dashboard.chatLogs.length})` },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                  tab === t.id
                    ? 'accent-gradient text-white border-transparent'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => exportOrdersCsv(dashboard.orders)}
              className="px-3 py-2 rounded-xl bg-white border border-slate-200 hover:border-slate-900 text-xs font-semibold text-slate-800 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Xuất CSV / Excel
            </button>
            <button
              type="button"
              onClick={() => {
                setTab('orders')
                setShowAddOrder(true)
              }}
              className="px-3 py-2 rounded-xl accent-gradient accent-gradient-hover text-xs font-semibold text-white inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Thêm đơn
            </button>
          </div>
        </div>

        {/* Tab: Overview */}
        {tab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-5 sm:p-6">
              <h2 className="text-sm font-bold text-slate-900 mb-4">
                Lượt truy cập 14 ngày gần nhất
              </h2>
              {dashboard.dailyViews.length === 0 ? (
                <div className="h-44 rounded-xl bg-slate-50 border border-dashed border-slate-200 flex items-center justify-center text-xs text-slate-500">
                  Chưa có dữ liệu truy cập theo ngày. Hãy mở trang chủ để tạo lượt truy cập đầu tiên.
                </div>
              ) : (
                <div className="h-48 flex items-end gap-2 pt-4">
                  {dashboard.dailyViews.map((d) => {
                    const pct = Math.max(8, Math.round((Number(d.views) / maxDailyViews) * 100))
                    return (
                      <div key={d.day} className="flex-1 flex flex-col items-center gap-1.5 min-w-0">
                        <span className="font-mono text-[10px] font-bold text-slate-600">
                          {d.views}
                        </span>
                        <div className="w-full max-w-[36px] h-32 bg-slate-100 rounded-lg flex items-end overflow-hidden">
                          <div
                            style={{ height: `${pct}%` }}
                            className="w-full accent-gradient rounded-t-md"
                          />
                        </div>
                        <span className="font-mono text-[9.5px] text-slate-400 truncate">
                          {d.day.slice(5)}
                        </span>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-5 sm:p-6">
              <h2 className="text-sm font-bold text-slate-900 mb-4">
                Phễu hành động chuyển đổi (30 ngày)
              </h2>
              <div className="space-y-3 text-xs">
                {[
                  { key: 'page_view', label: 'Vào trang web' },
                  { key: 'open_demo', label: 'Bấm xem Demo dự án' },
                  { key: 'open_chat', label: 'Mở Bot CSKH' },
                  { key: 'estimate_copy', label: 'Copy báo giá gửi Zalo' },
                  { key: 'open_qr', label: 'Mở mã QR MB Bank' },
                  { key: 'click_zalo', label: 'Bấm liên hệ Zalo' },
                  { key: 'form_submit', label: 'Gửi Form / SĐT' },
                ].map((item) => {
                  const val = ec[item.key] || 0
                  const base = Math.max(1, ec.page_view || val || 1)
                  const widthPct = Math.min(100, Math.round((val / base) * 100))
                  return (
                    <div key={item.key} className="space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-700 font-medium">{item.label}</span>
                        <span className="font-mono font-bold text-slate-900">{val}</span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                        <div
                          style={{ width: `${val > 0 ? Math.max(4, widthPct) : 0}%` }}
                          className="h-full accent-gradient rounded-full"
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        )}

        {/* Tab: Orders CRM */}
        {tab === 'orders' && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-1.5">
              {[{ id: 'all', label: 'Tất cả' }, ...Object.entries(STATUS_META).map(([id, m]) => ({ id, label: m.label }))].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setStatusFilter(f.id)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold border cursor-pointer ${
                    statusFilter === f.id
                      ? 'bg-slate-950 text-white border-slate-950'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="rounded-2xl bg-white border border-slate-200 overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm min-w-[760px]">
                <thead className="bg-slate-50 border-b border-slate-200 text-[11px] font-mono uppercase text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Mã / Khách hàng</th>
                    <th className="px-4 py-3">Dịch vụ</th>
                    <th className="px-4 py-3">Nguồn</th>
                    <th className="px-4 py-3">Trạng thái</th>
                    <th className="px-4 py-3 text-right">Tổng tiền</th>
                    <th className="px-4 py-3 text-right">Đã thu</th>
                    <th className="px-4 py-3 text-right">Xóa</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredOrders.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="px-4 py-8 text-center text-slate-400 text-xs">
                        Chưa có đơn hàng nào trong bộ lọc này.
                      </td>
                    </tr>
                  ) : (
                    filteredOrders.map((order) => (
                      <tr key={order.id} className="hover:bg-slate-50/70">
                        <td className="px-4 py-3">
                          <div className="font-mono text-[11px] text-teal-700 font-bold">
                            {order.order_code}
                          </div>
                          <div className="font-semibold text-slate-900">{order.customer_name}</div>
                          {order.phone && (
                            <div className="text-[11px] font-mono text-slate-500">{order.phone}</div>
                          )}
                        </td>
                        <td className="px-4 py-3 text-slate-700">{order.service}</td>
                        <td className="px-4 py-3">
                          <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[11px] font-medium">
                            {order.source}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <select
                            value={order.status}
                            onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value)}
                            className={`px-2 py-1 rounded-lg border text-xs font-semibold cursor-pointer ${
                              STATUS_META[order.status]?.cls || ''
                            }`}
                          >
                            {Object.entries(STATUS_META).map(([key, meta]) => (
                              <option key={key} value={key}>
                                {meta.label}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="px-4 py-3 text-right font-mono font-semibold text-slate-900">
                          {formatVNDFull(order.total_amount || 0)}
                        </td>
                        <td className="px-4 py-3 text-right font-mono font-bold text-teal-700">
                          {formatVNDFull(order.paid_amount || 0)}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button
                            type="button"
                            aria-label="Xóa đơn hàng"
                            onClick={() => handleDeleteOrder(order.id)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab: Chat Logs */}
        {tab === 'chats' && (
          <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3">
            <h2 className="text-sm font-bold text-slate-900">
              Nhật ký câu hỏi khách gửi Bot CSKH
            </h2>
            {dashboard.chatLogs.length === 0 ? (
              <p className="text-xs text-slate-500 py-6 text-center">
                Khi gắn Cloudflare D1 (<code className="font-mono">DB</code>), mọi câu hỏi khách
                nhắn cho Bot CSKH sẽ lưu tại đây để bạn tối ưu báo giá &amp; kịch bản trả lời.
              </p>
            ) : (
              <div className="space-y-2.5">
                {dashboard.chatLogs.map((log) => (
                  <div key={log.id} className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-xs space-y-1.5">
                    <div className="flex items-center justify-between text-slate-400 font-mono text-[10.5px]">
                      <span>{log.mode === 'ai' ? 'Gemini AI' : 'Rule Engine'}</span>
                      <span>{log.created_at}</span>
                    </div>
                    <div className="font-semibold text-slate-900">Khách: {log.user_message}</div>
                    <div className="text-slate-600 whitespace-pre-line">Bot: {log.bot_reply}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Add Order Modal */}
      {showAddOrder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60"
          onClick={() => setShowAddOrder(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white border border-slate-200 shadow-2xl p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">Thêm đơn hàng mới</h3>
              <button
                type="button"
                onClick={() => setShowAddOrder(false)}
                className="text-slate-400 hover:text-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateOrder} className="space-y-3 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={newOrder.customer_name}
                  onChange={(e) => setNewOrder((p) => ({ ...p, customer_name: e.target.value }))}
                  placeholder="Tên khách hàng *"
                  className="px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
                <input
                  type="tel"
                  value={newOrder.phone}
                  onChange={(e) => setNewOrder((p) => ({ ...p, phone: e.target.value }))}
                  placeholder="SĐT / Zalo"
                  className="px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <select
                  value={newOrder.service}
                  onChange={(e) => setNewOrder((p) => ({ ...p, service: e.target.value }))}
                  className="px-3 py-2 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                  <option value="Khác theo yêu cầu">Khác theo yêu cầu</option>
                </select>
                <select
                  value={newOrder.source}
                  onChange={(e) => setNewOrder((p) => ({ ...p, source: e.target.value }))}
                  className="px-3 py-2 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                  {['Zalo', 'Facebook', 'Website', 'Bot Chat', 'Khác'].map((src) => (
                    <option key={src} value={src}>
                      {src}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <select
                  value={newOrder.status}
                  onChange={(e) => setNewOrder((p) => ({ ...p, status: e.target.value }))}
                  className="px-3 py-2 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                  {Object.entries(STATUS_META).map(([k, m]) => (
                    <option key={k} value={k}>
                      {m.label}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  inputMode="numeric"
                  value={newOrder.total_amount}
                  onChange={(e) => setNewOrder((p) => ({ ...p, total_amount: e.target.value }))}
                  placeholder="Tổng tiền (VND)"
                  className="px-3 py-2 rounded-xl border border-slate-200 font-mono focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
                <input
                  type="text"
                  inputMode="numeric"
                  value={newOrder.paid_amount}
                  onChange={(e) => setNewOrder((p) => ({ ...p, paid_amount: e.target.value }))}
                  placeholder="Đã thu (VND)"
                  className="px-3 py-2 rounded-xl border border-slate-200 font-mono focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <textarea
                rows={2}
                value={newOrder.note}
                onChange={(e) => setNewOrder((p) => ({ ...p, note: e.target.value }))}
                placeholder="Ghi chú ngắn..."
                className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500"
              />

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddOrder(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 cursor-pointer"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl accent-gradient text-white text-xs font-semibold cursor-pointer"
                >
                  Lưu đơn hàng
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
