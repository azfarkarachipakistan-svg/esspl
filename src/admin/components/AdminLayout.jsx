import { useState, useEffect } from 'react'
import { NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom'
import { useAdminAuth } from '../context/AdminAuthContext.jsx'
import { apiFetch } from '../api.js'
import {
  Navigation,
  Bot,
  LayoutDashboard,
  Compass,
  Layers,
  Megaphone,
  ShieldCheck,
  BookOpen,
  Cpu,
  FolderOpen,
  Inbox,
  UserCheck,
  Briefcase,
  Users,
  Award,
  HelpCircle,
  BarChart3,
  Settings,
  ShieldAlert,
  ClipboardList,
  LogOut,
  ExternalLink,
  Menu,
  X,
  ChevronRight,
  Radio,
  Car,
  Package,
  FileText
} from 'lucide-react'

export default function AdminLayout() {
  const { user, logout } = useAdminAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [unreadCounts, setUnreadCounts] = useState({ rfqs: 0, leads: 0, applications: 0, esstrackOrders: 0 })

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  // Fetch pending badge counts
  useEffect(() => {
    async function loadCounts() {
      try {
        const [rfqData, leadData, appData] = await Promise.all([
          apiFetch('/rfq?status=new').catch(() => ({ rfqs: [] })),
          apiFetch('/leads?status=new').catch(() => ({ leads: [] })),
          apiFetch('/applications').catch(() => ({ applications: [] })),
          apiFetch('/esstrack/admin/orders').catch(() => ({ orders: [] }))
        ])
        setUnreadCounts({
          rfqs: rfqData.rfqs?.length || 0,
          leads: leadData.leads?.length || 0,
          applications: appData.applications?.length || 0,
          esstrackOrders: (arguments?.[3]?.orders || []).filter(o => o.status === 'pending').length || 0
        })
      } catch (err) {
        // silent
      }
    }
    loadCounts()
    const timer = setInterval(loadCounts, 30000)
    return () => clearInterval(timer)
  }, [])

  const navGroups = [
    {
      group: 'Dashboard',
      items: [
        { to: '/admin/dashboard', icon: LayoutDashboard, label: 'Overview' },
      ]
    },
    {
      group: 'ESS-Track Telematics',
      items: [
        { to: '/admin/esstrack', icon: Radio, label: 'Telematics Hub' },
        { to: '/admin/esstrack-orders', icon: Car, label: 'Bookings & Orders', badge: unreadCounts.esstrackOrders },
        { to: '/admin/esstrack-packages', icon: Package, label: 'Packages & Add-ons' },
        { to: '/admin/esstrack-stories', icon: FileText, label: 'Recovery Case Studies' },
        { to: '/admin/esstrack-faqs', icon: HelpCircle, label: 'Telematics FAQs' },
      ]
    },
    {
      group: 'Site Management',
      items: [
        { to: '/admin/navigation', icon: Compass, label: 'Navigation Menu' },
        { to: '/admin/pages', icon: Layers, label: 'Pages & Sections' },
        { to: '/admin/popups', icon: Megaphone, label: 'Popups & Alerts' },
      ]
    },
    {
      group: 'Content Catalog',
      items: [
        { to: '/admin/services', icon: ShieldCheck, label: 'Services & Solutions' },
        { to: '/admin/journal', icon: BookOpen, label: 'News & Whitepapers' },
        { to: '/admin/products', icon: Cpu, label: 'Hardware Products' },
        { to: '/admin/media', icon: FolderOpen, label: 'Media Library' },
      ]
    },
    {
      group: 'Commercial & Inquiries',
      items: [
        { to: '/admin/rfq', icon: Inbox, label: 'RFQ Quotations', badge: unreadCounts.rfqs },
        { to: '/admin/leads', icon: UserCheck, label: 'Survey Leads', badge: unreadCounts.leads },
        { to: '/admin/careers', icon: Briefcase, label: 'Careers & Applicants', badge: unreadCounts.applications },
      ]
    },
    {
      group: 'Public Information',
      items: [
        { to: '/admin/leadership', icon: Users, label: 'Leadership & Board' },
        { to: '/admin/deployments', icon: Award, label: 'Case Studies' },
        { to: '/admin/faqs', icon: HelpCircle, label: 'FAQs & Knowledge' },
      ]
    },
    {
      group: 'Configuration',
      items: [
        { to: '/admin/stats', icon: BarChart3, label: 'Key Metrics' },
        { to: '/admin/settings', icon: Settings, label: 'Company Settings' },
      ]
    },
    {
      group: 'Security & Access',
      items: [
        { to: '/admin/users', icon: ShieldAlert, label: 'Staff Accounts' },
        { to: '/admin/audit', icon: ClipboardList, label: 'Audit Logs' },
      ]
    }
  ]

  const handleLogout = () => {
    logout()
    navigate('/admin/login')
  }

  // Get current breadcrumb label
  const pathParts = location.pathname.split('/').filter(Boolean)
  const currentPath = pathParts[pathParts.length - 1]?.replace(/-/g, ' ') || 'Dashboard'

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 flex flex-col lg:flex-row font-sans antialiased selection:bg-blue-100 selection:text-blue-900">
      {/* Mobile Top Navbar */}
      <header className="lg:hidden bg-white text-slate-900 px-4 py-3 flex items-center justify-between sticky top-0 z-40 border-b border-slate-200">
        <div className="flex items-center gap-2">
          <img src="./img/esspl-logo.png" alt="ESSPL" className="h-7 w-auto object-contain" />
          <span className="text-xs font-semibold text-slate-600">Admin Portal</span>
        </div>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      {/* Persistent Left Sidebar (High-End Enterprise Light Styling) */}
      <aside
        className={`fixed lg:sticky top-0 left-0 h-screen w-[265px] bg-white text-slate-700 border-r border-slate-200 flex flex-col justify-between z-50 transition-transform duration-300 shadow-xs ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex-1 overflow-y-auto flex flex-col">
          {/* Brand Header */}
          <div className="p-5 border-b border-slate-100 flex items-center justify-between shrink-0">
            <a href="#/admin/dashboard" className="flex items-center gap-2.5">
              <img src="./img/esspl-logo.png" alt="ESSPL" className="h-8 w-auto object-contain" />
            </a>
            <span className="text-[11px] font-medium text-slate-400 bg-slate-100 px-2 py-0.5 rounded">
              v2.0
            </span>
          </div>

          {/* Navigation Categories */}
          <nav className="p-3 space-y-5 flex-1">
            {navGroups.map((group) => (
              <div key={group.group}>
                <span className="block px-3 pb-1 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                  {group.group}
                </span>
                <div className="space-y-0.5">
                  {group.items.map((item) => {
                    const Icon = item.icon
                    return (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        className={({ isActive }) =>
                          `flex items-center justify-between px-3 py-2 rounded-lg text-[13px] font-medium transition-colors ${
                            isActive
                              ? 'bg-blue-50 text-blue-700 font-semibold'
                              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                          }`
                        }
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <Icon size={16} className="shrink-0 text-slate-500" />
                          <span className="truncate">{item.label}</span>
                        </div>
                        {item.badge > 0 && (
                          <span className="text-[11px] font-semibold px-2 py-0.2 rounded-full bg-blue-100 text-blue-800 shrink-0">
                            {item.badge}
                          </span>
                        )}
                      </NavLink>
                    )
                  })}
                </div>
              </div>
            ))}
          </nav>
        </div>

        {/* User Card & Logout Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/80 shrink-0 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-full bg-blue-600 text-white font-semibold text-xs flex items-center justify-center shrink-0 shadow-xs">
                {user?.username?.charAt(0).toUpperCase() || 'A'}
              </div>
              <div className="min-w-0">
                <span className="block text-xs font-semibold text-slate-900 truncate">
                  {user?.username || 'Administrator'}
                </span>
                <span className="block text-[11px] text-slate-500 capitalize truncate">
                  {user?.role || 'Super Admin'}
                </span>
              </div>
            </div>
            <button
              onClick={handleLogout}
              title="Sign Out"
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
            >
              <LogOut size={16} />
            </button>
          </div>

          <a
            href="#/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-1.5 px-3 rounded-lg bg-white hover:bg-slate-100 text-slate-700 text-xs font-medium flex items-center justify-center gap-1.5 transition-colors border border-slate-200 shadow-xs"
          >
            <span>View Public Website</span>
            <ExternalLink size={12} className="text-slate-400" />
          </a>
        </div>
      </aside>

      {/* Main Canvas */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        {/* Top Header Bar */}
        <header className="hidden lg:flex items-center justify-between px-8 py-4 bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <span>Admin Console</span>
            <ChevronRight size={13} className="text-slate-400" />
            <span className="text-slate-900 font-semibold capitalize">
              {currentPath}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-400">
              Logged in as <strong className="text-slate-700 font-semibold">{user?.username || 'admin'}</strong>
            </span>
            <span className="text-slate-200">|</span>
            <a
              href="#/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-blue-600 hover:text-blue-700 font-semibold transition-colors"
            >
              <span>View Live Website</span>
              <ExternalLink size={13} />
            </a>
          </div>
        </header>

        {/* Page Content Viewport */}
        <main className="p-6 md:p-8 flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
