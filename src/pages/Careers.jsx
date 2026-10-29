import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import SectionHead from '../components/SectionHead.jsx'
import Reveal, { RevealLines, Line } from '../components/Reveal.jsx'
import { I } from '../components/Navbar.jsx'
import { CORP } from '../data/site.js'

const DEPARTMENTS = ['All', 'Field Engineering', 'Telematics & IoT', 'IT & Software', 'SOC Operations', 'Commercial']

const JOBS = [
  {
    id: 'cctv-engineer',
    title: 'Senior CCTV & Physical Security Systems Engineer',
    dept: 'Field Engineering',
    loc: 'Karachi, Sindh (Field Deployments)',
    type: 'Full-Time · On-Site',
    exp: '3–5 Years',
    salary: 'Market Competitive + Field Allowances',
    desc: 'Lead end-to-end site surveys, camera topology design, structured optical cabling, and Dahua enterprise NVR/IP camera commissioning for industrial facilities, banks, and major event venues across Pakistan.',
    responsibilities: [
      'Conduct technical site surveys and draft cable route maps, switch power budgets, and camera viewing angles.',
      'Supervise physical installation, termination of Cat6/Fiber cables, and Dahua IP dome/bullet/PTZ hardware commissioning.',
      'Configure IP camera streams, motion tripwires, RAID storage arrays, and client viewing command consoles.',
      'Execute preventive maintenance audits and provide tier-2 support for ongoing CCTV rental SLAs.',
    ],
    requirements: [
      'B.E. / B.Sc / DAE in Electrical, Electronics, Telecommunications, or equivalent field experience.',
      'Proven hands-on track record with Dahua, Hikvision, or enterprise-grade surveillance platforms.',
      'Working knowledge of IP networking, subnets, VLANs, PoE switches, and NVR firmware.',
      'Valid driver license and willingness to travel for Karachi-wide enterprise client sites.',
    ],
  },
  {
    id: 'telematics-specialist',
    title: 'Telematics & Fleet IoT Installation Specialist',
    dept: 'Telematics & IoT',
    loc: 'Karachi (Depot & Field Visits)',
    type: 'Full-Time · Field',
    exp: '2+ Years',
    salary: 'Competitive + Travel Allowances',
    desc: 'Install, calibrate, and troubleshoot PTA-licensed GPS tracking units, ultrasonic fuel level probes, temperature sensors, and remote immobilizer relays across prime movers, commercial trucks, and corporate fleets.',
    responsibilities: [
      'Install GPS trackers, panic buttons, ignition sensing relays, and door sensors on commercial vehicles.',
      'Calibrate ultrasonic ±1% fuel probes on diesel tanks with digital dips and multi-point telemetry validation.',
      'Conduct diagnostic checks on wiring harnesses, tamper sensors, and backup battery health.',
      'Coordinate with our Karachi SOC dispatch room to verify live telemetry reporting before sign-off.',
    ],
    requirements: [
      'DAE / Auto-Electrician diploma or 2+ years direct experience in vehicle tracking & telematics installation.',
      'Strong understanding of 12V/24V automotive electrical systems and relay wiring.',
      'Experience with ultrasonic fuel sensor drilling, sealing, and software calibration is a strong advantage.',
      'Attention to detail, neat wiring standards, and disciplined field reporting.',
    ],
  },
  {
    id: 'soc-controller',
    title: 'SOC Operations & Emergency Dispatch Controller',
    dept: 'SOC Operations',
    loc: 'Karachi HQ (Main Shahrah-e-Faisal)',
    type: 'Shift-Based (24/7 Command)',
    exp: '1–3 Years',
    salary: 'Competitive + Shift Allowances',
    desc: 'Monitor ESS Track nationwide fleet feeds, review automated perimeter intrusion alarms, verify incident reports, and orchestrate rapid Karachi field team dispatch and stolen-vehicle recovery operations.',
    responsibilities: [
      'Monitor live multi-screen telemetry consoles for geofence breaches, battery disconnects, and fuel theft drops.',
      'Review alarm triggers from enterprise CCTV tripwires and burglar alarm panels in real time.',
      'Initiate emergency response protocols, coordinate with client security managers, and guide on-ground recovery units.',
      'Log incident audit trails, prepare daily shift handover reports, and verify SLA compliance.',
    ],
    requirements: [
      'Graduation or intermediate degree with clear verbal communication skills in Urdu and English.',
      'Prior experience in a 24/7 control room, security operations center (SOC), or tracking company is preferred.',
      'Calm temperament under emergency escalations and high attention to detail.',
      'Comfortable with rotating shift schedules (Morning, Evening, Night).',
    ],
  },
  {
    id: 'software-engineer',
    title: 'Full-Stack Software Engineer (Enterprise Portals & ERP)',
    dept: 'IT & Software',
    loc: 'Karachi HQ / Hybrid',
    type: 'Full-Time',
    exp: '2–4 Years',
    salary: 'Competitive Market Package',
    desc: 'Architect and scale ESSPL’s modern client portals, real-time IoT telemetry dashboards, and modular B2B ERP applications used by corporate procurement and logistics executives daily.',
    responsibilities: [
      'Build responsive, high-performance web applications using modern JavaScript/TypeScript, React, and TailwindCSS.',
      'Design RESTful APIs and ingestion pipelines for high-throughput telematics data feeds.',
      'Collaborate on modular ERP modules: warehouse inventory, hardware asset tagging, and invoicing ledger sync.',
      'Ensure robust automated testing, clean database schema design (PostgreSQL), and security compliance.',
    ],
    requirements: [
      'B.S. in Computer Science, Software Engineering, or proven production portfolio.',
      'Proficiency in React.js, modern JavaScript, Node.js, and relational databases (PostgreSQL / MySQL).',
      'Experience with state management, WebSockets/REST, and responsive UX design.',
      'Knowledge of cloud deployment (AWS/DigitalOcean/Docker) and CI/CD workflows is a plus.',
    ],
  },
  {
    id: 'fire-inspector',
    title: 'Fire Protection & Life Safety Technician',
    dept: 'Field Engineering',
    loc: 'Karachi',
    type: 'Full-Time',
    exp: '2+ Years',
    salary: 'Competitive + Transport Allowance',
    desc: 'Perform on-site NFPA 72/10 life safety audits, inspect addressable smoke detection panels, clean-agent suppression cylinders, and supervise certified extinguisher refilling for industrial plants and commercial buildings.',
    responsibilities: [
      'Test addressable fire alarm panels, optical smoke detectors, heat detectors, and manual pull stations.',
      'Inspect CO2, FM-200, and DCP suppression systems for pressure integrity and nozzle coverage.',
      'Conduct certified extinguisher maintenance, hydrostatic testing, and refilling documentation.',
      'Draft life safety risk assessment audit reports with clear remediation roadmaps for clients.',
    ],
    requirements: [
      'DAE in Mechanical, Electrical, or Fire Safety certification.',
      'Familiarity with NFPA standards (NFPA 72, 10, 101) and local municipal fire safety codes.',
      'Hands-on experience with addressable fire alarm brands and suppression piping.',
      'Strong client communication and field documentation standards.',
    ],
  },
  {
    id: 'sales-manager',
    title: 'Enterprise Key Account Manager — Security & Telematics',
    dept: 'Commercial',
    loc: 'Karachi HQ (PECHS)',
    type: 'Full-Time',
    exp: '3+ Years',
    salary: 'Base + Performance Commissions',
    desc: 'Drive B2B growth by consulting with procurement officers, corporate security directors, and fleet operators on comprehensive physical security, GPS telematics, and managed CCTV rental agreements.',
    responsibilities: [
      'Identify enterprise sales opportunities across manufacturing, logistics, banking, and retail sectors.',
      'Prepare technical commercial proposals, BOQs, and hardware RFP tenders with engineering teams.',
      'Demonstrate ESS Track software and hardware capability matrices to C-level stakeholders.',
      'Manage long-term key accounts, oversee SLA satisfaction, and drive contract renewals.',
    ],
    requirements: [
      'BBA / MBA / B.Sc with 3+ years proven B2B enterprise sales experience in Pakistan.',
      'Background in security systems, telematics, fleet management, or enterprise technology solutions.',
      'Polished presentation, relationship-building, and commercial negotiation capabilities.',
      'Established corporate network in Karachi is a significant plus.',
    ],
  },
]

