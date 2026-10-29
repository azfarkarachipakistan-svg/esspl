import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { PRODUCTS, CORP } from '../data/site.js'

export const TRENDING_QUESTIONS = [
  {
    q: "What are ESSPL's core security & telematics solutions?",
    answer: "ESSPL delivers integrated physical security (Dahua CCTV & perimeter alarms), PTA-licensed fleet telematics (ESS Track), ultrasonic generator fuel theft monitoring, managed zero-CapEx CCTV rental, and NFPA fire protection—all monitored 24/7 by our Central SOC in Karachi.",
    links: [
      { title: 'Explore All Solutions', to: '/solutions' },
      { title: 'Hardware Catalog', to: '/products' },
    ],
  },
  {
    q: 'How does the generator ultrasonic fuel theft system work?',
    answer: 'Ultrasonic sensors mount externally to fuel tanks without drilling. Proprietary theft logic analyzes fuel drop velocity and genset run state, triggering immediate SOC dispatch, SMS alerts, and tamper logs to eliminate pilferage.',
    links: [
      { title: 'Generator & Fuel Telematics', to: '/solutions#fuel' },
      { title: 'Fuel Savings & ROI Calculator', to: '/#roi' },
    ],
  },
  {
    q: 'What Dahua CCTV cameras and NVR models do you specify?',
    answer: 'We deploy genuine Dahua 2MP, 4MP, and 5MP Smart IR Bullet and Vandal Dome cameras (DH-IPC-HFW series), paired with 4K compact PoE NVRs (DHI-NVR2104HS) and CCTV-optimized long-distance PoE switches.',
    links: [
      { title: 'Hardware Catalog & Specifications', to: '/products' },
      { title: 'CCTV Engineering Services', to: '/solutions#physical' },
    ],
  },
  {
    q: 'How does zero-CapEx managed CCTV rental work?',
    answer: 'Our CCTV rental program eliminates upfront capital expenses. It includes complete enterprise camera design, installation, full replacement warranty, and guaranteed 4-hour swap-out SLAs for failed hardware.',
    links: [
      { title: 'Managed CCTV Rental Plan', to: '/solutions#rental' },
      { title: 'Request Site Survey', to: '/contact' },
    ],
  },
  {
    q: 'What is included in an on-site physical security & fire audit?',
    answer: 'ESSPL engineers conduct comprehensive on-site facility surveys: identifying camera blind spots, evaluating perimeter barriers, testing alarm panels, and reviewing fire safety compliance aligned with NFPA 72 and NFPA 101 standards.',
    links: [
      { title: 'Book Free On-Site Security Survey', to: '/contact' },
      { title: 'Fire & Life Safety Solutions', to: '/solutions#fire' },
    ],
  },
  {
    q: 'How do I access the ESS Track fleet GPS portal?',
    answer: 'Fleet managers and dispatchers can log in directly at https://esstrack.esspl.com.pk/login or via the ESS Track Client Portal page to view live GPS tracking, vehicle trip replays, ignition telemetry, and geofence alerts.',
    links: [
      { title: 'Open ESS Track Portal (esstrack.esspl.com.pk)', to: '/portal' },
      { title: 'Fleet Telematics Overview', to: '/solutions#fleet' },
    ],
  },
]

