import { useState } from 'react'
import PageHero from '../components/PageHero.jsx'
import Reveal from '../components/Reveal.jsx'
import { I } from '../components/Navbar.jsx'
import { CORP } from '../data/site.js'

const ESS_TRACK_LOGIN_URL = 'https://esstrack.esspl.com.pk/login'

function ESSTrackCard() {
  const [u, setU] = useState('')
  const [p, setP] = useState('')
  const inputCls =
    'w-full border border-slate-200 bg-white rounded-[10px] px-4 py-3 text-[14.5px] text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-electric focus:ring-4 focus:ring-electric/10 transition shadow-sm'

  const handleLoginSubmit = (e) => {
    e.preventDefault()
    // Open production ESS Track portal in a new tab
    window.open(ESS_TRACK_LOGIN_URL, '_blank', 'noopener,noreferrer')
  }

  return (
    <Reveal className="bg-white border border-slate-200/90 rounded-[22px] shadow-[0_18px_50px_-12px_rgba(15,23,42,0.12)] overflow-hidden flex flex-col">
      <div className="p-8 pb-0">
        <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
          <span className="text-[11px] font-mono text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md">
            PTA Licensed · 24/7 SVR
          </span>
        </div>
        <h3 className="font-display font-extrabold text-slate-900 text-[24px] mb-1.5 tracking-tight">
          ESS Track Telematics Portal
        </h3>
        <p className="text-slate-600 text-[14.5px] leading-relaxed">
          High-frequency GPS tracking, live satellite telemetry, geofence breaches, and fuel sensor monitoring.
        </p>

        {/* Official URL Banner */}
        <div className="mt-4 p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3 text-[12.5px]">
          <div className="flex items-center gap-2 min-w-0">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-emerald-600 shrink-0">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            <span className="text-slate-500 truncate">Official Portal:</span>
            <span className="font-mono font-semibold text-slate-800 truncate">esstrack.esspl.com.pk/login</span>
          </div>
          <a
            href={ESS_TRACK_LOGIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-800 font-semibold text-[11.5px] shrink-0 inline-flex items-center gap-1 hover:underline"
          >
            Direct Link ↗
          </a>
        </div>
      </div>

      <div className="p-8 flex flex-col gap-5 flex-1">
        {/* Quick Launch & Sign In Form */}
        <form onSubmit={handleLoginSubmit} className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5 grid gap-3.5">
          <div>
            <label className="block text-[12px] font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
              Username or Fleet Email
            </label>
            <input
              value={u}
              onChange={(e) => setU(e.target.value)}
              placeholder="e.g. fleet@company.com or username"
              className={inputCls}
              autoComplete="username"
            />
          </div>
          <div>
            <label className="block text-[12px] font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
              Password
            </label>
            <input
              value={p}
              onChange={(e) => setP(e.target.value)}
              type="password"
              placeholder="••••••••••••"
              className={inputCls}
              autoComplete="current-password"
            />
          </div>

          <div className="pt-1 flex flex-col gap-2.5">
            <button
              type="submit"
              className="w-full bg-electric hover:bg-electric-dark text-white font-display font-bold text-[15px] rounded-[10px] py-3.5 transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 group"
            >
              <span>Sign in to ESS Track</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </button>

            <a
              href={ESS_TRACK_LOGIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 font-medium text-[13.5px] rounded-[10px] py-2.5 transition-colors flex items-center justify-center gap-1.5"
            >
              <span>Launch in New Tab (https://esstrack.esspl.com.pk/login)</span>
              <svg className="w-3.5 h-3.5 opacity-70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></svg>
            </a>
          </div>

          <p className="text-[11.5px] text-slate-500 text-center m-0">
            Encrypted with 256-bit TLS SSL · Hosted on secure Pakistani telematics infrastructure
          </p>
        </form>

        {/* Feature List */}
        <div className="space-y-2.5">
          <span className="text-[11.5px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
            Enterprise Fleet Capabilities
          </span>
          {[
            'Live GPS map with 4-second satellite updates & speed telemetry',
            'Geofence designer with instant WhatsApp, SMS & push breach alerts',
            'Driver behavior scorecards, harsh braking & 90-day historical replay',
            'Ultrasonic ±1% fuel tank dip telemetry & automated theft alerts',
            'Remote 24/7 engine immobilizer relay trigger & dispatch recovery ops',
          ].map((f) => (
            <div key={f} className="flex gap-2.5 text-[13.5px] text-slate-700">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5">
                {I.check}
              </svg>
              <span>{f}</span>
            </div>
          ))}
        </div>

        <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between text-[12px] text-slate-500">
          <span>Need login credentials?</span>
          <a href="tel:+922134330887" className="text-blue-600 font-semibold hover:underline">
            Call Dispatch: 021-34330887-89
          </a>
        </div>
      </div>
    </Reveal>
  )
}

function SupportTicketCard() {
  const [ticketId, setTicketId] = useState('')
  const [statusMsg, setStatusMsg] = useState('')

  const handleTicketCheck = (e) => {
    e.preventDefault()
    if (!ticketId.trim()) {
      setStatusMsg('Please enter a valid ticket number (e.g. ESS-1042).')
      return
    }
    setStatusMsg(`Checking ticket ${ticketId.toUpperCase()} with 24/7 NOC dispatch...`)
  }

  return (
    <Reveal className="bg-white border border-slate-200/90 rounded-[22px] shadow-[0_18px_50px_-12px_rgba(15,23,42,0.12)] overflow-hidden flex flex-col">
      <div className="p-8 pb-0">
        <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.1em] px-3.5 py-1.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200/60">
            24/7 Technical Operations
          </span>
          <span className="text-[11px] font-mono text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md">
            National NOC Desk
          </span>
        </div>
        <h3 className="font-display font-extrabold text-slate-900 text-[24px] mb-1.5 tracking-tight">
          CCTV & Hardware Support Portal
        </h3>
        <p className="text-slate-600 text-[14.5px] leading-relaxed">
          Log equipment faults, request Dahua camera re-aiming, and track technician SLA dispatch.
        </p>
      </div>

      <div className="p-8 flex flex-col gap-5 flex-1">
        {/* Ticket Lookup Form */}
        <form onSubmit={handleTicketCheck} className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5 grid gap-3.5">
          <div>
            <label className="block text-[12px] font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
              Ticket Number or Account ID
            </label>
            <input
              value={ticketId}
              onChange={(e) => setTicketId(e.target.value)}
              placeholder="e.g. ESS-1042 or account ID"
              className="w-full border border-slate-200 bg-white rounded-[10px] px-4 py-3 text-[14.5px] text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-electric focus:ring-4 focus:ring-electric/10 transition shadow-sm"
            />
          </div>

          <div className="flex gap-2">
            <button
              type="submit"
              className="flex-1 bg-navy hover:bg-slate-800 text-white font-display font-bold text-[14.5px] rounded-[10px] py-3 transition-colors shadow-sm"
            >
              Check Ticket Status
            </button>
            <a
              href="mailto:contact@esspl.com.pk?subject=New%20Support%20Ticket%20Request"
              className="px-4 py-3 bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 text-[13.5px] font-semibold rounded-[10px] transition-colors flex items-center justify-center shrink-0"
            >
              Raise New Ticket
            </a>
          </div>

          {statusMsg && (
            <p className="text-[12.5px] text-slate-700 bg-white border border-slate-200 rounded-lg p-3 m-0 font-mono">
              {statusMsg}
            </p>
          )}
        </form>

        {/* Live SLA & Features */}
        <div className="space-y-2.5">
          <span className="text-[11.5px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
            AMC Contract SLA Benefits
          </span>
          {[
            'Raise service tickets with site, floor plan & camera tag picker',
            'Live SLA timer with guaranteed 2 to 4 hour emergency on-site arrival',
            'Advance hardware swap-out from Karachi buffer inventory',
            'Dedicated field engineer assigned per commercial client contract',
          ].map((f) => (
            <div key={f} className="flex gap-2.5 text-[13.5px] text-slate-700">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4 text-blue-600 shrink-0 mt-0.5">
                {I.check}
              </svg>
              <span>{f}</span>
            </div>
          ))}
        </div>

        <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between text-[12px] text-slate-500">
          <span>Need 24/7 technical dispatch?</span>
          <a href="tel:+922134330887" className="text-blue-600 font-semibold hover:underline">
            Hotline: 021-34330887-89
          </a>
        </div>
      </div>
    </Reveal>
  )
}

export default function Portal() {
  return (
    <>
      <PageHero
        image="./img/soc-wall.jpg"
        crumb="Client Portal"
        title="Client Portal & Telematics Gateway"
        lede="Secure enterprise doorway to live ESS Track fleet GPS telemetry, CCTV sensor operations, and 24/7 technical support."
        badges={['Official Client Gateway', '256-Bit SSL Encrypted', 'PTA Licensed']}
      />

      <section className="py-[72px] bg-[#f8fafc]">
        <div className="max-w-[1240px] mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* Primary ESS Track Telematics Card */}
            <ESSTrackCard />

            {/* CCTV & Support Tickets Card */}
            <SupportTicketCard />
          </div>

          {/* Onboarding & Provisioning Banner */}
          <Reveal className="mt-10 bg-white border border-slate-200/90 rounded-2xl p-8 flex flex-col md:flex-row md:items-center gap-6 justify-between shadow-sm">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-blue-700 uppercase tracking-widest mb-1.5">
                <span className="w-2 h-2 rounded-full bg-blue-600" />
                Corporate Client Onboarding
              </div>
              <h3 className="font-display font-bold text-slate-900 text-[20px] mb-1">
                Need enterprise credentials or account provisioning?
              </h3>
              <p className="text-slate-600 text-[14.5px] m-0">
                Accounts are provisioned by our engineering desk. Contact our team at{' '}
                <a href={`mailto:${CORP.emails.contact}`} className="text-blue-600 font-semibold hover:underline">
                  {CORP.emails.contact}
                </a>{' '}
                or call our headquarters hotline at{' '}
                <a href="tel:+922134330887" className="text-slate-900 font-semibold hover:underline">
                  +92 21 34330887-89
                </a>
                .
              </p>
            </div>
            <div className="grid grid-cols-3 gap-3 shrink-0">
              {['Role-Based Access', 'Activity Audit Logs', 'PTA-Licensed Hosting'].map((t) => (
                <span
                  key={t}
                  className="text-center text-[12px] font-semibold text-slate-700 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 shadow-xs"
                >
                  {t}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
