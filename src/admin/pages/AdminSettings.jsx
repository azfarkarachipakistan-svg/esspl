import { useState, useEffect } from 'react'
import { apiFetch } from '../api.js'
import {
  Settings,
  Save,
  CheckCircle2,
  AlertCircle,
  Building,
  Phone,
  Mail,
  MapPin,
  Clock,
  Share2,
  Globe,
  ShieldCheck
} from 'lucide-react'

export default function AdminSettings() {
  const [settings, setSettings] = useState({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState(null)

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3500)
  }

  const loadSettings = async () => {
    try {
      setLoading(true)
      const data = await apiFetch('/settings')
      setSettings(data.settings || {})
    } catch (err) {
      showToast(err.message || 'Failed to load settings', 'error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadSettings()
  }, [])

  const handleChange = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }))
  }

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      await apiFetch('/settings', {
        method: 'PUT',
        body: JSON.stringify(settings)
      })
      showToast('Global settings updated and published successfully!')
    } catch (err) {
      showToast(err.message || 'Failed to save settings', 'error')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="p-12 text-center text-slate-400 font-mono text-sm animate-pulse bg-white rounded-2xl border border-slate-200/90 shadow-sm max-w-5xl mx-auto">
        Loading global portal configuration...
      </div>
    )
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-16 font-sans">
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
      <form onSubmit={handleSave}>
        <div className="p-6 md:p-7 rounded-2xl bg-white border border-slate-200/90 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
              Company Settings & Contacts
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Configure centralized contact numbers, emergency dispatch hotlines, and public enterprise branding.
            </p>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-sm transition-all disabled:opacity-50 shrink-0"
          >
            <Save size={16} />
            <span>{saving ? 'Publishing...' : 'Save Settings'}</span>
          </button>
        </div>

        <div className="space-y-6">
          {/* Card 1: Enterprise Identity */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
              <Building size={18} className="text-blue-600" />
              <h2 className="text-base font-bold text-slate-900">Corporate Identity</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Official Entity Name</label>
                <input
                  type="text"
                  value={settings.site_name || ''}
                  onChange={(e) => handleChange('site_name', e.target.value)}
                  placeholder="Eastern Services Security Private Limited (ESSPL)"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Tagline / Mission</label>
                <input
                  type="text"
                  value={settings.company_tagline || ''}
                  onChange={(e) => handleChange('company_tagline', e.target.value)}
                  placeholder="Next-Generation Enterprise Security & Technology Infrastructure"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
            </div>
          </div>

          {/* Card 2: Contact Hotlines */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
              <Phone size={18} className="text-blue-600" />
              <h2 className="text-base font-bold text-slate-900">Official Hotlines & Communications</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Primary Telephone</label>
                <input
                  type="text"
                  value={settings.phone_primary || ''}
                  onChange={(e) => handleChange('phone_primary', e.target.value)}
                  placeholder="+92 21 3456 7890"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">24/7 Control Room Hotline</label>
                <input
                  type="text"
                  value={settings.phone_emergency || ''}
                  onChange={(e) => handleChange('phone_emergency', e.target.value)}
                  placeholder="+92 300 1234567"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">UAN / Toll-Free Number</label>
                <input
                  type="text"
                  value={settings.uan_number || ''}
                  onChange={(e) => handleChange('uan_number', e.target.value)}
                  placeholder="111-377-752"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">General Inquiries Email</label>
                <input
                  type="email"
                  value={settings.email_info || ''}
                  onChange={(e) => handleChange('email_info', e.target.value)}
                  placeholder="info@esspl.com.pk"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Procurement & RFQ Email</label>
                <input
                  type="email"
                  value={settings.email_rfq || ''}
                  onChange={(e) => handleChange('email_rfq', e.target.value)}
                  placeholder="rfq@esspl.com.pk"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
            </div>
          </div>

          {/* Card 3: Physical Address & Operations */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
              <MapPin size={18} className="text-blue-600" />
              <h2 className="text-base font-bold text-slate-900">Headquarters & Operating Hours</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Head Office Physical Address</label>
                <textarea
                  rows={3}
                  value={settings.address_hq || ''}
                  onChange={(e) => handleChange('address_hq', e.target.value)}
                  placeholder="Suite 401, Business Avenue, Main Shahrah-e-Faisal, Karachi, Pakistan"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Hours of Operations</label>
                <textarea
                  rows={3}
                  value={settings.hours_ops || ''}
                  onChange={(e) => handleChange('hours_ops', e.target.value)}
                  placeholder="Head Office: Mon - Sat: 9:00 AM - 6:00 PM&#10;Security Operations Center (SOC): 24/7/365"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none font-sans"
                />
              </div>
            </div>
          </div>

          {/* Card 4: Social Channels */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
              <Share2 size={18} className="text-blue-600" />
              <h2 className="text-base font-bold text-slate-900">Official Social Media Profiles</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">LinkedIn Enterprise Profile</label>
                <input
                  type="url"
                  value={settings.linkedin_url || ''}
                  onChange={(e) => handleChange('linkedin_url', e.target.value)}
                  placeholder="https://linkedin.com/company/esspl"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">YouTube Official Channel</label>
                <input
                  type="url"
                  value={settings.youtube_url || ''}
                  onChange={(e) => handleChange('youtube_url', e.target.value)}
                  placeholder="https://youtube.com/@esspl"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Facebook Official Page</label>
                <input
                  type="url"
                  value={settings.facebook_url || ''}
                  onChange={(e) => handleChange('facebook_url', e.target.value)}
                  placeholder="https://facebook.com/esspl"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">X / Twitter Handle</label>
                <input
                  type="url"
                  value={settings.twitter_url || ''}
                  onChange={(e) => handleChange('twitter_url', e.target.value)}
                  placeholder="https://x.com/esspl_pk"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}
