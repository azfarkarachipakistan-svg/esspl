import { Link } from 'react-router-dom'
import { I } from './Navbar.jsx'
import { CORP } from '../data/site.js'

export default function MobileBar() {
  const item = 'flex flex-col items-center gap-1 text-[11px] font-bold text-ink2 py-2 px-1 rounded-[10px]'
  return (
    <nav aria-label="Quick actions" className="md:hidden fixed bottom-0 left-0 right-0 z-[60] bg-white/95 backdrop-blur-xl border-t border-line px-3 pt-2 grid grid-cols-3 gap-2" style={{ paddingBottom: 'calc(8px + env(safe-area-inset-bottom))' }}>
      <a href="tel:+922134330887" className={item}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">{I.phone}</svg><span>Call Dispatch</span>
      </a>
      <a href={CORP.whatsapp} target="_blank" rel="noopener" className={`${item} bg-amber-soft text-[#C25700]`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">{I.wa}</svg><span>WhatsApp</span>
      </a>
      <Link to="/portal" className={`${item} bg-electric text-white`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">{I.user}</svg><span>Track Login</span>
      </Link>
    </nav>
  )
}
