import { useState, useEffect } from 'react'
import { apiFetch } from '../api.js'
import {
  UserCheck,
  Search,
  CheckCircle2,
  AlertCircle,
  Trash2,
  Building,
  Phone,
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
  MessageSquare,
  FileCheck,
  Calendar
} from 'lucide-react'

export default function AdminLeads() {
  const [leads, setLeads] = useState([])
  const [loading, setLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [toast, setToast] = useState(null)

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3500)
  }

  const loadLeads = async () => {
    try {
      setLoading(true)
      const data = await apiFetch(`/leads?status=${statusFilter}`)
      setLeads(data.leads || [])
    } catch (err) {
      showToast(err.message || 'Failed to load leads', 'error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadLeads()
  }, [statusFilter])

  const updateStatus = async (id, status) => {
    try {
      await apiFetch(`/leads/${id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status })
      })
      setLeads(leads.map(l => l.id === id ? { ...l, status } : l))
      showToast(`Lead status updated to "${status.replace('_', ' ').toUpperCase()}".`)
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Permanently remove lead from ${name}?`)) return
    try {
      await apiFetch(`/leads/${id}`, { method: 'DELETE' })
      showToast('Lead submission deleted.')
      setLeads(leads.filter(l => l.id !== id))
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  const filtered = leads.filter(l =>
    (l.name || '').toLowerCase().includes(search.toLowerCase()) ||
    (l.company || '').toLowerCase().includes(search.toLowerCase()) ||
    (l.email || '').toLowerCase().includes(search.toLowerCase()) ||
    (l.city || '').toLowerCase().includes(search.toLowerCase())
  )

  const getStatusBadge = (status) => {
    switch (status) {
      case 'new':
        return 'bg-amber-50 text-amber-700 border-amber-200'
      case 'contacted':
        return 'bg-blue-50 text-blue-700 border-blue-200'
      case 'in_progress':
        return 'bg-purple-50 text-purple-700 border-purple-200'
      case 'archived':
        return 'bg-slate-100 text-slate-600 border-slate-200'
      default:
        return 'bg-slate-100 text-slate-600 border-slate-200'
    }
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16 font-sans">
      {/* Toast Alert */}
      {toast && (
        <div
          className={`fixed top-5 right-5 z-50 px-4 py-3 rounded-xl border shadow-lg flex items-center gap-2.5 text-sm backdrop-blur-md animate-fade-in ${
            toast.type === 'error'
              ? 'bg-rose-50 border-rose-200 text-rose-700'
              : 'bg-emerald-50 border-emerald-200 text-emerald-700'
          }`}
        >
          {toast.type === 'error' ? <AlertCircle size={16} /> : <CheckCircle2 size={16} />}
          <span className="font-medium">{toast.msg}</span>
        </div>
      )}

      {/* Header Banner */}
      <div className="p-6 md:p-7 rounded-2xl bg-white border border-slate-200/90 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Security Survey Inquiries
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Track inquiries submitted through contact forms and on-site facility security audits.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {['all', 'new', 'contacted', 'in_progress', 'archived'].map(s => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize transition-all ${
                statusFilter === s
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {s.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-3 rounded-xl border border-slate-200/90 shadow-sm flex items-center gap-2">
        <Search size={16} className="text-slate-400 ml-2 shrink-0" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by contact person, company, city, or email..."
          className="w-full bg-transparent text-sm text-slate-800 placeholder-slate-400 focus:outline-none"
        />
        {search && (
          <button
            onClick={() => setSearch('')}
            className="text-xs text-slate-400 hover:text-slate-600 px-2 py-1"
          >
            Clear
          </button>
        )}
      </div>

      {/* Leads List */}
      {loading ? (
        <div className="p-12 text-center text-slate-400 font-mono text-sm animate-pulse bg-white rounded-2xl border border-slate-200/90 shadow-sm">
          Loading site survey inquiries...
        </div>
      ) : filtered.length === 0 ? (
        <div className="p-12 text-center text-slate-500 text-sm bg-white rounded-2xl border border-slate-200/90 shadow-sm">
          No survey leads found for this filter.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((lead) => (
            <div
              key={lead.id}
              className="rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:border-blue-300 transition-all p-5"
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-purple-50 border border-purple-200 text-purple-700 font-bold flex items-center justify-center shrink-0 text-base shadow-sm">
                    {lead.name?.charAt(0).toUpperCase() || 'L'}
                  </div>

                  <div>
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h3 className="text-base font-bold text-slate-900">
                        {lead.name}
                      </h3>
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border uppercase ${getStatusBadge(lead.status)}`}>
                        {lead.status.replace('_', ' ')}
                      </span>
                      {lead.service_interest && (
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
                          {lead.service_interest}
                        </span>
                      )}
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <Calendar size={12} />
                        {new Date(lead.created_at).toLocaleString()}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 text-xs text-slate-600 mt-2 flex-wrap">
                      {lead.company && (
                        <span className="flex items-center gap-1 font-medium text-slate-700">
                          <Building size={13} className="text-slate-400" />
                          <span>{lead.company}</span>
                        </span>
                      )}
                      <span className="flex items-center gap-1">
                        <Mail size={13} className="text-slate-400" />
                        <a href={`mailto:${lead.email}`} className="text-blue-600 hover:underline">{lead.email}</a>
                      </span>
                      {lead.phone && (
                        <span className="flex items-center gap-1">
                          <Phone size={13} className="text-slate-400" />
                          <a href={`tel:${lead.phone}`} className="text-slate-700 hover:underline">{lead.phone}</a>
                        </span>
                      )}
                      {lead.city && (
                        <span className="flex items-center gap-1">
                          <MapPin size={13} className="text-slate-400" />
                          <span>{lead.city}</span>
                        </span>
                      )}
                    </div>

                    {lead.message && (
                      <div className="mt-3.5 p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-700 flex items-start gap-2">
                        <MessageSquare size={14} className="text-slate-400 mt-0.5 shrink-0" />
                        <div className="leading-relaxed">{lead.message}</div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2.5 shrink-0 self-end lg:self-start">
                  <select
                    value={lead.status}
                    onChange={(e) => updateStatus(lead.id, e.target.value)}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-50 border border-slate-300 text-slate-700 hover:border-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  >
                    <option value="new">Mark as New</option>
                    <option value="contacted">Client Contacted</option>
                    <option value="in_progress">Audit Scheduled</option>
                    <option value="archived">Archived / Closed</option>
                  </select>

                  <button
                    onClick={() => handleDelete(lead.id, lead.name)}
                    className="p-2 rounded-lg bg-slate-100 hover:bg-rose-50 text-slate-500 hover:text-rose-600 transition-colors"
                    title="Delete Lead"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
