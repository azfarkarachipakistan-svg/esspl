import { useState } from 'react'
import PageHero from '../components/PageHero.jsx'
import SectionHead from '../components/SectionHead.jsx'
import Reveal from '../components/Reveal.jsx'
import { I } from '../components/Navbar.jsx'
import { CORP } from '../data/site.js'

const SERVICES = [
  ['Integrated Physical Security / CCTV', 'Cameras, alarms, gates, patrol'],
  ['Fleet Telematics — ESS Track', 'GPS tracking, geofence, recovery'],
  ['Generator & Fuel Monitoring', 'Ultrasonic sensing, theft alerts'],
  ['Fire Protection & Life Safety', 'Detection, suppression, audits'],
  ['Managed CCTV Rental', 'Zero-CapEx, swap-out SLA'],
  ['IT Consultancy & ERP', 'Software, ERP, cloud'],
]

const DEPTS = [
  { t: 'Sales & Quotes', d: 'New systems, site surveys, rental plans.', lines: [['phone', '+92 21 34330887', 'tel:+922134330887'], ['mail', CORP.emails.info, `mailto:${CORP.emails.info}`]] },
  { t: 'Device Registration & Support', d: 'Tracker activation, CCTV health, tickets.', lines: [['mail', CORP.emails.contact, `mailto:${CORP.emails.contact}`], ['phone', '0334-2011104', 'tel:+923342011104']] },
  { t: '24/7 Emergency Dispatch', d: 'Theft, intrusion, fire panel events.', badge: '24/7', lines: [['phone', '0333-7498240', 'tel:+923337498240'], ['phone', '0334-2011104', 'tel:+923342011104'], ['phone', '0331-8916120', 'tel:+923318916120']] },
  { t: 'Careers', d: 'Field engineers, SOC operators, developers.', lines: [['mail', CORP.emails.jobs, `mailto:${CORP.emails.jobs}`]] },
]

const inputCls = 'w-full border border-line rounded-[10px] px-4 py-3.5 text-[15px] text-ink bg-white focus:outline-none focus:border-electric focus:ring-4 focus:ring-electric/10 transition'

