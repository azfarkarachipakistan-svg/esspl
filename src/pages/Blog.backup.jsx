import { useState, useMemo, useEffect, useRef } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { BLOG_CATEGORIES, FEATURED_POST, BLOG_POSTS } from '../data/blogData.js'

function VideoCardMedia({ videoSrc, imageSrc, altText, isHovered, badgeText }) {
  const videoRef = useRef(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (isHovered) {
      const playPromise = video.play()
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Auto-play was prevented or interrupted
        })
      }
    } else {
      video.pause()
      video.currentTime = 0
    }
  }, [isHovered])

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#141413]">
      {/* Fallback Cover Image */}
      <img
        src={imageSrc}
        alt={altText}
        className={`w-full h-full object-cover transition-all duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] ${
          isHovered ? 'scale-105 opacity-0' : 'scale-100 opacity-90'
        }`}
      />

      {/* HTML5 Video Layer */}
      {videoSrc && (
        <video
          ref={videoRef}
          src={videoSrc}
          muted
          loop
          playsInline
          preload="metadata"
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
            isHovered ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
          }`}
        />
      )}

      {/* Subtle Gradient Shade */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#1D1D1B] via-transparent to-transparent opacity-80 pointer-events-none" />

      {/* Video Indicator Pill */}
      <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#1D1D1B]/90 backdrop-blur-md text-[#F5F4F1] font-mono text-[10px] uppercase tracking-wider border border-white/10">
          <span className="w-1.5 h-1.5 rounded-full bg-electric animate-pulse" />
          <span>{badgeText || 'MOTION VIDEO'}</span>
        </span>
      </div>
    </div>
  )
}

export default function Blog() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('cat') || 'all')
  const [searchQuery, setSearchQuery] = useState('')
  const [activeArticle, setActiveArticle] = useState(null)
  const [hoveredCardId, setHoveredCardId] = useState(null)
  const [copied, setCopied] = useState(false)
  const [subscribed, setSubscribed] = useState(false)
  const [emailInput, setEmailInput] = useState('')

  useEffect(() => {
    const cat = searchParams.get('cat')
    if (cat) setSelectedCategory(cat)
  }, [searchParams])

  const handleCategorySelect = (catId) => {
    setSelectedCategory(catId)
    if (catId === 'all') {
      searchParams.delete('cat')
      setSearchParams(searchParams)
    } else {
      setSearchParams({ cat: catId })
    }
  }

  const filteredPosts = useMemo(() => {
    return BLOG_POSTS.filter((post) => {
      const matchesCategory =
        selectedCategory === 'all' || post.categoryKey === selectedCategory
      const query = searchQuery.trim().toLowerCase()
      const matchesSearch =
        !query ||
        post.title.toLowerCase().includes(query) ||
        post.subtitle.toLowerCase().includes(query) ||
        post.summary.toLowerCase().includes(query) ||
        post.category.toLowerCase().includes(query) ||
        post.author.name.toLowerCase().includes(query)
      return matchesCategory && matchesSearch
    })
  }, [selectedCategory, searchQuery])

  const isHeroVisible =
    selectedCategory === 'all' || selectedCategory === FEATURED_POST.categoryKey

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(window.location.href)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (emailInput.trim()) {
      setSubscribed(true)
      setEmailInput('')
      setTimeout(() => setSubscribed(false), 6000)
    }
  }

  return (
    <div className="min-h-screen bg-[#1D1D1B] text-[#F5F4F1] pt-24 pb-20 selection:bg-electric selection:text-white font-sans antialiased">
      {/* Custom Styles for Kinetic Marquee & Smooth Transitions */}
      <style>{`
        @keyframes bulletproofMarquee {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        .animate-bulletproof-marquee {
          display: flex;
          width: max-content;
          animation: bulletproofMarquee 28s linear infinite;
        }
        .animate-bulletproof-marquee:hover {
          animation-play-state: paused;
        }
        .bulletproof-ease {
          transition-timing-function: cubic-bezier(0.19, 1, 0.22, 1);
        }
      `}</style>

      {/* ================= WEAREBULLETPROOF KINETIC MARQUEE HEADER ================= */}
      <div className="border-b border-white/[0.08] overflow-hidden py-6 md:py-9 bg-[#1D1D1B]">
        <div className="animate-bulletproof-marquee select-none whitespace-nowrap">
          <div className="flex items-center gap-8 text-[38px] sm:text-[64px] md:text-[84px] lg:text-[104px] font-display font-extrabold tracking-tighter uppercase text-[#F5F4F1] leading-none">
            <span>ALWAYS ENGINEERING THE EDGE</span>
            <span className="text-electric">·</span>
            <span className="text-white/40">OPERATIONAL INTELLIGENCE &amp; TELEMETRY</span>
            <span className="text-electric">·</span>
            <span>ALWAYS ENGINEERING THE EDGE</span>
            <span className="text-electric">·</span>
            <span className="text-white/40">OPERATIONAL INTELLIGENCE &amp; TELEMETRY</span>
            <span className="text-electric">·</span>
          </div>
          <div className="flex items-center gap-8 text-[38px] sm:text-[64px] md:text-[84px] lg:text-[104px] font-display font-extrabold tracking-tighter uppercase text-[#F5F4F1] leading-none ml-8">
            <span>ALWAYS ENGINEERING THE EDGE</span>
            <span className="text-electric">·</span>
            <span className="text-white/40">OPERATIONAL INTELLIGENCE &amp; TELEMETRY</span>
            <span className="text-electric">·</span>
            <span>ALWAYS ENGINEERING THE EDGE</span>
            <span className="text-electric">·</span>
            <span className="text-white/40">OPERATIONAL INTELLIGENCE &amp; TELEMETRY</span>
            <span className="text-electric">·</span>
          </div>
        </div>
      </div>

      {/* ================= BULLETPROOF FILTERS & SEARCH ROW ================= */}
      <div className="sticky top-[72px] z-40 bg-[#1D1D1B]/95 backdrop-blur-xl border-b border-white/[0.08] py-4">
        <div className="max-w-[1400px] mx-auto px-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Bulletproof Minimalist Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 md:pb-0">
            {BLOG_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id
              return (
                <button
                  key={cat.id}
                  onClick={() => handleCategorySelect(cat.id)}
                  className={`px-4 py-2 rounded-full font-mono text-[11.5px] uppercase tracking-wider font-bold transition-all bulletproof-ease cursor-pointer border flex items-center gap-2 ${
                    active
                      ? 'bg-[#F5F4F1] text-[#1D1D1B] border-[#F5F4F1] shadow-[0_0_20px_rgba(255,255,255,0.15)]'
                      : 'bg-transparent text-white/60 border-white/10 hover:border-white/40 hover:text-[#F5F4F1]'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                      active ? 'bg-[#1D1D1B]/15 text-[#1D1D1B]' : 'bg-white/10 text-white/50'
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Minimalist Search Input */}
          <div className="relative w-full md:w-80 shrink-0">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="SEARCH DISPATCHES..."
              className="w-full bg-white/[0.04] hover:bg-white/[0.07] focus:bg-white/[0.09] border border-white/10 rounded-full pl-10 pr-8 py-2 text-[12.5px] font-mono text-white placeholder-white/30 focus:outline-none focus:border-electric transition-all"
            />
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white p-0.5 cursor-pointer"
                aria-label="Clear search"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ================= LISTING CONTENT BODY ================= */}
      <main className="max-w-[1400px] mx-auto px-6 pt-10">
        {/* ================= FEATURED COVER STORY (BULLETPROOF ASYMMETRIC HERO) ================= */}
        {isHeroVisible && !searchQuery && (
          <section className="mb-14">
            <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-widest text-white/50 font-bold mb-4">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-electric animate-pulse" />
                SPOTLIGHT EDITORIAL
              </span>
              <span>{FEATURED_POST.date}</span>
            </div>

            <article
              onMouseEnter={() => setHoveredCardId('featured')}
              onMouseLeave={() => setHoveredCardId(null)}
              onClick={() => setActiveArticle(FEATURED_POST)}
              className="group relative rounded-2xl bg-[#141413] border border-white/10 hover:border-white/30 transition-all duration-700 bulletproof-ease overflow-hidden cursor-pointer grid lg:grid-cols-[1.3fr_1fr] shadow-[0_20px_50px_rgba(0,0,0,0.6)]"
            >
              {/* Media Section with Background Video */}
              <div className="relative min-h-[380px] lg:min-h-[520px]">
                <VideoCardMedia
                  videoSrc={FEATURED_POST.video}
                  imageSrc={FEATURED_POST.image}
                  altText={FEATURED_POST.title}
                  isHovered={hoveredCardId === 'featured'}
                  badgeText="4K MOTION TELEMETRY"
                />
              </div>

              {/* Text Information Section */}
              <div className="p-8 lg:p-12 flex flex-col justify-between bg-[#181816]/90 border-t lg:border-t-0 lg:border-l border-white/[0.08]">
                <div>
                  <div className="flex items-center gap-3 text-[12px] font-mono text-white/50 uppercase tracking-widest mb-4">
                    <span className="text-electric font-bold">{FEATURED_POST.category}</span>
                    <span>·</span>
                    <span>{FEATURED_POST.readTime}</span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-[#F5F4F1] leading-tight group-hover:text-electric transition-colors duration-300">
                    {FEATURED_POST.title}
                  </h2>

                  <p className="mt-4 text-[15px] text-white/70 leading-relaxed font-sans">
                    {FEATURED_POST.subtitle}
                  </p>

                  <p className="mt-3 text-[13.5px] text-white/50 line-clamp-3 leading-relaxed">
                    {FEATURED_POST.summary}
                  </p>

                  {/* Bulletproof Metrics Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 my-6 pt-6 border-t border-white/[0.08]">
                    {FEATURED_POST.metrics.map((m, i) => (
                      <div key={i} className="bg-white/[0.03] border border-white/[0.06] rounded-lg p-3 text-center">
                        <span className="block font-display font-bold text-electric text-[18px]">
                          {m.val}
                        </span>
                        <span className="text-[10px] text-white/50 uppercase tracking-wider font-mono block mt-0.5">
                          {m.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Author Card + Kinetic Arrow Action */}
                <div className="flex items-center justify-between gap-4 pt-4 border-t border-white/[0.08]">
                  <div className="flex items-center gap-3">
                    <img
                      src={FEATURED_POST.author.avatar}
                      alt={FEATURED_POST.author.name}
                      className="w-10 h-10 rounded-full object-cover border border-white/20"
                    />
                    <div>
                      <span className="block text-[13.5px] font-bold text-[#F5F4F1] leading-tight">
                        {FEATURED_POST.author.name}
                      </span>
                      <span className="block text-[11.5px] text-white/50 font-mono">
                        {FEATURED_POST.author.role}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 font-mono text-[12px] uppercase font-bold text-electric group-hover:translate-x-1.5 transition-transform duration-300">
                    <span>EXPLORE INTEL</span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
            </article>
          </section>
        )}

        {/* ================= WEAREBULLETPROOF ASYMMETRIC GRID LISTING ================= */}
        <section className="mb-20">
          <div className="flex items-center justify-between pb-4 border-b border-white/[0.08] mb-8">
            <h3 className="text-xl md:text-2xl font-display font-extrabold tracking-tight uppercase flex items-center gap-3">
              <span>ALL DISPATCHES</span>
              <span className="text-sm font-mono text-white/40 font-normal">
                ({filteredPosts.length})
              </span>
            </h3>

            {searchQuery && (
              <span className="text-xs font-mono text-white/50">
                MATCHES FOR: <strong className="text-electric">"{searchQuery}"</strong>
              </span>
            )}
          </div>

          {filteredPosts.length === 0 ? (
            <div className="text-center py-24 rounded-2xl bg-white/[0.02] border border-white/10">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="w-12 h-12 text-white/30 mx-auto mb-4"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <h4 className="text-lg font-display font-bold text-[#F5F4F1]">No articles found</h4>
              <p className="text-white/50 text-sm mt-1 max-w-sm mx-auto font-mono">
                Try searching for 'CCTV', 'TELEMETRY', 'FUEL', or reset your category filter.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('')
                  setSelectedCategory('all')
                }}
                className="mt-5 px-5 py-2.5 bg-electric text-white rounded-full font-mono text-xs uppercase tracking-wider font-bold hover:bg-blue-600 transition-colors"
              >
                RESET FILTERS
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post, index) => {
                const isHovered = hoveredCardId === post.id
                return (
                  <article
                    key={post.id}
                    onMouseEnter={() => setHoveredCardId(post.id)}
                    onMouseLeave={() => setHoveredCardId(null)}
                    onClick={() => setActiveArticle(post)}
                    className="group flex flex-col rounded-xl bg-[#141413] border border-white/10 hover:border-white/30 transition-all duration-700 bulletproof-ease overflow-hidden cursor-pointer shadow-[0_10px_30px_rgba(0,0,0,0.4)]"
                  >
                    {/* Media Block with Video Preview */}
                    <div className="relative h-60 overflow-hidden">
                      <VideoCardMedia
                        videoSrc={post.video}
                        imageSrc={post.image}
                        altText={post.title}
                        isHovered={isHovered}
                        badgeText={post.category}
                      />
                    </div>

                    {/* Card Body */}
                    <div className="p-6 flex-1 flex flex-col justify-between bg-[#171715]/95">
                      <div>
                        {/* Eyebrow & Meta */}
                        <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-widest text-white/50 mb-3">
                          <span className="text-electric font-bold">{post.category}</span>
                          <span>{post.readTime}</span>
                        </div>

                        {/* Title */}
                        <h4 className="text-[19px] font-display font-bold text-[#F5F4F1] leading-snug group-hover:text-electric transition-colors duration-300 line-clamp-2">
                          {post.title}
                        </h4>

                        {/* Summary */}
                        <p className="mt-3 text-[13.5px] text-white/60 line-clamp-3 leading-relaxed">
                          {post.summary}
                        </p>
                      </div>

                      {/* Card Footer */}
                      <div className="pt-5 border-t border-white/[0.08] mt-5">
                        {/* Metrics Strip */}
                        {post.metrics && (
                          <div className="grid grid-cols-2 gap-2 mb-4">
                            {post.metrics.slice(0, 2).map((m, i) => (
                              <div
                                key={i}
                                className="bg-white/[0.03] border border-white/[0.06] rounded px-2.5 py-1.5 text-center"
                              >
                                <span className="block font-bold text-electric text-[13px] font-display">
                                  {m.val}
                                </span>
                                <span className="text-[9.5px] text-white/50 uppercase tracking-tight font-mono truncate block">
                                  {m.label}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2.5">
                            <img
                              src={post.author.avatar}
                              alt={post.author.name}
                              className="w-7 h-7 rounded-full object-cover border border-white/20"
                            />
                            <span className="text-[12px] font-medium text-white/70">
                              {post.author.name}
                            </span>
                          </div>

                          <span className="text-electric font-mono text-sm group-hover:translate-x-1 transition-transform duration-300">
                            →
                          </span>
                        </div>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </section>

        {/* ================= BULLETPROOF QUARTERLY DISPATCH NEWSLETTER ================= */}
        <section className="relative rounded-2xl bg-gradient-to-br from-[#1A1A18] to-[#121211] border border-white/10 p-8 md:p-14 mb-20 overflow-hidden shadow-2xl">
          <div className="absolute right-0 top-0 w-96 h-96 bg-electric/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-2xl">
            <span className="inline-block text-electric font-mono text-[11px] uppercase tracking-widest font-bold mb-3">
              [ DIRECT SATELLITE &amp; OPS DISPATCH ]
            </span>
            <h3 className="text-3xl sm:text-4xl font-display font-extrabold uppercase tracking-tight text-[#F5F4F1] leading-tight">
              NEVER MISS CRITICAL INFRASTRUCTURE REVIEWS
            </h3>
            <p className="mt-3 text-[14.5px] text-white/70 leading-relaxed font-sans">
              Quarterly engineering whitepapers on ultrasonic fuel telemetry, G.8032 ring CCTV perimeters, and Pakistan PTA DIRBS compliance delivered to operations executives.
            </p>

            <form onSubmit={handleSubscribe} className="mt-7 flex flex-col sm:flex-row gap-3 max-w-md">
              <input
                type="email"
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="ENTER CORPORATE EMAIL..."
                className="flex-1 bg-white/[0.06] border border-white/20 rounded-full px-5 py-3 text-xs font-mono text-white placeholder-white/40 focus:outline-none focus:border-electric focus:bg-white/[0.09] transition-all"
              />
              <button
                type="submit"
                className="bg-[#F5F4F1] hover:bg-white text-[#1D1D1B] font-mono text-xs uppercase tracking-wider font-bold px-7 py-3 rounded-full transition-all cursor-pointer shadow-lg shrink-0"
              >
                SUBSCRIBE
              </button>
            </form>

            {subscribed && (
              <p className="text-emerald-400 font-mono text-xs mt-3 flex items-center gap-2 animate-fade-in">
                <span>✓</span>
                <span>You have been registered for the ESSPL Quarterly Dispatch.</span>
              </p>
            )}
          </div>
        </section>
      </main>

      {/* ================= BULLETPROOF FULL ARTICLE READING MODAL ================= */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-fade-in overflow-y-auto"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-[#1D1D1B] text-[#F5F4F1] rounded-2xl shadow-2xl border border-white/15 my-6 overflow-hidden max-h-[92vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 z-20 bg-[#1D1D1B]/95 backdrop-blur-md px-6 py-4 border-b border-white/10 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 text-xs font-mono text-white/60">
                <span className="font-bold text-electric">{activeArticle.category}</span>
                <span>·</span>
                <span>{activeArticle.readTime}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider font-semibold border border-white/15 hover:border-white/40 text-white/80 transition-colors cursor-pointer"
                >
                  <span>{copied ? '✓ COPIED' : 'SHARE'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  aria-label="Close article"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Modal Article Body (Scrollable) */}
            <div className="overflow-y-auto px-6 sm:px-12 py-8 flex-1">
              <span className="text-electric font-mono text-xs uppercase tracking-widest font-bold block mb-3">
                {activeArticle.badge || activeArticle.category}
              </span>

              <h2 className="text-2xl sm:text-4xl font-display font-extrabold uppercase tracking-tight text-[#F5F4F1] leading-tight">
                {activeArticle.title}
              </h2>

              <p className="mt-3 text-base sm:text-lg text-white/70 leading-relaxed font-sans italic border-l-2 border-electric pl-4 my-4">
                {activeArticle.subtitle}
              </p>

              {/* Author & Timestamp Bar */}
              <div className="flex items-center gap-4 py-5 border-y border-white/10 my-6">
                <img
                  src={activeArticle.author.avatar}
                  alt={activeArticle.author.name}
                  className="w-12 h-12 rounded-full object-cover border border-white/20"
                />
                <div>
                  <div className="font-display font-bold text-[#F5F4F1] text-sm">
                    {activeArticle.author.name}
                  </div>
                  <div className="text-xs text-white/50 font-mono">
                    {activeArticle.author.role} · {activeArticle.date}
                  </div>
                </div>
              </div>

              {/* Featured Video / Media Banner */}
              <div className="rounded-xl overflow-hidden mb-8 max-h-[420px] bg-black border border-white/10 shadow-lg relative">
                {activeArticle.video ? (
                  <video
                    src={activeArticle.video}
                    controls
                    autoPlay
                    muted
                    loop
                    className="w-full h-full object-cover max-h-[420px]"
                  />
                ) : (
                  <img
                    src={activeArticle.image}
                    alt={activeArticle.title}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>

              {/* Key Metrics Strip */}
              {activeArticle.metrics && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white/[0.03] p-4 rounded-xl border border-white/10 mb-8">
                  {activeArticle.metrics.map((m, i) => (
                    <div key={i} className="text-center">
                      <span className="block font-display font-bold text-electric text-xl">
                        {m.val}
                      </span>
                      <span className="text-[10px] text-white/50 font-mono uppercase tracking-wider">
                        {m.label}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Article Content Render */}
              <div className="space-y-6 text-white/80 leading-relaxed text-[15.5px]">
                {activeArticle.content &&
                  activeArticle.content.map((block, idx) => {
                    if (block.type === 'lead') {
                      return (
                        <p key={idx} className="text-lg font-medium text-[#F5F4F1] leading-relaxed">
                          {block.text}
                        </p>
                      )
                    }
                    if (block.type === 'paragraph') {
                      return (
                        <p key={idx} className="text-white/70 leading-relaxed">
                          {block.text}
                        </p>
                      )
                    }
                    if (block.type === 'heading') {
                      return (
                        <h3 key={idx} className="text-xl font-display font-extrabold uppercase tracking-tight text-[#F5F4F1] pt-4">
                          {block.text}
                        </h3>
                      )
                    }
                    if (block.type === 'quote') {
                      return (
                        <blockquote
                          key={idx}
                          className="p-6 my-6 bg-white/[0.04] border-l-4 border-electric rounded-r-xl"
                        >
                          <p className="italic text-white/90 text-[16px] leading-relaxed">
                            "{block.text}"
                          </p>
                          {block.author && (
                            <footer className="mt-2 text-xs font-mono font-bold text-electric uppercase tracking-wider">
                              — {block.author}
                            </footer>
                          )}
                        </blockquote>
                      )
                    }
                    if (block.type === 'table') {
                      return (
                        <div key={idx} className="my-6 overflow-x-auto rounded-xl border border-white/10 bg-white/[0.02]">
                          {block.title && (
                            <div className="bg-white/[0.05] px-4 py-2 font-mono font-bold text-xs uppercase tracking-wider text-white/80">
                              {block.title}
                            </div>
                          )}
                          <table className="w-full text-left text-xs sm:text-sm">
                            <thead className="bg-white/[0.03] border-b border-white/10">
                              <tr>
                                {block.headers.map((h, i) => (
                                  <th key={i} className="p-3 font-semibold text-white/90 font-mono">
                                    {h}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5 font-mono">
                              {block.rows.map((r, ri) => (
                                <tr key={ri} className="hover:bg-white/[0.03]">
                                  {r.map((c, ci) => (
                                    <td key={ci} className="p-3 text-white/70">
                                      {c}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )
                    }
                    if (block.type === 'takeaways') {
                      return (
                        <div
                          key={idx}
                          className="bg-white/[0.03] border border-white/10 rounded-xl p-6 my-6 space-y-3"
                        >
                          <h4 className="font-mono font-bold text-electric text-xs uppercase tracking-widest">
                            {block.title}
                          </h4>
                          <ul className="space-y-2.5">
                            {block.points.map((pt, pi) => (
                              <li key={pi} className="flex items-start gap-2.5 text-sm text-white/80">
                                <span className="w-1.5 h-1.5 rounded-full bg-electric mt-2 shrink-0" />
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )
                    }
                    return null
                  })}
              </div>

              {/* Author Footer Bio */}
              <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img
                    src={activeArticle.author.avatar}
                    alt={activeArticle.author.name}
                    className="w-10 h-10 rounded-full object-cover border border-white/20"
                  />
                  <div>
                    <span className="block text-xs font-mono uppercase text-white/40">RESEARCH AUTHOR</span>
                    <span className="font-display font-bold text-[#F5F4F1] text-sm">
                      {activeArticle.author.name}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Link
                    to="/contact"
                    className="text-xs font-mono uppercase tracking-wider font-bold px-4 py-2 bg-electric text-white rounded-full hover:bg-blue-600 transition-colors shadow-sm"
                  >
                    CONSULT WITH AUTHOR
                  </Link>
                  <button
                    onClick={() => setActiveArticle(null)}
                    className="text-xs font-mono uppercase tracking-wider font-semibold px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors cursor-pointer"
                  >
                    CLOSE
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
