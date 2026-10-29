import { Link } from 'react-router-dom'

export const SERVICES_MARQUEE = [
  {
    num: '01',
    name: 'INTEGRATED PHYSICAL SECURITY',
    subtitle: 'DAHUA IP CCTV & PERIMETER ENGINEERING',
    tag: 'DESIGN & INSTALLATION',
    to: '/solutions#physical',
  },
  {
    num: '02',
    name: 'FLEET TELEMATICS & GPS COMMAND',
    subtitle: 'PTA-LICENSED SATELLITE TRACKING & RECOVERY',
    tag: '14,200+ ASSETS LIVE',
    to: '/solutions#fleet',
  },
  {
    num: '03',
    name: 'GENERATOR & FUEL TELEMETRY',
    subtitle: 'ULTRASONIC SENSING & THEFT LOGIC',
    tag: '±1% PROBE PRECISION',
    to: '/solutions#fuel',
  },
  {
    num: '04',
    name: 'NFPA FIRE & LIFE SAFETY',
    subtitle: 'ADDRESSABLE DETECTION & GAS SUPPRESSION',
    tag: 'NFPA 72 COMPLIANT',
    to: '/solutions#fire',
  },
  {
    num: '05',
    name: 'BIOMETRIC ACCESS & SCREENING',
    subtitle: 'ZKTECO TURNSTILES & WALK-THROUGH GATES',
    tag: '<0.8s VERIFICATION',
    to: '/solutions#physical',
  },
  {
    num: '06',
    name: 'ENTERPRISE IT & SOFTWARE',
    subtitle: 'CUSTOM CLIENT PORTALS, APIS & ERP',
    tag: 'SOFTWARE HOUSE & AMC',
    to: '/it-consultancy',
  },
  {
    num: '07',
    name: 'MANAGED CCTV RENTAL',
    subtitle: 'ZERO-CAPEX SURVEILLANCE INFRASTRUCTURE',
    tag: '100% REPLACEMENT SLA',
    to: '/solutions#rental',
  },
  {
    num: '08',
    name: '24/7 COMMAND SOC DISPATCH',
    subtitle: 'KARACHI RAPID EMERGENCY RESPONSE',
    tag: '<15 MIN DISPATCH TAT',
    to: '/contact',
  },
]

export default function Marquee() {
  const items = SERVICES_MARQUEE

  return (
    <div
      className="relative z-10 w-full bg-[#0B192C] border-y border-white/[0.08] overflow-hidden py-6 md:py-8 lg:py-10 select-none"
      aria-label="ESSPL Services Platform Marquee"
    >
      {/* Custom Keyframe Animation for Kinetic Marquee */}
      <style>{`
        @keyframes servicesKineticMarquee {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        .services-marquee-track {
          display: flex;
          width: max-content;
          animation: servicesKineticMarquee 48s linear infinite;
        }
        .services-marquee-track:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* Subtle Edge Dissolve Masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-20 md:w-32 z-10 bg-gradient-to-r from-[#0B192C] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-20 md:w-32 z-10 bg-gradient-to-l from-[#0B192C] to-transparent" />

      {/* Infinite Seamless Scrolling Track (Duplicated for Gapless Loop) */}
      <div className="services-marquee-track will-change-transform whitespace-nowrap">
        {/* Set 1 */}
        <div className="flex items-center gap-14 md:gap-20 lg:gap-28">
          {items.map((item, idx) => (
            <Link
              key={`set1-${idx}`}
              to={item.to}
              className="group flex items-center gap-4 text-left whitespace-nowrap py-1 transition-all shrink-0 cursor-pointer"
            >
              {/* Service Title (Giant Kinetic Typographic Scale) */}
              <span className="font-display font-extrabold text-[28px] sm:text-[42px] md:text-[58px] lg:text-[72px] tracking-tighter uppercase text-[#F5F4F1] group-hover:text-[#38BDF8] transition-colors leading-none">
                {item.name}
              </span>

              {/* Technical Spec Badge */}
              <span className="hidden sm:inline-flex font-mono text-[11px] md:text-[13px] text-white/50 border border-white/15 bg-white/[0.04] px-3 py-1 rounded-full uppercase tracking-wider font-semibold group-hover:border-[#38BDF8]/40 group-hover:text-white transition-all">
                {item.tag}
              </span>
            </Link>
          ))}
        </div>

        {/* Set 2 (Exact Duplicate for Seamless Loop) */}
        <div className="flex items-center gap-14 md:gap-20 lg:gap-28 ml-14 md:ml-20 lg:ml-28">
          {items.map((item, idx) => (
            <Link
              key={`set2-${idx}`}
              to={item.to}
              className="group flex items-center gap-4 text-left whitespace-nowrap py-1 transition-all shrink-0 cursor-pointer"
            >
              {/* Service Title (Giant Kinetic Typographic Scale) */}
              <span className="font-display font-extrabold text-[28px] sm:text-[42px] md:text-[58px] lg:text-[72px] tracking-tighter uppercase text-[#F5F4F1] group-hover:text-[#38BDF8] transition-colors leading-none">
                {item.name}
              </span>

              {/* Technical Spec Badge */}
              <span className="hidden sm:inline-flex font-mono text-[11px] md:text-[13px] text-white/50 border border-white/15 bg-white/[0.04] px-3 py-1 rounded-full uppercase tracking-wider font-semibold group-hover:border-[#38BDF8]/40 group-hover:text-white transition-all">
                {item.tag}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
