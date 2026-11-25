import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import SectionHead from '../components/SectionHead.jsx'
import Reveal, { RevealLines, Line } from '../components/Reveal.jsx'
import ParallaxImage from '../components/ParallaxImage.jsx'
import { I } from '../components/Navbar.jsx'
import { CORP } from '../data/site.js'

const DISCIPLINES = [
  {
    id: 'managed-it',
    num: '01',
    title: 'Managed Outsourced IT Infrastructure',
    tag: 'Infrastructure & AMC',
    summary: 'Full-scope technology management for corporate offices, warehouses, and industrial campuses. We assume end-to-end accountability for network uptime, workstation health, and server administration.',
    deliverables: [
      '24/7 Network Operations Center (NOC) monitoring & proactive issue resolution',
      'On-site field engineer dispatch across Karachi, Lahore, and Islamabad',
      'Structured annual maintenance contracts (AMC) for servers, routers, and endpoints',
      'Single helpdesk ticketing queue with defined SLA escalation tiers (<15 min first response)',
      'Enterprise firewall configuration, VPN gateways, and employee access policies',
    ],
  },
  {
    id: 'software-house',
    num: '02',
    title: 'Custom Software House & Systems Integration',
    tag: 'Tailored Software',
    summary: 'In-house software engineering practice delivering bespoke B2B web applications, customer portals, and hardware-to-cloud transactional gateways designed around your exact operational workflows.',
    deliverables: [
      'Custom B2B client portals, vendor extranets, and operational dashboards',
      'Proprietary API gateways connecting physical IoT sensors, GPS trackers, and CCTV NVRs',
      'Workflow-driven transactional applications replacing manual paperwork and spreadsheets',
      'Multi-branch distributed data synchronization with offline fallback capabilities',
      'Modern web stacks (React, Node.js, Python, PostgreSQL) with clean modular architecture',
    ],
  },
  {
    id: 'erp',
    num: '03',
    title: 'Enterprise ERP Implementation & Modules',
    tag: 'Enterprise Operations',
    summary: 'Modular ERP solutions engineered to streamline supply chain logistics, inventory warehousing, multi-site workforce attendance, and procurement reconciliation.',
    deliverables: [
      'Centralized warehouse inventory management with barcode and RFID tracking',
      'Procurement automation: Purchase orders, goods receipt notes (GRN), and vendor ledger reconciliation',
      'Biometric attendance integration: uFace terminals syncing directly to payroll calculation engines',
      'Fleet & generator telematics cross-auditing: Matching fuel bills directly against engine run hours',
      'Role-based security permissions, audit logging, and automated compliance reporting',
    ],
  },
  {
    id: 'cloud-db',
    num: '04',
    title: 'Cloud Infrastructure & Server Virtualization',
    tag: 'Cloud & Hosting',
    summary: 'Utility-grade cloud deployments and hybrid on-premises server virtualization. We engineer resilient hosting environments that eliminate single points of failure.',
    deliverables: [
      'Hybrid cloud architecture: Connecting local on-premises hardware directly with cloud instances',
      'Server virtualization using VMware, Proxmox, and Hyper-V to maximize hardware utilization',
      'Automated off-site encrypted backup pipelines with tested disaster recovery runbooks',
      'Hardened Linux and Windows Server environments meeting SECP data governance standards',
      'High-bandwidth local hosting and storage nodes for large-scale video surveillance archiving',
    ],
  },
  {
    id: 'database',
    num: '05',
    title: 'Database Architecture & DBA Services',
    tag: 'Data Engineering',
    summary: 'Mission-critical database administration, schema optimization, and continuous replication to protect enterprise data integrity and deliver sub-second query performance.',
    deliverables: [
      'Relational database design & management: PostgreSQL, Microsoft SQL Server, and MySQL',
      'Query execution analysis, indexing optimization, and bottleneck elimination',
      'High-availability clustering, read-replica scaling, and automated multi-master failover',
      'Automated point-in-time recovery (PITR) and encrypted backup retention schedules',
      'Strict database role separation, column-level security, and audit trail enforcement',
    ],
  },
  {
    id: 'auditing',
    num: '06',
    title: 'IT Auditing & Threat Vulnerability Review',
    tag: 'Security & Compliance',
    summary: 'Independent technical auditing of your internal network, server configurations, access privileges, and digital vulnerability vectors to ensure compliance and prevent breaches.',
    deliverables: [
      'Comprehensive external and internal network penetration assessments',
      'Active Directory, domain controller, and employee privilege access reviews',
      'Firewall rule optimization, open-port audits, and egress traffic inspection',
      'Software licensing verification, patch currency audits, and legacy vulnerability mapping',
      'Executive risk assessment report with prioritized remediation matrices for board review',
    ],
  },
]

const STACK = [
  { cat: 'Backend & APIs', items: ['Python / Django', 'Node.js', 'REST & GraphQL', 'Go'] },
  { cat: 'Databases', items: ['PostgreSQL', 'Microsoft SQL Server', 'MySQL', 'Redis'] },
  { cat: 'Infrastructure', items: ['Linux (Ubuntu/RHEL)', 'Windows Server', 'Docker & Compose', 'VMware / Hyper-V'] },
  { cat: 'Networking', items: ['MikroTik & Cisco', 'IPSec & WireGuard VPN', 'Managed PoE Switching', 'PfSense Firewalls'] },
]

