import PageHero from '../components/PageHero.jsx'
import SectionHead from '../components/SectionHead.jsx'
import ESSTrackSubNav from '../components/ESSTrackSubNav.jsx'
import ESSTrackChatbot from '../components/ESSTrackChatbot.jsx'
import { Link } from 'react-router-dom'
import { ArrowRight, Wrench, Shield, CheckCircle2 } from 'lucide-react'

export default function ESSTrackHardware() {
  const specs = [
    { label: 'GNSS Engine', val: 'High-sensitivity GPS/GLONASS engine with -165 dBm tracking and AGPS cold-start assist' },
    { label: 'GSM / Cellular', val: 'Quad-band 3G/2G communication with automatic carrier roaming across Pakistan' },
    { label: 'Backup Battery', val: 'Rechargeable Li-Ion backup battery providing 48-72 hours standby during power disconnect' },
    { label: 'Internal Storage', val: '10,000 coordinate flash memory buffer during cellular blackouts' },
    { label: 'Cutoff Relay', val: 'Opto-isolated 40A solid-state engine starter cut-off relay' },
    { label: 'Inputs & Telemetry', val: 'Ignition sense, panic SOS input, door opening trigger, temperature sensor port' },
    { label: 'Thermal Tolerance', val: '-40°C to +85°C (Tested for interior vehicle cabin temperatures in Pakistani summers)' },
    { label: 'Licensing', val: 'PTA Type Approved, CE, FCC, RoHS certified' }
  ]

  return (
    <div className="esstrack-theme bg-white text-ink2 font-sans selection:bg-electric selection:text-white">
      <PageHero
        video="./videos/fleet-tracker-highway.mp4"
        crumb="Hardware Specifications"
        title="Industrial tracking hardware engineered for Pakistan."
        lede="Designed for extreme heat, voltage spikes, and cellular terrain without voiding OEM vehicle electrical warranties."
        badges={['PTA Type Approved', 'OEM Warranty Safe', 'Li-Ion Standby']}
      />

      <ESSTrackSubNav />

      
          {/* Visual Hardware Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="rounded-[16px] bg-white border border-line overflow-hidden shadow-xs">
              <img src="./img/hero-video-poster.jpg" alt="Concealed Tracker Unit" className="w-full h-44 object-cover" />
              <div className="p-5">
                <span className="text-[11px] font-display font-bold tracking-wider text-electric uppercase">Sub-System 01</span>
                <h4 className="font-display font-bold text-ink text-[16px] mt-1">Concealed VTU Telematics Unit</h4>
                <p className="text-[13px] text-mute mt-1.5 leading-relaxed">Multi-GNSS satellite receiver with internal non-volatile coordinate buffer.</p>
              </div>
            </div>

            <div className="rounded-[16px] bg-white border border-line overflow-hidden shadow-xs">
              <img src="./img/cctv-engineer.jpg" alt="Relay and Harness Installation" className="w-full h-44 object-cover" />
              <div className="p-5">
                <span className="text-[11px] font-display font-bold tracking-wider text-electric uppercase">Sub-System 02</span>
                <h4 className="font-display font-bold text-ink text-[16px] mt-1">40A Cutoff Starter Relay</h4>
                <p className="text-[13px] text-mute mt-1.5 leading-relaxed">Opto-isolated solid-state cut-off mechanism that guarantees zero electrical feedback to car ECU.</p>
              </div>
            </div>

            <div className="rounded-[16px] bg-white border border-line overflow-hidden shadow-xs">
              <img src="./img/genset.jpg" alt="Multi-sensor telemetry" className="w-full h-44 object-cover" />
              <div className="p-5">
                <span className="text-[11px] font-display font-bold tracking-wider text-electric uppercase">Sub-System 03</span>
                <h4 className="font-display font-bold text-ink text-[16px] mt-1">External Sensor Telemetry Port</h4>
                <p className="text-[13px] text-mute mt-1.5 leading-relaxed">Digital 1-wire port for cold-chain digital probes, cabin audio mic, or ultrasonic sensors.</p>
              </div>
            </div>
          </div>

          {/* Technical Data Sheet */}
      <section className="py-[80px]">
        <div className="max-w-[1080px] mx-auto px-6">
          <SectionHead
            eyebrow="Data Sheet"
            title="VTU 3G/2G telematics specification matrix."
            lede="Detailed electronic and communications telemetry specifications."
          />

          <div className="bg-white rounded-[16px] border border-line shadow-xs overflow-hidden">
            <div className="divide-y divide-line">
              {specs.map((s, i) => (
                <div key={i} className="p-5 sm:grid sm:grid-cols-12 sm:gap-6 items-center hover:bg-paper/60 transition-colors">
                  <div className="sm:col-span-4 font-display font-bold text-ink text-[14.5px]">{s.label}</div>
                  <div className="sm:col-span-8 text-[13.5px] text-mute mt-1 sm:mt-0 font-medium">{s.val}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Installation Standard */}
          <div className="mt-14 p-8 sm:p-10 rounded-[16px] bg-paper border border-line">
            <span className="text-[12px] font-bold tracking-[0.16em] uppercase text-electric block mb-2">Fitting Standard</span>
            <h3 className="font-display font-extrabold text-ink text-[22px] mb-4">
              Warranty-Safe Doorstep Installation
            </h3>
            <p className="text-[15px] text-mute leading-relaxed max-w-2xl mb-8">
              Every tracker is concealed within interior vehicle frame cavities by certified automotive electronics technicians. We use non-intrusive automotive T-taps to ensure zero cutting of OEM wiring harnesses.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-line">
              <div>
                <strong className="text-ink text-[14.5px] block font-display font-bold mb-1">Concealed Fitting</strong>
                <p className="text-[13px] text-mute">Undetectable placement behind dashboard or trim panels.</p>
              </div>
              <div>
                <strong className="text-ink text-[14.5px] block font-display font-bold mb-1">Anti-Tamper Circuit</strong>
                <p className="text-[13px] text-mute">Instant alert if external battery power cable is severed.</p>
              </div>
              <div>
                <strong className="text-ink text-[14.5px] block font-display font-bold mb-1">Doorstep Service</strong>
                <p className="text-[13px] text-mute">Installation at your home or company depot in major cities.</p>
              </div>
            </div>

            <div className="mt-8">
              <Link
                to="/ess-track/packages"
                className="inline-flex font-display font-bold px-7 py-3.5 rounded-[10px] bg-electric hover:bg-electric-dark text-white text-[14px] shadow-xs"
              >
                Select Package & Schedule Fitting
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ESSTrackChatbot />
    </div>
  )
}
