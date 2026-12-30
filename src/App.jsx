import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import PriceEstimator from './components/PriceEstimator'
import Projects from './components/Projects'
import { ProjectDemoModal, ProjectDetailModal } from './components/ProjectModals'
import DeveloperProfile from './components/DeveloperProfile'
import ProcessSection from './components/ProcessSection'
import ComparisonAndFaq from './components/ComparisonAndFaq'
import ContactAndFooter from './components/ContactAndFooter'
import ChatWidget from './components/ChatWidget'
import PaymentModal from './components/PaymentModal'
import AdminDashboard from './components/AdminDashboard'
import ZaloToast from './components/ZaloToast'
import { CONTACT_INFO, SERVICES } from './data/smarttoolData'
import { trackEvent } from './utils/analytics'

const isAdminRoute = () =>
  typeof window !== 'undefined' &&
  (window.location.pathname === '/admin' || window.location.pathname.startsWith('/admin/'))

export default function App() {
  const [routeIsAdmin, setRouteIsAdmin] = useState(isAdminRoute)
  const [selectedServiceId, setSelectedServiceId] = useState(SERVICES[0].id)
  const [selectedAddonIds, setSelectedAddonIds] = useState([])
  const [detailProject, setDetailProject] = useState(null)
  const [demoProject, setDemoProject] = useState(null)
  const [prefillData, setPrefillData] = useState(null)
  const [paymentOpen, setPaymentOpen] = useState(false)
  const [zaloToast, setZaloToast] = useState(null)

  useEffect(() => {
    const onPopState = () => setRouteIsAdmin(isAdminRoute())
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    if (!routeIsAdmin) {
      trackEvent('page_view', window.location.pathname || '/')
    }
  }, [routeIsAdmin])

  const navigateTo = (path) => {
    window.history.pushState({}, '', path)
    setRouteIsAdmin(path === '/admin' || path.startsWith('/admin/'))
    window.scrollTo({ top: 0 })
  }

  if (routeIsAdmin) {
    return <AdminDashboard onBackHome={() => navigateTo('/')} />
  }

  const handleSelectServiceForEstimate = (serviceId) => {
    setSelectedServiceId(serviceId)
    const el = document.getElementById('bao-gia')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const handleToggleAddon = (addonId) => {
    setSelectedAddonIds((prev) =>
      prev.includes(addonId) ? prev.filter((id) => id !== addonId) : [...prev, addonId]
    )
  }

  const handleResetEstimator = () => {
    setSelectedServiceId(SERVICES[0].id)
    setSelectedAddonIds([])
  }

  const handleCopyPhone = async (phone) => {
    try {
      await navigator.clipboard.writeText(phone)
    } catch {
      // Clipboard fallback safely ignored
    }
  }

  const handleCopyAndOpenZalo = async (message, title, eventName = 'click_zalo') => {
    trackEvent(eventName, title || 'zalo')
    try {
      await navigator.clipboard.writeText(message)
    } catch {
      // Fallback safely: toast still displays text with manual Copy button
    }
    setZaloToast({ message, title })
    window.open(CONTACT_INFO.zaloUrl, '_blank', 'noopener,noreferrer')
  }

  const handleOpenPayment = () => {
    trackEvent('open_qr', 'mb_bank')
    setPaymentOpen(true)
  }

  const handleOpenDemo = (project) => {
    trackEvent('open_demo', project?.code || project?.id || 'demo')
    setDemoProject(project)
  }

  const handlePrefillContact = (data) => {
    setPrefillData({ ...data, _ts: Date.now() })
    const el = document.getElementById('lien-he')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Navbar onZaloClick={(msg, title) => handleCopyAndOpenZalo(msg, title, 'click_zalo')} />

      <main className="flex-1">
        <Hero />

        <Services onSelectServiceForEstimate={handleSelectServiceForEstimate} />

        <PriceEstimator
          selectedServiceId={selectedServiceId}
          onSelectService={setSelectedServiceId}
          selectedAddonIds={selectedAddonIds}
          onToggleAddon={handleToggleAddon}
          onReset={handleResetEstimator}
          onCopyAndOpenZalo={(msg, title) => handleCopyAndOpenZalo(msg, title, 'estimate_copy')}
          onPrefillContact={handlePrefillContact}
          onOpenPayment={handleOpenPayment}
        />

        <Projects
          onViewDetails={(project) => setDetailProject(project)}
          onOpenDemo={handleOpenDemo}
        />

        {/* Dấu ấn cá nhân: Người làm trực tiếp Nguyễn Huy */}
        <DeveloperProfile
          onCopyPhone={handleCopyPhone}
          onCopyAndOpenZalo={(msg, title) => handleCopyAndOpenZalo(msg, title, 'click_zalo')}
          onOpenPayment={handleOpenPayment}
        />

        {/* Quy trình 3 bước minh bạch */}
        <ProcessSection />

        {/* Bảng so sánh chi phí & Hỏi đáp FAQ */}
        <ComparisonAndFaq />
      </main>

      {/* Compact Footer slate-950 (2 columns: Thông tin Nguyễn Huy/SmartTool + Form gửi yêu cầu về Telegram) */}
      <ContactAndFooter
        prefillData={prefillData}
        onCopyAndOpenZalo={(msg, title) => handleCopyAndOpenZalo(msg, title, 'click_zalo')}
        onCopyPhone={handleCopyPhone}
        onOpenPayment={handleOpenPayment}
        onOpenAdmin={() => navigateTo('/admin')}
      />

      {/* Modals */}
      <ProjectDetailModal
        project={detailProject}
        onClose={() => setDetailProject(null)}
        onOpenDemo={handleOpenDemo}
        onSendZalo={(msg, title) => handleCopyAndOpenZalo(msg, title, 'click_zalo')}
      />

      <ProjectDemoModal
        project={demoProject}
        onClose={() => setDemoProject(null)}
        onSendZalo={(msg, title) => handleCopyAndOpenZalo(msg, title, 'click_zalo')}
      />

      {/* Payment QR Modal (MB Bank VietQR) */}
      <PaymentModal
        isOpen={paymentOpen}
        onClose={() => setPaymentOpen(false)}
        onCopyAndOpenZalo={(msg, title) => handleCopyAndOpenZalo(msg, title, 'click_zalo')}
      />

      {/* Automated 24/7 CSKH Bot Chat Widget (replaces plain floating bubble cleanly) */}
      <ChatWidget
        onOpenPayment={handleOpenPayment}
        onCopyAndOpenZalo={(msg, title) => handleCopyAndOpenZalo(msg, title, 'click_zalo')}
      />

      {/* Toast confirmation after copying & opening Zalo */}
      <ZaloToast notification={zaloToast} onClose={() => setZaloToast(null)} />
    </div>
  )
}