// Search database covering all offerings
const SEARCHABLE_ITEMS = [
  {
    type: 'Solution',
    title: 'Fleet Telematics & GPS Tracking (ESS Track)',
    desc: 'PTA-licensed vehicle tracking, tamper logic, geofencing, speed limits, and 24/7 recovery ops',
    to: '/solutions#fleet',
    keywords: 'gps tracking fleet telematics truck car bike tracker pta license stolen recovery speed',
  },
  {
    type: 'Solution',
    title: 'Generator & Fuel Telematics',
    desc: 'Ultrasonic fuel sensing, theft detection algorithms, and genset telemetry',
    to: '/solutions#fuel',
    keywords: 'fuel theft generator genset ultrasonic tank diesel sensor telemetry liter drain refill',
  },
  {
    type: 'Solution',
    title: 'Integrated Physical Security & CCTV Engineering',
    desc: 'Dahua IP camera surveillance, perimeter alarms, and electronic guard patrol verification',
    to: '/solutions#physical',
    keywords: 'cctv cameras surveillance dahua security guard screening gate alarm perimeter ip analog',
  },
  {
    type: 'Solution',
    title: 'Managed CCTV Rental (Zero CapEx)',
    desc: 'Zero-CapEx hardware leasing with full replacement warranty and rapid swap-out SLA',
    to: '/solutions#rental',
    keywords: 'rental lease cctv camera hardware replacement warranty opex capex swapout',
  },
  {
    type: 'Solution',
    title: 'Fire Protection & Life Safety',
    desc: 'NFPA-compliant fire alarm panels, clean-agent suppression, and certified cylinder refilling',
    to: '/solutions#fire',
    keywords: 'fire safety alarm smoke detector suppression extinguisher refill nfpa audit hazard',
  },
  {
    type: 'Solution',
    title: 'Multi-Biometric Access Control & Attendance',
    desc: 'ZKTeco facial recognition, fingerprint verification, and RFID automated attendance',
    to: '/solutions#physical',
    keywords: 'zkteco uface face recognition biometric attendance rfid access control gate',
  },
  {
    type: 'Solution',
    title: 'Walk-Through Metal Detectors & Screening Gates',
    desc: 'Multi-zone security detection arches (ESF-500) and handheld security wands',
    to: '/solutions#physical',
    keywords: 'walk through gate metal detector scanner esf 500 dfmd wand handheld arch screening',
  },
  {
    type: 'Solution',
    title: 'Managed Outsourced IT & Infrastructure AMC',
    desc: '24/7 NOC monitoring, server maintenance, helpdesk SLAs, and on-site engineer dispatch in Karachi & Lahore',
    to: '/it-consultancy#managed-it',
    keywords: 'managed it outsourced helpdesk amc server network infrastructure technician desktop support',
  },
  {
    type: 'Solution',
    title: 'Custom Software House & Web Portals',
    desc: 'Tailored B2B client extranets, workflow automation, and custom API gateways for telematics and surveillance',
    to: '/it-consultancy#software-house',
    keywords: 'software house custom development web portal api mobile app react python node system integration',
  },
  {
    type: 'Solution',
    title: 'Enterprise ERP Implementation & Modules',
    desc: 'Warehouse inventory tracking, procurement reconciliation, biometric payroll, and supply chain ERP solutions',
    to: '/it-consultancy#erp',
    keywords: 'erp enterprise resource planning inventory supply chain warehouse procurement payroll tracking',
  },
  {
    type: 'Solution',
    title: 'Cloud Infrastructure & Database Architecture',
    desc: 'Virtualization, PostgreSQL / SQL Server DBA, automated disaster recovery runbooks, and hybrid cloud hosting',
    to: '/it-consultancy#cloud-db',
    keywords: 'cloud hosting server virtualization vmware postgresql sql database backup disaster recovery',
  },
  ...PRODUCTS.map(p => ({
    type: 'Hardware',
    title: `${p.brand} ${p.model} — ${p.name}`,
    desc: `${p.catLabel} · ${p.specs.slice(0, 2).join(' · ')}`,
    to: '/products',
    keywords: `${p.brand} ${p.model} ${p.name} ${p.cat} ${p.catLabel} ${p.specs.join(' ')} hardware camera nvr switch`,
  })),
  {
    type: 'Tool',
    title: 'Fuel Savings & Security ROI Calculator',
    desc: 'Estimate monthly diesel savings, fuel theft prevention, and telemetry ROI',
    to: '/#roi',
    keywords: 'roi calculator savings fuel genset generator fleet cost model diesel',
  },
  {
    type: 'Portal',
    title: 'ESS Track · Fleet & Asset Portal Login',
    desc: 'Live tracking console, vehicle trip replays, and automated fleet reports',
    to: '/portal',
    keywords: 'portal login gps app tracking web command dispatch software console',
  },
  {
    type: 'Service',
    title: 'Request Free On-Site Security Survey',
    desc: 'Comprehensive facility audit, camera field of view review, and fire safety check',
    to: '/contact',
    keywords: 'audit survey inspection quote inquiry contact site visit free engineering',
  },
  {
    type: 'Helpline',
    title: '24/7 Karachi SOC Emergency Dispatch Helpline',
    desc: 'Round-the-clock emergency escalation, vehicle immobilization, and incident response',
    to: '/contact',
    keywords: 'helpline emergency phone dispatch recovery contact 24/7 call soc karachi',
  },
]

