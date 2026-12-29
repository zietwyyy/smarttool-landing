import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import PriceEstimator from './components/PriceEstimator'
import Projects from './components/Projects'
import { ProjectDemoModal, ProjectDetailModal } from './components/ProjectModals'
import ProcessSection from './components/ProcessSection'
import ContactAndFooter from './components/ContactAndFooter'
import ZaloToast from './components/ZaloToast'
import { CONTACT_INFO, SERVICES } from './data/smarttoolData'

export default function App() {
  const [selectedServiceId, setSelectedServiceId] = useState(SERVICES[0].id)
  const [selectedAddonIds, setSelectedAddonIds] = useState([])
  const [detailProject, setDetailProject] = useState(null)
  const [demoProject, setDemoProject] = useState(null)
  const [prefillData, setPrefillData] = useState(null)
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
        />

        <Projects
          onViewDetails={(project) => setDetailProject(project)}
          onOpenDemo={(project) => setDemoProject(project)}
        />

        {/* Tạm ẩn mục Đánh giá khách hàng (Feedback) theo yêu cầu, thay bằng Quy trình 3 bước minh bạch */}
        <ProcessSection />
      </main>

      {/* Compact Footer slate-950 (2 columns: Thông tin Nguyễn Huy/SmartTool + Form gửi yêu cầu nhanh) */}
      <ContactAndFooter
        prefillData={prefillData}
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

      {/* Toast confirmation after copying & opening Zalo */}
      <ZaloToast notification={zaloToast} onClose={() => setZaloToast(null)} />
    </div>
  )
}
