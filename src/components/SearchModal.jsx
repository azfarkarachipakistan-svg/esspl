import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { PRODUCTS, NAV } from '../data/site.js'

// Flat searchable dataset built from solutions, products, and key company tools
const SEARCH_DATABASE = [
  // Key actions & tools
  {
    type: 'Action',
    title: 'Request Security Audit',
    desc: 'Free on-site security, CCTV, and fire hazard survey across Pakistan',
    to: '/contact',
    badge: 'Form',
    keywords: 'audit survey inspection quote inquiry contact site visit free',
  },
  {
    type: 'Tool',
    title: 'Fuel Savings & Security ROI Calculator',
    desc: 'Estimate monthly diesel savings and risk reduction metrics',
    to: '/#roi',
    badge: 'Interactive',
    keywords: 'roi calculator savings fuel genset generator fleet cost model',
  },
  {
    type: 'Portal',
    title: 'ESS Track · Fleet & Asset Portal Login',
    desc: 'Live GPS command, trip replay, and geofence dashboard',
    to: '/portal',
    badge: 'Login',
    keywords: 'portal login gps app tracking web command dispatch software',
  },

  // Solutions & Engineering Services
  {
    type: 'Solution',
    title: 'Fleet Telematics & GPS Tracking (ESS Track)',
    desc: 'PTA-licensed live vehicle tracking, tamper logic, geofencing, and 24/7 recovery ops',
    to: '/solutions#fleet',
    badge: 'PTA Licensed',
    keywords: 'gps tracking fleet telematics truck car bike tracker pta license stolen recovery speed',
  },
  {
    type: 'Solution',
    title: 'Generator & Fuel Telematics',
    desc: 'Ultrasonic tank sensing, fuel theft detection algorithms, and genset health telemetry',
    to: '/solutions#fuel',
    badge: 'Theft Logic',
    keywords: 'fuel theft generator genset ultrasonic tank diesel sensor telemetry liter drain refill',
  },
  {
    type: 'Solution',
    title: 'Integrated Physical Security & CCTV Engineering',
    desc: 'Dahua IP camera surveillance, perimeter alarms, walk-through metal detectors, and patrol proof',
    to: '/solutions#physical',
    badge: 'Surveillance',
    keywords: 'cctv cameras surveillance dahua security guard screening gate alarm perimeter ip analog',
  },
  {
    type: 'Solution',
    title: 'Managed CCTV Rental',
    desc: 'Zero-CapEx hardware leasing with 100% replacement warranty and rapid swap SLA',
    to: '/solutions#rental',
    badge: 'Zero CapEx',
    keywords: 'rental lease cctv camera hardware replacement warranty opx capex swapout',
  },
  {
    type: 'Solution',
    title: 'Fire Protection & Life Safety',
    desc: 'NFPA-aligned fire alarm panels, suppression, cylinder supply, and certified refilling',
    to: '/solutions#fire',
    badge: 'NFPA 72',
    keywords: 'fire safety alarm smoke detector suppression extinguisher refill nfpa audit hazard',
  },
  {
    type: 'Solution',
    title: 'Multi-Biometric Access Control & Attendance',
    desc: 'ZKTeco uFace302 facial recognition, fingerprint, and RFID automated time attendance',
    to: '/solutions#physical',
    badge: 'Access',
    keywords: 'zkteco uface face recognition biometric attendance rfid access control gate',
  },

  // Hardware Products
  ...PRODUCTS.map(p => ({
    type: 'Product',
    title: `${p.brand} ${p.model} — ${p.name}`,
    desc: `${p.catLabel} · ${p.specs.slice(0, 2).join(' · ')}`,
    to: '/products',
    badge: p.brand,
    keywords: `${p.brand} ${p.model} ${p.name} ${p.cat} ${p.catLabel} ${p.specs.join(' ')} hardware camera nvr switch`,
  })),

  // Company Pages
  {
    type: 'Page',
    title: 'About ESSPL & 24/7 Karachi SOC',
    desc: '10+ years engineering mission-critical security and telematics across Pakistan',
    to: '/about',
    badge: 'Company',
    keywords: 'about company history leadership karachi soc command team pta secp',
  },
  {
    type: 'Page',
    title: 'Complete Hardware Catalog',
    desc: 'Explore genuine Dahua, ZKTeco, and perimeter screening hardware with specs',
    to: '/products',
    badge: 'Catalog',
    keywords: 'products hardware catalog models dahua zkteco specs cameras nvr',
  },
  {
    type: 'Page',
    title: 'Direct Contact & 24/7 Dispatch Helplines',
    desc: 'Karachi HQ phone numbers, emergency dispatch lines, and office address',
    to: '/contact',
    badge: 'Contact',
    keywords: 'contact phone email address location helpline dispatch karachi head office pechs',
  },
]

