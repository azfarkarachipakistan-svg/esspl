import { useState, useEffect } from 'react'
import { apiFetch } from './api.js'
import {
  Navigation,
  Search,
  CheckCircle2,
  AlertCircle,
  Trash2,
  Phone,
  Mail,
  MapPin,
  Clock,
  Car,
  FileText,
  ShieldCheck,
  Send,
  Eye,
  X
} from 'lucide-react'

export default function AdminESSTrackOrders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [toast, setToast] = useState(null)

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3500)
  }

  const loadOrders = async () => {
    try {
      setLoading(true)
      const data = await apiFetch(`/esstrack/admin/orders?status=${statusFilter}&search=${encodeURIComponent(search)}`)
      setOrders(data.orders || [])
    } catch (err) {
      showToast(err.message || 'Failed to load bookings', 'error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadOrders()
  }, [statusFilter])

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    loadOrders()
  }

  const updateStatus = async (id, status, notes = undefined) => {
    try {
      await apiFetch(`/esstrack/admin/orders/${id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status, notes })
      })
      setOrders(orders.map(o => o.id === id ? { ...o, status, ...(notes !== undefined ? { notes } : {}) } : o))
      if (selectedOrder && selectedOrder.id === id) {
        setSelectedOrder({ ...selectedOrder, status, ...(notes !== undefined ? { notes } : {}) })
      }
      showToast(`Booking status updated to "${status.toUpperCase()}".`)
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  const deleteOrder = async (id) => {
    if (!window.confirm('Are you sure you want to delete this booking record?')) return
    try {
      await apiFetch(`/esstrack/admin/orders/${id}`, { method: 'DELETE' })
      setOrders(orders.filter(o => o.id !== id))
      if (selectedOrder && selectedOrder.id === id) setSelectedOrder(null)
      showToast('Booking record deleted.')
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  const getStatusBadge = (status) => {
    switch (status) {
      case 'installed':
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800"><CheckCircle2 size={12} /> Installed & Active</span>
      case 'verified':
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-800"><ShieldCheck size={12} /> Verified (Pending Dispatch)</span>
      case 'cancelled':
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-100 text-rose-800"><AlertCircle size={12} /> Cancelled</span>
      default:
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800"><Clock size={12} /> New Request</span>
    }
  }

  return (
    <div className="space-y-6">
      {/* Toast */}
      {toast && (
        <div className={`fixed bottom-6 right-6 z-50 px-4 py-3 rounded-xl shadow-lg border text-sm font-medium flex items-center gap-2.5 transition-all ${
          toast.type === 'error' ? 'bg-rose-50 border-rose-200 text-rose-800' : 'bg-emerald-50 border-emerald-200 text-emerald-800'
        }`}>
          {toast.type === 'error' ? <AlertCircle size={16} /> : <CheckCircle2 size={16} />}
          <span>{toast.msg}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-600/10 text-blue-600 flex items-center justify-center">
              <Navigation size={20} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">ESS-Track Bookings & SLAs</h1>
              <p className="text-xs text-slate-500">Live vehicle tracker installations, signed agreements, and customer verification</p>
            </div>
          </div>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-wrap items-center gap-2.5">
          <form onSubmit={handleSearchSubmit} className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search reg #, phone, name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-8 pr-3 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-700 bg-white focus:outline-none focus:border-blue-500 w-52"
            />
          </form>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 bg-white focus:outline-none focus:border-blue-500"
          >
            <option value="all">All Statuses</option>
            <option value="new">New Requests</option>
            <option value="verified">Verified</option>
            <option value="installed">Installed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Bookings Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
        {loading ? (
          <div className="p-12 text-center text-xs text-slate-400">Loading tracking bookings...</div>
        ) : orders.length === 0 ? (
          <div className="p-12 text-center text-slate-400 space-y-2">
            <Car size={32} className="mx-auto text-slate-300" />
            <p className="text-sm font-semibold text-slate-700">No booking requests found</p>
            <p className="text-xs">When users book a tracker package through the ESS-Track portal, they appear here.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600">
              <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200 uppercase tracking-wider text-[11px]">
                <tr>
                  <th className="px-5 py-3">Order / Date</th>
                  <th className="px-5 py-3">Customer Details</th>
                  <th className="px-5 py-3">Vehicle Particulars</th>
                  <th className="px-5 py-3">Package & Total</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {orders.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="px-5 py-4 align-top">
                      <span className="font-mono font-bold text-slate-900 block">{order.order_number}</span>
                      <span className="text-[11px] text-slate-400">{order.created_at?.slice(0, 16)}</span>
                      {order.sla_accepted ? (
                        <span className="inline-block mt-1 text-[10px] text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded font-medium">SLA Agreed</span>
                      ) : null}
                    </td>
                    <td className="px-5 py-4 align-top">
                      <div className="font-semibold text-slate-900">{order.customer_name}</div>
                      <div className="flex items-center gap-1.5 text-slate-500 mt-0.5">
                        <Phone size={11} /> {order.phone}
                      </div>
                      {order.city && (
                        <div className="flex items-center gap-1.5 text-slate-400 text-[11px]">
                          <MapPin size={11} /> {order.city}
                        </div>
                      )}
                    </td>
                    <td className="px-5 py-4 align-top">
                      <div className="font-semibold text-blue-900 flex items-center gap-1">
                        <Car size={13} className="text-blue-600" />
                        {order.vehicle_reg || 'Unregistered'}
                      </div>
                      <div className="text-slate-600 text-[11px]">
                        {[order.vehicle_make, order.vehicle_model, order.vehicle_year].filter(Boolean).join(' ') || order.vehicle_type}
                      </div>
                      {order.chassis_no && (
                        <div className="text-[10px] text-slate-400 font-mono">Chassis: {order.chassis_no}</div>
                      )}
                    </td>
                    <td className="px-5 py-4 align-top">
                      <div className="font-semibold text-slate-900">{order.package_name}</div>
                      <div className="text-[11px] text-slate-500 capitalize">{order.plan_type} Plan</div>
                      <div className="font-bold text-blue-600 mt-1">{order.total_amount || order.package_price}</div>
                    </td>
                    <td className="px-5 py-4 align-top">
                      {getStatusBadge(order.status)}
                    </td>
                    <td className="px-5 py-4 align-top text-right space-x-1">
                      <button
                        onClick={() => setSelectedOrder(order)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                        title="View Full SLA & Details"
                      >
                        <Eye size={15} />
                      </button>
                      <a
                        href={`https://wa.me/${order.phone?.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hello ${order.customer_name}, regarding your ESS-Track order ${order.order_number} for ${order.package_name}...`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block p-1.5 rounded-lg text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 transition-colors"
                        title="Open WhatsApp Chat"
                      >
                        <Send size={15} />
                      </a>
                      <button
                        onClick={() => deleteOrder(order.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                        title="Delete"
                      >
                        <Trash2 size={15} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Details & SLA Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200">
            {/* Modal Header */}
            <div className="p-5 border-b border-slate-100 flex items-center justify-between sticky top-0 bg-white">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs">
                  SLA
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Booking Dossier — #{selectedOrder.order_number}</h3>
                  <p className="text-[11px] text-slate-400">Created {selectedOrder.created_at}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X size={16} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-5 text-xs text-slate-700">
              {/* Status Bar */}
              <div className="bg-slate-50 p-4 rounded-xl flex items-center justify-between border border-slate-200/60">
                <div>
                  <span className="text-[11px] text-slate-400 uppercase font-semibold block">Installation State</span>
                  <div className="mt-1">{getStatusBadge(selectedOrder.status)}</div>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    value={selectedOrder.status}
                    onChange={(e) => updateStatus(selectedOrder.id, e.target.value)}
                    className="px-3 py-1.5 rounded-lg border border-slate-300 font-semibold text-xs text-slate-700 bg-white"
                  >
                    <option value="new">Mark New</option>
                    <option value="verified">Mark Verified</option>
                    <option value="installed">Mark Installed & Active</option>
                    <option value="cancelled">Mark Cancelled</option>
                  </select>
                </div>
              </div>

              {/* Grid Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3 p-4 rounded-xl border border-slate-100 bg-slate-50/50">
                  <h4 className="font-bold text-slate-900 uppercase text-[10px] tracking-wider text-blue-600">Customer Particulars</h4>
                  <div><span className="text-slate-400 block text-[11px]">Full Name</span> <strong className="text-slate-800">{selectedOrder.customer_name}</strong></div>
                  <div><span className="text-slate-400 block text-[11px]">Mobile Phone</span> <strong className="text-slate-800">{selectedOrder.phone}</strong></div>
                  <div><span className="text-slate-400 block text-[11px]">CNIC #</span> <span className="font-mono">{selectedOrder.cnic || 'Not Provided'}</span></div>
                  <div><span className="text-slate-400 block text-[11px]">Email Address</span> {selectedOrder.email || 'None'}</div>
                  <div><span className="text-slate-400 block text-[11px]">Installation City</span> {selectedOrder.city || 'Karachi'}</div>
                </div>

                <div className="space-y-3 p-4 rounded-xl border border-slate-100 bg-slate-50/50">
                  <h4 className="font-bold text-slate-900 uppercase text-[10px] tracking-wider text-blue-600">Vehicle Specifications</h4>
                  <div><span className="text-slate-400 block text-[11px]">Registration Number</span> <strong className="font-mono text-blue-700 text-sm">{selectedOrder.vehicle_reg || 'Unregistered'}</strong></div>
                  <div><span className="text-slate-400 block text-[11px]">Make / Model / Year</span> {selectedOrder.vehicle_make} {selectedOrder.vehicle_model} ({selectedOrder.vehicle_year || 'N/A'})</div>
                  <div><span className="text-slate-400 block text-[11px]">Chassis Number</span> <span className="font-mono">{selectedOrder.chassis_no || 'Pending Technician Entry'}</span></div>
                  <div><span className="text-slate-400 block text-[11px]">Engine Number</span> <span className="font-mono">{selectedOrder.engine_no || 'Pending Technician Entry'}</span></div>
                  <div><span className="text-slate-400 block text-[11px]">Category</span> {selectedOrder.vehicle_type}</div>
                </div>
              </div>

              {/* Package Details */}
              <div className="p-4 rounded-xl border border-slate-200 bg-blue-50/30 space-y-2">
                <h4 className="font-bold text-slate-900 uppercase text-[10px] tracking-wider text-blue-600">Contracted Telematics Plan</h4>
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-900 text-sm">{selectedOrder.package_name} ({selectedOrder.plan_type?.toUpperCase()})</span>
                  <span className="font-bold text-blue-700 text-base">{selectedOrder.total_amount || selectedOrder.package_price}</span>
                </div>
                {selectedOrder.addons && selectedOrder.addons.length > 0 && (
                  <div className="pt-2 border-t border-blue-100">
                    <span className="text-[11px] font-semibold text-slate-500 block">Selected Add-ons:</span>
                    <ul className="list-disc list-inside space-y-0.5 text-slate-600 mt-1">
                      {selectedOrder.addons.map((a, i) => (
                        <li key={i}>{typeof a === 'string' ? a : `${a.name} (${a.price})`}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Notes */}
              <div>
                <label className="block text-[11px] font-semibold text-slate-500 uppercase mb-1">Internal Operations Notes</label>
                <textarea
                  defaultValue={selectedOrder.notes || ''}
                  onBlur={(e) => updateStatus(selectedOrder.id, selectedOrder.status, e.target.value)}
                  placeholder="Add installation technician assigned, scheduled appointment time, SIM serial number..."
                  rows={3}
                  className="w-full p-2.5 rounded-lg border border-slate-200 text-xs text-slate-800 bg-slate-50 focus:bg-white focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
              <span className="text-[11px] text-slate-400">Electronic SLA binding timestamp recorded.</span>
              <button
                onClick={() => setSelectedOrder(null)}
                className="px-4 py-2 rounded-lg bg-slate-900 text-white font-medium text-xs hover:bg-slate-800"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
