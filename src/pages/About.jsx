import { useState, useEffect, useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import PageHero from '../components/PageHero.jsx'
import SectionHead from '../components/SectionHead.jsx'
import Reveal, { RevealLines, Line } from '../components/Reveal.jsx'
import CountUp from '../components/CountUp.jsx'
import ParallaxImage from '../components/ParallaxImage.jsx'
import { I } from '../components/Navbar.jsx'

gsap.registerPlugin(ScrollTrigger)

const TIMELINE = [
  ['2013', 'Founded in Karachi', 'Electronic Safety & Security begins as an electronic security systems integrator.'],
  ['2015', 'PTA licence + ESS Track', 'Secured the PTA vehicle-tracking licence and launched the ESS Track telematics platform.'],
  ['2018', 'Enterprise networks', 'Multi-branch CCTV and biometric attendance networks for enterprise clients.'],
  ['2021–24', 'PSL stadium command', 'Stadium surveillance and tactical event-security command for PSL tournaments at National Stadium Karachi.'],
  ['2026', 'Fuel telematics + rental', 'Generator fuel intelligence and zero-CapEx managed CCTV rental go live.'],
]

function Timeline() {
  const ref = useRef(null)
  const barRef = useRef(null)
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(barRef.current, { scaleY: 0 }, {
        scaleY: 1, ease: 'none', transformOrigin: 'top',
        scrollTrigger: { trigger: ref.current, start: 'top 70%', end: 'bottom 60%', scrub: 0.6 },
      })
      gsap.utils.toArray('.tl-item').forEach((el) => {
        gsap.fromTo(el, { x: 44, opacity: 0 }, {
          x: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 82%', once: true },
        })
      })
    }, ref)
    return () => ctx.revert()
  }, [])
  return (
    <div ref={ref} className="relative pl-10">
      <div className="absolute left-[9px] top-2 bottom-2 w-[2px] bg-line rounded" />
      <div ref={barRef} className="absolute left-[9px] top-2 bottom-2 w-[2px] bg-gradient-to-b from-electric to-amber rounded" style={{ transform: 'scaleY(0)' }} />
      {TIMELINE.map(([yr, t, d]) => (
        <div key={yr} className="tl-item relative pb-10 last:pb-0">
          <span className="absolute -left-[37px] top-1.5 w-[15px] h-[15px] rounded-full bg-white border-[3.5px] border-electric shadow" />
          <div className="font-mono font-bold text-electric text-[13.5px]">{yr}</div>
          <h3 className="font-display font-bold text-ink text-[18px] mt-1 mb-1.5">{t}</h3>
          <p className="text-mute text-[14.5px] m-0">{d}</p>
        </div>
      ))}
    </div>
  )
}

