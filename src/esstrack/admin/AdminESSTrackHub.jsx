import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { apiFetch } from './api.js'
import {
  Radio,
  Car,
  Package,
  FileText,
  HelpCircle,
  ShieldCheck,
  ArrowRight,
  ExternalLink,
  Clock,
  CheckCircle2,
  AlertCircle,
  Plus
} from 'lucide-react'

export default function AdminESSTrackHub() {
  const [stats, setStats] = useState({
    orders: 0,
    pendingOrders: 0,
    packages: 0,
    stories: 0,
    faqs: 0
  })
  const [recentOrders, setRecentOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true)
        const [ordersRes, pkgsRes, storiesRes, faqsRes] = await Promise.all([
          apiFetch('/esstrack/admin/orders').catch(() => ({ orders: [] })),
          apiFetch('/esstrack/packages').catch(() => ({ packages: [] })),
          apiFetch('/esstrack/stories').catch(() => ({ stories: [] })),
          apiFetch('/esstrack/faqs').catch(() => ({ faqs: [] }))
        ])

        const ordersList = ordersRes.orders || []
        const pendingCount = ordersList.filter(o => o.status === 'pending').length

        setStats({
          orders: ordersList.length,
          pendingOrders: pendingCount,
          packages: pkgsRes.packages?.length || 0,
          stories: storiesRes.stories?.length || 0,
          faqs: faqsRes.faqs?.length || 0
        })

        setRecentOrders(ordersList.slice(0, 5))
      } catch (err) {
        // silent fail
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [])

  const modules = [
    {
      title: 'Bookings & SLA Orders',
      desc: 'Process client telemetry bookings, inspect vehicle make/model/reg, verify OTP agreements, and dispatch via WhatsApp.',
      icon: Car,
      to: '/admin/esstrack-orders',
      badge: stats.pendingOrders > 0 ? stats.pendingOrders + ' Pending' : 'All Clear',
      badgeColor: stats.pendingOrders > 0 ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800',
      actionText: 'Manage Orders'
    },
    {
      title: 'Packages & Add-ons',
      desc: 'Configure Rental plans, Device Ownership tiers, itemized cost breakdowns, monthly billing, and sensor add-ons.',
      icon: Package,
      to: '/admin/esstrack-packages',
      badge: stats.packages + ' Plans Active',
      badgeColor: 'bg-blue-100 text-blue-800',
      actionText: 'Configure Pricing'
    },
    {
      title: 'Recovery Case Studies',
      desc: 'Publish and curate documented vehicle recoveries, police intercepts, cold-chain alerts, and SOC resolution chronologies.',
      icon: FileText,
      to: '/admin/esstrack-stories',
      badge: stats.stories + ' Published',
      badgeColor: 'bg-purple-100 text-purple-800',
      actionText: 'Edit Chronicles'
    },
    {
      title: 'Telematics FAQs & Chatbot',
      desc: 'Maintain customer support knowledge base, PTA compliance answers, and automated responses for the live AI assistant.',
      icon: HelpCircle,
      to: '/admin/esstrack-faqs',
      badge: stats.faqs + ' FAQs',
      badgeColor: 'bg-slate-100 text-slate-800',
      actionText: 'Manage Knowledge'
    }
  ]

  return (
    <div className="space-y-8 font-sans">
      {/* Top Banner / Hero */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2.5 mb-2">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-pulse" />
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-blue-700">
              PTA Operator Licence: ESSPL Telematics
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 tracking-tight">
            ESS-Track Telematics Hub
          </h1>
          <p className="text-sm text-slate-500 mt-1 max-w-2xl leading-relaxed">
            Central operational console for vehicle tracking SLAs, fleet pricing tiers, documented recovery case studies, and support knowledge bases.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href="#/ess-track"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors border border-slate-200"
          >
            <span>Live Telematics Site</span>
            <ExternalLink size={13} className="text-slate-400" />
          </a>
          <Link
            to="/admin/esstrack-orders"
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-xs"
          >
            <Car size={14} />
            <span>View Bookings</span>
          </Link>
        </div>
      </div>

      {/* KPI Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Total SLA Orders</span>
            <span className="p-2 rounded-lg bg-blue-50 text-blue-600"><Car size={18} /></span>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <strong className="text-2xl font-display font-bold text-slate-900">{stats.orders}</strong>
            {stats.pendingOrders > 0 && (
              <span className="text-xs font-medium text-amber-600">({stats.pendingOrders} pending)</span>
            )}
          </div>
          <span className="text-[12px] text-slate-400 block mt-1">Direct booking requests</span>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Active Packages</span>
            <span className="p-2 rounded-lg bg-emerald-50 text-emerald-600"><Package size={18} /></span>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <strong className="text-2xl font-display font-bold text-slate-900">{stats.packages}</strong>
            <span className="text-xs font-medium text-emerald-600">Rental & Device</span>
          </div>
          <span className="text-[12px] text-slate-400 block mt-1">Itemized pricing tiers</span>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Recovery Stories</span>
            <span className="p-2 rounded-lg bg-purple-50 text-purple-600"><FileText size={18} /></span>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <strong className="text-2xl font-display font-bold text-slate-900">{stats.stories}</strong>
            <span className="text-xs font-medium text-purple-600">Documented</span>
          </div>
          <span className="text-[12px] text-slate-400 block mt-1">Verified SOC resolutions</span>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Support FAQs</span>
            <span className="p-2 rounded-lg bg-amber-50 text-amber-600"><HelpCircle size={18} /></span>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <strong className="text-2xl font-display font-bold text-slate-900">{stats.faqs}</strong>
            <span className="text-xs font-medium text-amber-600">AI Database</span>
          </div>
          <span className="text-[12px] text-slate-400 block mt-1">Live customer assistant</span>
        </div>
      </div>

      {/* Four Operational Modules */}
      <div>
        <h2 className="text-base font-display font-bold text-slate-900 mb-4">
          Telematics Operations & Content Modules
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {modules.map((m) => {
            const Icon = m.icon
            return (
              <div
                key={m.title}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between hover:border-slate-300 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <span className="p-2.5 rounded-xl bg-slate-100 text-slate-700">
                        <Icon size={20} />
                      </span>
                      <h3 className="font-display font-bold text-slate-900 text-lg">
                        {m.title}
                      </h3>
                    </div>
                    <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${m.badgeColor}`}>
                      {m.badge}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed mb-6">
                    {m.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-mono text-slate-400">Module: {m.to}</span>
                  <Link
                    to={m.to}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 transition-colors"
                  >
                    <span>{m.actionText}</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Recent Orders Overview */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="p-5 sm:p-6 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="font-display font-bold text-slate-900 text-base">
              Recent SLA Booking Inquiries
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Live submissions from the digital SLA booking modal on packages page.
            </p>
          </div>
          <Link
            to="/admin/esstrack-orders"
            className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1"
          >
            <span>View All Orders</span>
            <ArrowRight size={13} />
          </Link>
        </div>

        {recentOrders.length === 0 ? (
          <div className="p-8 text-center text-xs text-slate-400">
            No booking submissions recorded yet. Submissions from the public packages page will appear here.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600">
              <thead className="bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-400 border-b border-slate-100">
                <tr>
                  <th className="py-3 px-5">Order #</th>
                  <th className="py-3 px-5">Customer</th>
                  <th className="py-3 px-5">Vehicle</th>
                  <th className="py-3 px-5">City</th>
                  <th className="py-3 px-5">Plan</th>
                  <th className="py-3 px-5">Total PKR</th>
                  <th className="py-3 px-5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-sans">
                {recentOrders.map((o) => (
                  <tr key={o.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 px-5 font-mono font-bold text-slate-900">{o.order_number}</td>
                    <td className="py-3 px-5">
                      <strong className="block text-slate-900 font-medium">{o.full_name}</strong>
                      <span className="text-[11px] text-slate-400">{o.phone}</span>
                    </td>
                    <td className="py-3 px-5 font-mono">{o.vehicle_make_model} ({o.vehicle_reg})</td>
                    <td className="py-3 px-5">{o.city}</td>
                    <td className="py-3 px-5 capitalize">{o.plan_name || 'Standard'}</td>
                    <td className="py-3 px-5 font-mono font-bold text-slate-900">
                      PKR {Number(o.total_amount || 0).toLocaleString()}
                    </td>
                    <td className="py-3 px-5">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-semibold uppercase ${
                        o.status === 'confirmed' ? 'bg-emerald-100 text-emerald-800' :
                        o.status === 'in_progress' ? 'bg-blue-100 text-blue-800' :
                        'bg-amber-100 text-amber-800'
                      }`}>
                        {o.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