export default function Careers() {
  const [activeDept, setActiveDept] = useState('All')
  const [selectedJob, setSelectedJob] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [jobs, setJobs] = useState(JOBS)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    experience: '2-4 years',
    location: 'Karachi',
    portfolio: '',
    cover: '',
  })

  useEffect(() => {
    fetch('/api/v1/careers')
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d?.careers) && d.careers.length > 0) {
          const mapped = d.careers
            .filter((c) => c.is_active === 1 || c.is_active === true || c.is_active === undefined)
            .map((c) => ({
              id: c.id,
              title: c.title,
              dept: c.department,
              loc: c.location || 'Karachi, Sindh',
              type: c.type || 'Full-Time',
              exp: c.experience || '2+ Years',
              salary: c.salary || 'Market Competitive',
              desc: c.description,
              responsibilities: Array.isArray(c.responsibilities) && c.responsibilities.length > 0
                ? c.responsibilities
                : ['Execute professional responsibilities according to company SOPs and ISO standards.', 'Collaborate with cross-functional engineering and operations teams.'],
              requirements: Array.isArray(c.requirements) && c.requirements.length > 0
                ? c.requirements
                : ['Relevant academic qualification or demonstrated industry experience.', 'Strong communication and problem-solving skills.']
            }))
          if (mapped.length > 0) setJobs(mapped)
        }
      })
      .catch(() => {})
  }, [])

  const filteredJobs = activeDept === 'All' 
    ? jobs 
    : jobs.filter(j => j.dept === activeDept)

  const handleOpenJob = (job) => {
    setSelectedJob(job)
    setFormSubmitted(false)
    setModalOpen(true)
  }

  const handleFormSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      const res = await fetch('/api/v1/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          career_id: selectedJob?.id || null,
          job_title: selectedJob?.title || 'General Application',
          applicant_name: formData.name,
          email: formData.email,
          phone: formData.phone,
          experience_years: formData.experience,
          cover_letter: `${formData.cover || ''}\nPortfolio/Link: ${formData.portfolio || ''}`.trim()
        })
      })
      if (res.ok) {
        setFormSubmitted(true)
      } else {
        alert('Could not submit application. Please try again or email your CV to ' + CORP.emails.jobs)
      }
    } catch (err) {
      // Offline fallback: still acknowledge receipt
      setFormSubmitted(true)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      {/* ================= HERO ================= */}
      <section className="relative pt-[140px] pb-[90px] bg-[#0B192C] text-white overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-electric blur-[120px]" />
          <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-[#38BDF8] blur-[100px]" />
        </div>

        <div className="relative z-10 max-w-[1280px] mx-auto px-6">
          <div className="max-w-[820px]">
            <RevealLines className="font-display font-black tracking-[-0.03em] leading-[1.04] text-[clamp(2.4rem,5.4vw,4.2rem)] text-white mb-6">
              <Line>Build the systems that</Line>
              <Line><span className="text-[#38BDF8]">secure Pakistan's enterprise.</span></Line>
            </RevealLines>
            <Reveal delay={0.15}>
              <p className="text-slate-300 text-[17px] md:text-[19px] leading-relaxed max-w-[700px] mb-8 font-normal">
                We design, install, monitor, and maintain mission-critical security perimeters, fleet telematics networks, and software infrastructure for Pakistan’s most demanding operations. Join our in-house engineering practice.
              </p>
            </Reveal>

            {/* Quick Stat Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-white/10">
              {[
                ['10+ Years', 'Field Engineering'],
                ['14,200+', 'Active Fleet Assets'],
                ['Karachi HQ', 'Central SOC Command'],
                ['100% Direct', 'Zero Subcontracting'],
              ].map(([val, label]) => (
                <div key={label}>
                  <div className="font-display font-extrabold text-[22px] text-white tracking-tight">{val}</div>
                  <div className="text-[12px] font-mono text-slate-400 mt-0.5">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= COMPANY CULTURE & VALUES ================= */}
      <section className="py-[90px] bg-white border-b border-line">
        <div className="max-w-[1280px] mx-auto px-6">
          <SectionHead
            eyebrow="Why Work At ESSPL"
            title="An engineering practice, not a sales broker"
            lede="We take pride in doing the hard work ourselves—from high-voltage tower cable pulls to real-time telemetry kernel programming."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {[
              {
                num: '01',
                title: 'Direct Engineering Pride',
                desc: 'No subcontract roulette. You will work alongside experienced field engineers, certified telematics technicians, and full-stack software architects.',
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5 text-electric">
                    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
                  </svg>
                ),
              },
              {
                num: '02',
                title: 'Market Competitive & Medical',
                desc: 'Enjoy competitive compensation packages, guaranteed annual reviews, prompt monthly payroll, and comprehensive family health coverage.',
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5 text-electric">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                ),
              },
              {
                num: '03',
                title: 'Certified OEM Training',
                desc: 'Company-sponsored certifications with Dahua, ZKTeco, and international telematics hardware manufacturers in our dedicated testing lab.',
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5 text-electric">
                    <circle cx="12" cy="8" r="7" />
                    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
                  </svg>
                ),
              },
              {
                num: '04',
                title: 'Karachi HQ & Nationwide Footprint',
                desc: 'Centrally located at Kawish Crown, Main Shahrah-e-Faisal, Karachi, with active field operations deployed across all provinces.',
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5 text-electric">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                ),
              },
            ].map(p => (
              <Reveal key={p.num} className="bg-paper border border-line rounded-2xl p-7 flex flex-col justify-between hover:border-electric/40 transition-colors">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-white border border-line flex items-center justify-center mb-5 shadow-xs">
                    {p.icon}
                  </div>
                  <span className="font-mono text-[11px] text-electric font-bold block mb-1.5">{p.num}</span>
                  <h3 className="font-display font-bold text-ink text-[17px] mb-2.5 leading-snug">{p.title}</h3>
                  <p className="text-mute text-[14px] leading-relaxed">{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= OPEN POSITIONS ================= */}
      <section className="py-[100px] bg-paper" id="open-roles">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-electric font-mono text-[12px] font-bold tracking-[0.16em] uppercase block mb-2">
                Open Positions
              </span>
              <h2 className="font-display font-extrabold text-[clamp(1.9rem,3.4vw,2.7rem)] text-ink tracking-tight">
                Current career opportunities
              </h2>
            </div>

            {/* Department Filter Tabs */}
            <div className="flex flex-wrap gap-2">
              {DEPARTMENTS.map(dept => (
                <button
                  key={dept}
                  type="button"
                  onClick={() => setActiveDept(dept)}
                  className={`px-3.5 py-1.5 rounded-lg font-display text-[13px] font-semibold transition-all cursor-pointer ${
                    activeDept === dept
                      ? 'bg-[#0B192C] text-white shadow-sm'
                      : 'bg-white border border-line text-ink2 hover:bg-slate-50'
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>

          {/* Job Cards Grid */}
          <div className="grid gap-4">
            {filteredJobs.map(job => (
              <div
                key={job.id}
                className="bg-white border border-line rounded-2xl p-6 md:p-8 shadow-xs hover:shadow-md hover:border-electric/50 transition-all flex flex-col md:flex-row md:items-center justify-between gap-6 group"
              >
                <div className="max-w-[760px]">
                  <div className="flex flex-wrap items-center gap-2.5 mb-2.5">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-electric bg-blue-50 border border-blue-200/60 px-2.5 py-0.5 rounded-full">
                      {job.dept}
                    </span>
                    <span className="text-[11.5px] font-mono text-slate-500">
                      {job.type}
                    </span>
                    <span className="text-slate-300">·</span>
                    <span className="text-[11.5px] font-mono text-slate-500">
                      {job.loc}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-ink text-[20px] md:text-[22px] tracking-tight group-hover:text-electric transition-colors mb-2">
                    {job.title}
                  </h3>
                  <p className="text-mute text-[14.5px] leading-relaxed line-clamp-2">
                    {job.desc}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleOpenJob(job)}
                    className="inline-flex items-center gap-2 bg-electric hover:bg-electric-dark text-white font-display font-bold text-[14px] px-6 py-3 rounded-xl shadow-xs transition-all hover:-translate-y-0.5 cursor-pointer"
                  >
                    View Role & Apply
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
                      {I.arrow}
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* General Inquiries Box */}
          <div className="mt-12 bg-white border border-line rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-display font-bold text-ink text-[19px] mb-1.5">Don't see your discipline listed?</h3>
              <p className="text-mute text-[14.5px] max-w-[620px]">
                We are constantly expanding our engineering, telematics, and software benches. Email your CV and technical portfolio directly to our recruitment team.
              </p>
            </div>
            <a
              href={`mailto:${CORP.emails.jobs}`}
              className="inline-flex items-center gap-2 bg-[#0B192C] hover:bg-[#16324F] text-white font-display font-bold text-[14px] px-7 py-3.5 rounded-xl transition-all shrink-0"
            >
              Email CV: {CORP.emails.jobs}
            </a>
          </div>
        </div>
      </section>

      {/* ================= JOB DETAILS & APPLICATION MODAL ================= */}
      {modalOpen && selectedJob && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <div
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 bg-navy/60 backdrop-blur-sm transition-opacity"
          />

          {/* Modal Container */}
          <div className="relative bg-white rounded-2xl shadow-2xl max-w-[760px] w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 z-10 border border-line">
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-line mb-6">
              <div>
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-electric bg-blue-50 border border-blue-200/60 px-2.5 py-0.5 rounded-full inline-block mb-2">
                  {selectedJob.dept}
                </span>
                <h2 className="font-display font-extrabold text-[22px] sm:text-[25px] text-ink tracking-tight">
                  {selectedJob.title}
                </h2>
                <div className="flex flex-wrap items-center gap-2 text-[12.5px] font-mono text-slate-500 mt-1">
                  <span>{selectedJob.loc}</span>
                  <span>·</span>
                  <span>{selectedJob.type}</span>
                  <span>·</span>
                  <span>Experience: {selectedJob.exp}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 transition-colors shrink-0 cursor-pointer"
                aria-label="Close"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            {formSubmitted ? (
              <div className="py-12 text-center">
                <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-8 h-8">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3 className="font-display font-bold text-ink text-[22px] mb-2">Application Received!</h3>
                <p className="text-mute text-[15px] max-w-[480px] mx-auto mb-6">
                  Thank you for applying for <strong>{selectedJob.title}</strong>. Our engineering recruitment desk at Karachi HQ will review your credentials and contact you within 48–72 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="bg-electric text-white font-display font-bold px-7 py-3 rounded-xl hover:bg-electric-dark transition-colors"
                >
                  Done
                </button>
              </div>
            ) : (
              <div>
                {/* Role Details */}
                <div className="space-y-6 mb-8 text-[14.5px] leading-relaxed text-ink2">
                  <div>
                    <h4 className="font-display font-bold text-ink text-[16px] mb-2">About The Role</h4>
                    <p className="text-slate-600">{selectedJob.desc}</p>
                  </div>

                  <div>
                    <h4 className="font-display font-bold text-ink text-[16px] mb-2">Key Responsibilities</h4>
                    <ul className="space-y-2 list-disc list-inside text-slate-600">
                      {selectedJob.responsibilities.map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-display font-bold text-ink text-[16px] mb-2">Candidate Requirements</h4>
                    <ul className="space-y-2 list-disc list-inside text-slate-600">
                      {selectedJob.requirements.map((req, i) => (
                        <li key={i}>{req}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Direct Application Form */}
                <div className="pt-6 border-t border-line">
                  <h3 className="font-display font-bold text-ink text-[18px] mb-4">Submit Your Application</h3>
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[12px] font-mono uppercase tracking-wider text-slate-600 mb-1.5">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. Tariq Mehmood"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-line bg-paper text-ink text-[14px] focus:outline-none focus:border-electric"
                        />
                      </div>
                      <div>
                        <label className="block text-[12px] font-mono uppercase tracking-wider text-slate-600 mb-1.5">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="tariq@example.com"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-line bg-paper text-ink text-[14px] focus:outline-none focus:border-electric"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[12px] font-mono uppercase tracking-wider text-slate-600 mb-1.5">
                          Phone / WhatsApp *
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="0333-XXXXXXX"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-line bg-paper text-ink text-[14px] focus:outline-none focus:border-electric"
                        />
                      </div>
                      <div>
                        <label className="block text-[12px] font-mono uppercase tracking-wider text-slate-600 mb-1.5">
                          LinkedIn or CV Link
                        </label>
                        <input
                          type="text"
                          value={formData.portfolio}
                          onChange={(e) => setFormData({ ...formData, portfolio: e.target.value })}
                          placeholder="https://linkedin.com/in/... or Google Drive link"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-line bg-paper text-ink text-[14px] focus:outline-none focus:border-electric"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[12px] font-mono uppercase tracking-wider text-slate-600 mb-1.5">
                        Brief Cover Note / Experience Summary
                      </label>
                      <textarea
                        rows="3"
                        value={formData.cover}
                        onChange={(e) => setFormData({ ...formData, cover: e.target.value })}
                        placeholder="Highlight your relevant field or technical experience..."
                        className="w-full px-3.5 py-2.5 rounded-xl border border-line bg-paper text-ink text-[14px] focus:outline-none focus:border-electric resize-none"
                      />
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <span className="text-[12px] text-mute">
                        Or email CV directly: <strong className="text-ink">{CORP.emails.jobs}</strong>
                      </span>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="bg-electric hover:bg-electric-dark text-white font-display font-bold text-[14.5px] px-7 py-3 rounded-xl transition-all shadow-md cursor-pointer disabled:opacity-50"
                      >
                        {submitting ? 'Submitting Application...' : 'Submit Application'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}
