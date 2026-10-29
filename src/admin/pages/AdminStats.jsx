import { useState, useEffect } from 'react'
import { apiFetch } from '../api.js'
import {
  BarChart3,
  Search,
  Plus,
  Edit2,
  Trash2,
  CheckCircle2,
  AlertCircle,
  X,
  TrendingUp,
  Hash
} from 'lucide-react'

export default function AdminStats() {
  const [stats, setStats] = useState([])
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState(null)
  const [search, setSearch] = useState('')

  const [modalOpen, setModalOpen] = useState(false)
  const [editingStat, setEditingStat] = useState(null)
  const [formData, setFormData] = useState({
    metric_key: '',
    value: '',
    unit: '+',
    label: '',
    description: ''
  })

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3500)
  }

  const loadStats = async () => {
    try {
      setLoading(true)
      const data = await apiFetch('/stats')
      setStats(data.stats || [])
    } catch (err) {
      showToast(err.message || 'Failed to load numerical statistics', 'error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadStats()
  }, [])

  const openCreateModal = () => {
    setEditingStat(null)
    setFormData({
      metric_key: '',
      value: '',
      unit: '+',
      label: '',
      description: ''
    })
    setModalOpen(true)
  }

  const openEditModal = (stat) => {
    setEditingStat(stat)
    setFormData({
      metric_key: stat.metric_key || '',
      value: stat.value || '',
      unit: stat.unit || '',
      label: stat.label || '',
      description: stat.description || ''
    })
    setModalOpen(true)
  }

  const handleSave = async (e) => {
    e.preventDefault()
    try {
      if (editingStat) {
        await apiFetch(`/stats/${editingStat.id}`, {
          method: 'PUT',
          body: JSON.stringify(formData)
        })
        showToast('Metric counter updated.')
      } else {
        await apiFetch('/stats', {
          method: 'POST',
          body: JSON.stringify(formData)
        })
        showToast('New metric counter created.')
      }
      setModalOpen(false)
      loadStats()
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  const handleDelete = async (id, label) => {
    if (!window.confirm(`Delete metric counter "${label}"?`)) return
    try {
      await apiFetch(`/stats/${id}`, { method: 'DELETE' })
      showToast('Metric removed.')
      setStats(stats.filter(s => s.id !== id))
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  const handleToggleActive = async (stat) => {
    try {
      const newStatus = stat.is_active ? 0 : 1
      await apiFetch(`/stats/${stat.id}`, {
        method: 'PUT',
        body: JSON.stringify({ is_active: newStatus })
      })
      setStats(stats.map(s => s.id === stat.id ? { ...s, is_active: newStatus } : s))
      showToast(`Metric ${newStatus ? 'shown on site' : 'hidden'}.`)
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  const filtered = stats.filter(s =>
    (s.label || '').toLowerCase().includes(search.toLowerCase()) ||
    (s.metric_key || '').toLowerCase().includes(search.toLowerCase()) ||
    (s.description || '').toLowerCase().includes(search.toLowerCase())
  )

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
            Key Performance Metrics
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Configure live operational figures showcased across the homepage and solution landing pages.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-sm transition-all shrink-0"
        >
          <Plus size={15} />
          <span>Add Metric Counter</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-3 rounded-xl border border-slate-200/90 shadow-sm flex items-center gap-2">
        <Search size={16} className="text-slate-400 ml-2 shrink-0" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search stats by label or variable key..."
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

      {/* Metrics Grid */}
      {loading ? (
        <div className="p-12 text-center text-slate-400 font-mono text-sm animate-pulse bg-white rounded-2xl border border-slate-200/90 shadow-sm">
          Loading metrics...
        </div>
      ) : filtered.length === 0 ? (
        <div className="p-12 text-center text-slate-500 text-sm bg-white rounded-2xl border border-slate-200/90 shadow-sm">
          No metrics found. Click "Add Metric Counter" to create one.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {filtered.map((stat) => (
            <div
              key={stat.id}
              className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:border-blue-300 transition-all p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-[11px] text-slate-400 bg-slate-100 px-2 py-0.5 rounded">
                    {stat.metric_key}
                  </span>
                  <button
                    onClick={() => handleToggleActive(stat)}
                    className={`px-2 py-0.5 rounded-full text-[11px] font-semibold border ${
                      stat.is_active
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : 'bg-slate-100 text-slate-500 border-slate-200'
                    }`}
                  >
                    {stat.is_active ? 'Live' : 'Hidden'}
                  </button>
                </div>

                <div className="my-2">
                  <span className="text-3xl font-display font-bold text-slate-900 tracking-tight">
                    {stat.value}
                  </span>
                  <span className="text-xl font-bold text-blue-600 ml-1">
                    {stat.unit}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-slate-800 mt-1">
                  {stat.label}
                </h3>

                {stat.description && (
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    {stat.description}
                  </p>
                )}
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  onClick={() => openEditModal(stat)}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                  title="Edit Stat"
                >
                  <Edit2 size={15} />
                </button>
                <button
                  onClick={() => handleDelete(stat.id, stat.label)}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                  title="Delete Stat"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* MODAL: ADD / EDIT STAT */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto p-6 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h2 className="text-lg font-bold text-slate-900">
                {editingStat ? 'Edit Metric Counter' : 'Add Metric Counter'}
              </h2>
              <button
                onClick={() => setModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Variable Key *</label>
                <input
                  type="text"
                  required
                  value={formData.metric_key}
                  onChange={(e) => setFormData({ ...formData, metric_key: e.target.value.toLowerCase().replace(/\s+/g, '_') })}
                  placeholder="e.g. clients_count / uptime_rate"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 font-mono text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Numerical Value *</label>
                  <input
                    type="text"
                    required
                    value={formData.value}
                    onChange={(e) => setFormData({ ...formData, value: e.target.value })}
                    placeholder="e.g. 500 / 99.9"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 font-bold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Suffix / Unit</label>
                  <input
                    type="text"
                    value={formData.unit}
                    onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                    placeholder="e.g. + / % / Units"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Display Label *</label>
                <input
                  type="text"
                  required
                  value={formData.label}
                  onChange={(e) => setFormData({ ...formData, label: e.target.value })}
                  placeholder="e.g. Enterprise Corporate Clients"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Contextual Description</label>
                <input
                  type="text"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="e.g. Across banking, manufacturing, and healthcare sectors"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-sm"
                >
                  {editingStat ? 'Update Metric' : 'Save Metric'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
