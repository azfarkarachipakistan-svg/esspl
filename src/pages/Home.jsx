import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import VideoBg from '../components/VideoBg.jsx'
import Marquee from '../components/Marquee.jsx'
import SectionHead from '../components/SectionHead.jsx'
import Reveal, { RevealLines, Line } from '../components/Reveal.jsx'
import CountUp from '../components/CountUp.jsx'
import HorizontalScrub from '../components/HorizontalScrub.jsx'
import ParallaxImage from '../components/ParallaxImage.jsx'
import ImageScrubSection from '../components/ImageScrubSection.jsx'
import { I } from '../components/Navbar.jsx'
import { PRODUCTS, TESTIMONIALS } from '../data/site.js'
import { useCMSSection } from '../context/CMSContext.jsx'

/* ---------- headline word rotator ---------- */
function Rotator({ words }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI(v => (v + 1) % words.length), 3200)
    return () => clearInterval(t)
  }, [words.length])
  return (
    <span className="relative inline-block overflow-hidden align-bottom text-center" style={{ textAlign: 'center' }}>
      <span key={i} className="rot-word inline-block font-hero text-[#38BDF8] font-black text-center" style={{ textAlign: 'center' }}>
        {words[i]}
      </span>
      <style>{`.rot-word{animation:rotIn .55s cubic-bezier(.2,.7,.3,1)}@keyframes rotIn{from{opacity:0;transform:translateY(60%)}to{opacity:1;transform:none}}`}</style>
    </span>
  )
}

/* ---------- hero entrance ---------- */
function useHeroIntro(ref) {
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })
      tl.fromTo('.hero-el', { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, stagger: 0.12, delay: 0.25 })
        .fromTo('.hero-line', { yPercent: 110 }, { yPercent: 0, duration: 1.2, stagger: 0.1 }, 0.35)
    }, ref)
    return () => ctx.revert()
  }, [])
}

const WORDS = ['CRITICAL INFRASTRUCTURE.', 'COMMERCIAL FLEETS.', 'ENTERPRISE OPERATIONS.']

const SERVICES = [
  { n: '01', t: 'Integrated Physical Security', d: 'Dahua CCTV engineering, intrusion & burglar alarms, walk-through gates and guard patrol verification — one designed perimeter, zero handovers.', img: './img/soc-wall.jpg', to: '/solutions#physical', tag: 'Design · Install · Monitor' },
  { n: '02', t: 'Fleet Telematics · ESS Track', d: 'PTA-licensed GPS tracking with live maps, geofences, tamper detection, stolen-vehicle recovery and iOS/Android command apps.', img: './img/fleet-highway.jpg', to: '/solutions#fleet', tag: '14,200+ assets live' },
  { n: '03', t: 'Generator & Fuel Telematics', d: 'Ultrasonic tank sensing, fuel-theft alert logic and genset health telemetry — every litre accounted for, down to the last drop.', img: './img/genset.jpg', to: '/solutions#fuel', tag: 'Theft logic armed' },
  { n: '04', t: 'Fire Protection & Life Safety', d: 'NFPA-aligned detection, suppression, fire risk audits and certified extinguisher supply & refilling.', img: './img/fire-panel.jpg', to: '/solutions#fire', tag: 'NFPA 72 / 10 / 101' },
  { n: '05', t: 'Managed CCTV Rental', d: 'Zero-CapEx surveillance with 100% hardware replacement warranty and rapid swap-out SLA for multi-site enterprises.', img: './img/cctv-engineer.jpg', to: '/solutions#rental', tag: 'Zero CapEx' },
  { n: '06', t: 'Identity, Access & Patrol', d: 'uFace302 multi-biometric terminals, centralized attendance and electronic guard-tour verification.', img: './img/screening.jpg', to: '/solutions#physical', tag: '<1s verification' },
]

