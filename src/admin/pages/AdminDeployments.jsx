import { useState, useEffect } from 'react'
import { apiFetch } from '../api.js'
import {
  Award,
  Search,
  Plus,
  Edit2,
  Trash2,
  CheckCircle2,
  AlertCircle,
  X,
  MapPin,
  Calendar,
  Building,
  ShieldCheck,
  TrendingUp
} from 'lucide-react'

export default function AdminDeployments() {
  const [deployments, setDeployments] = useState([])
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState(null)
  const [search, setSearch] = useState('')

  const [modalOpen, setModalOpen] = useState(false)
  const [editingItem, setEditingItem] = useState(null)
  const [formData, setFormData] = useState({
    title: '',
    client_name: '',
    sector: 'Industrial',
    location: 'Karachi, Pakistan',
    year: '2025',
    summary: '',
    metrics: [{ label: 'Coverage', value: '100%' }],
    image_url: './img/soc-wall.jpg'
  })

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3500)
  }

  const loadDeployments = async () => {
    try {
      setLoading(true)
      const data = await apiFetch('/deployments')
      setDeployments(data.deployments || [])
    } catch (err) {
      showToast(err.message || 'Failed to load case studies', 'error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadDeployments()
  }, [])

  const openCreateModal = () => {
    setEditingItem(null)
    setFormData({
      title: '',
      client_name: '',
      sector: 'Critical Infrastructure',
      location: 'Karachi, Pakistan',
      year: '2025',
      summary: '',
      metrics: [{ label: 'Coverage', value: '100%' }],
      image_url: './img/soc-wall.jpg'
    })
    setModalOpen(true)
  }

  const openEditModal = (item) => {
    setEditingItem(item)
    setFormData({
      title: item.title || '',
      client_name: item.client_name || '',
      sector: item.sector || 'Critical Infrastructure',
      location: item.location || 'Karachi, Pakistan',
      year: item.year || '2025',
      summary: item.summary || '',
      metrics: Array.isArray(item.metrics) && item.metrics.length > 0 ? item.metrics : [{ label: 'Coverage', value: '100%' }],
      image_url: item.image_url || './img/soc-wall.jpg'
    })
    setModalOpen(true)
  }

  const handleSave = async (e) => {
    e.preventDefault()
    try {
      const payload = {
        ...formData,
        metrics: formData.metrics.filter(m => m.label && m.value)
      }

      if (editingItem) {
        await apiFetch(`/deployments/${editingItem.id}`, {
          method: 'PUT',
          body: JSON.stringify(payload)
        })
        showToast('Case study updated successfully.')
      } else {
        await apiFetch('/deployments', {
          method: 'POST',
          body: JSON.stringify(payload)
        })
        showToast('New case study published.')
      }
      setModalOpen(false)
      loadDeployments()
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete case study "${title}"?`)) return
    try {
      await apiFetch(`/deployments/${id}`, { method: 'DELETE' })
      showToast('Case study deleted.')
      setDeployments(deployments.filter(d => d.id !== id))
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  const addMetricField = () => {
    setFormData(prev => ({
      ...prev,
      metrics: [...prev.metrics, { label: '', value: '' }]
    }))
  }

  const updateMetricField = (index, key, val) => {
    const list = [...formData.metrics]
    list[index][key] = val
    setFormData(prev => ({ ...prev, metrics: list }))
  }

  const removeMetricField = (index) => {
    const list = formData.metrics.filter((_, i) => i !== index)
    setFormData(prev => ({ ...prev, metrics: list.length ? list : [{ label: '', value: '' }] }))
  }

  const filtered = deployments.filter(d =>
    (d.title || '').toLowerCase().includes(search.toLowerCase()) ||
    (d.client_name || '').toLowerCase().includes(search.toLowerCase()) ||
    (d.sector || '').toLowerCase().includes(search.toLowerCase())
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
            Case Studies & Deployments
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Showcase enterprise security deployments (e.g. PSL Stadium, Port Qasim, Mega Hospitals).
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-sm transition-all shrink-0"
        >
          <Plus size={15} />
          <span>Add Case Study</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-3 rounded-xl border border-slate-200/90 shadow-sm flex items-center gap-2">
        <Search size={16} className="text-slate-400 ml-2 shrink-0" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by project name, enterprise client, or industry sector..."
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

      {/* Deployments List */}
      {loading ? (
        <div className="p-12 text-center text-slate-400 font-mono text-sm animate-pulse bg-white rounded-2xl border border-slate-200/90 shadow-sm">
          Loading case studies...
        </div>
      ) : filtered.length === 0 ? (
        <div className="p-12 text-center text-slate-500 text-sm bg-white rounded-2xl border border-slate-200/90 shadow-sm">
          No case studies found. Click "Add Case Study" to record a deployment.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:border-blue-300 transition-all overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="h-44 w-full bg-slate-100 relative overflow-hidden">
                  <img
                    src={item.image_url}
                    alt={item.title}
                    className="w-full h-full object-cover"
                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1541888946425-d0fbb1861563?w=800&fit=crop' }}
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-white/95 text-blue-700 shadow-sm backdrop-blur-xs">
                      {item.sector}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold bg-slate-900/80 text-white shadow-sm backdrop-blur-xs">
                      {item.year}
                    </span>
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium mb-1">
                    <Building size={12} className="text-slate-400" />
                    <span>{item.client_name}</span>
                    <span>•</span>
                    <MapPin size={12} className="text-slate-400" />
                    <span>{item.location}</span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 line-clamp-1">
                    {item.title}
                  </h3>

                  <p className="text-xs text-slate-600 mt-2 line-clamp-3 leading-relaxed">
                    {item.summary}
                  </p>

                  {Array.isArray(item.metrics) && item.metrics.length > 0 && (
                    <div className="mt-4 pt-3 border-t border-slate-100 grid grid-cols-2 gap-2">
                      {item.metrics.map((m, idx) => (
                        <div key={idx} className="bg-slate-50 p-2 rounded-xl text-center">
                          <div className="text-xs font-bold text-blue-700 font-mono">{m.value}</div>
                          <div className="text-[10px] text-slate-500 font-medium">{m.label}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="p-5 pt-0 flex items-center justify-between border-t border-slate-100 mt-3 pt-3">
                <span className="text-[11px] text-slate-400 font-mono">
                  {item.is_active ? 'Live Case Study' : 'Draft'}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => openEditModal(item)}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                    title="Edit Case Study"
                  >
                    <Edit2 size={15} />
                  </button>
                  <button
                    onClick={() => handleDelete(item.id, item.title)}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                    title="Delete Case Study"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* MODAL: ADD / EDIT DEPLOYMENT */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h2 className="text-lg font-bold text-slate-900">
                {editingItem ? 'Edit Case Study' : 'Add Strategic Case Study'}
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
                <label className="block text-xs font-semibold text-slate-700 mb-1">Project Title *</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. Pakistan Super League (PSL) Perimeter Security"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Client Entity *</label>
                  <input
                    type="text"
                    required
                    value={formData.client_name}
                    onChange={(e) => setFormData({ ...formData, client_name: e.target.value })}
                    placeholder="e.g. PCB / Port Qasim Authority"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Industry Sector</label>
                  <input
                    type="text"
                    value={formData.sector}
                    onChange={(e) => setFormData({ ...formData, sector: e.target.value })}
                    placeholder="e.g. Sports & Events / Healthcare / Maritime"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Location</label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="e.g. National Stadium Karachi"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Deployment Year</label>
                  <input
                    type="text"
                    value={formData.year}
                    onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                    placeholder="e.g. 2025"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Hero Image URL</label>
                <input
                  type="text"
                  value={formData.image_url}
                  onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                  placeholder="./img/soc-wall.jpg or web URL"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 font-mono text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Executive Summary</label>
                <textarea
                  rows={4}
                  value={formData.summary}
                  onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                  placeholder="Outline the operational challenges, technical solution deployed, and outcomes..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none font-sans"
                />
              </div>

              {/* Dynamic Metrics */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-xs font-semibold text-slate-700">Project Highlights & Metrics</label>
                  <button
                    type="button"
                    onClick={addMetricField}
                    className="text-xs text-blue-600 hover:text-blue-800 font-semibold"
                  >
                    + Add Metric
                  </button>
                </div>

                <div className="space-y-2">
                  {formData.metrics.map((m, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={m.label}
                        onChange={(e) => updateMetricField(idx, 'label', e.target.value)}
                        placeholder="Label (e.g. AI Cameras)"
                        className="w-1/2 px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none"
                      />
                      <input
                        type="text"
                        value={m.value}
                        onChange={(e) => updateMetricField(idx, 'value', e.target.value)}
                        placeholder="Value (e.g. 150+ Units)"
                        className="w-1/2 px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none font-mono"
                      />
                      <button
                        type="button"
                        onClick={() => removeMetricField(idx)}
                        className="p-2 text-slate-400 hover:text-rose-600"
                      >
                        <X size={15} />
                      </button>
                    </div>
                  ))}
                </div>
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
                  {editingItem ? 'Update Case Study' : 'Publish Case Study'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