export default function ITConsultancy() {
  const [form, setForm] = useState({ name: '', company: '', phone: '', email: '', scope: 'Managed IT Support', city: 'Karachi', msg: '' })
  const [done, setDone] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setDone(true)
  }

  return (
    <>
      <PageHero
        image="./img/it-office.jpg"
        crumb="Enterprise IT & Software"
        title="Engineered digital infrastructure for Pakistani enterprise."
        lede="Managed IT operations, custom software development, ERP systems, and cloud database architecture—delivered by the same engineering practice that secures your physical premises."
        badges={['SECP Registered Integrator', '24/7 SLA Support', 'Enterprise IT Practice']}
      />

      {/* Overview Intro */}
      <section className="py-[90px]">
        <div className="max-w-[1280px] mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <SectionHead
              center={false}
              eyebrow="Integrated Systems"
              title={'Why enterprise technology fails\nat the seam.'}
            />
            <p className="text-ink2 text-[16px] leading-relaxed mb-5">
              Most Pakistani organizations suffer from disconnected technology vendors: a camera vendor who blames the network contractor, a GPS telematics provider who can't connect to the ERP, and an outsourced IT technician who doesn't understand industrial hardware.
            </p>
            <p className="text-mute text-[15.5px] leading-relaxed mb-7">
              ESSPL bridges that divide. We are an integrated engineering firm that operates physical surveillance, telematics networks, and enterprise IT under one roof. When we deploy an ERP, install a server rack, or manage your network, there is zero finger-pointing.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-paper border border-line rounded-xl p-5">
                <span className="font-display font-extrabold text-ink text-[22px]">10+ Years</span>
                <p className="text-mute text-[13.5px] mt-1">Enterprise systems integration experience</p>
              </div>
              <div className="bg-paper border border-line rounded-xl p-5">
                <span className="font-display font-extrabold text-electric text-[22px]">&lt; 15 Min</span>
                <p className="text-mute text-[13.5px] mt-1">Helpdesk incident response SLA</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <Reveal>
              <ParallaxImage src="./img/it-office.jpg" alt="ESSPL IT operations engineering team" className="rounded-2xl shadow-[0_18px_50px_-12px_rgba(15,23,42,0.18)] aspect-[4/3]" />
              <div className="mt-4 flex items-center justify-between text-[12.5px] font-medium text-mute px-1">
                <span>ESSPL Systems Integration Lab</span>
                <span>Karachi HQ</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Disciplines Grid */}
      <section className="py-[100px] bg-paper border-y border-line">
        <div className="max-w-[1280px] mx-auto px-6">
          <SectionHead
            eyebrow="Core Disciplines"
            title="Six specialized practices. One accountable partner."
            lede="From day-to-day desktop support to mission-critical ERP implementations and cloud migrations."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DISCIPLINES.map((d, i) => (
              <Reveal key={d.id} delay={i * 0.06} className="bg-white border border-line rounded-2xl p-8 flex flex-col shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] hover:shadow-[0_18px_50px_-12px_rgba(15,23,42,0.14)] hover:-translate-y-1 transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-display font-bold text-electric text-[16px] tracking-tight">{d.num}</span>
                  <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-slate-400">{d.tag}</span>
                </div>
                <h3 className="font-display font-bold text-ink text-[19px] leading-snug mb-3">{d.title}</h3>
                <p className="text-mute text-[14px] leading-relaxed mb-6">{d.summary}</p>
                <div className="border-t border-line pt-5 mt-auto">
                  <span className="text-[12px] font-bold uppercase tracking-wider text-slate-500 block mb-3">Key Deliverables</span>
                  <ul className="space-y-2.5">
                    {d.deliverables.map(del => (
                      <li key={del} className="flex gap-2.5 text-[13px] text-ink2">
                        <span className="w-4 h-4 rounded-full bg-blue-50 text-electric flex items-center justify-center shrink-0 mt-0.5">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-2.5 h-2.5"><polyline points="20 6 9 17 4 12" /></svg>
                        </span>
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Matrix */}
      <section className="py-[90px]">
        <div className="max-w-[1280px] mx-auto px-6">
          <SectionHead
            eyebrow="Technology Foundation"
            title="Standards-based enterprise toolchain"
            lede="We build on proven, battle-tested open standards and enterprise vendors without vendor-locked black boxes."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STACK.map(col => (
              <div key={col.cat} className="bg-white border border-line rounded-2xl p-6 shadow-sm">
                <h4 className="font-display font-bold text-ink text-[16px] mb-4 pb-3 border-b border-line">{col.cat}</h4>
                <ul className="space-y-2.5">
                  {col.items.map(it => (
                    <li key={it} className="text-[13.5px] text-slate-700 font-medium flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-electric" />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Consultation Form */}
      <section className="py-[100px] bg-navy text-white">
        <div className="max-w-[1100px] mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-12 items-center">
            <div className="lg:col-span-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber bg-amber/10 px-3.5 py-1.5 rounded-full inline-block mb-4">Enterprise Inquiries</span>
              <h2 className="font-display font-extrabold text-[clamp(1.9rem,3.2vw,2.5rem)] text-white leading-tight mb-4">
                Discuss an IT infrastructure or software scope.
              </h2>
              <p className="text-slate-400 text-[15px] leading-relaxed mb-6">
                Connect directly with our Karachi systems architects. We survey existing environments, define technical deliverables, and provide formal quotation documents.
              </p>
              <div className="border-t border-white/10 pt-6 space-y-3 font-display font-medium text-[14px] text-slate-300">
                <p>Telephone: <a href="tel:+922134330887" className="text-white hover:text-electric transition-colors">+92 21 34330887-9</a></p>
                <p>Email: <a href={`mailto:${CORP.emails.info}`} className="text-white hover:text-electric transition-colors">{CORP.emails.info}</a></p>
                <p>Office: Suite 201, Kawish Crown, PECHS, Karachi</p>
              </div>
            </div>

            <div className="lg:col-span-3 bg-white text-ink rounded-2xl p-8 md:p-10 shadow-2xl">
              {done ? (
                <div className="text-center py-10">
                  <span className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-8 h-8"><polyline points="20 6 9 17 4 12" /></svg>
                  </span>
                  <h3 className="font-display font-extrabold text-ink text-[22px] mb-2">Scope Request Received</h3>
                  <p className="text-mute text-[14.5px] max-w-md mx-auto mb-5">
                    Your requirements have been routed to the ESSPL systems engineering desk. A solutions architect will reach out within 2 business hours.
                  </p>
                  <button onClick={() => setDone(false)} className="font-display font-bold text-[14px] px-6 py-2.5 rounded-lg bg-navy text-white hover:bg-navy/90 transition-colors">Submit Another Request</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="font-display font-extrabold text-ink text-[20px] mb-1">Request Technical Scoping</h3>
                  <p className="text-mute text-[13.5px] mb-4">Complete the fields below to schedule an architectural consultation.</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[13px] font-bold text-ink mb-1.5">Full Name *</label>
                      <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                        placeholder="e.g. Tariq Mehmood" className="w-full border border-line rounded-lg px-3.5 py-2.5 text-[14px] focus:outline-none focus:border-electric" />
                    </div>
                    <div>
                      <label className="block text-[13px] font-bold text-ink mb-1.5">Company / Entity</label>
                      <input value={form.company} onChange={e => setForm({ ...form, company: e.target.value })}
                        placeholder="e.g. Indus Manufacturing Ltd" className="w-full border border-line rounded-lg px-3.5 py-2.5 text-[14px] focus:outline-none focus:border-electric" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[13px] font-bold text-ink mb-1.5">Direct Phone / Mobile *</label>
                      <input required value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
                        placeholder="0300-1234567" className="w-full border border-line rounded-lg px-3.5 py-2.5 text-[14px] focus:outline-none focus:border-electric" />
                    </div>
                    <div>
                      <label className="block text-[13px] font-bold text-ink mb-1.5">Official Work Email *</label>
                      <input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                        placeholder="name@company.com" className="w-full border border-line rounded-lg px-3.5 py-2.5 text-[14px] focus:outline-none focus:border-electric" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[13px] font-bold text-ink mb-1.5">Service Discipline</label>
                      <select value={form.scope} onChange={e => setForm({ ...form, scope: e.target.value })}
                        className="w-full border border-line rounded-lg px-3.5 py-2.5 text-[14px] focus:outline-none focus:border-electric bg-white">
                        <option>Managed Outsourced IT Services</option>
                        <option>Custom Software & Web Portals</option>
                        <option>Enterprise ERP Solutions</option>
                        <option>Cloud Infrastructure & Virtualization</option>
                        <option>Database Administration & Optimization</option>
                        <option>IT Auditing & Threat Vulnerability</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[13px] font-bold text-ink mb-1.5">City</label>
                      <select value={form.city} onChange={e => setForm({ ...form, city: e.target.value })}
                        className="w-full border border-line rounded-lg px-3.5 py-2.5 text-[14px] focus:outline-none focus:border-electric bg-white">
                        {['Karachi', 'Lahore', 'Islamabad', 'Faisalabad', 'Multan', 'Peshawar', 'Quetta', 'Other'].map(c => <option key={c}>{c}</option>)}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[13px] font-bold text-ink mb-1.5">Brief Project Scope / Notes</label>
                    <textarea rows="3" value={form.msg} onChange={e => setForm({ ...form, msg: e.target.value })}
                      placeholder="Outline your requirements (e.g., number of endpoints, server specifications, ERP requirements, or timeline)."
                      className="w-full border border-line rounded-lg px-3.5 py-2.5 text-[14px] focus:outline-none focus:border-electric" />
                  </div>

                  <button type="submit" className="w-full py-3.5 rounded-lg bg-electric hover:bg-electric-dark text-white font-display font-bold text-[15px] transition-colors shadow-[0_6px_20px_rgba(29,78,216,0.25)]">
                    Submit Scoping Request
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
