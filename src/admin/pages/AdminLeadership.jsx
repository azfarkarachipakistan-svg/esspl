import { useState, useEffect } from 'react'
import { apiFetch } from '../api.js'
import {
  Users,
  Search,
  Plus,
  Edit2,
  Trash2,
  CheckCircle2,
  AlertCircle,
  X,
  Globe,
  ExternalLink,
  Building,
  Mail,
  UserCheck
} from 'lucide-react'

export default function AdminLeadership() {
  const [leaders, setLeaders] = useState([])
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState(null)
  const [search, setSearch] = useState('')

  const [modalOpen, setModalOpen] = useState(false)
  const [editingLeader, setEditingLeader] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    department: 'Board of Directors',
    bio: '',
    image_url: './img/avatar-placeholder.png',
    linkedin_url: ''
  })

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3500)
  }

  const loadLeaders = async () => {
    try {
      setLoading(true)
      const data = await apiFetch('/leadership')
      setLeaders(data.leaders || [])
    } catch (err) {
      showToast(err.message || 'Failed to load leadership team', 'error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadLeaders()
  }, [])

  const openCreateModal = () => {
    setEditingLeader(null)
    setFormData({
      name: '',
      role: '',
      department: 'Executive Management',
      bio: '',
      image_url: './img/avatar-placeholder.png',
      linkedin_url: ''
    })
    setModalOpen(true)
  }

  const openEditModal = (leader) => {
    setEditingLeader(leader)
    setFormData({
      name: leader.name || '',
      role: leader.role || '',
      department: leader.department || 'Executive Management',
      bio: leader.bio || '',
      image_url: leader.image_url || './img/avatar-placeholder.png',
      linkedin_url: leader.linkedin_url || ''
    })
    setModalOpen(true)
  }

  const handleSave = async (e) => {
    e.preventDefault()
    try {
      if (editingLeader) {
        await apiFetch(`/leadership/${editingLeader.id}`, {
          method: 'PUT',
          body: JSON.stringify(formData)
        })
        showToast('Leadership profile updated.')
      } else {
        await apiFetch('/leadership', {
          method: 'POST',
          body: JSON.stringify(formData)
        })
        showToast('Leadership member added.')
      }
      setModalOpen(false)
      loadLeaders()
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Remove ${name} from leadership directory?`)) return
    try {
      await apiFetch(`/leadership/${id}`, { method: 'DELETE' })
      showToast('Profile deleted.')
      setLeaders(leaders.filter(l => l.id !== id))
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  const filtered = leaders.filter(l =>
    (l.name || '').toLowerCase().includes(search.toLowerCase()) ||
    (l.role || '').toLowerCase().includes(search.toLowerCase()) ||
    (l.department || '').toLowerCase().includes(search.toLowerCase())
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
            Leadership & Board Directory
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Maintain executive governance profiles, leadership details, and department heads.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-sm transition-all shrink-0"
        >
          <Plus size={15} />
          <span>Add Executive Profile</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-3 rounded-xl border border-slate-200/90 shadow-sm flex items-center gap-2">
        <Search size={16} className="text-slate-400 ml-2 shrink-0" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search leaders by name, designation, or department..."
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

      {/* Profiles Grid */}
      {loading ? (
        <div className="p-12 text-center text-slate-400 font-mono text-sm animate-pulse bg-white rounded-2xl border border-slate-200/90 shadow-sm">
          Loading leadership directory...
        </div>
      ) : filtered.length === 0 ? (
        <div className="p-12 text-center text-slate-500 text-sm bg-white rounded-2xl border border-slate-200/90 shadow-sm">
          No leadership profiles found.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((leader) => (
            <div
              key={leader.id}
              className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:border-blue-300 transition-all p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={leader.image_url}
                    alt={leader.name}
                    className="w-14 h-14 rounded-2xl object-cover border border-slate-200 shadow-xs shrink-0"
                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop' }}
                  />
                  <div>
                    <h3 className="text-base font-bold text-slate-900 leading-snug">
                      {leader.name}
                    </h3>
                    <p className="text-xs font-semibold text-blue-600 mt-0.5">
                      {leader.role}
                    </p>
                    <span className="inline-block mt-1 px-2 py-0.5 rounded-md text-[10.5px] font-medium bg-slate-100 text-slate-600">
                      {leader.department}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed line-clamp-4">
                  {leader.bio}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                {leader.linkedin_url ? (
                  <a
                    href={leader.linkedin_url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-blue-600 hover:text-blue-800 flex items-center gap-1 font-medium"
                  >
                    <Globe size={13} />
                    <span>LinkedIn</span>
                  </a>
                ) : (
                  <span className="text-xs text-slate-400">No external profile</span>
                )}

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => openEditModal(leader)}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                    title="Edit Profile"
                  >
                    <Edit2 size={15} />
                  </button>
                  <button
                    onClick={() => handleDelete(leader.id, leader.name)}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                    title="Delete Profile"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* MODAL: ADD / EDIT LEADER */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto p-6 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h2 className="text-lg font-bold text-slate-900">
                {editingLeader ? 'Edit Executive Profile' : 'Add Executive Profile'}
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
                <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Tariq Mehmood"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Designation / Role *</label>
                  <input
                    type="text"
                    required
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    placeholder="e.g. Chief Operations Officer (COO)"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Department</label>
                  <input
                    type="text"
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    placeholder="e.g. Board of Directors / Security Operations"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Profile Photo URL</label>
                <input
                  type="text"
                  value={formData.image_url}
                  onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                  placeholder="./img/team/tariq.jpg or web URL"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 font-mono text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">LinkedIn Profile URL</label>
                <input
                  type="url"
                  value={formData.linkedin_url}
                  onChange={(e) => setFormData({ ...formData, linkedin_url: e.target.value })}
                  placeholder="https://linkedin.com/in/username"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Executive Biography</label>
                <textarea
                  rows={4}
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  placeholder="Describe professional background, certifications, and responsibilities at ESSPL..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none font-sans"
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
                  {editingLeader ? 'Update Profile' : 'Save Profile'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
