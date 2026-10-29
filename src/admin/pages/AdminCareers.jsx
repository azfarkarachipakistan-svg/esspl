import { useState, useEffect } from 'react'
import { apiFetch } from '../api.js'
import {
  Briefcase,
  Search,
  Plus,
  Edit2,
  Trash2,
  CheckCircle2,
  AlertCircle,
  X,
  User,
  Mail,
  Phone,
  FileText,
  MapPin,
  Clock,
  ExternalLink,
  Calendar,
  Building
} from 'lucide-react'

export default function AdminCareers() {
  const [tab, setTab] = useState('openings') // 'openings' or 'applications'
  const [careers, setCareers] = useState([])
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState(null)
  const [search, setSearch] = useState('')

  // Modal State for adding/editing jobs
  const [modalOpen, setModalOpen] = useState(false)
  const [editingJob, setEditingJob] = useState(null)
  const [formData, setFormData] = useState({
    title: '',
    department: 'Operations',
    location: 'Karachi, Pakistan',
    job_type: 'Full-time',
    experience_level: 'Mid Level',
    description: '',
    requirements: ['']
  })

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3500)
  }

  const loadData = async () => {
    try {
      setLoading(true)
      const [careersRes, appsRes] = await Promise.all([
        apiFetch('/careers').catch(() => ({ careers: [] })),
        apiFetch('/applications').catch(() => ({ applications: [] }))
      ])
      setCareers(careersRes.careers || [])
      setApplications(appsRes.applications || [])
    } catch (err) {
      showToast(err.message || 'Failed to load careers data', 'error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  const openCreateModal = () => {
    setEditingJob(null)
    setFormData({
      title: '',
      department: 'Operations',
      location: 'Karachi, Pakistan',
      job_type: 'Full-time',
      experience_level: 'Mid Level',
      description: '',
      requirements: ['']
    })
    setModalOpen(true)
  }

  const openEditModal = (job) => {
    setEditingJob(job)
    setFormData({
      title: job.title || '',
      department: job.department || 'Operations',
      location: job.location || 'Karachi, Pakistan',
      job_type: job.job_type || 'Full-time',
      experience_level: job.experience_level || 'Mid Level',
      description: job.description || '',
      requirements: Array.isArray(job.requirements) && job.requirements.length > 0 ? job.requirements : ['']
    })
    setModalOpen(true)
  }

  const handleSaveJob = async (e) => {
    e.preventDefault()
    try {
      const payload = {
        ...formData,
        requirements: formData.requirements.filter(r => r.trim() !== '')
      }

      if (editingJob) {
        await apiFetch(`/careers/${editingJob.id}`, {
          method: 'PUT',
          body: JSON.stringify(payload)
        })
        showToast('Job opening updated successfully.')
      } else {
        await apiFetch('/careers', {
          method: 'POST',
          body: JSON.stringify(payload)
        })
        showToast('New job opening published.')
      }
      setModalOpen(false)
      loadData()
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  const handleDeleteJob = async (id, title) => {
    if (!window.confirm(`Delete job opening "${title}"?`)) return
    try {
      await apiFetch(`/careers/${id}`, { method: 'DELETE' })
      showToast('Job opening removed.')
      setCareers(careers.filter(c => c.id !== id))
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  const handleToggleJobActive = async (job) => {
    try {
      const newStatus = job.is_active ? 0 : 1
      await apiFetch(`/careers/${job.id}`, {
        method: 'PUT',
        body: JSON.stringify({ is_active: newStatus })
      })
      setCareers(careers.map(c => c.id === job.id ? { ...c, is_active: newStatus } : c))
      showToast(`Job listing ${newStatus ? 'activated' : 'deactivated'}.`)
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  const handleUpdateAppStatus = async (id, status) => {
    try {
      await apiFetch(`/applications/${id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status })
      })
      setApplications(applications.map(a => a.id === id ? { ...a, status } : a))
      showToast(`Applicant status set to "${status.toUpperCase()}".`)
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  const handleDeleteApp = async (id, name) => {
    if (!window.confirm(`Remove application from ${name}?`)) return
    try {
      await apiFetch(`/applications/${id}`, { method: 'DELETE' })
      showToast('Application deleted.')
      setApplications(applications.filter(a => a.id !== id))
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  const addReqField = () => {
    setFormData(prev => ({ ...prev, requirements: [...prev.requirements, ''] }))
  }

  const updateReqField = (index, value) => {
    const list = [...formData.requirements]
    list[index] = value
    setFormData(prev => ({ ...prev, requirements: list }))
  }

  const removeReqField = (index) => {
    const list = formData.requirements.filter((_, i) => i !== index)
    setFormData(prev => ({ ...prev, requirements: list.length ? list : [''] }))
  }

  const filteredCareers = careers.filter(c =>
    (c.title || '').toLowerCase().includes(search.toLowerCase()) ||
    (c.department || '').toLowerCase().includes(search.toLowerCase())
  )

  const filteredApps = applications.filter(a =>
    (a.applicant_name || '').toLowerCase().includes(search.toLowerCase()) ||
    (a.job_title || '').toLowerCase().includes(search.toLowerCase()) ||
    (a.email || '').toLowerCase().includes(search.toLowerCase())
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
            Careers & Job Applications
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage public job postings, recruitment criteria, and review incoming candidate CVs.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-slate-100 p-1 rounded-xl flex items-center gap-1 border border-slate-200">
            <button
              onClick={() => setTab('openings')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                tab === 'openings' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Job Openings ({careers.length})
            </button>
            <button
              onClick={() => setTab('applications')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                tab === 'applications' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Applications ({applications.length})
            </button>
          </div>

          {tab === 'openings' && (
            <button
              onClick={openCreateModal}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-sm transition-all shrink-0"
            >
              <Plus size={15} />
              <span>Post New Job</span>
            </button>
          )}
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-3 rounded-xl border border-slate-200/90 shadow-sm flex items-center gap-2">
        <Search size={16} className="text-slate-400 ml-2 shrink-0" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={tab === 'openings' ? 'Search job titles or departments...' : 'Search applicants by name, role, or email...'}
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

      {/* TAB 1: JOB OPENINGS */}
      {tab === 'openings' && (
        <div>
          {loading ? (
            <div className="p-12 text-center text-slate-400 font-mono text-sm animate-pulse bg-white rounded-2xl border border-slate-200/90 shadow-sm">
              Loading career openings...
            </div>
          ) : filteredCareers.length === 0 ? (
            <div className="p-12 text-center text-slate-500 text-sm bg-white rounded-2xl border border-slate-200/90 shadow-sm">
              No job postings found. Click "Post New Job" to create an opening.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredCareers.map((job) => (
                <div
                  key={job.id}
                  className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:border-blue-300 transition-all p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                        {job.department}
                      </span>
                      <button
                        onClick={() => handleToggleJobActive(job)}
                        className={`px-2 py-0.5 rounded-full text-[11px] font-semibold border ${
                          job.is_active
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : 'bg-slate-100 text-slate-500 border-slate-200'
                        }`}
                      >
                        {job.is_active ? 'Active' : 'Closed'}
                      </button>
                    </div>

                    <h3 className="text-base font-bold text-slate-900 mt-2">
                      {job.title}
                    </h3>

                    <div className="flex items-center gap-3 text-xs text-slate-500 mt-2 flex-wrap">
                      <span className="flex items-center gap-1">
                        <MapPin size={12} className="text-slate-400" />
                        <span>{job.location}</span>
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={12} className="text-slate-400" />
                        <span>{job.job_type}</span>
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 mt-3 line-clamp-3 leading-relaxed">
                      {job.description}
                    </p>

                    {Array.isArray(job.requirements) && job.requirements.length > 0 && (
                      <div className="mt-4 pt-3 border-t border-slate-100">
                        <div className="text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                          Key Qualifications ({job.requirements.length})
                        </div>
                        <ul className="text-xs text-slate-600 space-y-1">
                          {job.requirements.slice(0, 2).map((req, idx) => (
                            <li key={idx} className="flex items-start gap-1.5">
                              <span className="text-blue-500 font-bold">•</span>
                              <span className="line-clamp-1">{req}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] text-slate-400 font-mono">
                      {new Date(job.created_at).toLocaleDateString()}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => openEditModal(job)}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                        title="Edit Job"
                      >
                        <Edit2 size={15} />
                      </button>
                      <button
                        onClick={() => handleDeleteJob(job.id, job.title)}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                        title="Delete Job"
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
      )}

      {/* TAB 2: INCOMING APPLICATIONS */}
      {tab === 'applications' && (
        <div>
          {loading ? (
            <div className="p-12 text-center text-slate-400 font-mono text-sm animate-pulse bg-white rounded-2xl border border-slate-200/90 shadow-sm">
              Loading applicant resumes...
            </div>
          ) : filteredApps.length === 0 ? (
            <div className="p-12 text-center text-slate-500 text-sm bg-white rounded-2xl border border-slate-200/90 shadow-sm">
              No applicant submissions recorded yet.
            </div>
          ) : (
            <div className="space-y-4">
              {filteredApps.map((app) => (
                <div
                  key={app.id}
                  className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 hover:border-blue-300 transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-200 text-blue-700 font-bold flex items-center justify-center shrink-0 text-base shadow-sm">
                      {app.applicant_name?.charAt(0).toUpperCase() || 'A'}
                    </div>

                    <div>
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <h3 className="text-base font-bold text-slate-900">
                          {app.applicant_name}
                        </h3>
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                          Applied: {app.job_title}
                        </span>
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border uppercase ${
                          app.status === 'shortlisted' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                          app.status === 'rejected' ? 'bg-rose-50 text-rose-700 border-rose-200' :
                          app.status === 'reviewed' ? 'bg-purple-50 text-purple-700 border-purple-200' :
                          'bg-amber-50 text-amber-700 border-amber-200'
                        }`}>
                          {app.status}
                        </span>
                      </div>

                      <div className="flex items-center gap-4 text-xs text-slate-600 mt-2 flex-wrap">
                        <span className="flex items-center gap-1">
                          <Mail size={13} className="text-slate-400" />
                          <a href={`mailto:${app.email}`} className="text-blue-600 hover:underline">{app.email}</a>
                        </span>
                        {app.phone && (
                          <span className="flex items-center gap-1">
                            <Phone size={13} className="text-slate-400" />
                            <a href={`tel:${app.phone}`} className="text-slate-700 hover:underline">{app.phone}</a>
                          </span>
                        )}
                        <span className="flex items-center gap-1 text-slate-400">
                          <Calendar size={12} />
                          {new Date(app.created_at).toLocaleString()}
                        </span>
                      </div>

                      {app.cover_letter && (
                        <p className="text-xs text-slate-600 mt-2.5 bg-slate-50 p-2.5 rounded-lg border border-slate-200/70">
                          <span className="font-semibold text-slate-700">Cover Note: </span>
                          {app.cover_letter}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0 self-end lg:self-center">
                    {app.resume_url && (
                      <a
                        href={app.resume_url}
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-slate-700 flex items-center gap-1.5 transition-colors"
                      >
                        <FileText size={13} />
                        <span>View Resume</span>
                        <ExternalLink size={12} />
                      </a>
                    )}

                    <select
                      value={app.status}
                      onChange={(e) => handleUpdateAppStatus(app.id, e.target.value)}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-50 border border-slate-300 text-slate-700 hover:border-slate-400 focus:outline-none"
                    >
                      <option value="pending">Pending</option>
                      <option value="reviewed">Reviewed</option>
                      <option value="shortlisted">Shortlisted</option>
                      <option value="rejected">Rejected</option>
                    </select>

                    <button
                      onClick={() => handleDeleteApp(app.id, app.applicant_name)}
                      className="p-2 rounded-lg bg-slate-100 hover:bg-rose-50 text-slate-500 hover:text-rose-600 transition-colors"
                      title="Delete Application"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* MODAL: POST / EDIT JOB */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h2 className="text-lg font-bold text-slate-900">
                {editingJob ? 'Edit Career Opening' : 'Post New Job Opening'}
              </h2>
              <button
                onClick={() => setModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveJob} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Job Title *</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. Senior Security Systems Engineer"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Department</label>
                  <input
                    type="text"
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    placeholder="e.g. Operations / Technical / Fleet"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Location</label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="e.g. Karachi / Islamabad"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Employment Type</label>
                  <select
                    value={formData.job_type}
                    onChange={(e) => setFormData({ ...formData, job_type: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none"
                  >
                    <option value="Full-time">Full-time</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Contract">Contract</option>
                    <option value="Rotational (24/7)">Rotational (24/7)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Experience Level</label>
                  <input
                    type="text"
                    value={formData.experience_level}
                    onChange={(e) => setFormData({ ...formData, experience_level: e.target.value })}
                    placeholder="e.g. 3-5 Years / Senior"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Job Description</label>
                <textarea
                  rows={4}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Outline the role expectations, responsibilities, and operational scope..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none font-sans"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-xs font-semibold text-slate-700">Requirements & Qualifications</label>
                  <button
                    type="button"
                    onClick={addReqField}
                    className="text-xs text-blue-600 hover:text-blue-800 font-semibold"
                  >
                    + Add Requirement
                  </button>
                </div>

                <div className="space-y-2">
                  {formData.requirements.map((req, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={req}
                        onChange={(e) => updateReqField(idx, e.target.value)}
                        placeholder={`Requirement #${idx + 1}`}
                        className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => removeReqField(idx)}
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
                  {editingJob ? 'Update Job' : 'Publish Job'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
