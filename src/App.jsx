import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import PriceEstimator from './components/PriceEstimator'
import Projects from './components/Projects'
import { ProjectDemoModal, ProjectDetailModal } from './components/ProjectModals'
import ProjectDetailPage from './components/ProjectDetailPage'
import ServiceDetailPage from './components/ServiceDetailPage'
import BeautyTemplatePage from './components/BeautyTemplatePage'
import DeveloperProfile from './components/DeveloperProfile'
import ProcessSection from './components/ProcessSection'
import ComparisonAndFaq from './components/ComparisonAndFaq'
import ContactAndFooter from './components/ContactAndFooter'
import ChatWidget from './components/ChatWidget'
import PaymentModal from './components/PaymentModal'
import PolicyModal from './components/PolicyModal'
import AdminDashboard from './components/AdminDashboard'
import ZaloToast from './components/ZaloToast'
import { CONTACT_INFO, PROJECTS, SERVICES } from './data/smarttoolData'
import { SERVICE_PAGES } from './data/servicePages'
import { trackEvent } from './utils/analytics'

const parseRoute = () => {
  if (typeof window === 'undefined') return { type: 'home' }
  const path = window.location.pathname
  if (path === '/admin' || path.startsWith('/admin/')) {
    return { type: 'admin' }
  }
  if (path === '/mau-web/spa-nail-hair' || path === '/mau-web/spa-nail-hair/') {
    return { type: 'beauty-demo' }
  }
  const srvMatch = path.match(/^\/dich-vu\/([^/]+)\/?$/)
  if (srvMatch) {
    const servicePage = SERVICE_PAGES.find((s) => s.slug === srvMatch[1])
    if (servicePage) return { type: 'service', servicePage }
  }
  const match = path.match(/^\/du-an\/([^/]+)\/?$/)
  if (match) {
    const project = PROJECTS.find((p) => p.slug === match[1])
    if (project) return { type: 'project', project }
  }
  return { type: 'home' }
}

