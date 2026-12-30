import { useState } from 'react'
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
import FloatingActions from './components/FloatingActions'
import PaymentModal from './components/PaymentModal'
import ZaloToast from './components/ZaloToast'
import { CONTACT_INFO, SERVICES } from './data/smarttoolData'

export default function App() {
  const [selectedServiceId, setSelectedServiceId] = useState(SERVICES[0].id)
  const [selectedAddonIds, setSelectedAddonIds] = useState([])
  const [detailProject, setDetailProject] = useState(null)
  const [demoProject, setDemoProject] = useState(null)
  const [prefillData, setPrefillData] = useState(null)
  const [paymentOpen, setPaymentOpen] = useState(false)
  const [zaloToast, setZaloToast] = useState(null)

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

  const handleCopyAndOpenZalo = async (message, title) => {
    try {
      await navigator.clipboard.writeText(message)
    } catch {
      // Fallback safely: toast still displays text with manual Copy button
    }
    setZaloToast({ message, title })
    window.open(CONTACT_INFO.zaloUrl, '_blank', 'noopener,noreferrer')
  }

  const handlePrefillContact = (data) => {
    setPrefillData({ ...data, _ts: Date.now() })
    const el = document.getElementById('lien-he')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Navbar onZaloClick={handleCopyAndOpenZalo} />

      <main className="flex-1">
        <Hero />

        <Services onSelectServiceForEstimate={handleSelectServiceForEstimate} />

        <PriceEstimator
          selectedServiceId={selectedServiceId}
          onSelectService={setSelectedServiceId}
          selectedAddonIds={selectedAddonIds}
          onToggleAddon={handleToggleAddon}
          onReset={handleResetEstimator}
          onCopyAndOpenZalo={handleCopyAndOpenZalo}
          onPrefillContact={handlePrefillContact}
          onOpenPayment={() => setPaymentOpen(true)}
        />

        <Projects
          onViewDetails={(project) => setDetailProject(project)}
          onOpenDemo={(project) => setDemoProject(project)}
        />

        {/* Dấu ấn cá nhân: Người làm trực tiếp Nguyễn Huy */}
        <DeveloperProfile
          onCopyPhone={handleCopyPhone}
          onCopyAndOpenZalo={handleCopyAndOpenZalo}
          onOpenPayment={() => setPaymentOpen(true)}
        />

        {/* Quy trình 3 bước minh bạch */}
        <ProcessSection />

        {/* Bảng so sánh chi phí & Hỏi đáp FAQ */}
        <ComparisonAndFaq />
      </main>

      {/* Compact Footer slate-950 (2 columns: Thông tin Nguyễn Huy/SmartTool + Form gửi yêu cầu về Telegram) */}
      <ContactAndFooter
        prefillData={prefillData}
        onCopyAndOpenZalo={handleCopyAndOpenZalo}
        onCopyPhone={handleCopyPhone}
        onOpenPayment={() => setPaymentOpen(true)}
      />

      {/* Payment QR Modal (MB Bank VietQR) */}
      <PaymentModal
        isOpen={paymentOpen}
        onClose={() => setPaymentOpen(false)}
        onCopyAndOpenZalo={handleCopyAndOpenZalo}
      />

      {/* Modals */}
      <ProjectDetailModal
        project={detailProject}
        onClose={() => setDetailProject(null)}
        onOpenDemo={(project) => setDemoProject(project)}
        onSendZalo={handleCopyAndOpenZalo}
      />

      <ProjectDemoModal
        project={demoProject}
        onClose={() => setDemoProject(null)}
        onSendZalo={handleCopyAndOpenZalo}
      />

      {/* Floating Quick Zalo & Scroll to top */}
      <FloatingActions onCopyAndOpenZalo={handleCopyAndOpenZalo} />

      {/* Toast confirmation after copying & opening Zalo */}
      <ZaloToast notification={zaloToast} onClose={() => setZaloToast(null)} />
    </div>
  )
}
