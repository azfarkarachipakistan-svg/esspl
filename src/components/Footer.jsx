import { Link } from 'react-router-dom'
import { CORP } from '../data/site.js'
import { Logo, I } from './Navbar.jsx'
import { useCMS } from '../context/CMSContext.jsx'

function Soc({ d, label, href = '#' }) {
  return (
    <a href={href} target={href !== '#' ? '_blank' : undefined} rel="noreferrer" aria-label={label} className="w-[38px] h-[38px] rounded-[10px] bg-white/[0.07] border border-white/10 flex items-center justify-center text-slate-300 hover:bg-electric hover:border-electric hover:text-white transition-colors">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-[17px] h-[17px]">{d}</svg>
    </a>
  )
}

export default function Footer() {
  const { settings } = useCMS()
  const address = settings?.headquarters_address || CORP.address
  const phone = settings?.phone_primary || '+92 21 34330887-89'
  const dispatch = settings?.dispatch_number || CORP.dispatch.join(' · ')
  const email = settings?.email_primary || CORP.emails.info
  return (
    <footer className="bg-navy text-slate-400">
      <div className="max-w-[1280px] mx-auto px-6 pt-[72px] pb-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr] gap-11">
          <div>
            <Logo light />
            <p className="text-[14px] mt-[18px] mb-5 max-w-[300px]">10+ years engineering mission-critical facility safety, enterprise telematics and physical security across Pakistan.</p>
            <div className="flex gap-2.5 flex-wrap">
              <span className="inline-flex items-center gap-1.5 bg-white/10 border border-white/15 text-slate-200 rounded-full px-3 py-1.5 text-[11px] font-bold tracking-wide"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3 h-3 text-emerald-400">{I.badge}</svg>PTA LICENSED OPERATOR</span>
              <span className="inline-flex items-center gap-1.5 bg-white/10 border border-white/15 text-slate-200 rounded-full px-3 py-1.5 text-[11px] font-bold tracking-wide"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3 h-3 text-emerald-400">{I.shield}</svg>SECP REGISTERED</span>
            </div>
            <div className="flex gap-2.5 mt-5">
              <Soc label="Facebook" href={settings?.social_facebook || '#'} d={<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />} />
              <Soc label="Instagram" href={settings?.social_instagram || '#'} d={<><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" /></>} />
              <Soc label="LinkedIn" href={settings?.social_linkedin || '#'} d={<><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4V8h4v1.5A6 6 0 0 1 16 8Z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></>} />
              <Soc label="YouTube" href={settings?.social_youtube || '#'} d={<><path d="M2.5 17a24.1 24.1 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.6 49.6 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.1 24.1 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.6 49.6 0 0 1-16.2 0A2 2 0 0 1 2.5 17" /><path d="m10 15 5-3-5-3z" /></>} />
            </div>
          </div>
          <div>
            <h4 className="text-white text-[12px] font-bold tracking-[0.14em] uppercase mb-5">Solutions</h4>
            <ul className="space-y-2.5 text-[14px]">
              <li><Link className="hover:text-white transition-colors" to="/solutions#physical">Integrated Physical Security</Link></li>
              <li><Link className="hover:text-white transition-colors" to="/solutions#fleet">Fleet Telematics · ESS Track</Link></li>
              <li><Link className="hover:text-white transition-colors" to="/solutions#fuel">Generator &amp; Fuel Telematics</Link></li>
              <li><Link className="hover:text-white transition-colors" to="/solutions#fire">Fire Protection &amp; Life Safety</Link></li>
              <li><Link className="hover:text-white transition-colors" to="/solutions#rental">Managed CCTV Rental</Link></li>
              <li><Link className="hover:text-white transition-colors" to="/it-consultancy">Enterprise IT &amp; Software</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white text-[12px] font-bold tracking-[0.14em] uppercase mb-5">Company</h4>
            <ul className="space-y-2.5 text-[14px]">
              <li><Link className="hover:text-white transition-colors" to="/about">About ESSPL</Link></li>
              <li><Link className="hover:text-white transition-colors" to="/products">Hardware Catalog</Link></li>
              <li><Link className="hover:text-white transition-colors" to="/blog">Blog &amp; Field Intelligence</Link></li>
              <li>
                <a
                  className="hover:text-white transition-colors inline-flex items-center gap-1.5"
                  href="https://esstrack.esspl.com.pk/login"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>ESS Track Fleet Login</span>
                  <span className="text-[10px] text-blue-400 font-mono">↗</span>
                </a>
              </li>
              <li><Link className="hover:text-white transition-colors" to="/portal">Client Portal &amp; Support</Link></li>
              <li><Link className="hover:text-white transition-colors" to="/contact">Contact &amp; Dispatch</Link></li>
              <li><Link className="hover:text-white transition-colors" to="/careers">Careers &amp; Job Openings</Link></li>
              <li>
                <Link className="hover:text-blue-400 text-slate-400 transition-colors inline-flex items-center gap-1.5" to="/admin/login">
                  <span>Staff Admin Portal</span>
                  <span className="font-mono text-[9.5px] bg-blue-500/15 text-blue-400 border border-blue-500/30 px-1 py-0.2 rounded uppercase">Command</span>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-[12px] font-bold tracking-[0.14em] uppercase mb-5">Headquarters · Karachi</h4>
            <ul className="space-y-3.5 text-[13.5px]">
              <li className="flex gap-2.5"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 shrink-0 mt-0.5 text-sky-300">{I.pin}</svg><span>{address}</span></li>
              <li className="flex gap-2.5"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 shrink-0 mt-0.5 text-sky-300">{I.phone}</svg><span><a href={`tel:${phone.replace(/[^0-9+]/g, '')}`} className="text-slate-200 font-semibold hover:text-white">{phone}</a><br /><span className="text-[12px]">24/7 Dispatch: {dispatch}</span></span></li>
              <li className="flex gap-2.5"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 shrink-0 mt-0.5 text-sky-300">{I.mail}</svg><span><a href={`mailto:${email}`} className="text-slate-200 hover:text-white">{email}</a></span></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="border-t border-white/10 py-[22px] flex items-center justify-between gap-4 flex-wrap text-[12.5px]">
          <span>© 2026 Electronic Safety &amp; Security (PVT) Ltd. All rights reserved.</span>
          <span>Registered with SECP · Licensed Operator, Pakistan Telecommunication Authority (PTA)</span>
        </div>
      </div>
    </footer>
  )
}
