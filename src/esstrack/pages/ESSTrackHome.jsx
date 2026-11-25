import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import SectionHead from '../components/SectionHead.jsx'
import Reveal, { RevealLines, Line } from '../components/Reveal.jsx'
import ParallaxImage from '../components/ParallaxImage.jsx'
import ESSTrackSubNav from '../components/ESSTrackSubNav.jsx'
import ESSTrackVideoScrub from '../components/ESSTrackVideoScrub.jsx'
import ESSTrackChatbot from '../components/ESSTrackChatbot.jsx'
import { CheckCircle2, ArrowRight, ShieldCheck, MapPin, Bell, Clock, Smartphone, Radio } from 'lucide-react'

function CheckItem({ children }) {
  return (
    <li className="flex gap-3">
      <span className="w-5 h-5 shrink-0 rounded-full flex items-center justify-center mt-0.5 bg-sky-soft text-electric">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-3.5 h-3.5"><polyline points="20 6 9 17 4 12" /></svg>
      </span>
      <span className="text-[15px] text-ink2">{children}</span>
    </li>
  )
}

export default function ESSTrackHome() {
  const [packages, setPackages] = useState([])

  useEffect(() => {
    fetch('/api/v1/esstrack/packages')
      .then(r => r.json())
      .then(d => {
        if (d.packages) setPackages(d.packages.filter(p => p.plan_type === 'rental').slice(0, 3))
      })
      .catch(() => { })
  }, [])

  return (
    <div className="esstrack-theme bg-white text-ink2 font-sans selection:bg-electric selection:text-white">
      <PageHero
        video="./videos/fleet-tracker-highway.mp4"
        crumb="ESS-Track"
        title="PTA-licensed vehicle telematics & recovery."
        lede="Satellite GPS tracking, emergency engine cut-off, and 24/7 central SOC recovery assistance across Pakistan."
        badges={['PTA Licensed Operator', 'SECP Registered', '24/7 Karachi SOC', '10+ Years in Field']}
      />

      <ESSTrackSubNav />

      {/* Banner 1: ESS-Track Fleet Tracking & Monitoring */}
      <section className="w-full bg-black border-b border-line">
        <div className="max-w-[1440px] mx-auto">
          <img
            src="./img/banner1.png"
            alt="ESS Track — Fleet Tracking / Monitoring"
            className="w-full h-auto block"
          />
        </div>
      </section>

      {/* Overview Split with High-Res Imagery */}
      <section className="py-[90px] scroll-mt-24">
        <div className="max-w-[1280px] mx-auto px-6 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <Reveal>
            <div className="relative">
              <ParallaxImage
                src="./img/soc-wall.jpg"
                alt="ESSPL Telematics SOC"
                className="rounded-[20px] shadow-[0_18px_50px_-12px_rgba(15,23,42,0.12)] aspect-[4/3]"
              />
              {/* Overlay Telemetry Pill / Portal Direct Link */}
              <div className="absolute bottom-5 left-5 right-5 p-4 rounded-[14px] bg-white/95 backdrop-blur-md border border-line shadow-md flex items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] text-slate-500 uppercase font-bold tracking-wide">Central Control Room</span>
                  <strong className="text-[14px] font-display text-ink block">Karachi Telematics Operations</strong>
                </div>
                <a
                  href="https://esstrack.esspl.com.pk/login"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[12.5px] font-display font-bold text-electric hover:text-white bg-sky-soft hover:bg-electric px-3.5 py-2 rounded-lg transition-all shadow-2xs shrink-0 cursor-pointer"
                  title="Direct Login to ESS-Track Web Fleet Command"
                >
                  <span>Portal Login</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-3 h-3">
                    <path d="M7 17L17 7M17 7H7M17 7V17" />
                  </svg>
                </a>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <span className="inline-block text-[12px] font-bold tracking-[0.16em] uppercase mb-4 text-electric">
                Fleet Telematics & Recovery
              </span>
            </Reveal>
            <RevealLines className="font-display font-extrabold tracking-[-0.02em] leading-[1.1] text-[clamp(1.8rem,3vw,2.5rem)] text-ink mb-5">
              Every asset, accounted for.
            </RevealLines>
            <Reveal delay={0.1}>
              <p className="text-mute text-[16px] mb-7 leading-relaxed">
                Operating under a formal PTA vehicle-tracking licence since 2009, ESS-Track provides enterprise visibility over prime movers, reefer trucks, corporate fleets, and private vehicles throughout Pakistan.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <ul className="space-y-3.5 mb-8">
                <CheckItem>Live GPS tracking with 5-second polling on European server software</CheckItem>
                <CheckItem>24/7 human-staffed Karachi Security Operations Center (SOC)</CheckItem>
                <CheckItem>Direct Police 15 and CPLC liaison for stolen asset recovery</CheckItem>
                <CheckItem>Opto-isolated remote starter cutoff relay for safe engine immobilization</CheckItem>
              </ul>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/ess-track/packages"
                  className="inline-flex font-display font-bold px-7 py-3.5 rounded-[10px] bg-electric hover:bg-electric-dark text-white shadow-[0_8px_20px_-6px_rgba(212,105,22,0.35)] transition-all hover:-translate-y-0.5 text-[14px]"
                >
                  View Packages & Pricing
                </Link>
                <Link
                  to="/ess-track/hardware"
                  className="inline-flex font-display font-bold px-6 py-3.5 rounded-[10px] bg-white hover:bg-paper text-ink border border-line text-[14px] transition-colors"
                >
                  Hardware Specifications
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= SCROLL-DRIVEN VIDEO SCRUB SECTION ================= */}
      <ESSTrackVideoScrub />

      {/* Visual Image Grid: Capabilities */}
      <section className="py-[90px] bg-paper border-y border-line">
        <div className="max-w-[1280px] mx-auto px-6">
          <SectionHead
            eyebrow="Capabilities"
            title="Engineered for local road & cellular conditions."
            lede="Multi-network roaming SIMs, non-volatile memory, and military-grade GNSS receivers built to withstand heat and signal drops."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="rounded-[16px] bg-white border border-line overflow-hidden shadow-xs flex flex-col justify-between">
              <img src="./img/fleet-highway.jpg" alt="Fleet tracking" className="w-full h-48 object-cover" />
              <div className="p-7">
                <h3 className="font-display font-bold text-ink text-[18px] mb-2">Real-Time Street Mapping</h3>
                <p className="text-[14px] text-mute leading-relaxed">
                  Precise vehicle positioning on Google Maps with turn-by-turn route replay, live speed telemetry, and ignition detection.
                </p>
              </div>
            </div>

            <div className="rounded-[16px] bg-white border border-line overflow-hidden shadow-xs flex flex-col justify-between">
              <img src="./img/cctv-engineer.jpg" alt="Anti-tamper fitting" className="w-full h-48 object-cover" />
              <div className="p-7">
                <h3 className="font-display font-bold text-ink text-[18px] mb-2">Proactive Anti-Tamper Alerts</h3>
                <p className="text-[14px] text-mute leading-relaxed">
                  Instant automated phone calls if power cables are cut, vehicle leaves city boundaries, or unauthorized ignition triggers.
                </p>
              </div>
            </div>

            <div className="rounded-[16px] bg-white border border-line overflow-hidden shadow-xs flex flex-col justify-between">
              <img src="./img/genset.jpg" alt="Cold-chain and fuel monitoring" className="w-full h-48 object-cover" />
              <div className="p-7">
                <h3 className="font-display font-bold text-ink text-[18px] mb-2">Sensor & Cold-Chain Telemetry</h3>
                <p className="text-[14px] text-mute leading-relaxed">
                  Support for refrigerated truck temperature sensors and fuel level monitoring with immediate threshold breach alerts.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Banner 2: Network Security Monitoring */}
      <section className="bg-white pt-12">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="max-w-[1040px] mx-auto rounded-[16px] overflow-hidden border border-line shadow-xs bg-white">
            <img
              src="./img/banner2.png"
              alt="Network Security Monitoring"
              className="w-full h-auto block"
            />
          </div>
        </div>
      </section>

      {/* Visual Mobile App Mockup Section */}
        <section className="py-[80px] bg-white">
          <div className="max-w-[1280px] mx-auto px-6 grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-block text-[12px] font-bold tracking-[0.16em] uppercase text-electric">
                Mobile App Experience
              </span>
              <h2 className="font-display font-extrabold tracking-[-0.02em] leading-[1.1] text-[clamp(1.8rem,3vw,2.5rem)] text-ink">
                Direct telemetry & control from your pocket.
              </h2>
              <p className="text-mute text-[16px] leading-relaxed">
                Available on iOS and Android, the ESS-Track mobile app gives owners and fleet dispatchers full commanding authority over their vehicles 24 hours a day.
              </p>

              <div className="space-y-3.5 pt-2">
                <CheckItem>Live map tracking with 5-second coordinate refreshes</CheckItem>
                <CheckItem>Emergency one-touch remote engine cutoff command</CheckItem>
                <CheckItem>Custom geofence perimeter drawing with instant notification</CheckItem>
                <CheckItem>Over-speeding audio alerts and trip logs with export</CheckItem>
              </div>

              <div className="pt-4">
                <Link
                  to="/ess-track/packages"
                  className="inline-flex font-display font-bold px-7 py-3.5 rounded-[10px] bg-electric hover:bg-electric-dark text-white text-[14px] shadow-sm"
                >
                  Choose a Package with Free Mobile App
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-center">
              <div className="relative max-w-[340px] p-3 rounded-[36px] bg-slate-900 shadow-2xl border-4 border-slate-800">
                <img
                  src="./img/app-interface.png"
                  alt="ESS-Track Mobile Application"
                  className="w-full h-auto rounded-[28px] object-cover"
                />
                {/* Floating feature tag */}
                <div className="absolute -bottom-4 -left-6 bg-white p-3.5 rounded-[14px] shadow-lg border border-line text-xs space-y-0.5">
                  <span className="font-bold text-ink block font-display">Engine Cutoff Ready</span>
                  <span className="text-emerald-700 text-[11.5px] font-semibold">Relay Online · Ready</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Packages Strip */}
        <section className="py-[90px] bg-paper border-t border-line">
          <div className="max-w-[1280px] mx-auto px-6">
            <SectionHead
              eyebrow="Pricing"
              title="Transparent packages. Zero hidden fees."
              lede="Choose from starter tracking, European-standard gold plans, or comprehensive fleet packages."
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {packages.map((pkg) => (
                <div
                  key={pkg.id}
                  className={`p-8 rounded-[16px] bg-white border flex flex-col justify-between transition-all shadow-xs hover:shadow-md ${pkg.popular ? 'border-electric ring-1 ring-electric/20' : 'border-line'
                    }`}
                >
                  <div>
                    <span className="inline-block text-[11px] font-bold text-mute uppercase tracking-wider mb-2">
                      {pkg.popular ? 'Most Selected' : 'Rental Plan'}
                    </span>
                    <h3 className="font-display font-extrabold text-ink text-[20px]">{pkg.name}</h3>
                    <div className="mt-3 flex items-baseline gap-1">
                      <span className="text-[32px] font-extrabold text-ink font-display tracking-tight">{pkg.price}</span>
                      <span className="text-[13px] text-mute">{pkg.unit || '/Total'}</span>
                    </div>

                    <div className="mt-6 pt-5 border-t border-line space-y-2.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-mute block">Includes</span>
                      {pkg.features?.slice(0, 5).map((f, i) => (
                        <div key={i} className="flex items-start gap-2 text-[13.5px] text-ink2">
                          <CheckCircle2 size={15} className="text-emerald-600 shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 pt-5 border-t border-line">
                    <Link
                      to="/ess-track/packages"
                      className={`w-full py-3 rounded-[8px] font-display font-bold text-[13.5px] flex items-center justify-center gap-2 transition-colors ${pkg.popular
                          ? 'bg-electric hover:bg-electric-dark text-white'
                          : 'bg-paper hover:bg-slate-200 text-ink'
                        }`}
                    >
                      <span>View Plan & Book</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link
                to="/ess-track/packages"
                className="inline-flex font-display font-bold text-electric hover:underline text-[14px]"
              >
                Compare all 9 rental & device packages →
              </Link>
            </div>
          </div>
        </section>

        <ESSTrackChatbot />
    </div>
  )
}