export default function App() {
  const [route, setRoute] = useState(parseRoute)
  const [selectedServiceId, setSelectedServiceId] = useState(SERVICES[0].id)
  const [selectedAddonIds, setSelectedAddonIds] = useState([])
  const [detailProject, setDetailProject] = useState(null)
  const [demoProject, setDemoProject] = useState(null)
  const [prefillData, setPrefillData] = useState(null)
  const [paymentOpen, setPaymentOpen] = useState(false)
  const [paymentPreset, setPaymentPreset] = useState(null)
  const [policyState, setPolicyState] = useState({ open: false, id: 'warranty' })
  const [zaloToast, setZaloToast] = useState(null)

  useEffect(() => {
    const onPopState = () => setRoute(parseRoute())
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    if (route.type !== 'admin') {
      trackEvent('page_view', window.location.pathname || '/')
    }
  }, [route.type, route.project?.id, route.servicePage?.id])

  const navigateTo = (path) => {
    window.history.pushState({}, '', path)
    setRoute(parseRoute())
    window.scrollTo({ top: 0 })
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

  const handleOpenPayment = (preset = null) => {
    const safePreset = preset && typeof preset.amount === 'number' ? preset : null
    trackEvent('open_qr', safePreset?.trackLabel || 'mb_bank')
    setPaymentPreset(safePreset)
    setPaymentOpen(true)
  }

  const handleOpenDemo = (project) => {
    trackEvent('open_demo', project?.code || project?.id || 'demo')
    setDemoProject(project)
  }

  const handleOpenPolicy = (id = 'warranty') => {
    setPolicyState({ open: true, id })
  }

  if (route.type === 'admin') {
    return <AdminDashboard onBackHome={() => navigateTo('/')} />
  }

  if (route.type === 'beauty-demo') {
    return (
      <>
        <BeautyTemplatePage
          onBackHome={() => navigateTo('/')}
          onOrderTemplate={() => {
            const target = PROJECTS.find((p) => p.id === 'beauty-landing-template')
            if (target) navigateTo(`/du-an/${target.slug}`)
            else navigateTo('/')
          }}
          onCopyAndOpenZalo={(msg, title) => handleCopyAndOpenZalo(msg, title, 'click_zalo')}
        />
        <ZaloToast notification={zaloToast} onClose={() => setZaloToast(null)} />
      </>
    )
  }

  if (route.type === 'service') {
    return (
      <>
        <ServiceDetailPage
          servicePage={route.servicePage}
          onBackHome={() => navigateTo('/')}
          onOpenService={(s) => navigateTo(`/dich-vu/${s.slug}`)}
          onOpenProject={(p) => navigateTo(`/du-an/${p.slug}`)}
          onOpenPayment={handleOpenPayment}
          onCopyAndOpenZalo={(msg, title) => handleCopyAndOpenZalo(msg, title, 'click_zalo')}
        />

        <PaymentModal
          isOpen={paymentOpen}
          initialPreset={paymentPreset}
          onClose={() => setPaymentOpen(false)}
          onCopyAndOpenZalo={(msg, title) => handleCopyAndOpenZalo(msg, title, 'click_zalo')}
        />

        <ChatWidget
          onOpenPayment={handleOpenPayment}
          onCopyAndOpenZalo={(msg, title) => handleCopyAndOpenZalo(msg, title, 'click_zalo')}
        />

        <ZaloToast notification={zaloToast} onClose={() => setZaloToast(null)} />
      </>
    )
  }

  if (route.type === 'project') {
    return (
      <>
        <ProjectDetailPage
          project={route.project}
          onBackHome={() => navigateTo('/')}
          onOpenProject={(p) => navigateTo(`/du-an/${p.slug}`)}
          onOpenDemo={handleOpenDemo}
          onOpenPayment={handleOpenPayment}
          onCopyAndOpenZalo={(msg, title) => handleCopyAndOpenZalo(msg, title, 'click_zalo')}
        />

        <ProjectDemoModal
          project={demoProject}
          onClose={() => setDemoProject(null)}
          onSendZalo={(msg, title) => handleCopyAndOpenZalo(msg, title, 'click_zalo')}
        />

        <PaymentModal
          isOpen={paymentOpen}
          initialPreset={paymentPreset}
          onClose={() => setPaymentOpen(false)}
          onCopyAndOpenZalo={(msg, title) => handleCopyAndOpenZalo(msg, title, 'click_zalo')}
        />

        <ChatWidget
          onOpenPayment={handleOpenPayment}
          onCopyAndOpenZalo={(msg, title) => handleCopyAndOpenZalo(msg, title, 'click_zalo')}
        />

        <ZaloToast notification={zaloToast} onClose={() => setZaloToast(null)} />
      </>
    )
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

        <Services
          onSelectServiceForEstimate={handleSelectServiceForEstimate}
          onOpenServicePage={(s) => navigateTo(`/dich-vu/${s.slug}`)}
        />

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
          onViewDetails={(project) => navigateTo(`/du-an/${project.slug}`)}
          onOpenDemo={handleOpenDemo}
        />

        {/* Dấu ấn cá nhân: Người làm trực tiếp Nguyễn Việt Huy */}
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

      {/* Compact Footer slate-950 (2 columns: Thông tin Nguyễn Việt Huy/SmartTool + Form gửi yêu cầu về Telegram) */}
      <ContactAndFooter
        prefillData={prefillData}
        onCopyAndOpenZalo={(msg, title) => handleCopyAndOpenZalo(msg, title, 'click_zalo')}
        onCopyPhone={handleCopyPhone}
        onOpenPayment={handleOpenPayment}
        onOpenPolicy={handleOpenPolicy}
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
        initialPreset={paymentPreset}
        onClose={() => setPaymentOpen(false)}
        onCopyAndOpenZalo={(msg, title) => handleCopyAndOpenZalo(msg, title, 'click_zalo')}
      />

      {/* Public Policies Modal */}
      <PolicyModal
        isOpen={policyState.open}
        activePolicyId={policyState.id}
        onSelectPolicy={(id) => setPolicyState((p) => ({ ...p, id }))}
        onClose={() => setPolicyState((p) => ({ ...p, open: false }))}
      />

      {/* Automated 24/7 CSKH Bot Chat Widget */}
      <ChatWidget
        onOpenPayment={handleOpenPayment}
        onCopyAndOpenZalo={(msg, title) => handleCopyAndOpenZalo(msg, title, 'click_zalo')}
      />

      {/* Toast confirmation after copying & opening Zalo */}
      <ZaloToast notification={zaloToast} onClose={() => setZaloToast(null)} />
    </div>
  )
}
