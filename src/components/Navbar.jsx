import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import gsap from 'gsap'
import { CORP } from '../data/site.js'
import SamsaraSearchModal from './SamsaraSearchModal.jsx'
import { useCMS } from '../context/CMSContext.jsx'

/* ---------- Authentic Samsara Orange Arrow ---------- */
function SamsaraArrow({ className = '' }) {
  return (
    <svg
      width="13"
      height="12"
      viewBox="0 0 13 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`transition-all shrink-0 ${className}`}
      aria-hidden="true"
    >
      <path
        d="M9 6L1 6"
        stroke="#1d4ed8"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6 1.5L11 6L6 10.5"
        stroke="#1d4ed8"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

/* ---------- Chevron Icon ---------- */
function SamsaraChevron({ rotated = false, className = '' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 transition-transform duration-200 ${rotated ? 'rotate-180' : ''} ${className}`}
      aria-hidden="true"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  )
}

export const I = {
  phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z" />,
  x: <path d="M18 6 6 18M6 6l12 12" />,
  chev: <path d="m6 9 6 6 6-6" />,
  arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
}

/* ---------- Solutions Nested Data ---------- */
const SOLUTIONS_NESTED = [
  {
    id: 'physical',
    title: 'Physical Security',
    preview: 'CCTV, Intrusion, DFMD & Patrol',
    desc: 'High-definition Dahua IP topology, perimeter intrusion tripwires, walkthrough gates, and electronic patrol checkpoint verification.',
    overviewLink: '/solutions#physical',
    extra: 'Installed across 100+ industrial plants, corporate towers, and PSL cricket matches.',
    subItems: [
      {
        t: 'CCTV Engineering & IP Cameras',
        d: 'Network topology design, Cat6/optical termination, 2MP to 5MP cameras, and 24/7 Dahua AMC.',
        to: '/solutions#physical',
      },
      {
        t: 'Intrusion & Burglar Alarms',
        d: 'Multi-zone control panels, PIR movement sensors, magnetic contacts, and loud perimeter sirens.',
        to: '/solutions#physical',
      },
      {
        t: 'Walk-Through Gates & Screening',
        d: 'ESF-500 multi-zone walkthrough detection gates and high-sensitivity handheld inspection wands.',
        to: '/solutions#physical',
      },
      {
        t: 'Electronic Guard Tour Verification',
        d: 'Rugged RFID patrol wands and tamper-proof checkpoints providing indisputable attendance proof.',
        to: '/solutions#physical',
      },
    ],
  },
  {
    id: 'telematics',
    title: 'Telematics & Fleet IoT',
    preview: 'GPS, Fuel, SVR & Mobile Apps',
    desc: 'PTA-licensed vehicle tracking, ultrasonic ±1% fuel tank dip telemetry, remote immobilizer relays, and dispatch recovery ops.',
    overviewLink: '/solutions#fleet',
    extra: '14,200+ commercial vehicles, prime movers, and generator tanks live on ESS Track.',
    subItems: [
      {
        t: 'ESS Fleet GPS Telematics',
        d: 'Live location tracking, route playback, geofence breaches, speeding, and ignition sensing.',
        to: '/solutions#fleet',
      },
      {
        t: 'Generator & Fuel Telematics',
        d: 'Ultrasonic non-intrusive fuel sensors with real-time drop alerts to eliminate fuel pilferage.',
        to: '/solutions#fuel',
      },
      {
        t: 'Stolen Vehicle Recovery (SVR)',
        d: '24/7 Karachi SOC command room with direct dispatch and law enforcement escalation paths.',
        to: '/solutions#fleet',
      },
      {
        t: 'ESS Track Mobile Apps',
        d: 'Native iOS, Android, and web operational picture for fleet managers and dispatchers.',
        to: '/solutions#fleet',
      },
    ],
  },
  {
    id: 'fire',
    title: 'Fire & Life Safety',
    preview: 'NFPA Alarms, Flooding & Audits',
    desc: 'Addressable smoke & heat detection networks, clean agent gas suppression (FM-200), and NFPA-compliant fire hazard audits.',
    overviewLink: '/solutions#fire',
    extra: 'Certified hydrostatic testing, cylinder refilling, and building code hazard mapping.',
    subItems: [
      {
        t: 'Addressable Fire Alarm Systems',
        d: 'Multi-loop addressable smoke & thermal detection conforming to NFPA industrial standards.',
        to: '/solutions#fire',
      },
      {
        t: 'Clean Agent Gas Suppression',
        d: 'Automatic FM-200 and CO2 total flooding systems protecting server rooms and electrical vaults.',
        to: '/solutions#fire',
      },
      {
        t: 'Fire Hazard & Risk Audits',
        d: 'Comprehensive facility surveys identifying missing coverage, blocked routes, and code gaps.',
        to: '/solutions#fire',
      },
      {
        t: 'Extinguisher Supply & Refilling',
        d: 'Certified DCP, CO2, and foam cylinder supply, hydrostatic testing, and replacement AMC.',
        to: '/solutions#fire',
      },
    ],
  },
  {
    id: 'it-software',
    title: 'Enterprise IT & Software',
    preview: 'Managed NOC, ERP & Portals',
    desc: 'Outsourced IT infrastructure AMC, custom B2B web applications, enterprise ERP supply chain, and cloud database administration.',
    overviewLink: '/it-consultancy',
    extra: 'Dedicated in-house software engineers and tier-3 infrastructure administrators.',
    subItems: [
      {
        t: 'Managed IT Infrastructure & NOC',
        d: 'Workstation AMC, server maintenance, rack cabling, and 99.9% uptime monitoring.',
        to: '/it-consultancy#managed-it',
      },
      {
        t: 'Custom Software & Client Portals',
        d: 'High-performance web portals, telemetry APIs, and database-driven business software.',
        to: '/it-consultancy#software-house',
      },
      {
        t: 'Enterprise ERP Solutions',
        d: 'Tailored ERP systems covering inventory, warehouse supply chain, and HR attendance.',
        to: '/it-consultancy#erp',
      },
      {
        t: 'Cloud & Database Virtualization',
        d: 'PostgreSQL optimization, Linux clustering, automated daily snapshots, and firewall hardening.',
        to: '/it-consultancy#cloud-db',
      },
    ],
  },
  {
    id: 'industries',
    title: 'Industries & Venues',
    preview: 'PSL Stadium, Fleets & Depots',
    desc: 'Battle-tested deployment architectures tailored for stadiums, nationwide freight operators, banks, and manufacturing campuses.',
    overviewLink: '/about#why',
    extra: 'Trusted for Pakistan Super League event surveillance at National Stadium Karachi.',
    subItems: [
      {
        t: 'Sports Stadiums & Public Venues',
        d: 'Multi-channel command room, 30,000+ attendee screening, and synchronized CCTV matrices.',
        to: '/about#why',
      },
      {
        t: 'Freight & Logistics Fleets',
        d: 'Nationwide telemetry, automated geofence checkpoints, and fuel challan reconciliation.',
        to: '/solutions#fleet',
      },
      {
        t: 'Manufacturing & Plants',
        d: 'Perimeter tripwires, flame detection, entry/exit biometric gates, and guard verification.',
        to: '/solutions#physical',
      },
      {
        t: 'Banking & Financial Institutions',
        d: 'Vault alarms, high-res cashier cameras, panic triggers, and centralized SOC connectivity.',
        to: '/solutions#physical',
      },
    ],
  },
]

/* ---------- Products Data (4 Samsara Columns) ---------- */
const PRODUCTS_DATA = [
  {
    header: 'Cameras and Video',
    preview: 'AI bullets, vandal domes, 360° PTZ',
    items: [
      { t: 'Network Bullet Cameras (2MP–5MP)', to: '/products?cat=cams' },
      { t: 'Vandal-Proof Dome Cameras (IK10)', to: '/products?cat=cams' },
      { t: 'PTZ Optical Zoom Speed Domes', to: '/products?cat=cams' },
      { t: 'Dahua Smart IR Day/Night Series', to: '/products?cat=cams' },
    ],
  },
  {
    header: 'Recorders & Storage',
    preview: 'PoE NVRs, XVR hybrid, SATA bays',
    items: [
      { t: '4K Compact PoE NVR Systems', to: '/products?cat=recorders' },
      { t: 'Penta-brid XVR Hybrid Recorders', to: '/products?cat=recorders' },
      { t: 'Surveillance Hard Drives', to: '/products?cat=recorders' },
      { t: 'Multi-Channel RAID Storage', to: '/products?cat=recorders' },
    ],
  },
  {
    header: 'Network & Connectivity',
    preview: 'Gigabit desktop switches, fiber',
    items: [
      { t: 'Gigabit Desktop Switches (5/8 Port)', to: '/products?cat=network' },
      { t: 'Long-Distance PoE Switches (250m)', to: '/products?cat=network' },
      { t: 'Industrial Optical Fiber Backbone', to: '/products?cat=network' },
      { t: 'Server Rack Cabinets & Enclosures', to: '/products?cat=network' },
    ],
  },
  {
    header: 'Access & Screening',
    preview: 'DFMD gates, biometrics, wands',
    items: [
      { t: 'Walk-Through DFMD Gates (ESF-500)', to: '/products?cat=screening' },
      { t: 'Multi-Biometric Terminals (ZKTeco)', to: '/products?cat=access' },
      { t: 'Super Scanner Handheld Wands', to: '/products?cat=screening' },
      { t: 'Automated Barrier Gates & Turnstiles', to: '/products?cat=access' },
    ],
  },
]

/* ---------- About Sub-Menu Items ---------- */
const ABOUT_DATA = [
  {
    t: 'Company Overview',
    d: '10+ years securing Pakistani enterprise, governance, and leadership overview.',
    to: '/about',
  },
  {
    t: 'Careers & Job Openings',
    d: 'Join our field engineering, telematics & software teams.',
    to: '/careers',
    hiring: true,
  },
  {
    t: 'Why Choose ESSPL',
    d: 'Direct engineers, 100% replacement warranty, and PSL track record.',
    to: '/about#why',
  },
  {
    t: 'Command Center & Contact',
    d: 'Suite 201 Kawish Crown, Main Shahrah-e-Faisal, Karachi HQ.',
    to: '/contact',
  },
]

export function Logo({ light = false }) {
  return (
    <Link to="/" className="flex items-center gap-2 shrink-0 group" aria-label="ESSPL home">
      <img
        src={light ? "./img/esspl-logo-light.png" : "./img/esspl-logo.png"}
        alt="Electronic Safety & Security (Pvt.) Ltd — ESSPL"
        className="h-9 md:h-10 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
      />
    </Link>
  )
}

export default function Navbar() {
  const { settings } = useCMS()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [activeMenu, setActiveMenu] = useState(null) // 'solutions' | 'products' | 'about' | null
  const [activeSolutionCat, setActiveSolutionCat] = useState(SOLUTIONS_NESTED[0].id)
  const [mobileSection, setMobileSection] = useState(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const timeoutRef = useRef(null)
  const drawerRef = useRef(null)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 35)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])


  useEffect(() => {
    setOpen(false)
    setActiveMenu(null)
    setMobileSection(null)
  }, [pathname])

  useEffect(() => {
    if (open && drawerRef.current) {
      gsap.fromTo(
        drawerRef.current.querySelectorAll('.drawer-link'),
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, stagger: 0.04, ease: 'power3.out', delay: 0.05 }
      )
    }
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const handleMouseEnter = (menu) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    setActiveMenu(menu)
  }

  const handleMouseLeave = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    timeoutRef.current = setTimeout(() => {
      setActiveMenu(null)
    }, 150)
  }

  const isArticlePage = pathname.startsWith('/blog/') && pathname !== '/blog'
  const solid = scrolled || open || activeMenu !== null || isArticlePage
  const heroDark = !solid

  const currentCat =
    SOLUTIONS_NESTED.find((c) => c.id === activeSolutionCat) || SOLUTIONS_NESTED[0]

  const isTickerActive = (settings?.ticker_enabled === 'true' || settings?.ticker_enabled === true) && settings?.ticker_text

  return (
    <>
      {/* ================= TOP UTILITY BAR ================= */}
      <div
        className={`bg-[#0B192C] text-slate-300 text-[12px] border-b border-white/[0.08] relative z-[60] transition-all duration-300 overflow-hidden ${
          scrolled ? 'max-h-0 opacity-0 pointer-events-none' : 'max-h-11 opacity-100'
        }`}
      >
        <div className="max-w-[1360px] mx-auto px-6 py-2 flex items-center justify-between gap-4">
          <div className="flex items-center gap-5 min-w-0">
            {isTickerActive ? (
              <span className="inline-flex items-center gap-2 text-amber-300 text-[11.5px] font-semibold tracking-wide truncate max-w-2xl">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse shrink-0" />
                <span className="truncate">{settings.ticker_text}</span>
              </span>
            ) : (
              <>
                <span className="hidden md:inline-flex items-center gap-2 truncate text-slate-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  {settings?.headquarters_address || CORP.address}
                </span>
                <span className="hidden lg:inline-flex items-center gap-1.5 text-slate-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  National Operations Command Center
                </span>
              </>
            )}
          </div>
          <div className="flex items-center gap-3.5 text-[11.5px]">
            <span className="hidden sm:inline-flex items-center gap-1.5 text-slate-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              PTA Licensed · SECP Registered
            </span>
            <span className="hidden sm:inline text-white/20">|</span>
            <a
              href="https://esstrack.esspl.com.pk/login"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-200 hover:text-white px-2.5 py-0.5 rounded border border-white/15 hover:border-white/30 hover:bg-white/10 transition-all font-medium text-[11.5px]"
              title="Open ESS Track Fleet Telematics Portal (esstrack.esspl.com.pk)"
            >
              <span>ESS Track Portal</span>
              <SamsaraArrow className="opacity-80 scale-90" />
            </a>
          </div>
        </div>
      </div>


      {/* ================= PREVIOUS SEAMLESS NAVBAR (WITHOUT BOX BORDERS) ================= */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 relative ${
          solid
            ? 'bg-white/95 backdrop-blur-xl border-b border-slate-200/80 shadow-[0_4px_24px_-4px_rgba(15,23,42,0.08)]'
            : 'bg-transparent border-b border-transparent'
        }`}
        onMouseLeave={handleMouseLeave}
      >
        <div className="max-w-[1360px] mx-auto px-6 h-[72px] flex items-center justify-between gap-6">
          {/* Logo (Automatic light/dark switching) */}
          <Logo light={heroDark} />

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 h-full" aria-label="Primary">
            {/* 1. SOLUTIONS (WITH CHEVRON) */}
            <div
              className="relative h-full flex items-center"
              onMouseEnter={() => handleMouseEnter('solutions')}
            >
              <NavLink
                to="/solutions"
                className={({ isActive }) =>
                  `inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg font-display font-semibold text-[14.5px] transition-colors ${
                    activeMenu === 'solutions' || isActive
                      ? 'text-electric bg-sky-50/70'
                      : heroDark
                      ? 'text-slate-200 hover:text-white hover:bg-white/10'
                      : 'text-slate-700 hover:text-slate-950 hover:bg-slate-100'
                  }`
                }
              >
                <span>Solutions</span>
                <SamsaraChevron
                  rotated={activeMenu === 'solutions'}
                  className={activeMenu === 'solutions' ? 'text-electric' : heroDark ? 'text-slate-300' : 'text-slate-500'}
                />
              </NavLink>
            </div>

            {/* ESS-TRACK DIRECT SECTION */}
            <div className="relative h-full flex items-center">
              <NavLink
                to="/ess-track"
                className={({ isActive }) =>
                  `inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg font-display font-semibold text-[14.5px] transition-colors ${
                    isActive
                      ? 'text-electric bg-sky-50/70 font-bold'
                      : heroDark
                      ? 'text-slate-200 hover:text-white hover:bg-white/10'
                      : 'text-slate-700 hover:text-slate-950 hover:bg-slate-100'
                  }`
                }
              >
                <span>ESS-Track</span>
              </NavLink>
            </div>

            {/* 2. PRODUCTS (WITH CHEVRON) */}
            <div
              className="relative h-full flex items-center"
              onMouseEnter={() => handleMouseEnter('products')}
            >
              <NavLink
                to="/products"
                className={({ isActive }) =>
                  `inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg font-display font-semibold text-[14.5px] transition-colors ${
                    activeMenu === 'products' || isActive
                      ? 'text-electric bg-sky-50/70'
                      : heroDark
                      ? 'text-slate-200 hover:text-white hover:bg-white/10'
                      : 'text-slate-700 hover:text-slate-950 hover:bg-slate-100'
                  }`
                }
              >
                <span>Products</span>
                <SamsaraChevron
                  rotated={activeMenu === 'products'}
                  className={activeMenu === 'products' ? 'text-electric' : heroDark ? 'text-slate-300' : 'text-slate-500'}
                />
              </NavLink>
            </div>

            {/* 3. BLOG */}
            <NavLink
              to="/blog"
              className={({ isActive }) =>
                `px-3.5 py-2 rounded-lg font-display font-semibold text-[14.5px] transition-colors ${
                  isActive
                    ? 'text-electric'
                    : heroDark
                    ? 'text-slate-200 hover:text-white hover:bg-white/10'
                    : 'text-slate-700 hover:text-slate-950 hover:bg-slate-100'
                }`
              }
            >
              Blog
            </NavLink>

            {/* 4. ABOUT (WITH CHEVRON) */}
            <div
              className="relative h-full flex items-center"
              onMouseEnter={() => handleMouseEnter('about')}
            >
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  `inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg font-display font-semibold text-[14.5px] transition-colors ${
                    activeMenu === 'about' || isActive
                      ? 'text-electric bg-sky-50/70'
                      : heroDark
                      ? 'text-slate-200 hover:text-white hover:bg-white/10'
                      : 'text-slate-700 hover:text-slate-950 hover:bg-slate-100'
                  }`
                }
              >
                <span>About</span>
                <SamsaraChevron
                  rotated={activeMenu === 'about'}
                  className={activeMenu === 'about' ? 'text-electric' : heroDark ? 'text-slate-300' : 'text-slate-500'}
                />
              </NavLink>
            </div>

            {/* 4. CONTACT */}
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `px-3.5 py-2 rounded-lg font-display font-semibold text-[14.5px] transition-colors ${
                  isActive
                    ? 'text-electric'
                    : heroDark
                    ? 'text-slate-200 hover:text-white hover:bg-white/10'
                    : 'text-slate-700 hover:text-slate-950 hover:bg-slate-100'
                }`
              }
            >
              Contact
            </NavLink>
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-3">
            {/* Search Icon Button */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className={`flex h-9 w-9 items-center justify-center rounded-lg transition-all hover:opacity-80 cursor-pointer ${
                heroDark ? 'text-white hover:bg-white/10' : 'text-slate-700 hover:bg-slate-100'
              }`}
              aria-label="Search"
              title="Search ESSPL services, hardware, roles (Ctrl+K)"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 25 25"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="h-[18px] w-[18px]"
              >
                <path
                  d="M10.9287 0C16.9643 0.000118544 21.8574 4.89314 21.8574 10.9287C21.8574 13.5864 20.9074 16.0216 19.3301 17.916L24.0469 22.6328L22.6328 24.0469L17.916 19.3301C16.0216 20.9074 13.5864 21.8574 10.9287 21.8574C4.89314 21.8574 0.000118541 16.9643 0 10.9287C0 4.89307 4.89307 0 10.9287 0ZM10.9287 2C5.99764 2 2 5.99764 2 10.9287C2.00012 15.8597 5.99771 19.8574 10.9287 19.8574C15.8596 19.8573 19.8573 15.8596 19.8574 10.9287C19.8574 5.99771 15.8597 2.00012 10.9287 2Z"
                  fill="currentColor"
                />
              </svg>
            </button>

            {/* Phone Icon Button (Samsara Style) */}
            <a
              href="tel:+922134330887"
              className={`flex h-9 w-9 items-center justify-center rounded-lg transition-all hover:opacity-80 cursor-pointer ${
                heroDark ? 'text-white hover:bg-white/10' : 'text-slate-700 hover:bg-slate-100'
              }`}
              aria-label="Call ESSPL"
              title="Call ESSPL: +92 21 34330887"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="h-[18px] w-[18px]"
              >
                <path
                  d="M8.98047 0.741211L10.5361 6.54785L10.2773 7.51367L8.56836 9.22168C9.00758 9.95825 9.68006 10.9163 10.5469 11.8594C11.5483 12.9488 12.7693 13.9735 14.1426 14.6318L15.9023 12.873L16.8682 12.6143L22.6748 14.1699L23.416 15.1357V20.957L23.123 21.6641L21.0596 23.7275L20.1943 24.0078C14.2321 23.0489 1.77817 17.568 0 3.20312L0.125977 2.58105L1.32715 0.5L2.19336 0H8.01465L8.98047 0.741211ZM2.02832 3.28516C3.74581 15.7687 14.3787 20.8495 20.0146 21.9434L21.416 20.543V15.9023L16.9082 14.6953L15.0762 16.5273L14.0078 16.7529C12.0097 15.9777 10.3381 14.588 9.07422 13.2129C7.80832 11.8356 6.89879 10.4158 6.43652 9.49609L6.62305 8.33984L8.45508 6.50684L7.24707 2H2.77051L2.02832 3.28516Z"
                  fill="currentColor"
                />
              </svg>
            </a>

            {/* Portal Link */}
            <Link
              to="/portal"
              className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg font-display font-medium text-[13.5px] transition-colors ${
                heroDark
                  ? 'text-slate-300 hover:text-white hover:bg-white/10'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              Portal
            </Link>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setOpen(!open)}
              className={`lg:hidden w-10 h-10 rounded-lg border flex flex-col items-center justify-center gap-[5px] transition-colors cursor-pointer ${
                heroDark
                  ? 'border-white/20 bg-white/10 text-white'
                  : 'border-slate-200 bg-white text-slate-800'
              }`}
              aria-label="Menu"
              aria-expanded={open}
            >
              <span
                className={`block w-5 h-0.5 rounded transition-all ${
                  heroDark ? 'bg-white' : 'bg-slate-800'
                } ${open ? 'translate-y-[7px] rotate-45' : ''}`}
              />
              <span
                className={`block w-5 h-0.5 rounded transition-all ${
                  heroDark ? 'bg-white' : 'bg-slate-800'
                } ${open ? 'opacity-0' : ''}`}
              />
              <span
                className={`block w-5 h-0.5 rounded transition-all ${
                  heroDark ? 'bg-white' : 'bg-slate-800'
                } ${open ? '-translate-y-[7px] -rotate-45' : ''}`}
              />
            </button>
          </div>
        </div>

        {/* ================= MEGA MENU PANELS (WEBSITE THEME: LIGHT GREY & SLATE) ================= */}
        {/* 1. SOLUTIONS PANEL (NESTED SUB-MENUS STYLE) */}
        {activeMenu === 'solutions' && (
          <div
            className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-[72px] w-[1360px] max-w-[96vw] rounded-2xl bg-white border border-slate-200/90 shadow-[0_28px_65px_-12px_rgba(15,23,42,0.18)] z-50 overflow-hidden animate-fade-in"
            onMouseEnter={() => handleMouseEnter('solutions')}
          >
            {/* Nested Sub-Menu Layout: Left Categories Selector + Right Sub-Menu Content */}
            <div className="flex flex-row min-h-[350px]">
              {/* Left Category Column (Darker Light Grey #F1F5F9) */}
              <div className="w-[28%] border-r border-slate-200 py-4 bg-[#F1F5F9]">
                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500 font-bold px-6 pb-2.5">
                  Solution Categories
                </div>
                <div className="space-y-0.5">
                  {SOLUTIONS_NESTED.map((cat) => {
                    const isSelected = activeSolutionCat === cat.id
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onMouseEnter={() => setActiveSolutionCat(cat.id)}
                        onClick={() => setActiveSolutionCat(cat.id)}
                        className={`w-full text-left px-6 py-3 transition-colors flex items-center justify-between group cursor-pointer ${
                          isSelected
                            ? 'bg-white text-electric font-semibold border-l-4 border-electric shadow-sm'
                            : 'text-slate-700 hover:bg-slate-200/60 hover:text-slate-950'
                        }`}
                      >
                        <div>
                          <span className="block text-[14px] leading-snug">{cat.title}</span>
                          <span className="block text-[11.5px] text-slate-500 font-normal leading-snug mt-0.5">
                            {cat.preview}
                          </span>
                        </div>
                        <SamsaraArrow
                          className={`${
                            isSelected ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-1 group-hover:opacity-70 group-hover:translate-x-0'
                          }`}
                        />
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Right Nested Sub-Menu Content Pane */}
              <div className="w-[72%] p-7 bg-white flex flex-col justify-between">
                <div>
                  {/* Header for the selected solution category */}
                  <div className="flex items-center justify-between pb-3 mb-5 border-b border-slate-200">
                    <div>
                      <h3 className="text-[17px] font-bold text-slate-900 tracking-tight">
                        {currentCat.title}
                      </h3>
                      <p className="text-[13px] text-slate-600 leading-relaxed mt-0.5 max-w-2xl">
                        {currentCat.desc}
                      </p>
                    </div>
                    <Link
                      to={currentCat.overviewLink}
                      className="text-[13px] font-semibold text-electric hover:underline flex items-center gap-1.5 shrink-0"
                    >
                      <span>View category overview</span>
                      <SamsaraArrow />
                    </Link>
                  </div>

                  {/* 4 Nested Sub-Menu Services (Text Only, Clean Typography) */}
                  <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                    {currentCat.subItems.map((item) => (
                      <Link
                        key={item.t}
                        to={item.to}
                        className="group block p-3 rounded-lg hover:bg-slate-50 transition-all border border-transparent hover:border-slate-200/80"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[13.5px] font-semibold text-slate-900 group-hover:text-electric transition-colors leading-snug">
                            {item.t}
                          </span>
                          <SamsaraArrow className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0" />
                        </div>
                        <p className="text-[12px] text-slate-500 leading-snug">
                          {item.d}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Footnote context */}
                <div className="pt-4 mt-6 border-t border-slate-200 flex items-center justify-between text-[12px] text-slate-500">
                  <span>{currentCat.extra}</span>
                  <Link to="/contact" className="text-electric font-semibold hover:underline flex items-center gap-1">
                    Request Technical Survey <SamsaraArrow className="scale-90" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Bottom Full-Width Strip (Light Grey #F8FAFC) */}
            <div className="px-6 py-2.5 bg-[#F8FAFC] border-t border-slate-200 flex items-center justify-between text-[12.5px] text-slate-600">
              <div className="flex items-center gap-6">
                <Link to="/solutions" className="hover:text-electric font-medium transition-colors">
                  Solutions Overview
                </Link>
                <span>·</span>
                <Link to="/it-consultancy" className="hover:text-electric font-medium transition-colors">
                  Enterprise IT & Software Services
                </Link>
                <span>·</span>
                <Link to="/about#why" className="hover:text-electric font-medium transition-colors">
                  Case Studies & PSL Deployment
                </Link>
              </div>
              <Link to="/contact" className="text-electric font-semibold hover:underline flex items-center gap-1">
                Schedule Free On-Site Audit <SamsaraArrow />
              </Link>
            </div>
          </div>
        )}

        {/* 2. PRODUCTS PANEL (TEXT ONLY, 4 COLUMNS, WEBSITE THEME) */}
        {activeMenu === 'products' && (
          <div
            className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-[72px] w-[1240px] max-w-[96vw] rounded-2xl bg-white border border-slate-200/90 shadow-[0_28px_65px_-12px_rgba(15,23,42,0.18)] z-50 overflow-hidden animate-fade-in"
            onMouseEnter={() => handleMouseEnter('products')}
          >
            <div className="p-7 grid grid-cols-4 gap-6 bg-white">
              {PRODUCTS_DATA.map((col) => (
                <div key={col.header} className="min-w-0">
                  {/* Column Header */}
                  <div className="pb-1 mb-2 border-b border-slate-200">
                    <span className="text-[14.5px] font-semibold text-slate-900 block leading-snug">
                      {col.header}
                    </span>
                    <span className="text-[12px] text-slate-500 block leading-snug mt-0.5">
                      {col.preview}
                    </span>
                  </div>

                  {/* Column Sub-Links */}
                  <div className="space-y-1 pt-1">
                    {col.items.map((item) => (
                      <Link
                        key={item.t}
                        to={item.to}
                        className="group py-1.5 px-1 block text-[13px] text-slate-700 hover:text-electric hover:font-medium transition-all flex items-center justify-between"
                      >
                        <span className="truncate">{item.t}</span>
                        <SamsaraArrow className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0" />
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Full-Width Strip (Light Grey #F8FAFC) */}
            <div className="px-6 py-2.5 bg-[#F8FAFC] border-t border-slate-200 flex items-center justify-between text-[12.5px] text-slate-600">
              <div className="flex items-center gap-6">
                <Link to="/products" className="hover:text-electric font-medium transition-colors">
                  Hardware Overview
                </Link>
                <span>·</span>
                <span className="text-slate-500">Authorized Dahua & ZKTeco Partner Hardware</span>
                <span>·</span>
                <span className="text-slate-500">100% Replacement Warranty on Rental</span>
              </div>
              <Link to="/products" className="text-electric font-semibold hover:underline flex items-center gap-1">
                Browse Complete Hardware Catalog <SamsaraArrow />
              </Link>
            </div>
          </div>
        )}

        {/* 3. ABOUT SUB-MENU (TEXT ONLY, WEBSITE THEME) */}
        {activeMenu === 'about' && (
          <div
            className="hidden lg:block absolute left-1/2 -translate-x-1/2 lg:left-auto lg:right-[340px] lg:translate-x-0 top-[72px] w-[460px] max-w-[94vw] rounded-2xl bg-white border border-slate-200/90 shadow-[0_28px_65px_-12px_rgba(15,23,42,0.18)] z-50 overflow-hidden animate-fade-in"
            onMouseEnter={() => handleMouseEnter('about')}
          >
            <div className="p-5 space-y-1 bg-white">
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500 font-bold px-3 pb-2 border-b border-slate-200 mb-2">
                About ESSPL
              </div>

              {ABOUT_DATA.map((item) => (
                <Link
                  key={item.t}
                  to={item.to}
                  className="group block p-3 rounded-lg hover:bg-slate-50 transition-all border border-transparent hover:border-slate-200/80"
                >
                  <div className="flex items-center justify-between mb-0.5">
                    <div className="flex items-center gap-2">
                      <span className="text-[14px] font-semibold text-slate-900 group-hover:text-electric transition-colors">
                        {item.t}
                      </span>
                      {item.hiring && (
                        <span className="text-[10.5px] font-mono uppercase tracking-wider bg-emerald-600 text-white font-bold px-2 py-0.2 rounded-full">
                          We're Hiring
                        </span>
                      )}
                    </div>
                    <SamsaraArrow className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0" />
                  </div>
                  <p className="text-[12px] text-slate-500 leading-snug">
                    {item.d}
                  </p>
                </Link>
              ))}
            </div>

            {/* Bottom Strip (Light Grey #F8FAFC) */}
            <div className="px-5 py-2.5 bg-[#F8FAFC] border-t border-slate-200 flex items-center justify-between text-[12px] text-slate-600">
              <span>Karachi HQ Command Center</span>
              <Link to="/contact" className="text-electric font-semibold hover:underline flex items-center gap-1">
                24/7 Dispatch Line <SamsaraArrow className="scale-90" />
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* ================= SAMSARA MOBILE DRAWER ================= */}
      <div className={`fixed inset-0 z-[70] lg:hidden ${open ? 'visible' : 'invisible'}`}>
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-slate-950/60 backdrop-blur-sm transition-opacity duration-300 ${
            open ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <aside
          ref={drawerRef}
          className={`absolute top-0 right-0 bottom-0 w-[min(420px,90vw)] bg-white shadow-2xl transition-transform duration-300 overflow-y-auto p-6 flex flex-col justify-between ${
            open ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div>
            <div className="flex items-center justify-between mb-5 pb-3 border-b border-slate-200">
              <Logo />
              <button
                onClick={() => setOpen(false)}
                className="w-9 h-9 rounded bg-slate-100 flex items-center justify-center text-slate-800 hover:bg-slate-200 cursor-pointer"
                aria-label="Close"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Mobile Search Input Button */}
            <button
              type="button"
              onClick={() => {
                setOpen(false)
                setSearchOpen(true)
              }}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded bg-slate-50 border border-slate-200 text-slate-700 text-[13.5px] font-medium text-left mb-5 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <svg width="18" height="18" viewBox="0 0 25 25" fill="none" className="text-slate-600 shrink-0">
                <path
                  d="M10.9287 0C16.9643 0.000118544 21.8574 4.89314 21.8574 10.9287C21.8574 13.5864 20.9074 16.0216 19.3301 17.916L24.0469 22.6328L22.6328 24.0469L17.916 19.3301C16.0216 20.9074 13.5864 21.8574 10.9287 21.8574C4.89314 21.8574 0.000118541 16.9643 0 10.9287C0 4.89307 4.89307 0 10.9287 0ZM10.9287 2C5.99764 2 2 5.99764 2 10.9287C2.00012 15.8597 5.99771 19.8574 10.9287 19.8574C15.8596 19.8573 19.8573 15.8596 19.8574 10.9287C19.8574 5.99771 15.8597 2.00012 10.9287 2Z"
                  fill="currentColor"
                />
              </svg>
              <span className="flex-1">Search services, hardware, roles...</span>
            </button>

            {/* Navigation links & expandable accordion menus */}
            <div className="space-y-1">
              {/* Home */}
              <Link
                to="/"
                className="drawer-link block py-3 px-3 rounded font-medium text-[15px] text-slate-900 hover:bg-slate-50"
              >
                Home
              </Link>

              {/* Solutions Accordion */}
              <div className="drawer-link border-t border-slate-200 pt-1">
                <button
                  type="button"
                  onClick={() => setMobileSection(mobileSection === 'solutions' ? null : 'solutions')}
                  className="w-full flex items-center justify-between py-3 px-3 rounded font-medium text-[15px] text-slate-900 hover:bg-slate-50 cursor-pointer"
                >
                  <span>Solutions</span>
                  <SamsaraChevron rotated={mobileSection === 'solutions'} />
                </button>
                {mobileSection === 'solutions' && (
                  <div className="pl-4 pr-2 pb-2 space-y-1 bg-slate-50 rounded mb-2">
                    <Link
                      to="/solutions#physical"
                      className="block py-2 text-[13.5px] font-medium text-slate-700 hover:text-electric"
                    >
                      Physical Security & CCTV
                    </Link>
                    <Link
                      to="/solutions#fleet"
                      className="block py-2 text-[13.5px] font-medium text-slate-700 hover:text-electric"
                    >
                      Fleet & Fuel Telematics
                    </Link>
                    <Link
                      to="/solutions#fire"
                      className="block py-2 text-[13.5px] font-medium text-slate-700 hover:text-electric"
                    >
                      Fire Detection & Life Safety
                    </Link>
                    <Link
                      to="/it-consultancy"
                      className="block py-2 text-[13.5px] font-semibold text-electric flex items-center justify-between"
                    >
                      <span>Enterprise IT & Software</span>
                      <span className="text-[10px] font-mono uppercase bg-sky-100 text-electric px-1.5 py-0.5 rounded font-bold">
                        Dedicated
                      </span>
                    </Link>
                  </div>
                )}
              </div>

              {/* ESS-Track Mobile Direct */}
              <div className="border-b border-line py-2">
                <Link
                  to="/ess-track"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between py-2.5 font-display font-bold text-[15px] text-ink"
                >
                  <span>ESS-Track Telematics</span>
                  <span className="text-[11px] font-mono font-semibold text-mute bg-paper border border-line px-2 py-0.5 rounded">PTA</span>
                </Link>
                <div className="grid grid-cols-2 gap-2 pb-2">
                  <Link
                    to="/ess-track/packages"
                    onClick={() => setMobileOpen(false)}
                    className="text-[13px] text-mute py-1 hover:text-electric"
                  >
                    Packages & Pricing
                  </Link>
                  <Link
                    to="/ess-track/hardware"
                    onClick={() => setMobileOpen(false)}
                    className="text-[13px] text-mute py-1 hover:text-electric"
                  >
                    Hardware Specs
                  </Link>
                  <Link
                    to="/ess-track/stories"
                    onClick={() => setMobileOpen(false)}
                    className="text-[13px] text-mute py-1 hover:text-electric"
                  >
                    Recovery Cases
                  </Link>
                  <Link
                    to="/ess-track/contact"
                    onClick={() => setMobileOpen(false)}
                    className="text-[13px] text-mute py-1 hover:text-electric"
                  >
                    Contact & Booking
                  </Link>
                </div>
              </div>

              {/* Products Accordion */}
              <div className="drawer-link border-t border-slate-200 pt-1">
                <button
                  type="button"
                  onClick={() => setMobileSection(mobileSection === 'products' ? null : 'products')}
                  className="w-full flex items-center justify-between py-3 px-3 rounded font-medium text-[15px] text-slate-900 hover:bg-slate-50 cursor-pointer"
                >
                  <span>Products</span>
                  <SamsaraChevron rotated={mobileSection === 'products'} />
                </button>
                {mobileSection === 'products' && (
                  <div className="pl-4 pr-2 pb-2 space-y-1 bg-slate-50 rounded mb-2">
                    <Link
                      to="/products?cat=cams"
                      className="block py-2 text-[13.5px] font-medium text-slate-700 hover:text-electric"
                    >
                      Cameras and Video
                    </Link>
                    <Link
                      to="/products?cat=recorders"
                      className="block py-2 text-[13.5px] font-medium text-slate-700 hover:text-electric"
                    >
                      Recorders & Storage
                    </Link>
                    <Link
                      to="/products?cat=network"
                      className="block py-2 text-[13.5px] font-medium text-slate-700 hover:text-electric"
                    >
                      Network & Connectivity
                    </Link>
                    <Link
                      to="/products?cat=screening"
                      className="block py-2 text-[13.5px] font-medium text-slate-700 hover:text-electric"
                    >
                      Access & Screening
                    </Link>
                  </div>
                )}
              </div>

              {/* About Accordion (Company & Careers) */}
              <div className="drawer-link border-t border-slate-200 pt-1">
                <button
                  type="button"
                  onClick={() => setMobileSection(mobileSection === 'about' ? null : 'about')}
                  className="w-full flex items-center justify-between py-3 px-3 rounded font-medium text-[15px] text-slate-900 hover:bg-slate-50 cursor-pointer"
                >
                  <span>About</span>
                  <SamsaraChevron rotated={mobileSection === 'about'} />
                </button>
                {mobileSection === 'about' && (
                  <div className="pl-4 pr-2 pb-2 space-y-1 bg-slate-50 rounded mb-2">
                    <Link
                      to="/about"
                      className="block py-2 text-[13.5px] font-medium text-slate-700 hover:text-electric"
                    >
                      Company Overview
                    </Link>
                    <Link
                      to="/careers"
                      className="block py-2 text-[13.5px] font-semibold text-emerald-700 flex items-center justify-between"
                    >
                      <span>Careers & Job Openings</span>
                      <span className="text-[10px] font-mono uppercase bg-emerald-600 text-white px-2 py-0.5 rounded-full font-bold">
                        Hiring
                      </span>
                    </Link>
                    <Link
                      to="/about#why"
                      className="block py-2 text-[13.5px] font-medium text-slate-700 hover:text-electric"
                    >
                      Why Choose ESSPL
                    </Link>
                  </div>
                )}
              </div>

              {/* Blog */}
              <Link
                to="/blog"
                onClick={() => setOpen(false)}
                className="drawer-link block py-3 px-3 rounded font-medium text-[15px] text-slate-900 hover:bg-slate-50 border-t border-slate-200"
              >
                Blog &amp; Insights
              </Link>

              {/* Contact */}
              <Link
                to="/contact"
                className="drawer-link block py-3 px-3 rounded font-medium text-[15px] text-slate-900 hover:bg-slate-50 border-t border-slate-200"
              >
                Contact
              </Link>


              {/* Portal */}
              <a
                href="https://esstrack.esspl.com.pk/login"
                target="_blank"
                rel="noopener noreferrer"
                className="drawer-link flex items-center justify-between py-3 px-3 rounded font-medium text-[15px] text-electric hover:bg-slate-50 border-t border-slate-200"
              >
                <span>ESS Track Portal Login</span>
                <span className="text-[11px] font-mono bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded">esstrack.esspl.com.pk ↗</span>
              </a>
              <Link
                to="/portal"
                className="drawer-link block py-2.5 px-3 rounded text-[13.5px] text-slate-600 hover:bg-slate-50"
              >
                Client Portal Overview &amp; CCTV Support
              </Link>
            </div>
          </div>

          {/* Drawer Footer Actions */}
          <div className="drawer-link pt-6 border-t border-slate-200 mt-6 space-y-3">
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="block w-full bg-electric text-white text-center font-display font-semibold rounded-lg py-3 shadow hover:bg-electric-dark transition-colors"
            >
              Contact ESSPL
            </Link>
            <div className="flex items-center justify-center gap-3 pt-1">
              <a
                href="tel:+922134330887"
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 transition-colors font-medium text-[13.5px]"
                aria-label="Call ESSPL"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="h-4 w-4 text-slate-600"
                >
                  <path
                    d="M8.98047 0.741211L10.5361 6.54785L10.2773 7.51367L8.56836 9.22168C9.00758 9.95825 9.68006 10.9163 10.5469 11.8594C11.5483 12.9488 12.7693 13.9735 14.1426 14.6318L15.9023 12.873L16.8682 12.6143L22.6748 14.1699L23.416 15.1357V20.957L23.123 21.6641L21.0596 23.7275L20.1943 24.0078C14.2321 23.0489 1.77817 17.568 0 3.20312L0.125977 2.58105L1.32715 0.5L2.19336 0H8.01465L8.98047 0.741211ZM2.02832 3.28516C3.74581 15.7687 14.3787 20.8495 20.0146 21.9434L21.416 20.543V15.9023L16.9082 14.6953L15.0762 16.5273L14.0078 16.7529C12.0097 15.9777 10.3381 14.588 9.07422 13.2129C7.80832 11.8356 6.89879 10.4158 6.43652 9.49609L6.62305 8.33984L8.45508 6.50684L7.24707 2H2.77051L2.02832 3.28516Z"
                    fill="currentColor"
                  />
                </svg>
                <span>Call Hotline</span>
              </a>
            </div>
            <p className="text-[11.5px] text-[#78716c] text-center mt-2">
              PTA Licensed · SECP Registered · 24/7 Operations
            </p>
          </div>
        </aside>
      </div>

      {/* Samsara-Style AI Search Modal */}
      <SamsaraSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}
