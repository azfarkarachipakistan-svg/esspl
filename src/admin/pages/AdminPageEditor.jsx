import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { apiFetch } from '../api.js'
import {
  ArrowLeft,
  Save,
  Eye,
  EyeOff,
  Plus,
  Trash2,
  ExternalLink,
  Sliders,
  CheckCircle2,
  AlertCircle,
  Video,
  Type,
  Link as LinkIcon,
  X,
  FileText,
  BarChart2
} from 'lucide-react'

export default function AdminPageEditor() {
  const { slug } = useParams()
  const [page, setPage] = useState(null)
  const [sections, setSections] = useState([])
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState(null)
  const [editingContent, setEditingContent] = useState({})
  const [savingKey, setSavingKey] = useState(null)
  const [showAddModal, setShowAddModal] = useState(false)
  const [newSection, setNewSection] = useState({
    key: '',
    name: '',
    title: '',
    subtitle: '',
    description: '',
    videoUrl: ''
  })

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3500)
  }

  const loadPageData = async () => {
    try {
      setLoading(true)
      const data = await apiFetch(`/pages/${slug}`)
      setPage(data.page)
      setSections(data.sections || [])

      const contentMap = {}
      data.sections?.forEach((s) => {
        contentMap[s.section_key] = s.content || {}
      })
      setEditingContent(contentMap)
    } catch (err) {
      showToast(err.message || 'Failed to load page content', 'error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadPageData()
  }, [slug])

  const toggleVisibility = async (sec) => {
    try {
      const nextVisible = sec.is_visible ? 0 : 1
      await apiFetch(`/pages/${slug}/sections/${sec.section_key}/visibility`, {
        method: 'PATCH',
        body: JSON.stringify({ is_visible: nextVisible })
      })
      setSections(sections.map(s => s.section_key === sec.section_key ? { ...s, is_visible: nextVisible } : s))
      showToast(`Section "${sec.section_name}" is now ${nextVisible ? 'visible' : 'hidden'} on live website.`)
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  const handleFieldChange = (sectionKey, field, value) => {
    setEditingContent(prev => ({
      ...prev,
      [sectionKey]: {
        ...(prev[sectionKey] || {}),
        [field]: value
      }
    }))
  }

  const handleNestedFieldChange = (sectionKey, parentField, field, value) => {
    setEditingContent(prev => ({
      ...prev,
      [sectionKey]: {
        ...(prev[sectionKey] || {}),
        [parentField]: {
          ...((prev[sectionKey] || {})[parentField] || {}),
          [field]: value
        }
      }
    }))
  }

  // Stat item helpers
  const handleStatChange = (sectionKey, index, key, value) => {
    setEditingContent(prev => {
      const secContent = prev[sectionKey] || {}
      const statsList = [...(secContent.stats || [])]
      statsList[index] = { ...statsList[index], [key]: value }
      return {
        ...prev,
        [sectionKey]: {
          ...secContent,
          stats: statsList
        }
      }
    })
  }

  const addStatItem = (sectionKey) => {
    setEditingContent(prev => {
      const secContent = prev[sectionKey] || {}
      const statsList = [...(secContent.stats || [])]
      statsList.push({ val: 100, suffix: '+', label: 'Metric Description', prefix: '' })
      return {
        ...prev,
        [sectionKey]: {
          ...secContent,
          stats: statsList
        }
      }
    })
  }

  const removeStatItem = (sectionKey, index) => {
    setEditingContent(prev => {
      const secContent = prev[sectionKey] || {}
      const statsList = (secContent.stats || []).filter((_, i) => i !== index)
      return {
        ...prev,
        [sectionKey]: {
          ...secContent,
          stats: statsList
        }
      }
    })
  }

  const saveSection = async (sec) => {
    setSavingKey(sec.section_key)
    try {
      const contentToSave = editingContent[sec.section_key] || {}
      await apiFetch(`/pages/${slug}/sections/${sec.section_key}`, {
        method: 'PUT',
        body: JSON.stringify({
          section_name: sec.section_name,
          content: contentToSave,
          is_visible: sec.is_visible
        })
      })
      showToast(`Section "${sec.section_name}" saved and published!`)
    } catch (err) {
      showToast(err.message || 'Error saving section', 'error')
    } finally {
      setSavingKey(null)
    }
  }

  const handleCreateSection = async (e) => {
    e.preventDefault()
    try {
      const initialContent = {
        title: newSection.title || newSection.name,
        subtitle: newSection.subtitle || '',
        description: newSection.description || '',
        videoUrl: newSection.videoUrl || ''
      }

      await apiFetch(`/pages/${slug}/sections/${newSection.key}`, {
        method: 'PUT',
        body: JSON.stringify({
          section_name: newSection.name || newSection.key,
          content: initialContent,
          is_visible: 1
        })
      })

      showToast(`Added section "${newSection.name}"!`)
      setShowAddModal(false)
      setNewSection({ key: '', name: '', title: '', subtitle: '', description: '', videoUrl: '' })
      loadPageData()
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  if (loading) {
    return (
      <div className="p-12 text-center text-slate-400 font-mono text-sm animate-pulse">
        Loading sections for page /{slug}...
      </div>
    )
  }

  const liveUrl = slug === 'home' ? '#/' : `#/${slug}`

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-16">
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

      {/* Navigation & Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm">
        <div>
          <div className="flex items-center gap-2.5 mb-2">
            <Link
              to="/admin/pages"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors"
            >
              <ArrowLeft size={14} />
              <span>All Pages</span>
            </Link>
            <span className="text-slate-300">/</span>
            <span className="text-xs px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 font-medium">
              /{slug}
            </span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
            <span>{page?.title || slug}</span>
            <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
              {sections.length} Section Blocks
            </span>
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Customize section headlines, video sources, counter metrics, and call-to-action buttons.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium transition-colors border border-slate-200"
          >
            <span>Preview Live</span>
            <ExternalLink size={13} />
          </a>

          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs transition-all cursor-pointer"
          >
            <Plus size={15} />
            <span>Add Section Block</span>
          </button>
        </div>
      </div>

      {/* Sections List (100% Visual Forms, Zero Raw JSON) */}
      <div className="space-y-6">
        {sections.map((sec, idx) => {
          const content = editingContent[sec.section_key] || {}
          const isSaving = savingKey === sec.section_key

          return (
            <div
              key={sec.id || sec.section_key}
              className={`rounded-2xl border transition-all ${
                sec.is_visible
                  ? 'bg-white border-slate-200/90 shadow-xs'
                  : 'bg-slate-50 border-slate-200 opacity-75'
              }`}
            >
              {/* Section Header */}
              <div className="p-4 md:p-5 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-3 bg-slate-50/70 rounded-t-2xl">
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-lg bg-blue-50 text-blue-700 text-xs font-semibold flex items-center justify-center shrink-0 border border-blue-100">
                    {idx + 1}
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-semibold text-slate-900">
                        {sec.section_name}
                      </h3>
                      <span className="text-xs text-slate-400 font-normal">
                        ({sec.section_key})
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end md:self-auto">
                  {/* Visibility Toggle */}
                  <button
                    onClick={() => toggleVisibility(sec)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors ${
                      sec.is_visible
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                        : 'bg-slate-200 text-slate-600 border border-slate-300 hover:bg-slate-300'
                    }`}
                  >
                    {sec.is_visible ? <Eye size={13} /> : <EyeOff size={13} />}
                    <span>{sec.is_visible ? 'Visible' : 'Hidden'}</span>
                  </button>

                  {/* Save Button */}
                  <button
                    onClick={() => saveSection(sec)}
                    disabled={isSaving}
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs transition-all cursor-pointer disabled:opacity-50"
                  >
                    <Save size={13} />
                    <span>{isSaving ? 'Saving...' : 'Save Changes'}</span>
                  </button>
                </div>
              </div>

              {/* Section Visual Form Body */}
              <div className="p-5 md:p-6 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Title / Headline */}
                  <div className="md:col-span-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5 flex items-center gap-1.5">
                      <Type size={13} className="text-blue-600" />
                      <span>Section Headline / Title</span>
                    </label>
                    <input
                      type="text"
                      value={content.title || content.headlinePrefix || ''}
                      onChange={(e) => handleFieldChange(sec.section_key, content.headlinePrefix !== undefined ? 'headlinePrefix' : 'title', e.target.value)}
                      placeholder="e.g. Securing Pakistan’s Enterprise"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:bg-white focus:border-blue-600 focus:outline-none"
                    />
                  </div>

                  {/* Subtitle / Eyebrow */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                      Subtitle / Supporting Eyebrow
                    </label>
                    <input
                      type="text"
                      value={content.subtitle || ''}
                      onChange={(e) => handleFieldChange(sec.section_key, 'subtitle', e.target.value)}
                      placeholder="e.g. PTA-Licensed GPS Tracking & Surveillance"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:bg-white focus:border-blue-600 focus:outline-none"
                    />
                  </div>

                  {/* Badge Label */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                      Badge / Tag Label
                    </label>
                    <input
                      type="text"
                      value={content.badge || ''}
                      onChange={(e) => handleFieldChange(sec.section_key, 'badge', e.target.value)}
                      placeholder="e.g. CRITICAL ENTERPRISE DEFENSE"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:bg-white focus:border-blue-600 focus:outline-none"
                    />
                  </div>

                  {/* Video URL or Asset path */}
                  <div className="md:col-span-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5 flex items-center gap-1.5">
                      <Video size={13} className="text-blue-600" />
                      <span>Background Video Source Asset (MP4 / WebM)</span>
                    </label>
                    <div className="flex items-center gap-3">
                      <input
                        type="text"
                        value={content.videoUrl || content.src || ''}
                        onChange={(e) => {
                          handleFieldChange(sec.section_key, 'videoUrl', e.target.value)
                          handleFieldChange(sec.section_key, 'src', e.target.value)
                        }}
                        placeholder="./videos/hero-industrial.mp4"
                        className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-xs font-mono focus:bg-white focus:border-blue-600 focus:outline-none"
                      />
                      {(content.videoUrl || content.src) && (
                        <span className="text-[11px] font-mono text-emerald-600 bg-emerald-50 px-2 py-1 rounded border border-emerald-200 shrink-0">
                          Video Linked
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Description / Body Copy */}
                  <div className="md:col-span-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                      Body Copy / Descriptive Overview
                    </label>
                    <textarea
                      rows={3}
                      value={content.description || content.subheadline || ''}
                      onChange={(e) => {
                        handleFieldChange(sec.section_key, 'description', e.target.value)
                        handleFieldChange(sec.section_key, 'subheadline', e.target.value)
                      }}
                      placeholder="Enter the detailed description text displayed to visitors..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:bg-white focus:border-blue-600 focus:outline-none"
                    />
                  </div>

                  {/* Call to Action Button 1 */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5 flex items-center gap-1.5">
                      <LinkIcon size={12} className="text-blue-600" />
                      <span>Primary Action Button</span>
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="Button Text"
                        value={content.ctaPrimary?.text || content.primaryBtnText || 'Request Security Audit'}
                        onChange={(e) => handleNestedFieldChange(sec.section_key, 'ctaPrimary', 'text', e.target.value)}
                        className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-xs text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none"
                      />
                      <input
                        type="text"
                        placeholder="Link (/contact)"
                        value={content.ctaPrimary?.link || content.primaryBtnLink || '/contact'}
                        onChange={(e) => handleNestedFieldChange(sec.section_key, 'ctaPrimary', 'link', e.target.value)}
                        className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-xs text-slate-900 font-mono focus:bg-white focus:border-blue-600 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Call to Action Button 2 */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5 flex items-center gap-1.5">
                      <LinkIcon size={12} className="text-blue-600" />
                      <span>Secondary Action Button</span>
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="Button Text"
                        value={content.ctaSecondary?.text || content.secondaryBtnText || 'Explore ESS Track'}
                        onChange={(e) => handleNestedFieldChange(sec.section_key, 'ctaSecondary', 'text', e.target.value)}
                        className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-xs text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none"
                      />
                      <input
                        type="text"
                        placeholder="Link (/solutions)"
                        value={content.ctaSecondary?.link || content.secondaryBtnLink || '/solutions#fleet'}
                        onChange={(e) => handleNestedFieldChange(sec.section_key, 'ctaSecondary', 'link', e.target.value)}
                        className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-xs text-slate-900 font-mono focus:bg-white focus:border-blue-600 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Dynamic Stats Metrics Builder (If section contains metrics) */}
                {Array.isArray(content.stats) && (
                  <div className="pt-4 border-t border-slate-100">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <BarChart2 size={16} className="text-blue-600" />
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                          Numerical Metrics & Counter Blocks ({content.stats.length})
                        </h4>
                      </div>
                      <button
                        type="button"
                        onClick={() => addStatItem(sec.section_key)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700"
                      >
                        <Plus size={14} />
                        <span>Add Metric Block</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {content.stats.map((st, i) => (
                        <div key={i} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2 relative">
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-mono text-slate-500 font-semibold">Counter #{i + 1}</span>
                            <button
                              type="button"
                              onClick={() => removeStatItem(sec.section_key, i)}
                              className="text-slate-400 hover:text-rose-600 p-1"
                              title="Remove metric"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                          <div className="grid grid-cols-3 gap-2">
                            <input
                              type="number"
                              placeholder="14200"
                              value={st.val || st.value || ''}
                              onChange={(e) => handleStatChange(sec.section_key, i, 'val', Number(e.target.value))}
                              className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 text-xs font-mono font-bold text-slate-900 focus:outline-none"
                            />
                            <input
                              type="text"
                              placeholder="Suffix (+, %)"
                              value={st.suffix || ''}
                              onChange={(e) => handleStatChange(sec.section_key, i, 'suffix', e.target.value)}
                              className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 text-xs font-mono text-slate-900 focus:outline-none"
                            />
                            <input
                              type="text"
                              placeholder="Prefix (<, >)"
                              value={st.prefix || ''}
                              onChange={(e) => handleStatChange(sec.section_key, i, 'prefix', e.target.value)}
                              className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 text-xs font-mono text-slate-900 focus:outline-none"
                            />
                          </div>
                          <input
                            type="text"
                            placeholder="Metric Label (e.g. Assets tracked live on ESS Track)"
                            value={st.label || ''}
                            onChange={(e) => handleStatChange(sec.section_key, i, 'label', e.target.value)}
                            className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 text-xs text-slate-900 focus:outline-none"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Add Section Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-white border border-slate-200 rounded-2xl p-6 shadow-2xl animate-scale-up">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Sliders size={18} className="text-blue-600" />
                <h2 className="text-lg font-display font-bold text-slate-900">Add New Section Block</h2>
              </div>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreateSection} className="space-y-4 mt-5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                  Section Unique Key *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. security_certifications"
                  value={newSection.key}
                  onChange={(e) => setNewSection({ ...newSection, key: e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, '_') })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm font-mono focus:bg-white focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                  Section Display Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. ISO 27001 & Compliance"
                  value={newSection.name}
                  onChange={(e) => setNewSection({ ...newSection, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:bg-white focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                  Headline Title
                </label>
                <input
                  type="text"
                  placeholder="Main Headline"
                  value={newSection.title}
                  onChange={(e) => setNewSection({ ...newSection, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:bg-white focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                  Description Text
                </label>
                <textarea
                  rows={3}
                  placeholder="Overview of this section block..."
                  value={newSection.description}
                  onChange={(e) => setNewSection({ ...newSection, description: e.target.value })}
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
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs"
                >
                  Add Section Block
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