const ECOSYSTEM_STREAMS = [
  {
    num: '01',
    title: 'Fleet Telematics',
    subtitle: 'PTA-Licensed GPS Command',
    stat: '14,200+ tracked',
    desc: 'Corridor geofencing, overspeed alarms, battery tamper detection, and nationwide recovery response around the clock.',
    to: '/solutions#fleet',
  },
  {
    num: '02',
    title: 'Generator & Fuel',
    subtitle: 'Ultrasonic Tank Telemetry',
    stat: '±1% probe precision',
    desc: 'Instant theft drop detection, digital delivery challan validation, and live consumption auditing per kilowatt-hour.',
    to: '/solutions#fuel',
  },
  {
    num: '03',
    title: 'Video Surveillance',
    subtitle: 'Managed Cloud CCTV',
    stat: '<4h swap SLA',
    desc: 'Multi-site synchronized live surveillance, perimeter tripwire verification, and guaranteed rapid hardware replacement.',
    to: '/solutions#rental',
  },
  {
    num: '04',
    title: 'Identity & Patrol',
    subtitle: 'Biometric Access Control',
    stat: '<0.8s verification',
    desc: 'ZKTeco facial recognition turnstiles, RFID credential logs, and synchronized guard tour electronic checkpoint auditing.',
    to: '/solutions#physical',
  },
]

