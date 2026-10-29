import { useState, useEffect } from 'react'
import { apiFetch } from './api.js'
import {
  HelpCircle,
  Plus,
  CheckCircle2,
  AlertCircle,
  Edit2,
  Trash2,
  Bot,
  X
} from 'lucide-react'

export default function AdminESSTrackFaqs() {
  const [faqs, setFaqs] = useState([])
  const [loading, setLoading] = useState(true)
  const [editingFaq, setEditingFaq] = useState(null)
  const [toast, setToast] = useState(null)

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3500)
  }

  const loadFaqs = async () => {
    try {
      setLoading(true)
      const data = await apiFetch('/esstrack/admin/faqs')
      setFaqs(data.faqs || [])
    } catch (err) {
      showToast(err.message, 'error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadFaqs()
  }, [])

  const saveFaq = async (e) => {
    e.preventDefault()
    try {
      if (editingFaq.id) {
        await apiFetch(`/esstrack/admin/faqs/${editingFaq.id}`, {
          method: 'PUT',
          body: JSON.stringify(editingFaq)
        })
        showToast('FAQ updated.')
      } else {
        await apiFetch('/esstrack/admin/faqs', {
          method: 'POST',
          body: JSON.stringify(editingFaq)
        })
        showToast('FAQ created.')
      }
      setEditingFaq(null)
      loadFaqs()
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  const deleteFaq = async (id) => {
    if (!window.confirm('Delete this FAQ entry?')) return
    try {
      await apiFetch(`/esstrack/admin/faqs/${id}`, { method: 'DELETE' })
      showToast('FAQ deleted.')
      loadFaqs()
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  return (
    <div className="space-y-6">
      {/* Toast */}
      {toast && (
        <div className={`fixed bottom-6 right-6 z-50 px-4 py-3 rounded-xl shadow-lg border text-sm font-medium flex items-center gap-2.5 ${
          toast.type === 'error' ? 'bg-rose-50 border-rose-200 text-rose-800' : 'bg-emerald-50 border-emerald-200 text-emerald-800'
        }`}>
          {toast.type === 'error' ? <AlertCircle size={16} /> : <CheckCircle2 size={16} />}
          <span>{toast.msg}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Bot size={22} className="text-blue-600" />
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">ESS-Track Chatbot & FAQ Knowledge Base</h1>
          </div>
          <p className="text-xs text-slate-500">Automated questions, keyword matches, and customer assistance responses</p>
        </div>

        <button
          onClick={() => setEditingFaq({
            question: '',
            answer: '',
            keywords: '',
            sort_order: faqs.length + 1,
            is_active: 1
          })}
          className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs flex items-center gap-1.5 transition-colors shadow-xs"
        >
          <Plus size={15} /> Add FAQ Entry
        </button>
      </div>

      {/* List */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs divide-y divide-slate-100">
        {loading ? (
          <div className="p-12 text-center text-xs text-slate-400">Loading knowledge base...</div>
        ) : faqs.length === 0 ? (
          <div className="p-12 text-center text-slate-400">No FAQs found.</div>
        ) : (
          faqs.map((faq, idx) => (
            <div key={faq.id} className="p-5 flex items-start justify-between gap-4 hover:bg-slate-50/50 transition-colors">
              <div className="space-y-1.5 max-w-3xl">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">Q#{idx + 1}</span>
                  <h4 className="font-bold text-slate-900 text-sm">{faq.question}</h4>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed pl-8">{faq.answer}</p>
                {faq.keywords && (
                  <div className="pl-8 pt-1 flex flex-wrap gap-1">
                    {faq.keywords.split(',').map((kw, i) => (
                      <span key={i} className="text-[10px] text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded font-mono">
                        #{kw.trim()}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={() => setEditingFaq(faq)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50"
                >
                  <Edit2 size={14} />
                </button>
                <button
                  onClick={() => deleteFaq(faq.id)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Form Modal */}
      {editingFaq && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <form onSubmit={saveFaq} className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 p-6 space-y-4 text-xs">
            <h3 className="font-bold text-slate-900 text-sm">{editingFaq.id ? 'Edit FAQ' : 'New Knowledge Base Entry'}</h3>
            <div>
              <label className="font-semibold block mb-1">User Question</label>
              <input
                type="text"
                required
                value={editingFaq.question}
                placeholder="e.g. Can I shut down my vehicle if stolen?"
                onChange={(e) => setEditingFaq({ ...editingFaq, question: e.target.value })}
                className="w-full p-2 border border-slate-200 rounded-lg text-xs"
              />
            </div>
            <div>
              <label className="font-semibold block mb-1">Bot / Assistant Answer</label>
              <textarea
                rows={4}
                required
                value={editingFaq.answer}
                placeholder="Accurate response explaining the protocol or pricing..."
                onChange={(e) => setEditingFaq({ ...editingFaq, answer: e.target.value })}
                className="w-full p-2 border border-slate-200 rounded-lg text-xs leading-relaxed"
              />
            </div>
            <div>
              <label className="font-semibold block mb-1">Trigger Keywords (comma separated)</label>
              <input
                type="text"
                value={editingFaq.keywords}
                placeholder="shutdown, kill, stolen, immobilize, engine"
                onChange={(e) => setEditingFaq({ ...editingFaq, keywords: e.target.value })}
                className="w-full p-2 border border-slate-200 rounded-lg text-xs font-mono"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
              <button type="button" onClick={() => setEditingFaq(null)} className="px-3 py-1.5 text-slate-500">Cancel</button>
              <button type="submit" className="px-4 py-1.5 bg-blue-600 text-white font-semibold rounded-lg">Save Entry</button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
