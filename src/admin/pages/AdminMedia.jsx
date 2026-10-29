import { useState, useEffect } from 'react'
import { apiFetch } from '../api.js'
import {
  FolderOpen,
  UploadCloud,
  Search,
  CheckCircle2,
  AlertCircle,
  Copy,
  Trash2,
  Video,
  FileText,
  ExternalLink,
  Check
} from 'lucide-react'

export default function AdminMedia() {
  const [files, setFiles] = useState([])
  const [loading, setLoading] = useState(true)
  const [typeFilter, setTypeFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [uploading, setUploading] = useState(false)
  const [toast, setToast] = useState(null)
  const [copiedUrl, setCopiedUrl] = useState(null)

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3500)
  }

  const loadMedia = async () => {
    try {
      setLoading(true)
      const data = await apiFetch('/media')
      setFiles(data.files || [])
    } catch (err) {
      showToast(err.message || 'Failed to load media vault', 'error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadMedia()
  }, [])

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    const formData = new FormData()
    formData.append('file', file)

    setUploading(true)
    try {
      const res = await apiFetch('/media/upload', {
        method: 'POST',
        body: formData
      })
      showToast(`Uploaded ${res.file.filename} successfully!`)
      loadMedia()
    } catch (err) {
      showToast(err.message || 'Upload failed', 'error')
    } finally {
      setUploading(false)
      e.target.value = ''
    }
  }

  const copyToClipboard = (url) => {
    navigator.clipboard.writeText(url)
    setCopiedUrl(url)
    showToast(`Copied path "${url}" to clipboard!`)
    setTimeout(() => setCopiedUrl(null), 2500)
  }

  const handleDelete = async (file) => {
    if (!file.url.startsWith('./uploads/')) {
      showToast('Core system video assets are protected from deletion.', 'error')
      return
    }
    if (!window.confirm(`Delete file ${file.filename}?`)) return
    try {
      await apiFetch(`/media/${file.filename}`, { method: 'DELETE' })
      showToast(`Deleted ${file.filename}.`)
      setFiles(files.filter(f => f.filename !== file.filename))
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  const filtered = files.filter(f => {
    const matchesType = typeFilter === 'all' || f.type === typeFilter
    const matchesSearch = f.filename.toLowerCase().includes(search.toLowerCase())
    return matchesType && matchesSearch
  })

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
            Media Library & Assets
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Store video banners, commercial hardware photos, technical datasheets, and client schematics.
          </p>
        </div>

        {/* Upload Trigger Button */}
        <label className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs transition-all cursor-pointer shrink-0">
          <UploadCloud size={16} />
          <span>{uploading ? 'Uploading Asset...' : 'Upload New Media'}</span>
          <input
            type="file"
            onChange={handleFileUpload}
            disabled={uploading}
            className="hidden"
            accept="image/*,video/*,application/pdf"
          />
        </label>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          {[
            { id: 'all', label: 'All Media' },
            { id: 'image', label: 'Images' },
            { id: 'video', label: 'Videos' },
            { id: 'document', label: 'Documents' }
          ].map(t => (
            <button
              key={t.id}
              onClick={() => setTypeFilter(t.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                typeFilter === t.id
                  ? 'bg-blue-600 text-white font-semibold shadow-xs'
                  : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200/90'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="bg-white px-3 py-2 rounded-xl border border-slate-200/90 shadow-xs flex items-center gap-2 md:w-72">
          <Search size={15} className="text-slate-400 shrink-0" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search filename..."
            className="w-full bg-transparent text-xs text-slate-900 placeholder-slate-400 focus:outline-none"
          />
        </div>
      </div>

      {/* Media Grid */}
      {loading ? (
        <div className="p-12 text-center text-slate-400 font-mono text-sm animate-pulse">
          Scanning media directories...
        </div>
      ) : filtered.length === 0 ? (
        <div className="p-12 text-center text-slate-400 text-sm bg-white rounded-2xl border border-slate-200/90">
          No files found in media library.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((file) => {
            const isCopied = copiedUrl === file.url

            return (
              <div
                key={file.url}
                className="group rounded-2xl bg-white border border-slate-200/90 hover:border-slate-300 hover:shadow-sm transition-all overflow-hidden flex flex-col justify-between"
              >
                {/* Visual Preview */}
                <div className="h-36 bg-slate-50 flex items-center justify-center overflow-hidden relative border-b border-slate-100">
                  {file.type === 'image' ? (
                    <img
                      src={file.url}
                      alt={file.filename}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : file.type === 'video' ? (
                    <div className="flex flex-col items-center gap-1 text-slate-400">
                      <Video size={32} className="text-blue-600" />
                      <span className="text-[10px] font-mono text-slate-500">MP4 Video</span>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-1 text-slate-400">
                      <FileText size={32} className="text-emerald-600" />
                      <span className="text-[10px] font-mono text-slate-500">PDF Document</span>
                    </div>
                  )}

                  <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded text-[10px] font-mono bg-white/90 backdrop-blur-xs text-slate-700 border border-slate-200 uppercase font-semibold">
                    {file.type}
                  </span>
                </div>

                {/* Details */}
                <div className="p-3.5 flex flex-col justify-between flex-1">
                  <div>
                    <h4 className="text-xs font-mono font-bold text-slate-900 truncate" title={file.filename}>
                      {file.filename}
                    </h4>
                    <span className="text-[11px] font-mono text-slate-400 block mt-0.5">
                      {file.sizeFormatted}
                    </span>
                  </div>

                  <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between gap-1">
                    <button
                      onClick={() => copyToClipboard(file.url)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-mono font-medium transition-colors ${
                        isCopied
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-300'
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                      }`}
                      title="Copy path to use in sections or products"
                    >
                      {isCopied ? <Check size={12} /> : <Copy size={12} />}
                      <span>{isCopied ? 'Copied' : 'Copy Path'}</span>
                    </button>

                    <a
                      href={file.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 transition-colors"
                      title="Open Asset in Tab"
                    >
                      <ExternalLink size={13} />
                    </a>

                    {file.url.startsWith('./uploads/') && (
                      <button
                        onClick={() => handleDelete(file)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 transition-colors"
                        title="Delete Asset"
                      >
                        <Trash2 size={13} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
