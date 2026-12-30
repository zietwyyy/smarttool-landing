import { useState } from 'react'
import {
  Check,
  Code2,
  Copy,
  ExternalLink,
  Globe,
  MessageCircle,
  Phone,
  QrCode,
  ShieldCheck,
  Terminal,
} from 'lucide-react'
import { CONTACT_INFO, DEVELOPER_STACK } from '../data/smarttoolData'

const GitHubMark = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.25 3.33.95.1-.74.4-1.25.73-1.53-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.23 2.75.11 3.04.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.68.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
  </svg>
)

export default function DeveloperProfile({
  onCopyPhone,
  onCopyAndOpenZalo,
  onOpenPayment,
}) {
  const [imgError, setImgError] = useState(false)
  const [copiedPhone, setCopiedPhone] = useState(false)

  const handleCopy = async () => {
    await onCopyPhone(CONTACT_INFO.zaloPhone)
    setCopiedPhone(true)
    window.setTimeout(() => setCopiedPhone(false), 1800)
  }

  return (
    <section
      id="gioi-thieu"
      className="scroll-mt-24 py-14 sm:py-16 bg-white border-t border-slate-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-stretch">
          {/* Identity Card */}
          <div className="lg:col-span-5 rounded-2xl bg-slate-950 text-white border border-slate-800 p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-4 mb-5">
                {CONTACT_INFO.avatarUrl && !imgError ? (
                  <img
                    src={CONTACT_INFO.avatarUrl}
                    alt={CONTACT_INFO.owner}
                    onError={() => setImgError(true)}
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-teal-400/70 shrink-0"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-2xl accent-gradient flex items-center justify-center shrink-0 border border-teal-300/40 relative">
                    <span className="font-mono text-2xl font-extrabold tracking-tight text-white">
                      NH
                    </span>
                    <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-md bg-slate-950 border border-teal-400 flex items-center justify-center">
                      <Terminal className="w-3 h-3 text-teal-400" />
                    </span>
                  </div>
                )}

                <div className="min-w-0">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-teal-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    Người làm trực tiếp
                  </span>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-white leading-tight mt-0.5">
                    {CONTACT_INFO.owner}
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5 truncate">{CONTACT_INFO.role}</p>
                </div>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed mb-5">
                Mọi trao đổi, báo giá, lập trình và hỗ trợ kỹ thuật tại{' '}
                <strong className="text-white">{CONTACT_INFO.brandName}</strong> đều do mình trực
                tiếp thực hiện — không qua sale hay bên trung gian, giúp tối ưu chi phí và sửa
                nhanh đúng ý bạn.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-800">
              <button
                type="button"
                onClick={() =>
                  onCopyAndOpenZalo(
                    `Xin chào ${CONTACT_INFO.owner} (SmartTool)! Mình muốn trao đổi trực tiếp về nhu cầu code tool / bot / web.`,
                    'Đã copy lời chào & đang mở Zalo!'
                  )
                }
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl accent-gradient accent-gradient-hover text-white text-xs font-semibold cursor-pointer"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                Nhắn Zalo trực tiếp
              </button>

              <a
                href={CONTACT_INFO.telUrl}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-100 text-xs font-semibold transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-teal-400" />
                Gọi ngay
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-mono font-semibold transition-colors cursor-pointer"
              >
                {copiedPhone ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    Đã copy
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-teal-400" />
                    {CONTACT_INFO.zaloPhone}
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onOpenPayment}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-teal-500/40 text-teal-300 text-xs font-semibold transition-colors cursor-pointer"
              >
                <QrCode className="w-3.5 h-3.5" />
                Mã QR thanh toán
              </button>
            </div>
          </div>

          {/* Credentials, Stack & Verified Channels */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Verified Links */}
            <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-teal-700 mb-3">
                  <ShieldCheck className="w-4 h-4" />
                  // KÊNH CHÍNH CHỦ
                </div>
                <div className="space-y-2.5">
                  <a
                    href={CONTACT_INFO.zaloUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-teal-400 transition-colors group"
                  >
                    <span className="flex items-center gap-2.5 text-xs font-semibold text-slate-800">
                      <MessageCircle className="w-4 h-4 text-sky-600 shrink-0" />
                      Zalo: {CONTACT_INFO.zaloDisplay}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-teal-600 shrink-0" />
                  </a>

                  <a
                    href={CONTACT_INFO.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-teal-400 transition-colors group"
                  >
                    <span className="flex items-center gap-2.5 text-xs font-semibold text-slate-800 truncate">
                      <Globe className="w-4 h-4 text-teal-600 shrink-0" />
                      <span className="truncate">{CONTACT_INFO.facebookLabel}</span>
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-teal-600 shrink-0" />
                  </a>

                  <a
                    href={CONTACT_INFO.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-teal-400 transition-colors group"
                  >
                    <span className="flex items-center gap-2.5 text-xs font-semibold text-slate-800 truncate">
                      <GitHubMark className="w-4 h-4 text-slate-900 shrink-0" />
                      <span className="truncate">{CONTACT_INFO.githubLabel}</span>
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-teal-600 shrink-0" />
                  </a>
                </div>
              </div>
              <p className="text-[11px] text-slate-500 mt-3 leading-relaxed">
                Hãy đối chiếu đúng SĐT <strong className="text-slate-700">{CONTACT_INFO.zaloPhone}</strong>{' '}
                khi giao dịch để tránh giả mạo.
              </p>
            </div>

            {/* Tech Stack */}
            <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-teal-700 mb-3">
                  <Code2 className="w-4 h-4" />
                  // CÔNG NGHỆ SỬ DỤNG
                </div>
                <div className="flex flex-wrap gap-2">
                  {DEVELOPER_STACK.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 font-mono text-[11.5px] font-medium text-slate-700 hover:border-teal-400 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4 pt-3.5 border-t border-slate-200/80 grid grid-cols-2 gap-2.5">
                <div className="rounded-xl bg-white border border-slate-200 p-3">
                  <div className="font-mono text-sm font-extrabold text-[#0F172A]">Trực tiếp</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">Trao đổi 1-1</div>
                </div>
                <div className="rounded-xl bg-white border border-slate-200 p-3">
                  <div className="font-mono text-sm font-extrabold text-teal-700">≤ 30 phút</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">Phản hồi giờ làm</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
