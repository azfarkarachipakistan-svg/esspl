import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function AnnouncementPopup() {
  const [activePopup, setActivePopup] = useState(null)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    async function fetchPopups() {
      try {
        const res = await fetch('/api/v1/popups')
        if (res.ok) {
          const data = await res.json()
          if (Array.isArray(data.popups)) {
            // Find first active popup
            const active = data.popups.find(p => p.is_active === 1 || p.is_active === true)
            if (active) {
              const dismissedId = sessionStorage.getItem('dismissed_popup_' + active.id)
              if (!dismissedId) {
                setActivePopup(active)
              }
            }
          }
        }
      } catch (err) {
        // Silently ignore if offline
      }
    }
    fetchPopups()
  }, [])

  if (!activePopup || dismissed) return null

  const handleDismiss = () => {
    setDismissed(true)
    sessionStorage.setItem('dismissed_popup_' + activePopup.id, 'true')
  }

  const isModal = activePopup.type === 'modal' || activePopup.type === 'emergency'

  if (isModal) {
    return (
      <div className="fixed inset-0 z-[999] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in font-sans">
        <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-200 p-6 md:p-8 text-slate-800">
          <button
            onClick={handleDismiss}
            className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors"
            aria-label="Close"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          <div className="flex items-center gap-2.5 mb-3">
            <span className={`px-2.5 py-0.5 rounded-md text-[11px] font-bold uppercase tracking-wider ${
              activePopup.type === 'emergency'
                ? 'bg-rose-100 text-rose-700 border border-rose-200'
                : 'bg-blue-50 text-blue-700 border border-blue-200'
            }`}>
              {activePopup.type === 'emergency' ? 'Official Security Notice' : 'Announcement'}
            </span>
          </div>

          <h3 className="text-xl font-bold font-display text-slate-900 mb-2 leading-tight">
            {activePopup.title}
          </h3>

          <p className="text-slate-600 text-sm leading-relaxed mb-6 whitespace-pre-line">
            {activePopup.message}
          </p>

          <div className="flex items-center justify-end gap-3">
            <button
              onClick={handleDismiss}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
            >
              Dismiss
            </button>
            {activePopup.action_text && activePopup.action_url && (
              activePopup.action_url.startsWith('http') ? (
                <a
                  href={activePopup.action_url}
                  target="_blank"
                  rel="noreferrer"
                  onClick={handleDismiss}
                  className="px-5 py-2.5 rounded-xl text-xs font-semibold bg-electric hover:bg-electric-dark text-white shadow-xs transition-colors"
                >
                  {activePopup.action_text}
                </a>
              ) : (
                <Link
                  to={activePopup.action_url}
                  onClick={handleDismiss}
                  className="px-5 py-2.5 rounded-xl text-xs font-semibold bg-electric hover:bg-electric-dark text-white shadow-xs transition-colors"
                >
                  {activePopup.action_text}
                </Link>
              )
            )}
          </div>
        </div>
      </div>
    )
  }

  // Top Banner Bar
  return (
    <div className="relative z-50 bg-[#0B192C] text-white border-b border-white/10 px-4 py-2.5 text-xs font-sans">
      <div className="max-w-[1280px] mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 overflow-hidden">
          <span className="shrink-0 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-electric text-white">
            Notice
          </span>
          <p className="truncate text-slate-200 font-medium">
            <strong className="text-white mr-1.5">{activePopup.title}:</strong>
            {activePopup.message}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {activePopup.action_text && activePopup.action_url && (
            activePopup.action_url.startsWith('http') ? (
              <a
                href={activePopup.action_url}
                target="_blank"
                rel="noreferrer"
                className="text-sky-400 hover:text-white underline font-semibold transition-colors"
              >
                {activePopup.action_text} →
              </a>
            ) : (
              <Link
                to={activePopup.action_url}
                className="text-sky-400 hover:text-white underline font-semibold transition-colors"
              >
                {activePopup.action_text} →
              </Link>
            )
          )}
          <button
            onClick={handleDismiss}
            className="p-1 text-slate-400 hover:text-white transition-colors"
            aria-label="Dismiss banner"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}
