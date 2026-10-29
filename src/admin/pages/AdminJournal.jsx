import { useState, useEffect } from 'react'
import { apiFetch } from '../api.js'
import {
  BookOpen,
  Plus,
  Search,
  CheckCircle2,
  AlertCircle,
  Edit2,
  Trash2,
  ExternalLink,
  Eye,
  EyeOff,
  Calendar,
  Clock,
  X
} from 'lucide-react'

export default function AdminJournal() {
  const [stories, setStories] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [toast, setToast] = useState(null)

  // Editor Modal
  const [modalOpen, setModalOpen] = useState(false)
  const [editingStory, setEditingStory] = useState(null)
  const [form, setForm] = useState({
    title: '',
    slug: '',
    category: 'Architecture',
    deck: '',
    read_time: '6 MIN READ',
    date_label: 'OCT 2026',
    accent_color: '#1D4ED8',
    image_url: '/assets/journal/architecture.webp',
    video_url: '',
    status: 'published',
    sections: [
      { heading: 'Executive Summary', lead: 'Overview of the deployment architecture.' },
      { heading: 'Technical Implementation', lead: 'Detailed breakdown of system integration.' }
    ]
  })
  const [saving, setSaving] = useState(false)

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3500)
  }

  const loadStories = async () => {
    try {
      setLoading(true)
      const data = await apiFetch('/journal?all=1')
      setStories(data.stories || [])
    } catch (err) {
      showToast(err.message || 'Failed to load journal stories', 'error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadStories()
  }, [])

  const toggleStatus = async (story) => {
    try {
      const next = story.status === 'published' ? 'draft' : 'published'
      await apiFetch(`/journal/${story.slug}`, {
        method: 'PUT',
        body: JSON.stringify({ status: next })
      })
      setStories(stories.map(s => s.slug === story.slug ? { ...s, status: next } : s))
      showToast(`Story "${story.title}" marked as ${next}.`)
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  const openCreateModal = () => {
    setEditingStory(null)
    setForm({
      title: '',
      slug: '',
      category: 'AI Surveillance',
      deck: '',
      read_time: '5 MIN READ',
      date_label: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }).toUpperCase(),
      accent_color: '#1D4ED8',
      image_url: '/assets/journal/architecture.webp',
      video_url: '',
      status: 'published',
      sections: [
        { heading: 'System Architecture', lead: 'Core deployment specifications and network zoning.' }
      ]
    })
    setModalOpen(true)
  }

  const openEditModal = (s) => {
    setEditingStory(s)
    setForm({
      title: s.title,
      slug: s.slug,
      category: s.category,
      deck: s.deck,
      read_time: s.read_time,
      date_label: s.date_label,
      accent_color: s.accent_color || '#1D4ED8',
      image_url: s.image_url || '',
      video_url: s.video_url || '',
      status: s.status,
      sections: Array.isArray(s.sections) && s.sections.length > 0 ? s.sections : [
        { heading: 'Key Insights', lead: 'Primary findings and industrial engineering notes.' }
      ]
    })
    setModalOpen(true)
  }

  const handleSaveStory = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      if (editingStory) {
        await apiFetch(`/journal/${editingStory.slug}`, {
          method: 'PUT',
          body: JSON.stringify(form)
        })
        showToast(`Article "${form.title}" updated successfully!`)
      } else {
        await apiFetch('/journal', {
          method: 'POST',
          body: JSON.stringify(form)
        })
        showToast(`Article "${form.title}" published to Journal!`)
      }
      setModalOpen(false)
      loadStories()
    } catch (err) {
      showToast(err.message, 'error')
    } finally {
      setSaving(false)
    }
  }

  const handleDeleteStory = async (s) => {
    if (!window.confirm(`Delete article "${s.title}" permanently?`)) return
    try {
      await apiFetch(`/journal/${s.slug}`, { method: 'DELETE' })
      showToast(`Article "${s.title}" removed.`)
      setStories(stories.filter(item => item.slug !== s.slug))
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  const filtered = stories.filter(s =>
    s.title.toLowerCase().includes(search.toLowerCase()) ||
    s.category.toLowerCase().includes(search.toLowerCase()) ||
    s.slug.toLowerCase().includes(search.toLowerCase())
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
            Newsroom & Editorial Journal
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Author engineering whitepapers, publish case studies, and manage categories and reading times.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs transition-all cursor-pointer shrink-0"
        >
          <Plus size={16} />
          <span>Write New Article</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-3 rounded-xl border border-slate-200/90 shadow-xs flex items-center gap-2">
        <Search size={16} className="text-slate-400 ml-2 shrink-0" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by article title, category tag or topic..."
          className="w-full bg-transparent text-sm text-slate-900 placeholder-slate-400 focus:outline-none"
        />
      </div>

      {/* Stories Grid */}
      {loading ? (
        <div className="p-12 text-center text-slate-400 font-mono text-sm animate-pulse">
          Loading editorial archives...
        </div>
      ) : filtered.length === 0 ? (
        <div className="p-12 text-center text-slate-400 text-sm bg-white rounded-2xl border border-slate-200/90">
          No articles found matching query.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((story) => (
            <div
              key={story.id}
              className="p-5 rounded-2xl bg-white border border-slate-200/90 hover:border-slate-300 hover:shadow-sm transition-all flex flex-col justify-between"
            >
              <div>
                {/* Meta Top */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[10.5px] font-mono px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200 uppercase tracking-wider font-semibold">
                    {story.category}
                  </span>

                  <button
                    onClick={() => toggleStatus(story)}
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-mono text-[10.5px] font-semibold transition-colors ${
                      story.status === 'published'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-amber-50 text-amber-700 border border-amber-200'
                    }`}
                  >
                    {story.status === 'published' ? <Eye size={11} /> : <EyeOff size={11} />}
                    <span className="capitalize">{story.status}</span>
                  </button>
                </div>

                {/* Title */}
                <h3 className="text-base font-bold text-slate-900 font-display group-hover:text-blue-600 transition-colors line-clamp-2">
                  {story.title}
                </h3>

                <p className="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">
                  {story.deck}
                </p>

                {/* Sub info */}
                <div className="flex items-center gap-3 text-[11px] font-mono text-slate-400 mt-4">
                  <span className="flex items-center gap-1">
                    <Calendar size={12} />
                    <span>{story.date_label}</span>
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock size={12} />
                    <span>{story.read_time}</span>
                  </span>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="pt-4 mt-5 border-t border-slate-100 flex items-center justify-between">
                <a
                  href={`#/blog/${story.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11.5px] font-medium text-slate-500 hover:text-blue-600 transition-colors"
                >
                  <span>Preview</span>
                  <ExternalLink size={12} />
                </a>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => openEditModal(story)}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
                    title="Edit Story"
                  >
                    <Edit2 size={14} />
                  </button>
                  <button
                    onClick={() => handleDeleteStory(story)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                    title="Delete Story"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Editor Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="w-full max-w-3xl bg-white border border-slate-200 rounded-2xl p-6 shadow-2xl animate-scale-up my-8 max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 shrink-0">
              <div className="flex items-center gap-2">
                <BookOpen size={18} className="text-blue-600" />
                <h2 className="text-lg font-display font-bold text-slate-900">
                  {editingStory ? `Edit Article: ${editingStory.title}` : 'Write New Journal Story'}
                </h2>
              </div>
              <button
                onClick={() => setModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveStory} className="space-y-4 mt-4 overflow-y-auto flex-1 pr-1">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                  Article Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Next-Gen Perimeter Defense & AI Vision"
                  value={form.title}
                  onChange={(e) => {
                    const title = e.target.value
                    const autoSlug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
                    setForm(prev => ({
                      ...prev,
                      title,
                      slug: editingStory ? prev.slug : autoSlug
                    }))
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:bg-white focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                    Route Slug *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="ai-perimeter-defense"
                    value={form.slug}
                    onChange={(e) => setForm({ ...form, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-') })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-xs font-mono focus:bg-white focus:border-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                    Category Tag *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Architecture / AI Vision / Cybersecurity"
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-xs focus:bg-white focus:border-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                    Read Time Label
                  </label>
                  <input
                    type="text"
                    placeholder="6 MIN READ"
                    value={form.read_time}
                    onChange={(e) => setForm({ ...form, read_time: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-xs font-mono focus:bg-white focus:border-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                    Publish Date Label
                  </label>
                  <input
                    type="text"
                    placeholder="OCT 2026"
                    value={form.date_label}
                    onChange={(e) => setForm({ ...form, date_label: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-xs font-mono focus:bg-white focus:border-blue-600 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                  Executive Deck / Synopsis *
                </label>
                <textarea
                  rows={2}
                  required
                  placeholder="Short introductory hook for the article card..."
                  value={form.deck}
                  onChange={(e) => setForm({ ...form, deck: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-xs focus:bg-white focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                    Cover Image URL
                  </label>
                  <input
                    type="text"
                    placeholder="/assets/journal/architecture.webp"
                    value={form.image_url}
                    onChange={(e) => setForm({ ...form, image_url: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-xs font-mono focus:bg-white focus:border-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                    Status
                  </label>
                  <select
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-xs focus:bg-white focus:border-blue-600 focus:outline-none"
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft (Internal Only)</option>
                  </select>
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
                  {saving ? 'Publishing...' : 'Save Article'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
