import { useState, useEffect } from 'react'
import { apiFetch } from '../api.js'
import {
  Megaphone,
  Search,
  Plus,
  Edit2,
  Trash2,
  CheckCircle2,
  AlertCircle,
  X,
  Calendar,
  ExternalLink,
  BellRing
} from 'lucide-react'

export default function AdminPopups() {
  const [popups, setPopups] = useState([])
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState(null)
  const [search, setSearch] = useState('')

  const [modalOpen, setModalOpen] = useState(false)
  const [editingPopup, setEditingPopup] = useState(null)
  const [formData, setFormData] = useState({
    title: '',
    message: '',
    popup_type: 'announcement',
    link_url: '',
    link_text: 'Learn More',
    start_date: new Date().toISOString().split('T')[0],
    end_date: ''
  })

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3500)
  }

  const loadPopups = async () => {
    try {
      setLoading(true)
      const data = await apiFetch('/popups')
      setPopups(data.popups || [])
    } catch (err) {
      showToast(err.message || 'Failed to load popups and site banners', 'error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadPopups()
  }, [])

  const openCreateModal = () => {
    setEditingPopup(null)
    setFormData({
      title: '',
      message: '',
      popup_type: 'announcement',
      link_url: '',
      link_text: 'Learn More',
      start_date: new Date().toISOString().split('T')[0],
      end_date: ''
    })
    setModalOpen(true)
  }

  const openEditModal = (p) => {
    setEditingPopup(p)
    setFormData({
      title: p.title || '',
      message: p.message || '',
      popup_type: p.popup_type || 'announcement',
      link_url: p.link_url || '',
      link_text: p.link_text || 'Learn More',
      start_date: p.start_date ? p.start_date.split('T')[0] : '',
      end_date: p.end_date ? p.end_date.split('T')[0] : ''
    })
    setModalOpen(true)
  }

  const handleSave = async (e) => {
    e.preventDefault()
    try {
      if (editingPopup) {
        await apiFetch(`/popups/${editingPopup.id}`, {
          method: 'PUT',
          body: JSON.stringify(formData)
        })
        showToast('Site popup banner updated.')
      } else {
        await apiFetch('/popups', {
          method: 'POST',
          body: JSON.stringify(formData)
        })
        showToast('New announcement created.')
      }
      setModalOpen(false)
      loadPopups()
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete announcement "${title}"?`)) return
    try {
      await apiFetch(`/popups/${id}`, { method: 'DELETE' })
      showToast('Announcement deleted.')
      setPopups(popups.filter(p => p.id !== id))
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  const handleToggleActive = async (p) => {
    try {
      const newStatus = p.is_active ? 0 : 1
      await apiFetch(`/popups/${p.id}`, {
        method: 'PUT',
        body: JSON.stringify({ is_active: newStatus })
      })
      setPopups(popups.map(item => item.id === p.id ? { ...item, is_active: newStatus } : item))
      showToast(`Announcement ${newStatus ? 'published live' : 'paused'}.`)
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  const filtered = popups.filter(p =>
    (p.title || '').toLowerCase().includes(search.toLowerCase()) ||
    (p.message || '').toLowerCase().includes(search.toLowerCase())
  )

  const getTypeBadge = (type) => {
    switch (type) {
      case 'alert':
        return 'bg-rose-50 text-rose-700 border-rose-200'
      case 'banner':
        return 'bg-purple-50 text-purple-700 border-purple-200'
      default:
        return 'bg-blue-50 text-blue-700 border-blue-200'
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
            Site Alerts & Popups
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Display urgent security advisories, schedule notices, and public announcement banners.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-sm transition-all shrink-0"
        >
          <Plus size={15} />
          <span>New Alert / Popup</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-3 rounded-xl border border-slate-200/90 shadow-sm flex items-center gap-2">
        <Search size={16} className="text-slate-400 ml-2 shrink-0" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search notifications by title or message content..."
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

      {/* Popups List */}
      {loading ? (
        <div className="p-12 text-center text-slate-400 font-mono text-sm animate-pulse bg-white rounded-2xl border border-slate-200/90 shadow-sm">
          Loading site announcements...
        </div>
      ) : filtered.length === 0 ? (
        <div className="p-12 text-center text-slate-500 text-sm bg-white rounded-2xl border border-slate-200/90 shadow-sm">
          No popups or banners registered. Click "New Alert / Popup" to create one.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((p) => (
            <div
              key={p.id}
              className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:border-blue-300 transition-all p-5 flex flex-col md:flex-row md:items-start justify-between gap-4"
            >
              <div className="flex items-start gap-4">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border shadow-xs ${
                  p.popup_type === 'alert'
                    ? 'bg-rose-50 border-rose-200 text-rose-600'
                    : 'bg-blue-50 border-blue-200 text-blue-600'
                }`}>
                  <BellRing size={20} />
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-base font-bold text-slate-900">
                      {p.title}
                    </h3>
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border uppercase ${getTypeBadge(p.popup_type)}`}>
                      {p.popup_type}
                    </span>
                    <button
                      onClick={() => handleToggleActive(p)}
                      className={`px-2 py-0.5 rounded-full text-[11px] font-semibold border ${
                        p.is_active
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : 'bg-slate-100 text-slate-500 border-slate-200'
                      }`}
                    >
                      {p.is_active ? 'Active' : 'Disabled'}
                    </button>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed max-w-3xl">
                    {p.message}
                  </p>

                  <div className="flex items-center gap-4 text-xs text-slate-500 pt-1 flex-wrap">
                    {p.link_url && (
                      <a
                        href={p.link_url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-600 hover:underline flex items-center gap-1 font-semibold"
                      >
                        <span>{p.link_text || 'Open Link'}</span>
                        <ExternalLink size={12} />
                      </a>
                    )}
                    {p.start_date && (
                      <span className="flex items-center gap-1">
                        <Calendar size={12} className="text-slate-400" />
                        <span>Start: {p.start_date}</span>
                      </span>
                    )}
                    {p.end_date && (
                      <span className="flex items-center gap-1">
                        <Calendar size={12} className="text-slate-400" />
                        <span>Expiry: {p.end_date}</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 self-end md:self-start">
                <button
                  onClick={() => openEditModal(p)}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                  title="Edit Popup"
                >
                  <Edit2 size={15} />
                </button>
                <button
                  onClick={() => handleDelete(p.id, p.title)}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                  title="Delete Popup"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* MODAL: ADD / EDIT POPUP */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-6 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h2 className="text-lg font-bold text-slate-900">
                {editingPopup ? 'Edit Site Popup / Banner' : 'Create Site Popup / Banner'}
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
                <label className="block text-xs font-semibold text-slate-700 mb-1">Banner Type *</label>
                <select
                  value={formData.popup_type}
                  onChange={(e) => setFormData({ ...formData, popup_type: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none"
                >
                  <option value="announcement">Announcement Modal (Centered Dialog)</option>
                  <option value="alert">Critical Security Advisory (Red Banner)</option>
                  <option value="banner">Promotional Top Strip (Persistent)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Headline Title *</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. 24/7 Rapid Response Protocol Active During International Summit"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Message Body *</label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Detail the public alert, instructions for corporate clients, or schedule details..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none font-sans"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">CTA Button Text</label>
                  <input
                    type="text"
                    value={formData.link_text}
                    onChange={(e) => setFormData({ ...formData, link_text: e.target.value })}
                    placeholder="e.g. View Advisory / Request Survey"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">CTA URL Destination</label>
                  <input
                    type="text"
                    value={formData.link_url}
                    onChange={(e) => setFormData({ ...formData, link_url: e.target.value })}
                    placeholder="e.g. #/contact or https://..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none font-mono text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Start Date</label>
                  <input
                    type="date"
                    value={formData.start_date}
                    onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">End / Expiry Date</label>
                  <input
                    type="date"
                    value={formData.end_date}
                    onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none"
                  />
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
                  {editingPopup ? 'Update Announcement' : 'Publish Announcement'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
