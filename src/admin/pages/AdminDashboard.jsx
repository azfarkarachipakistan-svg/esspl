import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { apiFetch } from '../api.js'
import {
  Layers,
  Cpu,
  BookOpen,
  Inbox,
  UserCheck,
  ShieldCheck,
  Briefcase,
  HelpCircle,
  ArrowUpRight,
  Clock,
  Building,
  CheckCircle2,
  Activity,
  Plus
} from 'lucide-react'

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    pages: 0,
    products: 0,
    stories: 0,
    services: 0,
    rfqs: 0,
    leads: 0,
    careers: 0,
    faqs: 0
  })
  const [recentRfqs, setRecentRfqs] = useState([])
  const [recentLeads, setRecentLeads] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadDashboardData() {
      try {
        setLoading(true)
        const [pagesRes, prodRes, storiesRes, servicesRes, rfqRes, leadsRes, careersRes, faqsRes] = await Promise.all([
          apiFetch('/pages').catch(() => ({ pages: [] })),
          apiFetch('/products').catch(() => ({ products: [] })),
          apiFetch('/journal?all=1').catch(() => ({ stories: [] })),
          apiFetch('/services').catch(() => ({ services: [] })),
          apiFetch('/rfq').catch(() => ({ rfqs: [] })),
          apiFetch('/leads').catch(() => ({ leads: [] })),
          apiFetch('/careers').catch(() => ({ careers: [] })),
          apiFetch('/faqs').catch(() => ({ faqs: [] }))
        ])

        setStats({
          pages: pagesRes.pages?.length || 0,
          products: prodRes.products?.length || 0,
          stories: storiesRes.stories?.length || 0,
          services: servicesRes.services?.length || 0,
          rfqs: rfqRes.rfqs?.length || 0,
          leads: leadsRes.leads?.length || 0,
          careers: careersRes.careers?.length || 0,
          faqs: faqsRes.faqs?.length || 0
        })

        setRecentRfqs(rfqRes.rfqs?.slice(0, 5) || [])
        setRecentLeads(leadsRes.leads?.slice(0, 5) || [])
      } catch (err) {
        // silent fail
      } finally {
        setLoading(false)
      }
    }
    loadDashboardData()
  }, [])

  const statCards = [
    { title: 'Managed Pages', count: stats.pages, sub: 'Active public routes', icon: Layers, to: '/admin/pages', color: 'text-blue-600 bg-blue-50' },
    { title: 'Hardware Catalog', count: stats.products, sub: 'Commercial CCTV & Access', icon: Cpu, to: '/admin/products', color: 'text-indigo-600 bg-indigo-50' },
    { title: 'Services & Solutions', count: stats.services, sub: '5 core disciplines', icon: ShieldCheck, to: '/admin/services', color: 'text-emerald-600 bg-emerald-50' },
    { title: 'Journal Stories', count: stats.stories, sub: 'Whitepapers & insights', icon: BookOpen, to: '/admin/journal', color: 'text-amber-600 bg-amber-50' },
    { title: 'RFQ Quotations', count: stats.rfqs, sub: 'Equipment baskets', icon: Inbox, to: '/admin/rfq', color: 'text-purple-600 bg-purple-50' },
    { title: 'Survey Leads', count: stats.leads, sub: 'Site audit inquiries', icon: UserCheck, to: '/admin/leads', color: 'text-rose-600 bg-rose-50' },
  ]

  const quickActions = [
    { label: 'Add Hardware Product', to: '/admin/products', icon: Plus },
    { label: 'Publish Journal Story', to: '/admin/journal', icon: BookOpen },
    { label: 'Customize Home Sections', to: '/admin/pages/home', icon: Layers },
    { label: 'Add New FAQ Question', to: '/admin/faqs', icon: HelpCircle },
    { label: 'Post Job Opening', to: '/admin/careers', icon: Briefcase },
  ]

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header Banner */}
      <div className="p-6 md:p-7 rounded-2xl bg-white border border-slate-200/90 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Dashboard Overview
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Real-time management console for website content, industrial hardware specifications, and customer inquiries.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/admin/pages/home"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs transition-all"
          >
            <Layers size={15} />
            <span>Edit Home Sections</span>
          </Link>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon
          return (
            <Link
              key={card.title}
              to={card.to}
              className="p-5 rounded-xl bg-white border border-slate-200/90 hover:border-slate-300 shadow-xs hover:shadow-sm transition-all group flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-3">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${card.color}`}>
                  <Icon size={18} />
                </div>
                <ArrowUpRight size={14} className="text-slate-400 group-hover:text-blue-600 transition-colors" />
              </div>
              <div>
                <span className="block text-2xl font-bold font-display text-slate-900 tracking-tight">
                  {loading ? '...' : card.count}
                </span>
                <span className="block text-xs font-semibold text-slate-700 mt-0.5">
                  {card.title}
                </span>
                <span className="block text-[11px] text-slate-400 mt-0.5 truncate">
                  {card.sub}
                </span>
              </div>
            </Link>
          )
        })}
      </div>

      {/* Quick Action Shortcuts */}
      <div className="p-4 rounded-xl bg-white border border-slate-200/90 shadow-xs flex items-center gap-2 overflow-x-auto no-scrollbar">
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider pl-2 pr-3 shrink-0">
          Quick Actions:
        </span>
        {quickActions.map((act) => {
          const Icon = act.icon
          return (
            <Link
              key={act.label}
              to={act.to}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-slate-900 text-xs font-medium border border-slate-200 transition-colors shrink-0"
            >
              <Icon size={13} className="text-slate-500" />
              <span>{act.label}</span>
            </Link>
          )
        })}
      </div>

      {/* 2-Column Feed: Recent RFQs & Recent Leads */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent RFQs */}
        <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Inbox size={18} className="text-purple-600" />
              <h3 className="text-sm font-bold text-slate-900 font-display">Recent Hardware RFQs</h3>
            </div>
            <Link to="/admin/rfq" className="text-xs font-semibold text-blue-600 hover:text-blue-700">
              View all ({stats.rfqs}) →
            </Link>
          </div>

          {recentRfqs.length === 0 ? (
            <div className="py-8 text-center text-xs text-slate-400">
              No recent quotation requests recorded yet.
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {recentRfqs.map((rfq) => (
                <div key={rfq.id} className="py-3 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-semibold text-slate-900 block">{rfq.client_name}</span>
                    <span className="text-slate-500 text-[11px] block">{rfq.company || 'Private Commercial'} • {rfq.city || 'Karachi'}</span>
                  </div>
                  <div className="text-right">
                    <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-mono uppercase font-semibold ${
                      rfq.status === 'new' ? 'bg-amber-50 text-amber-700 border border-amber-200' : 'bg-slate-100 text-slate-700'
                    }`}>
                      {rfq.status}
                    </span>
                    <span className="block text-[10px] text-slate-400 mt-0.5 font-mono">
                      {new Date(rfq.created_at).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Survey Leads */}
        <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <UserCheck size={18} className="text-rose-600" />
              <h3 className="text-sm font-bold text-slate-900 font-display">Security Survey Leads</h3>
            </div>
            <Link to="/admin/leads" className="text-xs font-semibold text-blue-600 hover:text-blue-700">
              View all ({stats.leads}) →
            </Link>
          </div>

          {recentLeads.length === 0 ? (
            <div className="py-8 text-center text-xs text-slate-400">
              No survey inquiries recorded yet.
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {recentLeads.map((lead) => (
                <div key={lead.id} className="py-3 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-semibold text-slate-900 block">{lead.name}</span>
                    <span className="text-slate-500 text-[11px] block">{lead.service_interest || 'General Audit'} • {lead.city || 'Karachi'}</span>
                  </div>
                  <div className="text-right">
                    <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-mono uppercase font-semibold ${
                      lead.status === 'new' ? 'bg-amber-50 text-amber-700 border border-amber-200' : 'bg-slate-100 text-slate-700'
                    }`}>
                      {lead.status}
                    </span>
                    <span className="block text-[10px] text-slate-400 mt-0.5 font-mono">
                      {new Date(lead.created_at).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
