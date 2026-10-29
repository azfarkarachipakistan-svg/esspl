import { useState, useEffect } from 'react'
import { apiFetch } from '../api.js'
import {
  Inbox,
  Search,
  CheckCircle2,
  AlertCircle,
  Trash2,
  Building,
  Phone,
  Mail,
  MapPin,
  ChevronDown,
  ChevronUp,
  Package,
  Calendar,
  FileSpreadsheet
} from 'lucide-react'

export default function AdminRfqs() {
  const [rfqs, setRfqs] = useState([])
  const [loading, setLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [toast, setToast] = useState(null)
  const [expandedId, setExpandedId] = useState(null)

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3500)
  }

  const loadRfqs = async () => {
    try {
      setLoading(true)
      const data = await apiFetch(`/rfq?status=${statusFilter}`)
      setRfqs(data.rfqs || [])
    } catch (err) {
      showToast(err.message || 'Failed to fetch quotation requests', 'error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadRfqs()
  }, [statusFilter])

  const updateStatus = async (id, status) => {
    try {
      await apiFetch(`/rfq/${id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status })
      })
      setRfqs(rfqs.map(r => r.id === id ? { ...r, status } : r))
      showToast(`RFQ status updated to "${status.toUpperCase()}".`)
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete quotation submission from ${name}?`)) return
    try {
      await apiFetch(`/rfq/${id}`, { method: 'DELETE' })
      showToast('Quotation submission deleted.')
      setRfqs(rfqs.filter(r => r.id !== id))
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  const filtered = rfqs.filter(r =>
    (r.client_name || '').toLowerCase().includes(search.toLowerCase()) ||
    (r.company || '').toLowerCase().includes(search.toLowerCase()) ||
    (r.email || '').toLowerCase().includes(search.toLowerCase())
  )

  const getStatusBadge = (status) => {
    switch (status) {
      case 'new':
        return 'bg-amber-50 text-amber-700 border-amber-200'
      case 'review':
        return 'bg-blue-50 text-blue-700 border-blue-200'
      case 'quoted':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200'
      case 'closed':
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
            Quotation Inquiries (RFQ)
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Review equipment hardware lists and custom specifications requested by enterprise clients.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {['all', 'new', 'review', 'quoted', 'closed'].map(s => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize transition-all ${
                statusFilter === s
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {s}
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
          placeholder="Search by client name, corporate entity, or email address..."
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

      {/* RFQ List */}
      {loading ? (
        <div className="p-12 text-center text-slate-400 font-mono text-sm animate-pulse bg-white rounded-2xl border border-slate-200/90 shadow-sm">
          Loading client quotation requests...
        </div>
      ) : filtered.length === 0 ? (
        <div className="p-12 text-center text-slate-500 text-sm bg-white rounded-2xl border border-slate-200/90 shadow-sm">
          No RFQ submissions found for this filter.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((rfq) => {
            const isExpanded = expandedId === rfq.id
            const items = Array.isArray(rfq.items) ? rfq.items : []

            return (
              <div
                key={rfq.id}
                className="rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:border-blue-300 transition-all overflow-hidden"
              >
                <div className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-200 text-blue-700 font-bold flex items-center justify-center shrink-0 text-base shadow-sm">
                      {rfq.client_name?.charAt(0).toUpperCase() || 'C'}
                    </div>

                    <div>
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <h3 className="text-base font-bold text-slate-900">
                          {rfq.client_name}
                        </h3>
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border uppercase ${getStatusBadge(rfq.status)}`}>
                          {rfq.status}
                        </span>
                        <span className="text-xs text-slate-400 flex items-center gap-1">
                          <Calendar size={12} />
                          {new Date(rfq.created_at).toLocaleString()}
                        </span>
                      </div>

                      <div className="flex items-center gap-4 text-xs text-slate-600 mt-2 flex-wrap">
                        {rfq.company && (
                          <span className="flex items-center gap-1 font-medium text-slate-700">
                            <Building size={13} className="text-slate-400" />
                            <span>{rfq.company}</span>
                          </span>
                        )}
                        <span className="flex items-center gap-1">
                          <Mail size={13} className="text-slate-400" />
                          <a href={`mailto:${rfq.email}`} className="text-blue-600 hover:underline">{rfq.email}</a>
                        </span>
                        {rfq.phone && (
                          <span className="flex items-center gap-1">
                            <Phone size={13} className="text-slate-400" />
                            <a href={`tel:${rfq.phone}`} className="text-slate-700 hover:underline">{rfq.phone}</a>
                          </span>
                        )}
                        {rfq.city && (
                          <span className="flex items-center gap-1">
                            <MapPin size={13} className="text-slate-400" />
                            <span>{rfq.city}</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0 self-end lg:self-center">
                    <select
                      value={rfq.status}
                      onChange={(e) => updateStatus(rfq.id, e.target.value)}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-50 border border-slate-300 text-slate-700 hover:border-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    >
                      <option value="new">Mark as New</option>
                      <option value="review">Under Review</option>
                      <option value="quoted">Quoted / Sent</option>
                      <option value="closed">Closed / Won</option>
                    </select>

                    <button
                      onClick={() => setExpandedId(isExpanded ? null : rfq.id)}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center gap-1.5 transition-colors"
                    >
                      <Package size={13} className="text-slate-500" />
                      <span>{items.length} Items</span>
                      {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    </button>

                    <button
                      onClick={() => handleDelete(rfq.id, rfq.client_name)}
                      className="p-2 rounded-lg bg-slate-100 hover:bg-rose-50 text-slate-500 hover:text-rose-600 transition-colors"
                      title="Delete RFQ"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>

                {/* Expanded Details */}
                {isExpanded && (
                  <div className="border-t border-slate-100 bg-slate-50/70 p-5 space-y-4">
                    {rfq.project_timeline && (
                      <div className="text-xs text-slate-600 bg-white p-3 rounded-xl border border-slate-200/80">
                        <span className="font-semibold text-slate-800">Timeline / Scope: </span>
                        {rfq.project_timeline}
                      </div>
                    )}

                    {rfq.notes && (
                      <div className="text-xs text-slate-600 bg-white p-3 rounded-xl border border-slate-200/80">
                        <span className="font-semibold text-slate-800">Client Requirements: </span>
                        {rfq.notes}
                      </div>
                    )}

                    <div>
                      <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                        <Package size={13} className="text-blue-600" />
                        <span>Equipment & Hardware Basket</span>
                      </h4>

                      {items.length === 0 ? (
                        <div className="text-xs text-slate-400 italic">No specific catalog products attached to this request.</div>
                      ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                          {items.map((it, idx) => (
                            <div key={idx} className="p-3 bg-white rounded-xl border border-slate-200/80 shadow-xs flex items-center justify-between gap-3">
                              <div>
                                <div className="text-xs font-bold text-slate-800">{it.name || it.product_name || `Item #${idx + 1}`}</div>
                                <div className="text-[11px] text-slate-400 font-mono mt-0.5">Model: {it.sku || it.model || 'Standard'}</div>
                              </div>
                              <div className="text-right shrink-0">
                                <span className="inline-block px-2.5 py-0.5 rounded-md bg-blue-50 text-blue-700 text-xs font-bold font-mono">
                                  Qty: {it.quantity || 1}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