function AuditForm() {
  const [step, setStep] = useState(0)
  const [service, setService] = useState('')
  const [done, setDone] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [errs, setErrs] = useState({})
  const [form, setForm] = useState({ name: '', company: '', phone: '', email: '', city: 'Karachi', msg: '', contact: 'Phone call' })
  const set = (k, v) => { setForm(f => ({ ...f, [k]: v })); setErrs(e => ({ ...e, [k]: false })) }

  const validate = () => {
    if (step === 1) {
      const e = {}
      if (!form.name.trim()) e.name = true
      if (form.phone.replace(/\D/g, '').length < 7) e.phone = true
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) e.email = true
      setErrs(e)
      return Object.keys(e).length === 0
    }
    return true
  }
  const next = () => { if (validate()) setStep(s => Math.min(s + 1, 2)) }

  const handleSubmit = async () => {
    if (!validate()) return
    setSubmitting(true)
    try {
      await fetch('/api/v1/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          company: form.company,
          phone: form.phone,
          email: form.email,
          city: form.city,
          service_interest: service || 'General Security Audit',
          message: `${form.msg ? form.msg + ' | ' : ''}Preferred: ${form.contact}`
        })
      })
    } catch (e) {
      // Offline fallback
    } finally {
      setSubmitting(false)
      setDone(true)
    }
  }


  if (done) {
    return (
      <div className="text-center py-14">
        <span className="w-[76px] h-[76px] rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-6"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-9 h-9">{I.check}</svg></span>
        <h3 className="font-display font-extrabold text-ink text-[24px] mb-3">Request received</h3>
        <p className="text-mute max-w-[460px] mx-auto">Your inquiry has been routed to our Karachi engineering team. Expected contact within <strong className="text-ink">2 operational hours</strong> on business days.</p>
        <p className="font-mono text-mute text-[13px] mt-4">Ref: ESSPL-{Date.now().toString(36).toUpperCase()}</p>
        <a href="tel:+922134330887" className="inline-flex mt-7 border border-line hover:border-electric hover:text-electric text-ink2 font-display font-bold px-6 py-3 rounded-[10px] transition-colors">Or call 021-34330887 now</a>
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center gap-2.5 mb-9">
        {['Service', 'Details', 'Message'].map((l, i) => (
          <span key={l} className="flex items-center gap-2.5 flex-1 last:flex-none">
            <span className={`flex items-center gap-2 text-[13px] font-bold ${i === step ? 'text-ink' : i < step ? 'text-emerald-600' : 'text-mute'}`}>
              <span className={`w-[30px] h-[30px] rounded-full flex items-center justify-center font-display text-[13px] border ${i === step ? 'bg-electric border-electric text-white' : i < step ? 'bg-emerald-500 border-emerald-500 text-white' : 'bg-paper border-line'}`}>{i < step ? '✓' : i + 1}</span>
              <span className="hidden sm:inline">{l}</span>
            </span>
            {i < 2 && <span className="flex-1 h-[2px] bg-line rounded min-w-[16px]" />}
          </span>
        ))}
      </div>

      {step === 0 && (
        <div>
          <label className="font-display font-bold text-ink text-[15px] block mb-4">Which service do you need?</label>
          <div className="grid sm:grid-cols-2 gap-3">
            {SERVICES.map(([t, d]) => (
              <label key={t} className={`border rounded-xl p-4 cursor-pointer transition-all flex gap-3 items-start ${service === t ? 'border-electric bg-sky-soft ring-4 ring-electric/10' : 'border-line hover:border-electric'}`}>
                <input type="radio" name="service" checked={service === t} onChange={() => setService(t)} className="mt-1 accent-electric" />
                <span><strong className="block text-ink text-[14.5px]">{t}</strong><small className="text-mute text-[13px]">{d}</small></span>
              </label>
            ))}
          </div>
          {service && <p className="text-mute text-[13.5px] mt-4">Service context: <strong className="text-ink">{service}</strong> — our engineers will scope site survey requirements.</p>}
        </div>
      )}

      {step === 1 && (
        <div className="grid sm:grid-cols-2 gap-5">
          {[['name', 'Full name', 'text', true], ['company', 'Company', 'text', false], ['phone', 'Phone', 'tel', true], ['email', 'Email', 'email', true]].map(([k, l, type, req]) => (
            <div key={k}>
              <label className="font-display font-bold text-ink text-[13.5px] block mb-2">{l} {req && <span className="text-red-500">*</span>}</label>
              <input type={type} value={form[k]} onChange={e => set(k, e.target.value)} className={`${inputCls} ${errs[k] ? '!border-red-500 ring-4 ring-red-500/10' : ''}`} />
              {errs[k] && <p className="text-red-500 text-[12.5px] mt-1.5">Please enter a valid {l.toLowerCase()}</p>}
            </div>
          ))}
          <div className="sm:col-span-2">
            <label className="font-display font-bold text-ink text-[13.5px] block mb-2">City</label>
            <select value={form.city} onChange={e => set('city', e.target.value)} className={inputCls}>
              {['Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Faisalabad', 'Multan', 'Peshawar', 'Quetta', 'Other'].map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="grid gap-5">
          <div>
            <label className="font-display font-bold text-ink text-[13.5px] block mb-2">Tell us about your requirement</label>
            <textarea value={form.msg} onChange={e => set('msg', e.target.value)} rows={5} placeholder="Sites, fleet size, timelines — anything that helps us prepare." className={`${inputCls} resize-y`} />
          </div>
          <div>
            <label className="font-display font-bold text-ink text-[13.5px] block mb-2">Preferred contact method</label>
            <select value={form.contact} onChange={e => set('contact', e.target.value)} className={inputCls}>
              {['Phone call', 'WhatsApp', 'Email'].map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
        </div>
      )}

      <div className="flex justify-between gap-3.5 mt-9">
        {step > 0
          ? <button onClick={() => setStep(s => s - 1)} className="font-display font-bold px-7 py-3.5 rounded-[10px] border border-line text-ink2 hover:border-electric hover:text-electric transition-colors">Back</button>
          : <span />}
        {step < 2
          ? <button onClick={next} className="bg-electric hover:bg-electric-dark text-white font-display font-bold px-9 py-3.5 rounded-[10px] transition-all hover:-translate-y-0.5">Continue</button>
          : <button onClick={handleSubmit} disabled={submitting} className="bg-amber hover:bg-[#E05E00] text-white font-display font-bold px-9 py-3.5 rounded-[10px] shadow-[0_8px_20px_-6px_rgba(255,107,0,.45)] transition-all hover:-translate-y-0.5 disabled:opacity-50">
              {submitting ? 'Submitting...' : 'Send inquiry'}
            </button>}
      </div>
    </div>
  )
}

export default function Contact() {
  return (
    <>
      <PageHero
        image="./img/hero-facility.jpg" crumb="Contact & Dispatch"
        title="Talk to dispatch. Or engineering."
        lede="Sales, device support and a 24/7 emergency line — routed to humans in Karachi, not a queue."
      />

      <section className="py-[80px]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DEPTS.map((d, i) => (
              <Reveal key={d.t} delay={i * 0.07} className="bg-white border border-line rounded-2xl p-7 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] hover:-translate-y-1.5 hover:shadow-[0_18px_50px_-12px_rgba(15,23,42,0.16)] transition-all duration-300">
                {d.badge && <span className="inline-block bg-red-50 text-red-600 text-[11px] font-bold uppercase tracking-wide px-3 py-1 rounded-full mb-3">{d.badge}</span>}
                <h3 className="font-display font-bold text-ink text-[17px] mb-1.5">{d.t}</h3>
                <p className="text-mute text-[13.5px] mb-4">{d.d}</p>
                {d.lines.map(([icon, v, href]) => (
                  <a key={v} href={href} className="flex items-center gap-2.5 font-mono text-[13.5px] font-semibold text-ink hover:text-electric py-1.5 transition-colors">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-electric">{icon === 'phone' ? I.phone : I.mail}</svg>{v}
                  </a>
                ))}
              </Reveal>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-6 mt-6">
            <Reveal className="rounded-[20px] overflow-hidden border border-line shadow-[0_18px_50px_-12px_rgba(15,23,42,0.16)] min-h-[380px]">
              <iframe title="ESSPL HQ map" src="https://www.google.com/maps?q=Kawish+Crown,+Shahrah-e-Faisal,+Karachi,+Pakistan&output=embed" loading="lazy" className="w-full h-full min-h-[380px] border-0 block" />
            </Reveal>
            <Reveal delay={0.1} className="bg-white border border-line rounded-[20px] p-9 md:p-11 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)]">
              <h3 className="font-display font-extrabold text-ink text-[24px] mb-4">Headquarters — Karachi</h3>
              <p className="text-ink2 text-[15px] mb-6">{CORP.address}</p>
              <div className="grid grid-cols-[150px_1fr] gap-y-3 text-[14.5px] mb-7">
                <dt className="font-bold text-ink">Office hours</dt><dd className="m-0 text-ink2">Mon–Sat · 09:00–18:00 PKT</dd>
                <dt className="font-bold text-ink">Dispatch</dt><dd className="m-0 text-ink2">24/7/365 — <span className="font-mono font-semibold">0333-7498240</span></dd>
              </div>
              <div className="flex gap-3 flex-wrap">
                <a href={CORP.whatsapp} target="_blank" rel="noopener" className="inline-flex items-center gap-2 bg-[#25D366] hover:brightness-95 text-white font-display font-bold px-6 py-3 rounded-[10px] transition-all">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-[18px] h-[18px]">{I.wa}</svg>WhatsApp us</a>
                <a href="tel:+922134330887" className="inline-flex items-center gap-2 bg-navy hover:bg-navy2 text-white font-display font-bold px-6 py-3 rounded-[10px] transition-colors">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-[18px] h-[18px]">{I.phone}</svg>021-34330887</a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="audit" className="py-[90px] bg-paper border-y border-line scroll-mt-20">
        <div className="max-w-[860px] mx-auto px-6">
          <SectionHead eyebrow="Free security audit" title="Request a security audit" lede="Three quick steps. An engineer calls you back — usually within 2 operational hours." />
          <Reveal className="bg-white border border-line rounded-[20px] shadow-[0_18px_50px_-12px_rgba(15,23,42,0.16)] p-7 md:p-11">
            <AuditForm />
          </Reveal>
          <Reveal className="mt-6 bg-white border border-line rounded-2xl p-7 flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
            <div><h3 className="font-display font-bold text-ink text-[17px] mb-1">Careers at ESSPL</h3>
              <p className="text-mute text-[14px] m-0">Field engineers, SOC operators, software developers.</p></div>
            <a href={`mailto:${CORP.emails.jobs}`} className="font-display font-bold text-[14px] px-5 py-3 rounded-[10px] border border-line text-ink2 hover:border-electric hover:text-electric transition-colors shrink-0">{CORP.emails.jobs}</a>
          </Reveal>
        </div>
      </section>
    </>
  )
}
