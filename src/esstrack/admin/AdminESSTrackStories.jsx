import { useState, useEffect } from 'react'
import { apiFetch } from './api.js'
import {
  ShieldAlert,
  Plus,
  CheckCircle2,
  AlertCircle,
  Edit2,
  Trash2,
  MapPin,
  Calendar,
  X
} from 'lucide-react'

export default function AdminESSTrackStories() {
  const [stories, setStories] = useState([])
  const [loading, setLoading] = useState(true)
  const [editingStory, setEditingStory] = useState(null)
  const [toast, setToast] = useState(null)

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3500)
  }

  const loadStories = async () => {
    try {
      setLoading(true)
      const data = await apiFetch('/esstrack/admin/stories')
      setStories(data.stories || [])
    } catch (err) {
      showToast(err.message, 'error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadStories()
  }, [])

  const saveStory = async (e) => {
    e.preventDefault()
    try {
      if (editingStory.id) {
        await apiFetch(`/esstrack/admin/stories/${editingStory.id}`, {
          method: 'PUT',
          body: JSON.stringify(editingStory)
        })
        showToast('Story updated.')
      } else {
        await apiFetch('/esstrack/admin/stories', {
          method: 'POST',
          body: JSON.stringify(editingStory)
        })
        showToast('Story published.')
      }
      setEditingStory(null)
      loadStories()
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  const deleteStory = async (id) => {
    if (!window.confirm('Delete this recovery case story?')) return
    try {
      await apiFetch(`/esstrack/admin/stories/${id}`, { method: 'DELETE' })
      showToast('Story deleted.')
      loadStories()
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
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">ESS-Track Success & Recovery Stories</h1>
          <p className="text-xs text-slate-500">Documented real-world vehicle recoveries, cold-chain rescues, and security operations</p>
        </div>

        <button
          onClick={() => setEditingStory({
            title: '',
            category: 'Stolen Vehicle Recovery',
            location: 'Karachi, Sindh',
            excerpt: '',
            content: '',
            image_url: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=800',
            date_text: 'Recent Operation',
            sort_order: stories.length + 1,
            is_active: 1
          })}
          className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs flex items-center gap-1.5 transition-colors shadow-xs"
        >
          <Plus size={15} /> Add Recovery Story
        </button>
      </div>

      {/* Stories Grid */}
      {loading ? (
        <div className="p-12 text-center text-xs text-slate-400">Loading stories...</div>
      ) : stories.length === 0 ? (
        <div className="p-12 text-center text-slate-400">No stories added yet.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {stories.map((story) => (
            <div key={story.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs flex flex-col justify-between">
              <div>
                {story.image_url && (
                  <img src={story.image_url} alt={story.title} className="w-full h-44 object-cover" />
                )}
                <div className="p-5">
                  <div className="flex items-center gap-2 text-[11px] text-blue-600 font-semibold mb-2">
                    <span>{story.category}</span>
                    <span>•</span>
                    <span className="text-slate-400 flex items-center gap-1"><MapPin size={11} /> {story.location}</span>
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm mb-2">{story.title}</h3>
                  <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed">{story.excerpt || story.content}</p>
                </div>
              </div>

              <div className="p-4 border-t border-slate-100 flex items-center justify-between bg-slate-50">
                <span className="text-[11px] text-slate-400">{story.date_text}</span>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setEditingStory(story)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50"
                  >
                    <Edit2 size={14} />
                  </button>
                  <button
                    onClick={() => deleteStory(story.id)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Story Form Modal */}
      {editingStory && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <form onSubmit={saveStory} className="bg-white rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 space-y-4 text-xs">
            <h3 className="font-bold text-slate-900 text-sm">{editingStory.id ? 'Edit Case Story' : 'New Recovery Operation Story'}</h3>
            <div>
              <label className="font-semibold block mb-1">Headline Title</label>
              <input
                type="text"
                required
                value={editingStory.title}
                placeholder="e.g. Rapid Recovery of Stolen Toyota Hilux in PECHS"
                onChange={(e) => setEditingStory({ ...editingStory, title: e.target.value })}
                className="w-full p-2 border border-slate-200 rounded-lg"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="font-semibold block mb-1">Category</label>
                <input
                  type="text"
                  value={editingStory.category}
                  onChange={(e) => setEditingStory({ ...editingStory, category: e.target.value })}
                  className="w-full p-2 border border-slate-200 rounded-lg"
                />
              </div>
              <div>
                <label className="font-semibold block mb-1">Location</label>
                <input
                  type="text"
                  value={editingStory.location}
                  placeholder="e.g. Karachi, Sindh"
                  onChange={(e) => setEditingStory({ ...editingStory, location: e.target.value })}
                  className="w-full p-2 border border-slate-200 rounded-lg"
                />
              </div>
            </div>
            <div>
              <label className="font-semibold block mb-1">Photo Image URL</label>
              <input
                type="url"
                value={editingStory.image_url}
                onChange={(e) => setEditingStory({ ...editingStory, image_url: e.target.value })}
                className="w-full p-2 border border-slate-200 rounded-lg"
              />
            </div>
            <div>
              <label className="font-semibold block mb-1">Summary / Excerpt</label>
              <textarea
                rows={2}
                value={editingStory.excerpt}
                placeholder="Brief snapshot shown on cards..."
                onChange={(e) => setEditingStory({ ...editingStory, excerpt: e.target.value })}
                className="w-full p-2 border border-slate-200 rounded-lg"
              />
            </div>
            <div>
              <label className="font-semibold block mb-1">Full Detailed Case Narrative</label>
              <textarea
                rows={5}
                required
                value={editingStory.content}
                placeholder="Full chronology of events, telemetry response, and police liaison..."
                onChange={(e) => setEditingStory({ ...editingStory, content: e.target.value })}
                className="w-full p-2 border border-slate-200 rounded-lg"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
              <button type="button" onClick={() => setEditingStory(null)} className="px-3 py-1.5 text-slate-500">Cancel</button>
              <button type="submit" className="px-4 py-1.5 bg-blue-600 text-white font-semibold rounded-lg">Save Story</button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
