import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { PRODUCTS } from '../data/site.js'

export const SEARCH_INDEX = [
  // Solutions
  {
    category: 'Solutions & Engineering',
    title: 'Fleet Telematics & GPS Tracking (ESS Track)',
    desc: 'PTA-licensed vehicle tracking, tamper logic, geofencing, and 24/7 recovery operations',
    to: '/solutions#fleet',
    keywords: 'gps tracking fleet telematics truck car bike tracker pta license stolen recovery speed',
  },
  {
    category: 'Solutions & Engineering',
    title: 'Generator & Fuel Telematics',
    desc: 'Ultrasonic fuel sensing, theft detection algorithms, and genset health telemetry',
    to: '/solutions#fuel',
    keywords: 'fuel theft generator genset ultrasonic tank diesel sensor telemetry liter drain refill',
  },
  {
    category: 'Solutions & Engineering',
    title: 'Integrated Physical Security & CCTV Engineering',
    desc: 'Dahua IP camera surveillance, perimeter alarms, and electronic guard patrol verification',
    to: '/solutions#physical',
    keywords: 'cctv cameras surveillance dahua security guard screening gate alarm perimeter ip analog',
  },
  {
    category: 'Solutions & Engineering',
    title: 'Managed CCTV Rental',
    desc: 'Zero-CapEx hardware leasing with full replacement warranty and rapid swap SLA',
    to: '/solutions#rental',
    keywords: 'rental lease cctv camera hardware replacement warranty opex capex swapout',
  },
  {
    category: 'Solutions & Engineering',
    title: 'Fire Protection & Life Safety',
    desc: 'NFPA-compliant fire alarm panels, clean-agent suppression, and certified cylinder refilling',
    to: '/solutions#fire',
    keywords: 'fire safety alarm smoke detector suppression extinguisher refill nfpa audit hazard',
  },
  {
    category: 'Solutions & Engineering',
    title: 'Multi-Biometric Access Control & Attendance',
    desc: 'ZKTeco facial recognition, fingerprint verification, and RFID automated time tracking',
    to: '/solutions#physical',
    keywords: 'zkteco uface face recognition biometric attendance rfid access control gate',
  },
  {
    category: 'Solutions & Engineering',
    title: 'Walk-Through Metal Detectors & Screening Gates',
    desc: 'Multi-zone security detection arches and handheld scanners for facility access control',
    to: '/solutions#physical',
    keywords: 'walk through gate metal detector scanner esf 500 dfmd wand handheld arch screening',
  },

  // Hardware
  ...PRODUCTS.map(p => ({
    category: 'Hardware Catalog',
    title: `${p.brand} ${p.model} — ${p.name}`,
    desc: `${p.catLabel} · ${p.specs.slice(0, 2).join(' · ')}`,
    to: '/products',
    keywords: `${p.brand} ${p.model} ${p.name} ${p.cat} ${p.catLabel} ${p.specs.join(' ')} hardware camera nvr switch`,
  })),

  // Resources & Tools
  {
    category: 'Client Resources',
    title: 'ESS Track · Fleet & Asset Portal Login',
    desc: 'Live vehicle tracking console, trip replay, and automated fleet reports',
    to: '/portal',
    keywords: 'portal login gps app tracking web command dispatch software console',
  },
  {
    category: 'Client Resources',
    title: 'Request On-Site Security Survey',
    desc: 'Comprehensive facility audit, camera angle survey, and fire hazard review',
    to: '/contact',
    keywords: 'audit survey inspection quote inquiry contact site visit free',
  },
  {
    category: 'Client Resources',
    title: 'Fuel Savings & Security ROI Calculator',
    desc: 'Estimate monthly diesel savings, fuel theft prevention, and telemetry ROI',
    to: '/#roi',
    keywords: 'roi calculator savings fuel genset generator fleet cost model',
  },
  {
    category: 'Client Resources',
    title: '24/7 Karachi SOC Emergency Dispatch Helpline',
    desc: 'Round-the-clock emergency escalation, vehicle immobilization, and incident response',
    to: '/contact',
    keywords: 'helpline emergency phone dispatch recovery contact 24/7 call soc karachi',
  },
]

const POPULAR_SEARCHES = [
  'Fleet GPS Tracking',
  'Dahua IP Cameras',
  'Fuel Telematics',
  '4K PoE NVR',
  'ZKTeco Biometrics',
  'Fire Safety Audit',
]

