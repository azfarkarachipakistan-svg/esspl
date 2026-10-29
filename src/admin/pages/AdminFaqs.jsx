import { useState, useEffect } from 'react'
import { apiFetch } from '../api.js'
import {
  HelpCircle,
  Search,
  Plus,
  Edit2,
  Trash2,
  CheckCircle2,
  AlertCircle,
  X,
  ChevronDown,
  ChevronUp,
  Tag
} from 'lucide-react'

export default function AdminFaqs() {
  const [faqs, setFaqs] = useState([])
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState(null)
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')

  const [modalOpen, setModalOpen] = useState(false)
  const [editingFaq, setEditingFaq] = useState(null)
  const [formData, setFormData] = useState({
    question: '',
    answer: '',
    category: 'General Security'
  })

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3500)
  }

  const loadFaqs = async () => {
    try {
      setLoading(true)
      const data = await apiFetch('/faqs')
      setFaqs(data.faqs || [])
    } catch (err) {
      showToast(err.message || 'Failed to load FAQs', 'error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadFaqs()
  }, [])

  const openCreateModal = () => {
    setEditingFaq(null)
    setFormData({
      question: '',
      answer: '',
      category: categoryFilter !== 'all' ? categoryFilter : 'General Security'
    })
    setModalOpen(true)
  }

  const openEditModal = (faq) => {
    setEditingFaq(faq)
    setFormData({
      question: faq.question || '',
      answer: faq.answer || '',
      category: faq.category || 'General Security'
    })
    setModalOpen(true)
  }

  const handleSave = async (e) => {
    e.preventDefault()
    try {
      if (editingFaq) {
        await apiFetch(`/faqs/${editingFaq.id}`, {
          method: 'PUT',
          body: JSON.stringify(formData)
        })
        showToast('FAQ updated successfully.')
      } else {
        await apiFetch('/faqs', {
          method: 'POST',
          body: JSON.stringify(formData)
        })
        showToast('New FAQ added.')
      }
      setModalOpen(false)
      loadFaqs()
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  const handleDelete = async (id, question) => {
    if (!window.confirm(`Delete FAQ: "${question}"?`)) return
    try {
      await apiFetch(`/faqs/${id}`, { method: 'DELETE' })
      showToast('FAQ deleted.')
      setFaqs(faqs.filter(f => f.id !== id))
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  const handleToggleActive = async (faq) => {
    try {
      const newStatus = faq.is_active ? 0 : 1
      await apiFetch(`/faqs/${faq.id}`, {
        method: 'PUT',
        body: JSON.stringify({ is_active: newStatus })
      })
      setFaqs(faqs.map(f => f.id === faq.id ? { ...f, is_active: newStatus } : f))
      showToast(`FAQ ${newStatus ? 'activated' : 'hidden'}.`)
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  const categories = ['all', ...Array.from(new Set(faqs.map(f => f.category || 'General Security')))]

  const filtered = faqs.filter(f => {
    const matchesCat = categoryFilter === 'all' || f.category === categoryFilter
    const matchesSearch =
      (f.question || '').toLowerCase().includes(search.toLowerCase()) ||
      (f.answer || '').toLowerCase().includes(search.toLowerCase())
    return matchesCat && matchesSearch
  })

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
            Frequently Asked Questions
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Publish client-facing questions, service explanations, compliance policies, and procurement guidelines.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-sm transition-all shrink-0"
        >
          <Plus size={15} />
          <span>Add FAQ Question</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row items-center gap-3">
        <div className="bg-white p-3 rounded-xl border border-slate-200/90 shadow-sm flex items-center gap-2 flex-1 w-full">
          <Search size={16} className="text-slate-400 ml-2 shrink-0" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search FAQs by question or answer keyword..."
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

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar w-full md:w-auto py-1">
          {categories.map(c => (
            <button
              key={c}
              onClick={() => setCategoryFilter(c)}
              className={`px-3 py-2 rounded-xl text-xs font-semibold capitalize whitespace-nowrap transition-all ${
                categoryFilter === c
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* FAQ List */}
      {loading ? (
        <div className="p-12 text-center text-slate-400 font-mono text-sm animate-pulse bg-white rounded-2xl border border-slate-200/90 shadow-sm">
          Loading knowledge questions...
        </div>
      ) : filtered.length === 0 ? (
        <div className="p-12 text-center text-slate-500 text-sm bg-white rounded-2xl border border-slate-200/90 shadow-sm">
          No FAQs match your search. Click "Add FAQ Question" to publish one.
        </div>
      ) : (
        <div className="space-y-3.5">
          {filtered.map((faq) => (
            <div
              key={faq.id}
              className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:border-blue-300 transition-all p-5"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                      {faq.category}
                    </span>
                    <button
                      onClick={() => handleToggleActive(faq)}
                      className={`px-2 py-0.5 rounded-full text-[11px] font-semibold border ${
                        faq.is_active
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : 'bg-slate-100 text-slate-500 border-slate-200'
                      }`}
                    >
                      {faq.is_active ? 'Live' : 'Hidden'}
                    </button>
                  </div>

                  <h3 className="text-base font-bold text-slate-900">
                    {faq.question}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed pt-1">
                    {faq.answer}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0 self-end md:self-start">
                  <button
                    onClick={() => openEditModal(faq)}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                    title="Edit FAQ"
                  >
                    <Edit2 size={15} />
                  </button>
                  <button
                    onClick={() => handleDelete(faq.id, faq.question)}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                    title="Delete FAQ"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* MODAL: ADD / EDIT FAQ */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto p-6 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h2 className="text-lg font-bold text-slate-900">
                {editingFaq ? 'Edit FAQ Question' : 'Add New FAQ Question'}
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
                <label className="block text-xs font-semibold text-slate-700 mb-1">Category</label>
                <input
                  type="text"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  placeholder="e.g. Physical Guarding / CCTV / Fleet Tracking / Billing"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Question *</label>
                <input
                  type="text"
                  required
                  value={formData.question}
                  onChange={(e) => setFormData({ ...formData, question: e.target.value })}
                  placeholder="e.g. What qualifications and background checks do your security personnel undergo?"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Comprehensive Answer *</label>
                <textarea
                  rows={5}
                  required
                  value={formData.answer}
                  onChange={(e) => setFormData({ ...formData, answer: e.target.value })}
                  placeholder="Provide clear, authoritative information explaining procedures, standards, and guarantees..."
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
                  {editingFaq ? 'Update FAQ' : 'Save FAQ'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