export default function SamsaraSearchModal({ open, onClose }) {
  const [query, setQuery] = useState('')
  const [selectedPreset, setSelectedPreset] = useState(null)
  const inputRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (open) {
      setQuery('')
      setSelectedPreset(null)
      setTimeout(() => inputRef.current?.focus(), 80)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!open) return
      if (e.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, onClose])

  if (!open) return null

  const cleanQ = query.trim().toLowerCase()
  const matchingResults = cleanQ === ''
    ? []
    : SEARCHABLE_ITEMS.filter(i =>
        i.title.toLowerCase().includes(cleanQ) ||
        i.desc.toLowerCase().includes(cleanQ) ||
        i.keywords.toLowerCase().includes(cleanQ)
      )

  const handleSelectPreset = (preset) => {
    setSelectedPreset(preset)
    setQuery(preset.q)
    inputRef.current?.focus()
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (matchingResults.length > 0) {
      navigate(matchingResults[0].to)
      onClose()
    }
  }

  return (
    <div
      className="fixed inset-0 z-[10000] flex min-h-screen w-full items-center justify-center overflow-y-auto bg-black/92 backdrop-blur-[18px] p-4 sm:p-8 animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
    >
      {/* Samsara-style Top-Right Close Button */}
      <button
        type="button"
        onClick={onClose}
        className="absolute right-6 top-6 sm:right-10 sm:top-10 z-50 text-white/80 hover:text-white transition-opacity p-2 cursor-pointer rounded-full hover:bg-white/10"
        aria-label="Close search"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>

      {/* Main Container */}
      <div className="relative flex w-full max-w-[860px] flex-col items-center justify-center py-10 my-auto">
        {/* Title */}
        <h2 className="font-display font-medium text-white text-center tracking-tight text-[28px] sm:text-[38px] md:text-[44px] mb-8 leading-tight">
          Ask any question about ESSPL
        </h2>

        {/* Samsara Rounded Search Input Box */}
        <form
          onSubmit={handleSubmit}
          className="relative w-full max-w-[720px] rounded-[16px] bg-white p-2 sm:p-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex items-center gap-3 border border-white/20"
        >
          <div className="pl-3 text-slate-400 shrink-0">
            <svg width="22" height="22" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M10.9287 0C16.9643 0.000118544 21.8574 4.89314 21.8574 10.9287C21.8574 13.5864 20.9074 16.0216 19.3301 17.916L24.0469 22.6328L22.6328 24.0469L17.916 19.3301C16.0216 20.9074 13.5864 21.8574 10.9287 21.8574C4.89314 21.8574 0.000118541 16.9643 0 10.9287C0 4.89307 4.89307 0 10.9287 0ZM10.9287 2C5.99764 2 2 5.99764 2 10.9287C2.00012 15.8597 5.99771 19.8574 10.9287 19.8574C15.8596 19.8573 19.8573 15.8596 19.8574 10.9287C19.8574 5.99771 15.8597 2.00012 10.9287 2Z" fill="currentColor" />
            </svg>
          </div>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setSelectedPreset(null)
            }}
            placeholder="Search or ask about ESSPL..."
            className="w-full bg-transparent text-[16px] sm:text-[17px] text-slate-900 placeholder:text-slate-400 font-sans outline-none py-1.5"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('')
                setSelectedPreset(null)
                inputRef.current?.focus()
              }}
              className="text-slate-400 hover:text-slate-600 p-1.5 rounded transition-colors cursor-pointer text-xs shrink-0"
              aria-label="Clear query"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          )}
          <button
            type="submit"
            className="w-10 h-10 rounded-full bg-electric hover:bg-electric-dark text-white flex items-center justify-center shrink-0 transition-all cursor-pointer shadow-md"
            aria-label="Submit search"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>
        </form>

        {/* Selected Preset Q&A Answer View (Samsara Style) */}
        {selectedPreset && (
          <div className="w-full max-w-[720px] mt-6 bg-white/[0.08] border border-white/15 rounded-2xl p-6 text-white backdrop-blur-md animate-in fade-in slide-in-from-top-2 duration-200">
            <h3 className="font-display font-semibold text-[17px] text-white mb-2.5">
              {selectedPreset.q}
            </h3>
            <p className="text-[14.5px] text-slate-200 leading-relaxed mb-5">
              {selectedPreset.answer}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-white/10">
              {selectedPreset.links.map((link) => (
                <Link
                  key={link.title}
                  to={link.to}
                  onClick={onClose}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[13px] font-medium transition-colors border border-white/15"
                >
                  <span>{link.title}</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Live Matching Results (when user types) */}
        {!selectedPreset && cleanQ !== '' && (
          <div className="w-full max-w-[720px] mt-6 bg-white/[0.07] border border-white/15 rounded-2xl p-4 sm:p-5 text-white backdrop-blur-md max-h-[50vh] overflow-y-auto space-y-2">
            {matchingResults.length === 0 ? (
              <div className="py-8 text-center text-slate-300">
                <p className="text-[15px] font-medium mb-1">No direct match for &ldquo;{query}&rdquo;</p>
                <p className="text-[13px] text-slate-400">Try searching for &ldquo;CCTV&rdquo;, &ldquo;Fuel&rdquo;, &ldquo;GPS&rdquo;, &ldquo;Dahua&rdquo;, or &ldquo;Audit&rdquo;.</p>
              </div>
            ) : (
              matchingResults.map((item) => (
                <Link
                  key={item.title + item.to}
                  to={item.to}
                  onClick={onClose}
                  className="flex items-center justify-between gap-4 p-3.5 rounded-xl hover:bg-white/10 transition-colors group border border-transparent hover:border-white/10"
                >
                  <div className="min-w-0">
                    <span className="block font-medium text-[15px] text-white group-hover:text-[#38BDF8] transition-colors leading-snug">
                      {item.title}
                    </span>
                    <span className="block text-[12.5px] text-slate-300 line-clamp-1 mt-0.5">
                      {item.desc}
                    </span>
                  </div>
                  <span className="shrink-0 text-slate-400 group-hover:text-white transition-colors">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </span>
                </Link>
              ))
            )}
          </div>
        )}

        {/* Samsara Guided Option Buttons / Trending Questions */}
        <div className="w-full max-w-[760px] mt-10">
          <div className="text-[12px] font-semibold uppercase tracking-[0.14em] text-slate-400 mb-4 text-center">
            Trending Questions
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {TRENDING_QUESTIONS.map((item) => (
              <button
                key={item.q}
                type="button"
                onClick={() => handleSelectPreset(item)}
                className={`rounded-full border border-white/20 bg-white/5 hover:bg-white/15 hover:border-white/40 px-5 py-2.5 text-white text-[13.5px] font-medium transition-all cursor-pointer backdrop-blur-sm text-left ${
                  selectedPreset?.q === item.q ? 'bg-white/25 border-white text-white shadow-sm' : ''
                }`}
              >
                {item.q}
              </button>
            ))}
          </div>
        </div>

        {/* Samsara-style Footer Note */}
        <p className="text-[11.5px] text-slate-400 text-center mt-12 max-w-md">
          ESSPL Enterprise Operations Index · Verified Systems &amp; Hardware Specifications · Karachi SOC
        </p>
      </div>
    </div>
  )
}
