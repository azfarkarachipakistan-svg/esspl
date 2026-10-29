import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { apiFetch } from '../api.js'
import {
  Layers,
  Eye,
  EyeOff,
  Plus,
  ExternalLink,
  Search,
  CheckCircle2,
  AlertCircle,
  FileText,
  Sliders,
  Trash2,
  X
} from 'lucide-react'

export default function AdminPages() {
  const [pages, setPages] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [toast, setToast] = useState(null)
  const [showAddModal, setShowAddModal] = useState(false)
  const [newPage, setNewPage] = useState({ slug: '', title: '', meta_description: '' })
  const [savingNew, setSavingNew] = useState(false)

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3500)
  }

  const loadPages = async () => {
    try {
      setLoading(true)
      const data = await apiFetch('/pages')
      setPages(data.pages || [])
    } catch (err) {
      showToast(err.message || 'Failed to load pages', 'error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadPages()
  }, [])

  const togglePageActive = async (page) => {
    try {
      const nextState = page.is_active ? 0 : 1
      await apiFetch(`/pages/${page.slug}`, {
        method: 'PUT',
        body: JSON.stringify({ is_active: nextState })
      })
      setPages(pages.map(p => p.slug === page.slug ? { ...p, is_active: nextState } : p))
      showToast(`Page "${page.title}" is now ${nextState ? 'published' : 'hidden'}.`)
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  const handleCreatePage = async (e) => {
    e.preventDefault()
    if (!newPage.slug || !newPage.title) {
      showToast('Slug and title are required', 'error')
      return
    }
    setSavingNew(true)
    try {
      await apiFetch('/pages', {
        method: 'POST',
        body: JSON.stringify(newPage)
      })
      showToast(`Page "${newPage.title}" created successfully!`)
      setShowAddModal(false)
      setNewPage({ slug: '', title: '', meta_description: '' })
      loadPages()
    } catch (err) {
      showToast(err.message, 'error')
    } finally {
      setSavingNew(false)
    }
  }

  const handleDeletePage = async (slug, title) => {
    if (slug === 'home') {
      showToast('The Home page is core and cannot be deleted.', 'error')
      return
    }
    if (!window.confirm(`Are you sure you want to delete "${title}" and all its sections?`)) {
      return
    }
    try {
      await apiFetch(`/pages/${slug}`, { method: 'DELETE' })
      showToast(`Page "${title}" removed.`)
      setPages(pages.filter(p => p.slug !== slug))
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  const filtered = pages.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase()) ||
    p.slug.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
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
            Pages & Dynamic Sections
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage public routes, toggle page visibility, and customize individual content blocks, text, and media.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs transition-all cursor-pointer shrink-0"
        >
          <Plus size={16} />
          <span>Add Custom Page</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex items-center gap-3 bg-white p-3 rounded-xl border border-slate-200/90 shadow-xs">
        <Search size={16} className="text-slate-400 ml-2 shrink-0" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Filter pages by title or slug (e.g. 'home', 'solutions')..."
          className="w-full bg-transparent text-sm text-slate-900 placeholder-slate-400 focus:outline-none"
        />
        {search && (
          <button onClick={() => setSearch('')} className="text-xs text-slate-500 hover:text-slate-800 px-2 font-medium">
            Clear
          </button>
        )}
      </div>

      {/* Pages Grid */}
      {loading ? (
        <div className="p-12 text-center text-slate-400 text-sm font-mono animate-pulse">
          Loading site page directory...
        </div>
      ) : filtered.length === 0 ? (
        <div className="p-12 text-center text-slate-400 text-sm bg-white rounded-2xl border border-slate-200/90">
          No pages found matching your search.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((page) => {
            const isHome = page.slug === 'home'
            const livePath = isHome ? '#/' : `#/${page.slug}`

            return (
              <div
                key={page.id}
                className="group p-5 rounded-2xl bg-white border border-slate-200/90 hover:border-slate-300 hover:shadow-sm transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Top Badges */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200 text-slate-700 font-semibold">
                      /{page.slug}
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => togglePageActive(page)}
                        title={page.is_active ? 'Click to hide from site' : 'Click to make live'}
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium flex items-center gap-1 transition-colors ${
                          page.is_active
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                            : 'bg-slate-100 text-slate-500 border border-slate-200 hover:bg-slate-200'
                        }`}
                      >
                        {page.is_active ? <Eye size={12} /> : <EyeOff size={12} />}
                        <span>{page.is_active ? 'Live' : 'Hidden'}</span>
                      </button>

                      {!isHome && (
                        <button
                          onClick={() => handleDeletePage(page.slug, page.title)}
                          title="Delete Page"
                          className="p-1 rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                        >
                          <Trash2 size={13} />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-base font-display font-bold text-slate-900 group-hover:text-blue-600 transition-colors flex items-center gap-1.5">
                    <FileText size={16} className="text-blue-600 shrink-0" />
                    <span>{page.title}</span>
                  </h3>
                  <p className="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">
                    {page.meta_description || 'Custom corporate page configured in ESSPL core directory.'}
                  </p>
                </div>

                {/* Bottom Actions */}
                <div className="pt-4 mt-5 border-t border-slate-100 flex items-center justify-between gap-2">
                  <a
                    href={livePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11.5px] font-medium text-slate-500 hover:text-slate-900 transition-colors"
                  >
                    <span>View Live</span>
                    <ExternalLink size={12} />
                  </a>

                  <Link
                    to={`/admin/pages/${page.slug}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white border border-blue-200 hover:border-blue-600 text-xs font-semibold transition-all"
                  >
                    <Sliders size={13} />
                    <span>Edit Sections</span>
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Add Page Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-white border border-slate-200 rounded-2xl p-6 shadow-2xl animate-scale-up">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <FileText size={18} className="text-blue-600" />
                <h2 className="text-lg font-display font-bold text-slate-900">Create New Page</h2>
              </div>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreatePage} className="space-y-4 mt-5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                  Page Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Enterprise Security Architecture"
                  value={newPage.title}
                  onChange={(e) => {
                    const title = e.target.value
                    const autoSlug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
                    setNewPage(prev => ({
                      ...prev,
                      title,
                      slug: prev.slug === '' || prev.slug === autoSlug.slice(0, -1) ? autoSlug : prev.slug
                    }))
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:bg-white focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                  URL Route Slug *
                </label>
                <div className="flex items-center rounded-xl bg-slate-50 border border-slate-300 px-3 py-2 text-sm">
                  <span className="text-slate-400 font-mono text-xs">#/</span>
                  <input
                    type="text"
                    required
                    placeholder="enterprise-architecture"
                    value={newPage.slug}
                    onChange={(e) => setNewPage({ ...newPage, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-') })}
                    className="w-full bg-transparent text-slate-900 text-sm pl-1 focus:outline-none font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                  Meta Description
                </label>
                <textarea
                  rows={3}
                  placeholder="Brief synopsis for Google SERP & social preview cards..."
                  value={newPage.meta_description}
                  onChange={(e) => setNewPage({ ...newPage, meta_description: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:bg-white focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-medium text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingNew}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs disabled:opacity-50"
                >
                  {savingNew ? 'Creating...' : 'Create Page'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
