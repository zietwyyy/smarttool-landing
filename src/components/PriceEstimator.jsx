import { useMemo } from 'react'
import {
  BellRing,
  Bot,
  Calculator,
  Check,
  Clock,
  Copy,
  FileDown,
  FileSpreadsheet,
  Globe,
  LayoutDashboard,
  MessageCircle,
  QrCode,
  RotateCcw,
  ShieldCheck,
  Smartphone,
} from 'lucide-react'
import {
  CONTACT_INFO,
  ESTIMATOR_ADDONS,
  SERVICES,
  formatVND,
  formatVNDFull,
} from '../data/smarttoolData'

const SERVICE_ICONS = {
  FileSpreadsheet,
  Globe,
  LayoutDashboard,
  Bot,
}

const ADDON_ICONS = {
  ShieldCheck,
  FileDown,
  BellRing,
  Smartphone,
}

export default function PriceEstimator({
  selectedServiceId,
  onSelectService,
  selectedAddonIds,
  onToggleAddon,
  onReset,
  onCopyAndOpenZalo,
  onPrefillContact,
  onOpenPayment,
}) {
  const selectedService = useMemo(
    () => SERVICES.find((s) => s.id === selectedServiceId) || SERVICES[0],
    [selectedServiceId]
  )

  const calculation = useMemo(() => {
    const activeAddons = ESTIMATOR_ADDONS.filter((a) => selectedAddonIds.includes(a.id))
    const addonsMin = activeAddons.reduce((sum, a) => sum + a.minAdd, 0)
    const addonsMax = activeAddons.reduce((sum, a) => sum + a.maxAdd, 0)
    const addonsDays = activeAddons.reduce((sum, a) => sum + a.daysAdd, 0)

    const minTotal = selectedService.minPrice + addonsMin
    const maxTotal = selectedService.maxPrice + addonsMax

    const baseDaysMatch = selectedService.delivery.match(/(\d+)\s*[–-]\s*(\d+)/)
    const baseMinDays = baseDaysMatch ? Number(baseDaysMatch[1]) : 2
    const baseMaxDays = baseDaysMatch ? Number(baseDaysMatch[2]) : 5
    const minDays = Math.ceil(baseMinDays + addonsDays * 0.5)
    const maxDays = Math.ceil(baseMaxDays + addonsDays)

    return { activeAddons, minTotal, maxTotal, minDays, maxDays }
  }, [selectedService, selectedAddonIds])

  const buildSummaryMessage = () => {
    const addonNames =
      calculation.activeAddons.length > 0
        ? calculation.activeAddons.map((a) => `- ${a.label}`).join('\n')
        : '- Không chọn tính năng thêm'

    return [
      `Xin chào ${CONTACT_INFO.owner} (${CONTACT_INFO.brandName})!`,
      'Mình gửi tóm tắt nhu cầu ước tính nhanh:',
      `• Dịch vụ: ${selectedService.title}`,
      '• Tính năng mở rộng:',
      addonNames,
      `• Giá dự kiến: ${formatVNDFull(calculation.minTotal)} – ${formatVNDFull(calculation.maxTotal)}`,
      `• Thời gian ước tính: ${calculation.minDays}–${calculation.maxDays} ngày`,
      'Nhờ tư vấn chi tiết & báo giá chốt giúp mình nhé!',
    ].join('\n')
  }

  return (
    <section id="bao-gia" className="scroll-mt-24 py-14 sm:py-18 lg:py-20 bg-white border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-teal-700 mb-2">
              <Calculator className="w-3.5 h-3.5" />
              // ƯỚC TÍNH CHI PHÍ NHANH
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight">
              Tự tính khoảng giá &amp; copy gửi thẳng Zalo
            </h2>
          </div>

          <button
            type="button"
            onClick={onReset}
            className="self-start md:self-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 hover:border-slate-300 text-xs font-semibold transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Đặt lại
          </button>
        </div>

        {/* Bento Estimator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-start">
          {/* Left Inputs */}
          <div className="lg:col-span-7 space-y-4">
            {/* Step 1: Service */}
            <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-5">
              <div className="flex items-center gap-2 mb-3.5">
                <span className="px-2 py-0.5 rounded-md bg-slate-950 text-teal-400 font-mono text-[11px] font-bold">
                  01
                </span>
                <h3 className="text-sm sm:text-base font-bold text-[#0F172A]">
                  Chọn loại dịch vụ
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {SERVICES.map((service) => {
                  const Icon = SERVICE_ICONS[service.icon] || Globe
                  const active = service.id === selectedService.id
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => onSelectService(service.id)}
                      aria-pressed={active}
                      className={`text-left rounded-xl p-3.5 border transition-all duration-150 cursor-pointer flex items-start gap-3 ${
                        active
                          ? 'border-teal-600 bg-teal-50/70 ring-1 ring-teal-600/30'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <span
                        className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                          active
                            ? 'accent-gradient text-white'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        <Icon className="w-4.5 h-4.5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="font-bold text-sm text-[#0F172A] leading-snug">
                          {service.title}
                        </div>
                        <div className="mt-1 flex items-center justify-between gap-2 text-[11px] font-mono">
                          <span className={active ? 'text-teal-700 font-bold' : 'text-slate-600'}>
                            {service.priceLabel}
                          </span>
                          <span className="text-slate-500">{service.delivery}</span>
                        </div>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Step 2: Add-ons */}
            <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-5">
              <div className="flex items-center justify-between gap-2 mb-3.5">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-md bg-slate-950 text-teal-400 font-mono text-[11px] font-bold">
                    02
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-[#0F172A]">
                    Tick tính năng mở rộng
                  </h3>
                </div>
                <span className="font-mono text-[11px] text-slate-500">
                  {calculation.activeAddons.length}/{ESTIMATOR_ADDONS.length} selected
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {ESTIMATOR_ADDONS.map((addon) => {
                  const Icon = ADDON_ICONS[addon.icon] || Check
                  const checked = selectedAddonIds.includes(addon.id)
                  return (
                    <label
                      key={addon.id}
                      className={`relative flex items-start gap-3 rounded-xl p-3.5 border cursor-pointer transition-all duration-150 ${
                        checked
                          ? 'border-teal-600 bg-teal-50/70 ring-1 ring-teal-600/30'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => onToggleAddon(addon.id)}
                        className="sr-only"
                      />
                      <span
                        className={`mt-0.5 w-4.5 h-4.5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                          checked
                            ? 'accent-gradient border-transparent text-white'
                            : 'bg-white border-slate-300'
                        }`}
                      >
                        {checked && <Check className="w-3 h-3 stroke-[3]" />}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 font-bold text-sm text-[#0F172A]">
                          <Icon className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                          <span className="leading-snug">{addon.label}</span>
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                          {addon.desc}
                        </p>
                        <div className="mt-1 font-mono text-[11px] font-semibold text-teal-700">
                          +{formatVND(addon.minAdd)}–{formatVND(addon.maxAdd)}
                        </div>
                      </div>
                    </label>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Right Summary Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-20">
            <div className="rounded-2xl bg-slate-950 text-white border border-slate-800 p-6">
              <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-slate-800">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-teal-400">
                  // ESTIMATE_SUMMARY
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-300">
                  <Clock className="w-3.5 h-3.5 text-cyan-400" />
                  {calculation.minDays}–{calculation.maxDays} ngày
                </span>
              </div>

              <div className="py-5">
                <div className="font-mono text-3xl sm:text-[32px] font-extrabold tracking-tight text-white leading-tight">
                  {formatVNDFull(calculation.minTotal)}
                </div>
                <div className="font-mono text-base font-semibold text-teal-400 mt-1">
                  → {formatVNDFull(calculation.maxTotal)}
                </div>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Khoảng giá tham khảo. Báo giá chính thức được chốt trọn gói sau khi xem mô tả
                  hoặc file mẫu.
                </p>
              </div>

              {/* Breakdown */}
              <div className="rounded-xl bg-slate-900 border border-slate-800 p-3.5 space-y-2 text-xs mb-5 font-mono">
                <div className="flex items-start justify-between gap-3">
                  <span className="text-slate-300 font-sans font-medium">
                    {selectedService.title}
                  </span>
                  <span className="text-white font-semibold shrink-0">
                    {formatVND(selectedService.minPrice)}–{formatVND(selectedService.maxPrice)}
                  </span>
                </div>

                {calculation.activeAddons.length > 0 ? (
                  calculation.activeAddons.map((addon) => (
                    <div
                      key={addon.id}
                      className="flex items-start justify-between gap-3 pt-2 border-t border-slate-800"
                    >
                      <span className="text-slate-400 font-sans flex items-center gap-1.5">
                        <Check className="w-3 h-3 text-teal-400 shrink-0" />
                        {addon.label}
                      </span>
                      <span className="text-teal-300 shrink-0">
                        +{formatVND(addon.minAdd)}–{formatVND(addon.maxAdd)}
                      </span>
                    </div>
                  ))
                ) : (
                  <div className="pt-2 border-t border-slate-800 text-slate-500 font-sans italic">
                    Chưa chọn tính năng mở rộng nào.
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() =>
                    onCopyAndOpenZalo(
                      buildSummaryMessage(),
                      'Đã copy yêu cầu & đang mở Zalo!'
                    )
                  }
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl accent-gradient accent-gradient-hover text-white font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                >
                  <Copy className="w-4 h-4" />
                  Copy yêu cầu &amp; Mở Zalo
                  <MessageCircle className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onPrefillContact({
                      serviceTitle: selectedService.title,
                      description: buildSummaryMessage(),
                    })
                  }
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 font-medium text-xs transition-colors cursor-pointer"
                >
                  Điền sẵn vào form gửi nhanh ở cuối trang
                </button>

                <button
                  type="button"
                  onClick={onOpenPayment}
                  className="w-full inline-flex items-center justify-center gap-1.5 pt-1 text-xs font-medium text-teal-400 hover:text-teal-300 transition-colors cursor-pointer"
                >
                  <QrCode className="w-3.5 h-3.5" />
                  Xem mã QR đặt cọc (MB Bank)
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