export default function HeaderSearch({ open, onClose }) {
  const [query, setQuery] = useState('')
  const [activeIdx, setActiveIdx] = useState(0)
  const inputRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (open) {
      setQuery('')
      setActiveIdx(0)
      setTimeout(() => inputRef.current?.focus(), 40)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const cleanQ = query.trim().toLowerCase()
  const results = cleanQ === ''
    ? []
    : SEARCH_INDEX.filter(item => {
        return (
          item.title.toLowerCase().includes(cleanQ) ||
          item.desc.toLowerCase().includes(cleanQ) ||
          item.keywords.toLowerCase().includes(cleanQ) ||
          item.category.toLowerCase().includes(cleanQ)
        )
      })

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      onClose()
    } else if (e.key === 'ArrowDown' && results.length > 0) {
      e.preventDefault()
      setActiveIdx(prev => (prev + 1) % results.length)
    } else if (e.key === 'ArrowUp' && results.length > 0) {
      e.preventDefault()
      setActiveIdx(prev => (prev - 1 + results.length) % results.length)
    } else if (e.key === 'Enter') {
      if (results[activeIdx]) {
        navigate(results[activeIdx].to)
        onClose()
      } else if (cleanQ !== '') {
        navigate('/products')
        onClose()
      }
    }
  }

  if (!open) return null

  const solResults = results.filter(r => r.category === 'Solutions & Engineering')
  const hwResults = results.filter(r => r.category === 'Hardware Catalog')
  const resResults = results.filter(r => r.category === 'Client Resources')

  return (
    <>
      {/* 1. Header Search Bar */}
      <div
        className="absolute inset-0 bg-white z-[60] flex items-center px-6 border-b border-slate-200"
        onKeyDown={handleKeyDown}
      >
        <div className="max-w-[1280px] w-full mx-auto flex items-center gap-4">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-slate-400 shrink-0">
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
            placeholder="Search products, solutions, or specifications..."
            className="w-full bg-transparent text-[17px] text-slate-900 placeholder:text-slate-400 font-sans outline-none py-2"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('')
                inputRef.current?.focus()
              }}
              className="text-slate-400 hover:text-slate-600 p-1.5 rounded transition-colors cursor-pointer"
              aria-label="Clear query"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="text-[13px] font-medium text-slate-500 hover:text-slate-900 px-2 py-1 rounded transition-colors shrink-0 cursor-pointer"
            aria-label="Close search"
          >
            Cancel
          </button>
        </div>
      </div>

      {/* 2. Backdrop Overlay */}
      <div
        className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs z-40 transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* 3. Attached Dropdown Panel */}
      <div
        className="absolute top-full left-0 right-0 bg-white border-b border-slate-200 shadow-xl z-50 max-h-[calc(100vh-100px)] overflow-y-auto"
        onKeyDown={handleKeyDown}
      >
        <div className="max-w-[1280px] mx-auto px-6 py-8">
          {cleanQ === '' ? (
            /* Standard Directory View (Empty Query) */
            <div>
              {/* Common Search Links */}
              <div className="pb-6 mb-7 border-b border-slate-100 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px]">
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                  Quick Links
                </span>
                {POPULAR_SEARCHES.map(item => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setQuery(item)
                      inputRef.current?.focus()
                    }}
                    className="text-slate-600 hover:text-blue-600 transition-colors cursor-pointer"
                  >
                    {item}
                  </button>
                ))}
              </div>

              {/* 3-Column Standard Corporate Directory */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                {/* Column 1: Solutions */}
                <div>
                  <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400 mb-4">
                    Solutions &amp; Services
                  </h4>
                  <ul className="space-y-3">
                    {SEARCH_INDEX.filter(i => i.category === 'Solutions & Engineering').slice(0, 4).map(item => (
                      <li key={item.title}>
                        <Link
                          to={item.to}
                          onClick={onClose}
                          className="group block"
                        >
                          <span className="block text-[14px] font-medium text-slate-900 group-hover:text-blue-600 transition-colors leading-snug">
                            {item.title}
                          </span>
                          <span className="block text-[12.5px] text-slate-500 font-normal leading-normal mt-0.5 line-clamp-1">
                            {item.desc}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Column 2: Hardware */}
                <div>
                  <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400 mb-4">
                    Hardware Catalog
                  </h4>
                  <ul className="space-y-3">
                    {SEARCH_INDEX.filter(i => i.category === 'Hardware Catalog').slice(0, 4).map(item => (
                      <li key={item.title}>
                        <Link
                          to={item.to}
                          onClick={onClose}
                          className="group block"
                        >
                          <span className="block text-[14px] font-medium text-slate-900 group-hover:text-blue-600 transition-colors leading-snug">
                            {item.title}
                          </span>
                          <span className="block text-[12.5px] text-slate-500 font-normal leading-normal mt-0.5 line-clamp-1">
                            {item.desc}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Column 3: Resources */}
                <div>
                  <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400 mb-4">
                    Client Resources
                  </h4>
                  <ul className="space-y-3">
                    {SEARCH_INDEX.filter(i => i.category === 'Client Resources').map(item => (
                      <li key={item.title}>
                        <Link
                          to={item.to}
                          onClick={onClose}
                          className="group block"
                        >
                          <span className="block text-[14px] font-medium text-slate-900 group-hover:text-blue-600 transition-colors leading-snug">
                            {item.title}
                          </span>
                          <span className="block text-[12.5px] text-slate-500 font-normal leading-normal mt-0.5 line-clamp-1">
                            {item.desc}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ) : results.length === 0 ? (
            /* Zero Results View */
            <div className="py-12 text-center">
              <p className="text-[15px] font-medium text-slate-800 mb-1">
                No matching results for &ldquo;{query}&rdquo;
              </p>
              <p className="text-[13px] text-slate-500 max-w-sm mx-auto mb-6">
                Try searching for common terms such as &ldquo;camera&rdquo;, &ldquo;fuel&rdquo;, &ldquo;telematics&rdquo;, or &ldquo;Dahua&rdquo;.
              </p>
              <div className="flex items-center justify-center gap-4 text-[13px] font-medium">
                <Link
                  to="/solutions"
                  onClick={onClose}
                  className="text-blue-600 hover:text-blue-700"
                >
                  View Solutions &rarr;
                </Link>
                <span className="text-slate-300">·</span>
                <Link
                  to="/products"
                  onClick={onClose}
                  className="text-blue-600 hover:text-blue-700"
                >
                  Hardware Catalog &rarr;
                </Link>
              </div>
            </div>
          ) : (
            /* Grouped Filtered Results (Clean Corporate Layout) */
            <div className="space-y-8">
              {/* Solutions Results */}
              {solResults.length > 0 && (
                <div>
                  <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400 pb-2 mb-2 border-b border-slate-100">
                    Solutions &amp; Engineering ({solResults.length})
                  </h4>
                  <div className="divide-y divide-slate-100">
                    {solResults.map(item => {
                      const idx = results.indexOf(item)
                      const isSelected = idx === activeIdx
                      return (
                        <Link
                          key={item.title}
                          to={item.to}
                          onClick={onClose}
                          onMouseEnter={() => setActiveIdx(idx)}
                          className={`group flex items-center justify-between py-3 px-3 rounded-lg transition-colors ${
                            isSelected ? 'bg-slate-50 text-slate-900' : 'hover:bg-slate-50/80 text-slate-700'
                          }`}
                        >
                          <div className="min-w-0 pr-4">
                            <span className="block text-[14.5px] font-medium text-slate-900 group-hover:text-blue-600 transition-colors leading-snug">
                              {item.title}
                            </span>
                            <span className="block text-[12.5px] text-slate-500 font-normal leading-normal mt-0.5 line-clamp-1">
                              {item.desc}
                            </span>
                          </div>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-slate-300 group-hover:text-slate-600 group-hover:translate-x-0.5 transition-all shrink-0">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </Link>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* Hardware Results */}
              {hwResults.length > 0 && (
                <div>
                  <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400 pb-2 mb-2 border-b border-slate-100">
                    Hardware &amp; Equipment ({hwResults.length})
                  </h4>
                  <div className="divide-y divide-slate-100">
                    {hwResults.map(item => {
                      const idx = results.indexOf(item)
                      const isSelected = idx === activeIdx
                      return (
                        <Link
                          key={item.title}
                          to={item.to}
                          onClick={onClose}
                          onMouseEnter={() => setActiveIdx(idx)}
                          className={`group flex items-center justify-between py-3 px-3 rounded-lg transition-colors ${
                            isSelected ? 'bg-slate-50 text-slate-900' : 'hover:bg-slate-50/80 text-slate-700'
                          }`}
                        >
                          <div className="min-w-0 pr-4">
                            <span className="block text-[14.5px] font-medium text-slate-900 group-hover:text-blue-600 transition-colors leading-snug font-mono text-[13.5px]">
                              {item.title}
                            </span>
                            <span className="block text-[12.5px] text-slate-500 font-normal leading-normal mt-0.5 line-clamp-1">
                              {item.desc}
                            </span>
                          </div>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-slate-300 group-hover:text-slate-600 group-hover:translate-x-0.5 transition-all shrink-0">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </Link>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* Resources Results */}
              {resResults.length > 0 && (
                <div>
                  <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400 pb-2 mb-2 border-b border-slate-100">
                    Client Resources ({resResults.length})
                  </h4>
                  <div className="divide-y divide-slate-100">
                    {resResults.map(item => {
                      const idx = results.indexOf(item)
                      const isSelected = idx === activeIdx
                      return (
                        <Link
                          key={item.title}
                          to={item.to}
                          onClick={onClose}
                          onMouseEnter={() => setActiveIdx(idx)}
                          className={`group flex items-center justify-between py-3 px-3 rounded-lg transition-colors ${
                            isSelected ? 'bg-slate-50 text-slate-900' : 'hover:bg-slate-50/80 text-slate-700'
                          }`}
                        >
                          <div className="min-w-0 pr-4">
                            <span className="block text-[14.5px] font-medium text-slate-900 group-hover:text-blue-600 transition-colors leading-snug">
                              {item.title}
                            </span>
                            <span className="block text-[12.5px] text-slate-500 font-normal leading-normal mt-0.5 line-clamp-1">
                              {item.desc}
                            </span>
                          </div>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-slate-300 group-hover:text-slate-600 group-hover:translate-x-0.5 transition-all shrink-0">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </Link>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  )
}