export default function SearchModal({ open, onClose }) {
  const [query, setQuery] = useState('')
  const [activeIdx, setActiveIdx] = useState(0)
  const inputRef = useRef(null)
  const navigate = useNavigate()

  // Focus input when modal opens
  useEffect(() => {
    if (open) {
      setQuery('')
      setActiveIdx(0)
      setTimeout(() => inputRef.current?.focus(), 50)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  // Filter items based on query
  const results = query.trim() === ''
    ? SEARCH_DATABASE.slice(0, 6) // default suggestions
    : SEARCH_DATABASE.filter(item => {
        const q = query.toLowerCase()
        return (
          item.title.toLowerCase().includes(q) ||
          item.desc.toLowerCase().includes(q) ||
          item.keywords.toLowerCase().includes(q)
        )
      }).slice(0, 8)

  // Keyboard navigation
  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      onClose()
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIdx(prev => (prev + 1) % Math.max(1, results.length))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIdx(prev => (prev - 1 + results.length) % Math.max(1, results.length))
    } else if (e.key === 'Enter') {
      if (results[activeIdx]) {
        navigate(results[activeIdx].to)
        onClose()
      }
    }
  }

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center pt-20 sm:pt-28 px-4"
      role="dialog"
      aria-modal="true"
      onKeyDown={handleKeyDown}
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#0B192C]/75 backdrop-blur-md transition-opacity animate-in fade-in duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Search Palette Container */}
      <div className="relative w-full max-w-[640px] bg-white rounded-2xl shadow-[0_25px_70px_-15px_rgba(15,23,42,0.35),0_0_0_1px_rgba(15,23,42,0.08)] overflow-hidden flex flex-col max-h-[82vh] transition-all">
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-slate-100 gap-3 bg-slate-50/60">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-slate-400 shrink-0">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setActiveIdx(0)
            }}
            placeholder="Search solutions, Dahua hardware, telematics, NFPA code..."
            className="w-full bg-transparent text-slate-900 placeholder-slate-400 text-[15px] font-medium outline-none focus:outline-none"
          />
          {query && (
            <button
              onClick={() => {
                setQuery('')
                inputRef.current?.focus()
              }}
              className="text-slate-400 hover:text-slate-600 p-1 rounded-md text-xs"
              aria-label="Clear query"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          )}
          <kbd className="hidden sm:inline-flex items-center text-[11px] font-mono font-semibold text-slate-400 bg-white border border-slate-200 px-2 py-0.5 rounded shadow-2xs">
            ESC
          </kbd>
        </div>

        {/* Results List */}
        <div className="overflow-y-auto p-2 divide-y divide-slate-100/60">
          <div className="px-3 py-1.5 text-[11px] font-bold tracking-[0.1em] uppercase text-slate-400 flex items-center justify-between">
            <span>{query.trim() === '' ? 'Recommended shortcuts' : `${results.length} results found`}</span>
            {query.trim() === '' && <span className="text-[10.5px] font-medium text-slate-400">Type anything to filter</span>}
          </div>

          {results.length === 0 ? (
            <div className="py-12 text-center text-slate-400">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-10 h-10 mx-auto text-slate-300 mb-3">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
                <path d="M8 11h6" />
              </svg>
              <p className="text-[14.5px] font-semibold text-slate-700">No matching hardware or solutions found</p>
              <p className="text-[12.5px] text-slate-400 mt-1 max-w-[320px] mx-auto">Try searching for "GPS", "Dahua", "Fuel", "Audit", or "Camera".</p>
            </div>
          ) : (
            <div className="pt-1 space-y-1">
              {results.map((item, idx) => {
                const isActive = idx === activeIdx
                return (
                  <Link
                    key={item.title + item.to}
                    to={item.to}
                    onClick={onClose}
                    onMouseEnter={() => setActiveIdx(idx)}
                    className={`flex items-start justify-between gap-3 p-3 rounded-xl transition-all ${
                      isActive ? 'bg-sky-50/80 text-slate-900 shadow-2xs' : 'hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <span className={`w-8 h-8 rounded-lg shrink-0 flex items-center justify-center mt-0.5 text-xs font-bold ${
                        item.type === 'Product' ? 'bg-slate-100 text-slate-600' :
                        item.type === 'Solution' ? 'bg-sky-100 text-electric' :
                        item.type === 'Action' ? 'bg-amber-100 text-amber-700' :
                        'bg-emerald-100 text-emerald-700'
                      }`}>
                        {item.type === 'Product' ? (
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><rect width="20" height="14" x="2" y="5" rx="2" /><line x1="2" x2="22" y1="10" y2="10" /></svg>
                        ) : item.type === 'Solution' ? (
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><path d="M12 22s8-3.6 8-10V5l-8-3-8 3v7c0 6.4 8 10 8 10Z" /></svg>
                        ) : (
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>
                        )}
                      </span>
                      <div className="min-w-0">
                        <div className="font-display font-bold text-[14px] text-slate-900 leading-snug truncate">
                          {item.title}
                        </div>
                        <div className="text-[12px] text-slate-500 font-normal line-clamp-1 mt-0.5">
                          {item.desc}
                        </div>
                      </div>
                    </div>
                    <span className="shrink-0 text-[10.5px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200/60 mt-1">
                      {item.badge}
                    </span>
                  </Link>
                )
              })}
            </div>
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[11.5px] text-slate-400">
          <div className="flex items-center gap-3">
            <span><kbd className="font-mono bg-white border border-slate-200 px-1.5 py-0.5 rounded shadow-2xs">↑</kbd> <kbd className="font-mono bg-white border border-slate-200 px-1.5 py-0.5 rounded shadow-2xs">↓</kbd> to navigate</span>
            <span><kbd className="font-mono bg-white border border-slate-200 px-1.5 py-0.5 rounded shadow-2xs">↵</kbd> to select</span>
          </div>
          <span>Karachi NOC · 24/7 Knowledge Index</span>
        </div>
      </div>
    </div>
  )
}
