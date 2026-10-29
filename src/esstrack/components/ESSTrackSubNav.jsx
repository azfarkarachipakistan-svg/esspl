import { Link, NavLink, useLocation } from 'react-router-dom'
import esstrackLogo from '../assets/images/esstrack-logo.png'

export default function ESSTrackSubNav() {
  const { pathname } = useLocation()

  const links = [
    { to: '/ess-track', label: 'Overview' },
    { to: '/ess-track/packages', label: 'Packages & Pricing' },
    { to: '/ess-track/hardware', label: 'Hardware Specs' },
    { to: '/ess-track/stories', label: 'Recovery Cases' },
    { to: '/ess-track/contact', label: 'Contact & Inquiries' },
  ]

  return (
    <div className="bg-white border-b border-line sticky top-0 z-30 shadow-xs">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="flex items-center justify-between h-[58px]">
          {/* Brand Logo */}
          <div className="flex items-center">
            <Link
              to="/ess-track"
              className="flex items-center py-1 transition-opacity hover:opacity-90"
              title="ESS-Track Vehicle Tracking Solutions"
            >
              <img
                src={esstrackLogo}
                alt="ESS-Track Vehicle Tracking Solutions"
                className="h-10 md:h-[42px] w-auto object-contain"
              />
            </Link>
          </div>

          {/* Links */}
          <nav className="flex items-center gap-1 sm:gap-2">
            {links.map((link) => {
              const isActive = pathname === link.to
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`px-3 py-1.5 rounded-[8px] text-[13px] font-medium transition-colors ${
                    isActive
                      ? 'bg-sky-soft text-electric font-bold'
                      : 'text-ink2 hover:text-ink hover:bg-paper'
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}

            <Link
              to="/ess-track/packages"
              className="hidden lg:inline-flex items-center font-display font-bold text-[13px] px-4 py-1.5 rounded-[8px] bg-electric hover:bg-electric-dark text-white transition-colors shadow-xs ml-2"
            >
              Book Tracker
            </Link>
          </nav>
        </div>
      </div>
    </div>
  )
}