export default function About() {
  const [leaders, setLeaders] = useState([])
  const [metrics, setMetrics] = useState([
    { to: 14200, suffix: '+', label: 'Assets tracked live' },
    { to: 10, suffix: '+', label: 'Years in the field' },
    { to: 214, suffix: '', label: 'Cameras at PSL venues' },
    { to: 100, suffix: '%', label: 'Rental hardware warranty' }
  ])

  useEffect(() => {
    // Fetch leadership
    fetch('/api/v1/leadership')
      .then(r => r.json())
      .then(d => {
        if (Array.isArray(d?.leadership) && d.leadership.length > 0) {
          setLeaders(d.leadership.filter(l => l.is_active === 1 || l.is_active === true || l.is_active === undefined))
        }
      })
      .catch(() => {})

    // Fetch stats
    fetch('/api/v1/stats')
      .then(r => r.json())
      .then(d => {
        if (Array.isArray(d?.stats) && d.stats.length > 0) {
          const active = d.stats.filter(s => s.is_active === 1 || s.is_active === true)
          if (active.length > 0) {
            setMetrics(active.map(s => ({
              to: Number(s.value) || 0,
              suffix: s.unit || '',
              label: s.label
            })))
          }
        }
      })
      .catch(() => {})
  }, [])

  return (
    <>
      <PageHero
        image="./img/office-team.jpg" crumb="About Us"
        title="A decade of engineered trust."
        lede="10+ years designing, installing and maintaining mission-critical facility safety, enterprise telematics and physical security across Pakistan."
        badges={['PTA Licensed Operator', 'SECP Registered', '10+ Years']}
      />

      <section className="py-[100px]">
        <div className="max-w-[1280px] mx-auto px-6 grid lg:grid-cols-2 gap-14 items-start">
          <div>
            <SectionHead center={false} eyebrow="Heritage" title={'Built in Karachi.\nTrusted nationwide.'} />
            <Timeline />
          </div>
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <ParallaxImage src="./img/office-team.jpg" alt="ESSPL engineering team, Karachi HQ" className="rounded-[20px] shadow-[0_18px_50px_-12px_rgba(15,23,42,0.2)] aspect-[4/4.4]" />
              <p className="font-mono text-[12px] text-mute mt-3">ESSPL engineering team · Karachi HQ</p>
            </Reveal>
            <Reveal delay={0.1} className="mt-6 bg-navy text-white rounded-2xl p-8 relative overflow-hidden">
              <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full" style={{ background: 'radial-gradient(circle,rgba(29,78,216,.25),transparent 70%)' }} />
              <p className="relative font-display text-[19px] leading-relaxed text-slate-200">“We own the outcome end-to-end — the survey, the hardware, the monitoring, the 3 AM call. That is what a security partner is.”</p>
              <p className="relative text-slate-500 text-[13px] mt-4 font-semibold">— Leadership, ESSPL</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= LEADERSHIP TEAM ================= */}
      {leaders.length > 0 && (
        <section className="py-[90px] border-t border-line bg-white">
          <div className="max-w-[1280px] mx-auto px-6">
            <SectionHead eyebrow="Executive Governance" title="Leadership & Engineering Directors" lede="Pioneering enterprise electronic security, PTA-compliant telematics, and 24/7 mission-critical operations across Pakistan." />
            <div className="grid md:grid-cols-3 gap-6 mt-10">
              {leaders.map((leader, i) => (
                <div key={leader.id || i} className="bg-paper border border-line rounded-2xl p-6 flex flex-col justify-between hover:border-electric/40 transition-all shadow-xs">
                  <div>
                    <div className="w-16 h-16 rounded-xl bg-electric/10 text-electric font-display font-bold text-xl flex items-center justify-center mb-4 overflow-hidden border border-electric/20">
                      {leader.image_url && (leader.image_url.startsWith('http') || leader.image_url.startsWith('./') || leader.image_url.startsWith('/')) ? (
                        <img src={leader.image_url} alt={leader.name} className="w-full h-full object-cover" />
                      ) : (
                        <span>{leader.name.split(' ').map(n => n[0]).join('')}</span>
                      )}
                    </div>
                    <h3 className="font-display font-bold text-ink text-[18px] mb-1">{leader.name}</h3>
                    <div className="text-electric font-mono text-[12px] font-bold uppercase tracking-wider mb-3">
                      {leader.role} {leader.designation ? `· ${leader.designation}` : ''}
                    </div>
                    <p className="text-slate-600 text-[14px] leading-relaxed mb-4">{leader.bio}</p>
                  </div>
                  {leader.email && (
                    <div className="pt-3 border-t border-line text-[12.5px] text-mute font-mono">
                      {leader.email}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-[100px] bg-paper border-y border-line">
        <div className="max-w-[1280px] mx-auto px-6">
          <SectionHead eyebrow="What drives us" title="Mission, vision & values" />
          <div className="grid md:grid-cols-3 gap-5">
            {[
              ['Mission', 'Democratizing reliable and cost-effective security — enterprise-grade protection engineered for Pakistani operating realities and budgets.'],
              ['Vision', 'To be the most valued business partner for safety, security and operational visibility.'],
              ['Values', 'Engineering integrity. 24/7 ownership. Compliance first — SECP and PTA. Response measured in minutes, not days.'],
            ].map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.08} className="bg-white border border-line rounded-2xl p-8 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] hover:-translate-y-1.5 hover:shadow-[0_18px_50px_-12px_rgba(15,23,42,0.16)] transition-all duration-300 relative overflow-hidden">
                <span className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-electric to-amber" />
                <h3 className="font-display font-extrabold text-ink text-[20px] mb-3">{t}</h3>
                <p className="text-mute text-[15px] m-0">{d}</p>
              </Reveal>
            ))}
          </div>
          <div className="grid md:grid-cols-2 gap-5 mt-5">
            {[
              ['SECP — Registered corporate entity', 'Incorporation and filings in good standing. Verification documents available on request.'],
              ['PTA — Licensed CVAS operator', 'Licensed vehicle-tracking operator meeting spectrum and service obligations.'],
            ].map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.08} className="bg-white border border-line rounded-2xl p-8 flex gap-5 items-start">
                <span className="w-12 h-12 shrink-0 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">{I.shield}</svg></span>
                <div><div className="flex items-center gap-3 flex-wrap mb-1.5"><h3 className="font-display font-bold text-ink text-[17px] m-0">{t}</h3><span className="bg-emerald-50 text-emerald-700 text-[11px] font-bold uppercase tracking-wide px-3 py-1 rounded-full">Verified</span></div>
                  <p className="text-mute text-[14px] m-0">{d}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-[100px]">
        <div className="max-w-[1280px] mx-auto px-6">
          <SectionHead eyebrow="Quality policy" title="How we keep every deployment honest" />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {metrics.map((m, i) => (
              <Reveal key={m.label || i} delay={i * 0.07} className="text-center bg-white border border-line rounded-2xl p-8">
                <div className="font-display font-extrabold text-ink text-[2.4rem] tracking-tight">
                  <CountUp to={m.to} suffix={m.suffix} />
                </div>
                <div className="text-mute text-[14px] mt-2">{m.label}</div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 text-center">
            <Link to="/contact" className="inline-flex bg-electric hover:bg-electric-dark text-white font-display font-bold text-[16px] px-9 py-4 rounded-[10px] shadow-[0_8px_20px_-6px_rgba(29,78,216,.35)] hover:-translate-y-0.5 transition-all">Work with ESSPL</Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
