import { createContext, useContext, useState, useEffect } from 'react'

const CMSContext = createContext(null)

export function CMSProvider({ children }) {
  const [settings, setSettings] = useState(null)
  const [pagesCache, setPagesCache] = useState({})
  const [loading, setLoading] = useState(false)

  // Fetch global site settings on mount
  useEffect(() => {
    async function fetchSettings() {
      try {
        const res = await fetch('/api/v1/settings')
        if (res.ok) {
          const data = await res.json()
          if (data?.settings) setSettings(data.settings)
        }
      } catch (e) {
        // Fallback silently to static data if backend is offline
      }
    }
    fetchSettings()
  }, [])

  // Function to fetch sections for a page
  const getPageSections = async (slug) => {
    if (pagesCache[slug]) return pagesCache[slug]
    try {
      const res = await fetch(`/api/v1/pages/${slug}`)
      if (res.ok) {
        const data = await res.json()
        const map = {}
        data.sections?.forEach((s) => {
          map[s.section_key] = {
            content: s.content,
            isVisible: Boolean(s.is_visible),
            name: s.section_name
          }
        })
        setPagesCache(prev => ({ ...prev, [slug]: map }))
        return map
      }
    } catch (e) {
      // offline fallback
    }
    return null
  }

  return (
    <CMSContext.Provider value={{ settings, pagesCache, getPageSections }}>
      {children}
    </CMSContext.Provider>
  )
}

export function useCMS() {
  return useContext(CMSContext) || {}
}

export function useCMSSection(pageSlug, sectionKey, fallbackContent) {
  const { getPageSections, pagesCache } = useCMS()
  const [sectionData, setSectionData] = useState(() => {
    return pagesCache?.[pageSlug]?.[sectionKey] || { content: fallbackContent, isVisible: true }
  })

  useEffect(() => {
    let mounted = true
    if (getPageSections) {
      getPageSections(pageSlug).then((map) => {
        if (!mounted || !map) return
        if (map[sectionKey]) {
          setSectionData(map[sectionKey])
        }
      })
    }
    return () => { mounted = false }
  }, [pageSlug, sectionKey])

  return sectionData
}
