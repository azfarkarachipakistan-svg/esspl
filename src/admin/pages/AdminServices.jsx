import { useState, useEffect } from 'react'
import { apiFetch } from '../api.js'
import {
  ShieldCheck,
  Plus,
  Search,
  CheckCircle2,
  AlertCircle,
  Edit2,
  Trash2,
  Eye,
  EyeOff,
  X,
  Layers,
  Check
} from 'lucide-react'

export default function AdminServices() {
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState(null)
  const [search, setSearch] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingService, setEditingService] = useState(null)
  const [form, setForm] = useState({
    title: '',
    tagline: '',
    category: 'Security Systems',
    description: '',
    icon_name: 'ShieldCheck',
    image_url: './img/soc-wall.jpg',
    features: ['']
  })
  const [saving, setSaving] = useState(false)

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3500)
  }

  const loadServices = async () => {
    try {
      setLoading(true)
      const data = await apiFetch('/services')
      setServices(data.services || [])
    } catch (err) {
      showToast(err.message || 'Failed to fetch services', 'error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadServices()
  }, [])

  const toggleActive = async (s) => {
    try {
      const next = s.is_active ? 0 : 1
      await apiFetch(`/services/${s.id}`, {
        method: 'PUT',
        body: JSON.stringify({ is_active: next })
      })
      setServices(services.map(item => item.id === s.id ? { ...item, is_active: next } : item))
      showToast(`Service "${s.title}" is now ${next ? 'active' : 'hidden'}.`)
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  const openCreateModal = () => {
    setEditingService(null)
    setForm({
      title: '',
      tagline: '',
      category: 'Security Systems',
      description: '',
      icon_name: 'ShieldCheck',
      image_url: './img/soc-wall.jpg',
      features: ['24/7 Monitoring Uplink', 'Certified Technical SLA', 'Full Preventative Maintenance']
    })
    setModalOpen(true)
  }

  const openEditModal = (s) => {
    setEditingService(s)
    setForm({
      title: s.title,
      tagline: s.tagline || '',
      category: s.category,
      description: s.description,
      icon_name: s.icon_name || 'ShieldCheck',
      image_url: s.image_url || './img/soc-wall.jpg',
      features: Array.isArray(s.features) && s.features.length ? s.features : ['']
    })
    setModalOpen(true)
  }

  const handleFeatureChange = (index, value) => {
    const updated = [...form.features]
    updated[index] = value
    setForm({ ...form, features: updated })
  }

  const addFeatureRow = () => {
    setForm({ ...form, features: [...form.features, ''] })
  }

  const removeFeatureRow = (index) => {
    const updated = form.features.filter((_, i) => i !== index)
    setForm({ ...form, features: updated.length ? updated : [''] })
  }

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      const cleanFeatures = form.features.filter(f => f.trim())
      if (editingService) {
        await apiFetch(`/services/${editingService.id}`, {
          method: 'PUT',
          body: JSON.stringify({ ...form, features: cleanFeatures })
        })
        showToast(`Service "${form.title}" updated!`)
      } else {
        await apiFetch('/services', {
          method: 'POST',
          body: JSON.stringify({ ...form, features: cleanFeatures })
        })
        showToast(`Service "${form.title}" added to catalog!`)
      }
      setModalOpen(false)
      loadServices()
    } catch (err) {
      showToast(err.message, 'error')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (s) => {
    if (!window.confirm(`Delete service "${s.title}"?`)) return
    try {
      await apiFetch(`/services/${s.id}`, { method: 'DELETE' })
      showToast(`Service removed.`)
      setServices(services.filter(item => item.id !== s.id))
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  const filtered = services.filter(s =>
    s.title.toLowerCase().includes(search.toLowerCase()) ||
    s.category.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16">
      {/* Toast Alert */}
      {toast && (
        <div
          className={`fixed top-5 right-5 z-50 px-4 py-3 rounded-xl border shadow-lg flex items-center gap-2.5 text-sm animate-fade-in ${
            toast.type === 'error'
              ? 'bg-rose-50 border-rose-200 text-rose-800'
              : 'bg-emerald-50 border-emerald-200 text-emerald-800'
          }`}
        >
          {toast.type === 'error' ? <AlertCircle size={16} /> : <CheckCircle2 size={16} />}
          <span>{toast.msg}</span>
        </div>
      )}

      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Services & Solutions Catalog
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage physical surveillance, PTA fleet tracking, generator telemetry, fire safety, and managed CCTV rental.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs transition-all cursor-pointer shrink-0"
        >
          <Plus size={16} />
          <span>Add New Service</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-3 rounded-xl border border-slate-200/90 shadow-xs flex items-center gap-2">
        <Search size={16} className="text-slate-400 ml-2 shrink-0" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search services by title, category, or keyword..."
          className="w-full bg-transparent text-sm text-slate-900 placeholder-slate-400 focus:outline-none"
        />
      </div>

      {/* Services Grid */}
      {loading ? (
        <div className="p-12 text-center text-slate-400 font-mono text-sm animate-pulse">
          Loading services catalog...
        </div>
      ) : filtered.length === 0 ? (
        <div className="p-12 text-center text-slate-400 text-sm bg-white rounded-2xl border border-slate-200/90">
          No services found matching search query.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((s) => (
            <div
              key={s.id}
              className="p-5 rounded-2xl bg-white border border-slate-200/90 hover:border-slate-300 hover:shadow-sm transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 font-semibold uppercase">
                    {s.category}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => toggleActive(s)}
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium flex items-center gap-1 ${
                        s.is_active
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-slate-100 text-slate-500 border border-slate-200'
                      }`}
                    >
                      {s.is_active ? <Eye size={12} /> : <EyeOff size={12} />}
                      <span>{s.is_active ? 'Live' : 'Hidden'}</span>
                    </button>
                    <button
                      onClick={() => handleDelete(s)}
                      className="p-1 text-slate-400 hover:text-rose-600 rounded"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>

                <h3 className="text-base font-bold text-slate-900 font-display">
                  {s.title}
                </h3>
                {s.tagline && (
                  <span className="text-xs font-semibold text-blue-600 block mt-0.5">
                    {s.tagline}
                  </span>
                )}
                <p className="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">
                  {s.description}
                </p>

                {/* Features Pill List */}
                {Array.isArray(s.features) && s.features.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-slate-100 space-y-1">
                    {s.features.slice(0, 3).map((f, i) => (
                      <div key={i} className="flex items-center gap-1.5 text-xs text-slate-600">
                        <Check size={12} className="text-emerald-600 shrink-0" />
                        <span className="truncate">{f}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-4 mt-5 border-t border-slate-100 flex items-center justify-end">
                <button
                  onClick={() => openEditModal(s)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
                >
                  <Edit2 size={13} />
                  <span>Edit Specifications</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit / Create Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="w-full max-w-2xl bg-white border border-slate-200 rounded-2xl p-6 shadow-2xl animate-scale-up my-8 max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 shrink-0">
              <div className="flex items-center gap-2">
                <ShieldCheck size={18} className="text-blue-600" />
                <h2 className="text-lg font-display font-bold text-slate-900">
                  {editingService ? `Edit Service: ${editingService.title}` : 'Add New Solution Service'}
                </h2>
              </div>
              <button
                onClick={() => setModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 mt-4 overflow-y-auto flex-1 pr-1">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                    Service Title *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Generator & Fuel Telematics"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:bg-white focus:border-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                    Tagline / Sub-Heading
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Ultrasonic Tank Sensing"
                    value={form.tagline}
                    onChange={(e) => setForm({ ...form, tagline: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:bg-white focus:border-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                    Category *
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:bg-white focus:border-blue-600 focus:outline-none"
                  >
                    <option value="Security Systems">Security Systems</option>
                    <option value="Telematics">Telematics & GPS</option>
                    <option value="Life Safety">Life Safety & Fire</option>
                    <option value="Software & IT">Software & IT</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                    Cover Image URL
                  </label>
                  <input
                    type="text"
                    placeholder="./img/genset.jpg"
                    value={form.image_url}
                    onChange={(e) => setForm({ ...form, image_url: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-xs font-mono focus:bg-white focus:border-blue-600 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                  Full Description *
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="Detailed technical service breakdown..."
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:bg-white focus:border-blue-600 focus:outline-none"
                />
              </div>

              {/* Key Features Bullet List */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
                    Key Engineering Features / Deliverables
                  </label>
                  <button
                    type="button"
                    onClick={addFeatureRow}
                    className="text-xs text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-1"
                  >
                    <Plus size={13} />
                    <span>Add Bullet</span>
                  </button>
                </div>
                <div className="space-y-2">
                  {form.features.map((feat, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <input
                        type="text"
                        placeholder="e.g. Non-invasive sensor calibration"
                        value={feat}
                        onChange={(e) => handleFeatureChange(i, e.target.value)}
                        className="flex-1 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-300 text-xs text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => removeFeatureRow(i)}
                        className="p-1.5 text-slate-400 hover:text-rose-600"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 shrink-0">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-medium text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs disabled:opacity-50"
                >
                  {saving ? 'Saving...' : 'Save Service'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
