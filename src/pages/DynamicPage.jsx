import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import SectionHead from '../components/SectionHead.jsx'
import Reveal from '../components/Reveal.jsx'

export default function DynamicPage() {
  const { slug } = useParams()
  const [page, setPage] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchPage() {
      setLoading(true)
      setError(null)
      try {
        const res = await fetch(`/api/v1/pages/${slug}`)
        if (res.ok) {
          const data = await res.json()
          setPage(data)
        } else if (res.status === 404) {
          setError('Page not found')
        } else {
          setError('Failed to load page')
        }
      } catch (err) {
        setError('Network error loading page')
      } finally {
        setLoading(false)
      }
    }
    if (slug) fetchPage()
  }, [slug])

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center pt-24">
        <div className="w-8 h-8 border-3 border-electric border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (error || !page) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 pt-32 text-center">
        <span className="font-mono text-xs uppercase tracking-wider text-slate-400 font-bold mb-2">404 Error</span>
        <h1 className="text-3xl font-display font-bold text-slate-900 mb-4">Page Not Found</h1>
        <p className="text-slate-600 max-w-md mb-8">
          The requested page <code className="bg-slate-100 px-2 py-0.5 rounded text-electric font-mono">/{slug}</code> does not exist or has been unpublished.
        </p>
        <Link to="/" className="px-6 py-3 rounded-xl bg-electric hover:bg-electric-dark text-white font-semibold text-sm transition-colors shadow-sm">
          Return to Homepage
        </Link>
      </div>
    )
  }

  const sections = Array.isArray(page.sections) ? page.sections.filter(s => s.is_visible !== 0) : []

  return (
    <div className="font-sans text-slate-800">
      <PageHero
        crumb="Company Information"
        title={page.title}
        lede={page.meta_description || 'Official Electronic Safety & Security documentation and public specifications.'}
        image="/img/hero-facility.jpg"
      />

      <div className="max-w-[1140px] mx-auto px-6 py-16 space-y-16">
        {sections.map((sec, idx) => {
          const content = sec.content || {}
          return (
            <section key={sec.id || sec.section_key || idx} className="border-b border-slate-100 pb-16 last:border-0">
              <Reveal>
                <div className="mb-6">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-electric block mb-1">
                    {sec.section_key}
                  </span>
                  <h2 className="text-2xl md:text-3xl font-display font-bold text-slate-900">
                    {sec.section_name}
                  </h2>
                </div>

                {content.headline && (
                  <h3 className="text-lg font-semibold text-slate-800 mb-3">{content.headline}</h3>
                )}

                {content.body && (
                  <div className="text-slate-600 leading-relaxed text-base whitespace-pre-line max-w-3xl mb-6">
                    {content.body}
                  </div>
                )}

                {/* If section contains bullet items */}
                {Array.isArray(content.items) && (
                  <div className="grid sm:grid-cols-2 gap-4 mt-6">
                    {content.items.map((item, i) => (
                      <div key={i} className="p-5 rounded-xl border border-slate-200 bg-slate-50/50">
                        {typeof item === 'string' ? (
                          <p className="text-sm text-slate-700 font-medium">{item}</p>
                        ) : (
                          <>
                            <h4 className="font-bold text-slate-900 text-sm mb-1">{item.title || item.heading}</h4>
                            <p className="text-xs text-slate-600 leading-relaxed">{item.description || item.text}</p>
                          </>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </Reveal>
            </section>
          )
        })}

        {sections.length === 0 && (
          <div className="py-12 text-center text-slate-500">
            <p>This page has been published with standard header metadata.</p>
          </div>
        )}
      </div>
    </div>
  )
}