function EcosystemHorizon() {
  return (
    <div className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-8 pt-10 border-t border-white/20">
        {ECOSYSTEM_STREAMS.map((item) => (
          <Link
            key={item.num}
            to={item.to}
            className="group flex flex-col justify-between text-left transition-all duration-300"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="font-mono text-[13px] text-white/50 tracking-wider group-hover:text-[#38BDF8] transition-colors">
                  {item.num}
                </span>
                <span className="font-mono text-[11px] text-[#38BDF8] px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/10 group-hover:border-[#38BDF8]/40 transition-colors">
                  {item.stat}
                </span>
              </div>
              <h3 className="font-display font-bold text-white text-[19px] lg:text-[21px] tracking-tight group-hover:text-[#38BDF8] transition-colors">
                {item.title}
              </h3>
              <p className="text-[12px] font-mono text-slate-400 mt-1 uppercase tracking-wider">
                {item.subtitle}
              </p>
              <p className="text-slate-300 text-[13.5px] leading-relaxed mt-3.5 group-hover:text-white transition-colors">
                {item.desc}
              </p>
            </div>
            <div className="mt-6 pt-2 flex items-center gap-1.5 text-[13px] font-semibold text-white/70 group-hover:text-[#38BDF8] group-hover:gap-2.5 transition-all">
              <span>Explore solution</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-3.5 h-3.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

/* ---------- Risk & ROI Evaluation ---------- */
function Roi() {
  const pillars = [
    {
      title: 'Fuel Theft & Decanting Elimination',
      desc: 'Ultrasonic ±1% tank probes instantly detect off-duty fuel drops and validate supplier challans against real intake.',
    },
    {
      title: 'Fleet Route & Idle Compliance',
      desc: 'Corridor geofencing and overspeed alerts curb off-route trips, unauthorized vehicle usage, and engine wear.',
    },
    {
      title: 'Unified Single-Partner SLAs',
      desc: 'Consolidate multiple subcontractors under 24/7 Karachi SOC command with guaranteed 4-hour hardware replacement.',
    },
  ]

  return (
    <div className="bg-white border border-line rounded-2xl shadow-[0_12px_40px_-10px_rgba(15,23,42,0.08)] overflow-hidden grid lg:grid-cols-[1.25fr_1fr]">
      {/* Left: Measurable ROI Pillars */}
      <div className="p-7 md:p-8 flex flex-col justify-between gap-5">
        <div>
          <span className="text-[11px] font-bold tracking-[0.14em] uppercase text-electric block mb-1">
            OPERATIONAL VALUE
          </span>
          <h3 className="font-display font-bold text-ink text-[20px] md:text-[22px] tracking-tight">
            How institutional security protects margins
          </h3>
        </div>

        <div className="space-y-3">
          {pillars.map((p, idx) => (
            <div key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-paper border border-line/70">
              <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-3 h-3">
                  {I.check}
                </svg>
              </span>
              <div>
                <h4 className="font-display font-bold text-ink text-[14.5px] leading-snug">
                  {p.title}
                </h4>
                <p className="text-mute text-[13px] leading-relaxed mt-1">
                  {p.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right: Custom Site Survey & Assessment Panel */}
      <div
        className="p-7 md:p-8 text-slate-300 flex flex-col justify-between gap-5 relative overflow-hidden"
        style={{ background: 'linear-gradient(150deg,#0B192C,#173350)' }}
      >
        <div
          className="absolute w-[260px] h-[260px] rounded-full -top-[80px] -right-[80px] pointer-events-none"
          style={{ background: 'radial-gradient(circle,rgba(29,78,216,.25),transparent 70%)' }}
        />

        <div className="relative">
          <span className="inline-block bg-white/10 text-slate-200 text-[10px] font-mono font-bold uppercase tracking-[0.12em] px-2.5 py-0.5 rounded-full mb-2.5 border border-white/10">
            ENGINEERING SURVEY
          </span>
          <h3 className="font-display font-bold text-white text-[20px] md:text-[22px] tracking-tight">
            Tailored Loss &amp; Risk Assessment
          </h3>
          <p className="text-slate-300 text-[13.5px] leading-relaxed mt-2">
            Every fleet profile and facility perimeter is distinct. Our engineers benchmark your operations through an on-site audit before proposing any hardware.
          </p>
        </div>

        <div className="relative space-y-2">
          {[
            'Physical blind-spot & perimeter inspection',
            'Fleet route history & unauthorized mileage review',
            'Generator fuel calibration & sensor feasibility',
          ].map((item, idx) => (
            <div key={idx} className="flex items-center gap-2 text-[12.5px] text-slate-200">
              <span className="w-4 h-4 rounded-full bg-electric/25 text-sky-400 flex items-center justify-center shrink-0">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-2.5 h-2.5">
                  {I.check}
                </svg>
              </span>
              <span>{item}</span>
            </div>
          ))}
        </div>

        <div className="relative pt-1">
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 bg-amber hover:bg-[#E05E00] text-white font-display font-bold text-[14px] px-6 py-3 rounded-xl shadow-md hover:-translate-y-0.5 transition-all w-full text-center"
          >
            <span>Request On-Site Security Survey</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
              {I.arrow}
            </svg>
          </Link>
          <p className="text-slate-400 text-[11px] text-center mt-2 font-mono">
            Available nationwide · Provided without obligation
          </p>
        </div>
      </div>
    </div>
  )
}

/* ---------- product rail ---------- */
function ProductRail() {
  const railRef = useRef(null)
  const [items, setItems] = useState(PRODUCTS)

  useEffect(() => {
    fetch('/api/v1/products')
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d?.products) && d.products.length > 0) {
          const mapped = d.products.map((p) => ({
            model: p.model,
            brand: p.brand,
            name: p.name,
            catLabel: p.category_label || p.category,
            category: p.category,
            specs: p.specs
          }))
          setItems(mapped)
        }
      })
      .catch(() => {})
  }, [])

  const scroll = (dir) => railRef.current?.scrollBy({ left: dir * 360, behavior: 'smooth' })
  return (
    <div className="relative">
      <div ref={railRef} className="flex gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2 -mx-6 px-6">
        {items.slice(0, 8).map((p, i) => (
          <Reveal key={p.model} delay={Math.min(i * 0.06, 0.3)} className="snap-start shrink-0 w-[300px]">
            <div className="bg-white border border-line rounded-2xl overflow-hidden shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] hover:shadow-[0_18px_50px_-12px_rgba(15,23,42,0.16)] hover:-translate-y-1.5 transition-all duration-300 h-full flex flex-col">
              <div className="aspect-[16/10] flex items-center justify-center relative" style={{ background: 'linear-gradient(135deg,#F8FAFC,#E8EEF6)' }}>
                <span className="absolute top-3 left-3 bg-navy text-white text-[10px] font-bold tracking-[0.1em] uppercase px-2.5 py-1 rounded-full">{p.brand}</span>
                <span className="font-mono font-bold text-[15px] text-mute">{p.model}</span>
              </div>
              <div className="p-5 flex flex-col gap-1.5 flex-1">
                <div className="text-[11px] font-bold tracking-[0.12em] uppercase text-electric">{p.catLabel}</div>
                <div className="font-display font-bold text-ink text-[15.5px] leading-snug">{p.name}</div>
                <div className="mt-auto pt-3"><Link to="/products" className="text-electric font-bold text-[13.5px] inline-flex items-center gap-1.5 hover:gap-3 transition-all">View specs <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">{I.arrow}</svg></Link></div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      <div className="flex gap-2.5 mt-6">
        <button onClick={() => scroll(-1)} aria-label="Scroll left" className="w-11 h-11 rounded-full border border-line bg-white flex items-center justify-center hover:border-electric hover:text-electric transition-colors"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 rotate-180">{I.arrow}</svg></button>
        <button onClick={() => scroll(1)} aria-label="Scroll right" className="w-11 h-11 rounded-full border border-line bg-white flex items-center justify-center hover:border-electric hover:text-electric transition-colors"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">{I.arrow}</svg></button>
        <Link to="/products" className="ml-auto self-center font-display font-bold text-ink2 hover:text-electric text-[14.5px]">Open Hardware Specification Catalog →</Link>
      </div>
    </div>
  )
}

export default function Home() {
  const heroRef = useRef(null)
  useHeroIntro(heroRef)

  const heroSection = useCMSSection('home', 'hero', {
    badge: 'CRITICAL ENTERPRISE DEFENSE · PAKISTAN',
    videoUrl: './videos/hero-industrial.mp4',
    headlinePrefix: 'SECURING PAKISTAN’S',
    subheadline: 'The integrated security and telematics platform built for Pakistani enterprise. PTA-licensed GPS tracking, Dahua physical surveillance, and 24/7 human command verification.',
    ctaPrimary: { text: 'Request Security Audit', link: '/contact' },
    ctaSecondary: { text: 'Explore ESS Track', link: '/solutions#fleet' }
  })

  const marqueeSection = useCMSSection('home', 'marquee', { is_visible: true })
  const statsSection = useCMSSection('home', 'stats', {
    stats: [
      { val: 14200, suffix: '+', label: 'Assets tracked live on ESS Track', prefix: '' },
      { val: 10, suffix: '+', label: 'Years securing Pakistani enterprise', prefix: '' },
      { val: 15, suffix: ' min', label: 'Average dispatch response TAT', prefix: '< ' },
      { val: 100, suffix: '%', label: 'Hardware replacement warranty on rental', prefix: '' }
    ]
  })

  const [servicesList, setServicesList] = useState(SERVICES)
  const [liveStats, setLiveStats] = useState(null)

  useEffect(() => {
    // Fetch dynamic services
    fetch('/api/v1/services')
      .then(r => r.json())
      .then(d => {
        if (Array.isArray(d?.services) && d.services.length > 0) {
          const active = d.services.filter(s => s.is_active === 1 || s.is_active === true)
          if (active.length > 0) {
            setServicesList(active.map((s, idx) => ({
              n: String(idx + 1).padStart(2, '0'),
              t: s.title,
              d: s.description,
              img: s.image_url || './img/soc-wall.jpg',
              to: '/solutions#' + (s.category?.toLowerCase().includes('fleet') ? 'fleet' : s.category?.toLowerCase().includes('fire') ? 'fire' : 'physical'),
              tag: s.tagline || s.category
            })))
          }
        }
      })
      .catch(() => {})

    // Fetch dynamic stats
    fetch('/api/v1/stats')
      .then(r => r.json())
      .then(d => {
        if (Array.isArray(d?.stats) && d.stats.length > 0) {
          const active = d.stats.filter(s => s.is_active === 1 || s.is_active === true)
          if (active.length > 0) {
            setLiveStats(active.map(s => ({
              val: Number(s.value) || 0,
              suffix: s.unit || '',
              label: s.label,
              prefix: ''
            })))
          }
        }
      })
      .catch(() => {})
  }, [])

  const heroContent = heroSection?.content || {}

  return (
    <>
      {/* ================= HERO (SAMSARA-STYLE MONUMENTAL BANNER) ================= */}
      {heroSection?.isVisible !== false && (
        <VideoBg
          src={heroContent.videoUrl || './videos/hero-industrial.mp4'}
          poster="./img/hero-industrial-poster.jpg"
          scrubScale
          overlayStyle={{ background: 'linear-gradient(180deg, rgba(11,25,44,0.84) 0%, rgba(11,25,44,0.52) 45%, rgba(11,25,44,0.92) 100%)' }}
          className="-mt-[76px] min-h-[105svh] flex items-center"
        >
          <div ref={heroRef} className="w-full max-w-[1240px] mx-auto px-6 pt-[160px] pb-[95px] text-center text-white flex flex-col items-center justify-center" style={{ textAlign: 'center', width: '100%', margin: '0 auto' }}>
            <h1 className="hero-el font-hero font-black tracking-[-0.03em] uppercase leading-[0.96] text-[clamp(2.6rem,6.8vw,5.5rem)] text-white text-center w-full max-w-[1150px] mx-auto" style={{ textAlign: 'center', width: '100%', margin: '0 auto' }}>
              <span className="block overflow-hidden text-center w-full" style={{ textAlign: 'center', width: '100%' }}>
                <span className="hero-line block text-center w-full" style={{ textAlign: 'center', width: '100%' }}>
                  {heroContent.headlinePrefix || 'SECURING PAKISTAN’S'}
                </span>
              </span>
              <span className="block overflow-hidden mt-1 md:mt-2 pb-1 text-center w-full" style={{ textAlign: 'center', width: '100%' }}>
                <span className="hero-line block text-center w-full" style={{ textAlign: 'center', width: '100%' }}>
                  <Rotator words={WORDS} />
                </span>
              </span>
            </h1>

            <p className="hero-el text-slate-200 text-[17px] md:text-[20px] max-w-[740px] mx-auto mt-5 mb-8 leading-relaxed font-normal text-center w-full" style={{ textAlign: 'center', margin: '20px auto 32px', width: '100%' }}>
              {heroContent.subheadline || 'The integrated security and telematics platform built for Pakistani enterprise. PTA-licensed GPS tracking, Dahua physical surveillance, and 24/7 human command verification.'}
            </p>

            <div className="hero-el flex gap-4 justify-center items-center flex-wrap mx-auto" style={{ margin: '0 auto', justifyContent: 'center' }}>
              <Link
                to={heroContent.ctaPrimary?.link || '/contact'}
                className="bg-electric hover:bg-electric-dark text-white font-display font-bold text-[16px] px-8 py-4 rounded-[8px] inline-flex items-center gap-2.5 shadow-[0_12px_28px_-6px_rgba(29,78,216,0.35)] hover:-translate-y-0.5 transition-all"
              >
                {heroContent.ctaPrimary?.text || 'Request Security Audit'}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">{I.arrow}</svg>
              </Link>
              <Link
                to={heroContent.ctaSecondary?.link || '/solutions#fleet'}
                className="bg-white hover:bg-slate-100 text-slate-900 font-display font-bold text-[16px] px-8 py-4 rounded-[8px] inline-flex items-center gap-2.5 shadow-md hover:-translate-y-0.5 transition-all"
              >
                {heroContent.ctaSecondary?.text || 'Explore ESS Track'}
              </Link>
            </div>
          </div>
        </VideoBg>
      )}

      {marqueeSection?.isVisible !== false && <Marquee />}


      {/* ================= PHILOSOPHY ================= */}
      <section className="py-[110px]">
        <div className="max-w-[1280px] mx-auto px-6">
          <RevealLines className="font-display font-extrabold tracking-[-0.02em] leading-[1.14] text-[clamp(1.8rem,3.8vw,3rem)] text-ink max-w-[1000px] text-balance">
            <Line>Security fails at handovers.</Line>
            <Line><span className="text-mute">So we don't hand over — one team surveys,</span></Line>
            <Line><span className="text-mute">installs, monitors and maintains.</span></Line>
          </RevealLines>
          <Reveal delay={0.2} className="mt-8 flex gap-4 flex-wrap">
            <Link to="/about" className="font-display font-bold text-electric text-[16px] inline-flex items-center gap-2 hover:gap-4 transition-all">Our story <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-[18px] h-[18px]">{I.arrow}</svg></Link>
          </Reveal>
        </div>
      </section>

      {/* ================= SERVICES — sticky deck ================= */}
      <section className="pb-[110px]">
        <div className="max-w-[1280px] mx-auto px-6">
          <SectionHead eyebrow="What we engineer" title={'One partner\nfor the full security stack'} lede="From the perimeter fence to the cloud dashboard — surveyed, installed and monitored by a single accountable team." />
          <div className="relative">
            {servicesList.map((s, i) => (
              <div key={s.n} className="sticky mb-[4vh]" style={{ top: `${96 + i * 16}px` }}>
                <Reveal className="bg-white border border-line rounded-[22px] shadow-[0_18px_50px_-12px_rgba(15,23,42,0.14)] overflow-hidden">
                  <div className="grid md:grid-cols-2 min-h-[400px]">
                    <ParallaxImage src={s.img} alt={s.t} className="min-h-[260px]" />
                    <div className="p-9 md:p-12 flex flex-col justify-center">
                      <div className="flex items-center justify-between mb-5">
                        <span className="font-mono font-bold text-electric text-[14px]">{s.n}</span>
                        <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-mute bg-paper border border-line rounded-full px-3.5 py-1.5">{s.tag}</span>
                      </div>
                      <h3 className="font-display font-extrabold text-ink tracking-tight text-[clamp(1.5rem,2.6vw,2.1rem)] mb-4">{s.t}</h3>
                      <p className="text-mute text-[16px] mb-7">{s.d}</p>
                      <Link to={s.to} className="font-display font-bold text-electric inline-flex items-center gap-2 hover:gap-4 transition-all">Explore solution <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-[18px] h-[18px]">{I.arrow}</svg></Link>
                    </div>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PLATFORM ================= */}
      <VideoBg
        src="./videos/soc-operations.mp4"
        poster="./img/soc-wall.jpg"
        className="py-[120px] lg:py-[150px] min-h-[85vh] flex items-center"
        overlayStyle={{ background: 'linear-gradient(180deg, rgba(5,12,24,0.76) 0%, rgba(5,12,24,0.42) 48%, rgba(5,12,24,0.85) 100%)' }}
      >
        <div className="max-w-[1280px] mx-auto px-6 w-full">
          <SectionHead
            dark
            eyebrow="Connected operations"
            title={'Preview the ESS\nsoftware ecosystem'}
            lede="The same dashboards our clients open every morning — fleet, fuel, video and identity, unified."
          />
          <div className="mt-12 lg:mt-16">
            <Reveal><EcosystemHorizon /></Reveal>
          </div>
        </div>
      </VideoBg>

      {/* ================= SCRUB GALLERY ================= */}
      <HorizontalScrub
        eyebrow="Field deployments"
        title="Deployed where failure isn't an option"
        panels={[
          { img: './img/fleet-highway.jpg', tag: 'TELEMATICS', title: 'Nationwide fleet command', text: '14,200+ assets reporting live to the Karachi SOC — geofences, tamper detection and recovery ops around the clock.' },
          { img: './img/stadium.jpg', tag: 'EVENT SECURITY', title: 'PSL at National Stadium', text: 'Multi-channel surveillance command, crowd-flow screening and rehearsed emergency response for 30,000+ fans.' },
          { img: './img/cctv-engineer.jpg', tag: 'ENGINEERING', title: 'Installed by our own engineers', text: 'No subcontractor roulette. Surveyed, cabled, commissioned and maintained by ESSPL field teams.' },
          { img: './img/fire-panel.jpg', tag: 'LIFE SAFETY', title: 'Fire protection to code', text: 'NFPA-aligned detection, suppression and certified refilling — with the audit trail to prove it.' },
          { img: './img/screening.jpg', tag: 'SCREENING', title: 'Perimeter screening', text: 'Multi-zone walk-through gates and handheld scanners at stadiums, factories and corporate gates.' },
        ]}
      />

      {/* ================= STATS ================= */}
      {statsSection?.isVisible !== false && (
        <section className="py-[90px] bg-paper border-y border-line">
          <div className="max-w-[1280px] mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-5">
            {(liveStats || statsSection.content?.stats || [
              { val: 14200, suffix: '+', label: 'Assets tracked live on ESS Track', prefix: '' },
              { val: 10, suffix: '+', label: 'Years securing Pakistani enterprise', prefix: '' },
              { val: 15, suffix: ' min', label: 'Average dispatch response TAT', prefix: '< ' },
              { val: 100, suffix: '%', label: 'Hardware replacement warranty on rental', prefix: '' }
            ]).map((st, i) => (
              <Reveal key={st.label || i} delay={i * 0.08} className="bg-white border border-line rounded-2xl p-7 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] relative overflow-hidden group">
                <span className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-electric to-amber opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="font-display font-extrabold tracking-tight text-ink text-[clamp(1.9rem,3vw,2.6rem)]">
                  <CountUp to={Number(st.val) || 0} prefix={st.prefix || ''} suffix={st.suffix || ''} />
                </div>
                <div className="text-mute text-[14px] mt-1.5">{st.label}</div>
              </Reveal>
            ))}
          </div>
        </section>
      )}


      {/* ================= PRODUCTS ================= */}
      <section className="py-[110px]">
        <div className="max-w-[1280px] mx-auto px-6">
          <SectionHead eyebrow="Hardware hub" title={'Specified honestly.\nInstalled properly.'} lede="Genuine Dahua, ZKTeco and screening hardware with full specs and CE approval." />
          <ProductRail />
        </div>
      </section>

      {/* ================= ENTERPRISE IT & SOFTWARE SCRUB (APPLE-STYLE FRAME SCRUB) ================= */}
      <ImageScrubSection />

      {/* ================= ROI ================= */}
      <section className="py-[85px] bg-paper border-y border-line">
        <div className="max-w-[1140px] mx-auto px-6">
          <SectionHead
            eyebrow="Risk & ROI"
            title="What does operational insecurity cost you?"
            lede="Unmonitored assets and fragmented contractors create silent losses. We benchmark your operations to eliminate vulnerabilities."
          />
          <Reveal><Roi /></Reveal>
        </div>
      </section>

      {/* ================= PSL CASE ================= */}
      <VideoBg src="./videos/stadium-night.mp4" poster="./img/stadium.jpg" className="py-[130px]">
        <div className="max-w-[1280px] mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <RevealLines className="font-display font-extrabold tracking-[-0.02em] leading-[1.06] text-[clamp(2rem,4.2vw,3.4rem)] text-white">
            <Line>Securing PSL Cricket</Line>
            <Line><span className="text-slate-300">at National Stadium Karachi.</span></Line>
          </RevealLines>
          <Reveal delay={0.15} className="bg-white/[0.94] backdrop-blur-xl rounded-[20px] p-9 md:p-11 shadow-2xl">
            <span className="inline-block bg-amber-soft text-[#C25700] text-[11px] font-bold uppercase tracking-[0.1em] px-3.5 py-1.5 rounded-full mb-5">Reference deployment</span>
            <p className="text-ink2 text-[16px] mb-6">When 30,000+ fans fill a stadium, there is no second take. ESSPL delivered the multi-channel event surveillance command for Pakistan Super League fixtures in Karachi.</p>
            <ul className="space-y-3.5 mb-8">
              {[['Multi-channel surveillance command', 'Synchronized camera matrix with a single operational picture.'], ['Crowd-flow screening', 'Walk-through gates and handheld scanners at every entry tier.'], ['Emergency response protocol', 'Rehearsed escalation paths coordinated with venue security.']].map(([t, d]) => (
                <li key={t} className="flex gap-3.5">
                  <span className="w-6 h-6 shrink-0 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mt-0.5"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-3.5 h-3.5">{I.check}</svg></span>
                  <span className="text-[14.5px]"><strong className="text-ink">{t}</strong><span className="text-mute"> — {d}</span></span>
                </li>
              ))}
            </ul>
            <Link to="/solutions#rental" className="inline-flex bg-navy hover:bg-navy2 text-white font-display font-bold px-7 py-3.5 rounded-[10px] transition-colors">Discuss event security</Link>
          </Reveal>
        </div>
      </VideoBg>

      {/* ================= TESTIMONIALS ================= */}
      <section className="py-[110px]">
        <div className="max-w-[1280px] mx-auto px-6">
          <SectionHead eyebrow="Client voices" title="Trusted where failure isn't an option" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.n} delay={Math.min(i * 0.07, 0.28)} className="bg-white border border-line rounded-2xl p-8 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] hover:shadow-[0_18px_50px_-12px_rgba(15,23,42,0.16)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col">
                <div className="text-amber tracking-[3px] text-[15px] mb-4">★★★★★</div>
                <p className="text-ink2 text-[15.5px] flex-1">"{t.q}"</p>
                <div className="flex items-center gap-3.5 border-t border-line pt-5 mt-6">
                  <span className="w-12 h-12 rounded-full flex items-center justify-center text-white font-display font-extrabold shrink-0" style={{ background: 'linear-gradient(135deg,#0B192C,#1D4ED8)' }}>{t.n.split(' ').map(w => w[0]).join('')}</span>
                  <span><strong className="block text-ink text-[14.5px]">{t.n}</strong><span className="text-[12.5px] text-mute">{t.r}</span></span>
                </div>
              </Reveal>
            ))}
            <Reveal delay={0.3} className="rounded-2xl p-8 flex flex-col justify-between text-white relative overflow-hidden" >
              <div className="absolute inset-0" style={{ background: 'linear-gradient(150deg,#0B192C,#16324F)' }} />
              <div className="relative">
                <div className="text-amber tracking-[3px] text-[15px] mb-4">★★★★★</div>
                <p className="text-slate-200 text-[15.5px]">"Your deployment could be next. Every engagement starts with a free on-site security audit — no obligation, just an honest report."</p>
              </div>
              <Link to="/contact" className="relative mt-6 inline-flex bg-electric hover:bg-electric-dark text-white font-display font-bold px-6 py-3 rounded-[10px] w-fit transition-colors">Start with an audit</Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <VideoBg src="./videos/city-night.mp4" poster="./img/hero-facility.jpg" className="py-[130px]">
        <div className="max-w-[900px] mx-auto px-6 text-center">
          <RevealLines className="font-display font-extrabold tracking-[-0.02em] leading-[1.06] text-[clamp(2.2rem,4.6vw,3.8rem)] text-white text-balance">
            <Line>Let's engineer your</Line>
            <Line>security posture.</Line>
          </RevealLines>
          <Reveal delay={0.15}>
            <p className="text-slate-300 text-[17px] max-w-[560px] mx-auto mt-6 mb-10">Free on-site audit · PTA-licensed telematics · 24/7 Karachi dispatch. Tell us what keeps you up at night — we'll bring the plan.</p>
            <div className="flex gap-3.5 justify-center flex-wrap">
              <Link to="/contact" className="bg-electric hover:bg-electric-dark text-white font-display font-bold text-[16px] px-9 py-[17px] rounded-[10px] shadow-[0_8px_20px_-6px_rgba(29,78,216,.35)] hover:-translate-y-0.5 transition-all">Request Security Audit</Link>
              <a href="tel:+922134330887" className="bg-white/10 hover:bg-white/20 border border-white/30 backdrop-blur-md text-white font-display font-bold text-[16px] px-9 py-[17px] rounded-[10px] hover:-translate-y-0.5 transition-all">021-34330887</a>
            </div>
          </Reveal>
        </div>
      </VideoBg>
    </>
  )
}
