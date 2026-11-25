import { useEffect, useRef, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  ArrowDown,
  ArrowUpRight,
  ArrowLeft,
  Plus,
  Play,
  Pause,
  Grid2X2,
  List,
  Copy,
  Check
} from 'lucide-react'
import SculpturalE from '../components/SculpturalE.jsx'
import { journalStories } from '../data/journalData.js'
import './journal.css'

const categories = ['All stories', 'Perspectives', 'Technology', 'Field notes']

function StoryCard({ story, index, list = false }) {
  return (
    <Link
      className={'j-story ' + (list ? 'j-story-list' : '')}
      to={'/blog/' + story.slug}
      style={{ '--j-accent': story.accent }}
      data-reveal
    >
      <div className="j-story-media">
        <img src={story.image} alt={story.alt} loading="lazy" />
        <span className="j-story-number">0{index + 1}</span>
        <span className="j-story-read">
          <ArrowUpRight size={24} />
          <span>READ STORY</span>
        </span>
      </div>
      <div className="j-story-text">
        <div className="j-story-meta">
          <span>{story.category}</span>
          <span>{story.readTime}</span>
        </div>
        <h3>{story.title}</h3>
        <p>{story.deck}</p>
        <span className="j-story-line">
          <span>ESSPL JOURNAL</span>
          <ArrowUpRight size={20} />
        </span>
      </div>
    </Link>
  )
}

export default function Blog() {
  const { slug } = useParams()
  const [allStories, setAllStories] = useState(journalStories)

  useEffect(() => {
    fetch('/api/v1/journal')
      .then(res => res.json())
      .then(data => {
        if (data?.stories && data.stories.length > 0) {
          const formatted = data.stories.map(s => ({
            slug: s.slug,
            title: s.title,
            deck: s.deck,
            category: s.category,
            readTime: s.read_time,
            date: s.date_label,
            accent: s.accent_color || '#38BDF8',
            image: s.image_url || '/assets/journal/architecture.webp',
            video: s.video_url || undefined,
            alt: s.title,
            lead: s.deck,
            sections: s.sections || []
          }))
          setAllStories(formatted)
        }
      })
      .catch(() => {})
  }, [])

  const story = slug ? (allStories.find((s) => s.slug === slug) || journalStories.find((s) => s.slug === slug)) : null

  const [category, setCategory] = useState('All stories')
  const [list, setList] = useState(false)
  const [paused, setPaused] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [copied, setCopied] = useState(false)


  const video = useRef(null)
  const [videoEnabled, setVideoEnabled] = useState(false)

  // Scroll to top when opening a story or navigating
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [slug])

  useEffect(() => {
    const connection = navigator.connection
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches && !connection?.saveData) {
      setVideoEnabled(true)
    }
  }, [])

  useEffect(() => {
    if (!video.current) return
    if (paused) video.current.pause()
    else video.current.play().catch(() => {})
  }, [paused, videoEnabled])

  const shell = useRef(null)
  const progress = useRef(null)
  const stories = allStories.filter(
    (s) => category === 'All stories' || s.category === category
  )

  useEffect(() => {
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const y = window.scrollY
        setScrolled(y > 80)
        shell.current?.style.setProperty('--j-scroll', String(Math.min(y / 1000, 1.5)))
        if (progress.current) {
          const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
          progress.current.style.transform = 'scaleX(' + y / maxScroll + ')'
        }
      })
    }
    window.addEventListener('scroll', update, { passive: true })
    update()

    const observer = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('j-revealed')
            observer.unobserve(e.target)
          }
        }),
      { threshold: 0.08 }
    )

    shell.current?.setAttribute('data-motion-ready', '')
    shell.current?.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el))

    const media = matchMedia('(prefers-reduced-motion: reduce)')
    if (media.matches) setPaused(true)

    return () => {
      window.removeEventListener('scroll', update)
      cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [category, list, slug])

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div
      ref={shell}
      className={'journal-shell ' + (paused ? 'j-paused ' : '') + (story ? 'j-article-page' : '')}
    >
      <a className="j-skip" href="#journal-main">
        Skip to content
      </a>
      <div ref={progress} className="j-reading-progress" />



      <main id="journal-main">
        {story ? (
          <>
            <section className="j-article-heading">
              <Link className="j-back" to="/blog#stories">
                <ArrowLeft size={15} />
                Back to the journal
              </Link>
              <div className="j-article-meta">
                <span>{story.category}</span>
                <span>{story.readTime}</span>
              </div>
              <h1>{story.title}</h1>
              <p>{story.deck}</p>
              <div className="j-article-byline">
                <span>BY ESSPL EDITORIAL</span>
                <time dateTime="2026-10-16">{story.date}</time>
                <button onClick={copyLink} type="button">
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                  {copied ? 'Link copied' : 'Share article'}
                </button>
              </div>
            </section>

            <div className="j-article-image">
              <img src={story.image} alt={story.alt} />
              <span>ESSPL JOURNAL / {story.category.toUpperCase()}</span>
            </div>

            <div className="j-article-body">
              <aside>
                <span>IN THIS STORY</span>
                {story.sections.map((s, i) => (
                  <a href={'#section-' + i} key={s.title}>
                    <span>0{i + 1}</span>
                    {s.title}
                  </a>
                ))}
                <Link className="j-article-contact" to="/contact">
                  Start a conversation <ArrowUpRight size={18} />
                </Link>
              </aside>

              <article>
                {story.sections.map((s, i) => (
                  <section id={'section-' + i} key={s.title}>
                    <h2>{s.title}</h2>
                    {s.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </section>
                ))}
                <div className="j-article-end">
                  <img
                    src="./img/esspl-logo.png"
                    alt="ESSPL"
                    className="j-logo-img h-8 w-auto object-contain"
                    style={{ height: '32px', width: 'auto', maxHeight: '32px' }}
                  />
                  <span>
                    A perspective from ESSPL.
                    <br />
                    Safety. Security. Connected.
                  </span>
                </div>
                <p className="j-image-note">
                  Original editorial imagery created for the ESSPL Journal. Images are illustrative.
                </p>
              </article>
            </div>

            <section className="j-related">
              <div className="j-section-rule">
                <span>KEEP EXPLORING</span>
                <Link to="/blog#stories">
                  All stories <ArrowUpRight size={15} />
                </Link>
              </div>
              <h2>A fresh perspective.</h2>
              <div className="j-stories-grid">
                {journalStories
                  .filter((s) => s.slug !== story.slug)
                  .slice(0, 2)
                  .map((s, i) => (
                    <StoryCard key={s.slug} story={s} index={i} />
                  ))}
              </div>
            </section>
          </>
        ) : (
          <>
            {/* Full-bleed Architectural Hero */}
            <section className="j-hero -mt-[76px]" aria-label="ESSPL Journal introduction">
              <div className="j-hero-media">
                <img
                  src="/assets/journal/architecture.webp"
                  alt="Looking upward through the dramatic geometry of an illuminated glass tower"
                />
                {videoEnabled && (
                  <video
                    ref={video}
                    className="j-hero-video"
                    src="/assets/journal/architecture-loop.mp4"
                    autoPlay
                    muted
                    playsInline
                    loop
                    preload="none"
                    aria-hidden="true"
                  />
                )}
                <div className="j-hero-shade" />
              </div>
              <div className="j-hero-label">
                <span className="j-live-dot" />
                THE ESSPL JOURNAL
                <span>01 / A DIFFERENT PERSPECTIVE</span>
              </div>
              <div className="j-hero-side">SECURITY. TECHNOLOGY. WHAT COMES NEXT.</div>
              <h1 className="j-hero-title">
                <span>THINK</span>
                <span>BEYOND</span>
                <span>THE</span>
                <span>EXPECTED.</span>
              </h1>
              <div className="j-hero-bottom">
                <a href="#stories">
                  SCROLL TO DISCOVER
                  <ArrowDown size={17} />
                </a>
                <span>IDEAS THAT MOVE US FORWARD.</span>
                <button
                  type="button"
                  onClick={() => {
                    if (paused) setVideoEnabled(true)
                    setPaused(!paused)
                  }}
                  aria-label={paused ? 'Play page animations' : 'Pause page animations'}
                >
                  {paused ? <Play size={13} /> : <Pause size={13} />}
                  <span>{paused ? 'PLAY MOTION' : 'PAUSE MOTION'}</span>
                </button>
              </div>
            </section>

            {/* Perspective & 3D WebGL Sculpture */}
            <section className="j-intro" id="perspective">
              <div className="j-section-rule">
                <span>A JOURNAL BY ESSPL</span>
                <span>INDEPENDENT THINKING. CONNECTED IDEAS.</span>
              </div>
              <div className="j-intro-grid">
                <div className="j-intro-copy" data-reveal>
                  <span className="j-kicker">ALWAYS CURIOUS. ALWAYS LOOKING AHEAD.</span>
                  <h2>
                    NEW IDEAS.
                    <br />
                    WIDER VIEWS.
                    <br />
                    <span>REAL IMPACT.</span>
                  </h2>
                  <p>
                    Progress starts with a different perspective.
                    <br />
                    Explore the ideas shaping security, technology
                    <br className="j-desktop-break" /> and a more connected world.
                  </p>
                  <a className="j-underlink" href="#stories">
                    EXPLORE THE JOURNAL <ArrowUpRight size={19} />
                  </a>
                </div>
                <div className="j-intro-art">
                  <SculpturalE paused={paused} />
                  <div className="j-art-caption">
                    <span>THE NEXT PERSPECTIVE</span>
                    <span className="j-art-drag">
                      <Plus size={11} /> MOVE TO EXPLORE
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* The ESSPL Blog Banner */}
            <section className="w-full overflow-hidden" aria-label="The ESSPL Blog">
              <img
                src="./img/banner3.png"
                alt="The ESSPL Blog — Ideas for creative people"
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </section>

            {/* Featured Story */}
            <section className="j-feature" aria-labelledby="j-feature-title">
              <Link to={'/blog/' + journalStories[0].slug} className="j-feature-link">
                <div className="j-feature-media">
                  <img
                    src="/assets/journal/architecture.webp"
                    alt={journalStories[0].alt}
                    loading="lazy"
                  />
                  <span className="j-feature-wash" />
                </div>
                <div className="j-feature-top">
                  <span>THE BIG PICTURE</span>
                  <span>FEATURED PERSPECTIVE — 01</span>
                </div>
                <div className="j-feature-copy">
                  <span className="j-pill">PERSPECTIVES</span>
                  <h2 id="j-feature-title">
                    THE FUTURE
                    <br />
                    IS CONNECTED.
                  </h2>
                  <div>
                    <p>
                      Your security should be, too.
                      <br />A broader view of the connected enterprise.
                    </p>
                    <span className="j-round-arrow">
                      <ArrowUpRight size={32} />
                    </span>
                  </div>
                </div>
                <div className="j-feature-bottom">
                  <span>ESSPL EDITORIAL</span>
                  <span>
                    READ THE STORY <ArrowUpRight size={16} />
                  </span>
                </div>
              </Link>
            </section>

            {/* Stories Grid & Toolbar */}
            <section className="j-stories-section" id="stories">
              <div className="j-section-rule">
                <span>THE LATEST THINKING</span>
                <span>STORIES. IDEAS. OBSERVATIONS.</span>
              </div>
              <div className="j-stories-heading" data-reveal>
                <h2>
                  FRESH
                  <br />
                  <span>PERSPECTIVES.</span>
                </h2>
                <div>
                  <span className="j-asterisk" aria-hidden="true">
                    ✳
                  </span>
                  <p>
                    A closer look at what’s now.
                    <br />A different view of what’s next.
                  </p>
                </div>
              </div>
              <div className="j-stories-toolbar">
                <div className="j-filters" role="group" aria-label="Filter stories">
                  {categories.map((c) => (
                    <button
                      key={c}
                      type="button"
                      className={c === category ? 'is-active' : ''}
                      aria-pressed={c === category}
                      onClick={() => setCategory(c)}
                    >
                      {c}
                      <span>
                        {c === 'All stories'
                          ? journalStories.length
                          : journalStories.filter((s) => s.category === c).length}
                      </span>
                    </button>
                  ))}
                </div>
                <div className="j-view-toggle" role="group" aria-label="Story layout">
                  <button
                    type="button"
                    aria-label="Grid view"
                    aria-pressed={!list}
                    onClick={() => setList(false)}
                  >
                    <Grid2X2 size={16} />
                  </button>
                  <button
                    type="button"
                    aria-label="List view"
                    aria-pressed={list}
                    onClick={() => setList(true)}
                  >
                    <List size={18} />
                  </button>
                </div>
              </div>
              <div className="j-results-count" aria-live="polite">
                {stories.length} {stories.length === 1 ? 'STORY' : 'STORIES'} /{' '}
                {category.toUpperCase()}
              </div>
              <div
                className={list ? 'j-stories-list' : 'j-stories-grid'}
                key={category + (list ? 'list' : 'grid')}
              >
                {stories.map((s, i) => (
                  <StoryCard key={s.slug} story={s} index={i} list={list} />
                ))}
              </div>
              <div className="j-stories-end">
                <span>GOOD IDEAS ARE WORTH EXPLORING.</span>
                <a href="#journal-main">
                  BACK TO THE TOP <ArrowUpRight size={17} />
                </a>
              </div>
            </section>

            {/* Manifesto Section */}
            <section className="j-manifesto" data-reveal>
              <div className="j-section-rule">
                <span>OUR POINT OF VIEW</span>
                <span>ESSPL / KARACHI, PAKISTAN</span>
              </div>
              <h2>
                GREAT THINGS
                <br />
                HAPPEN WHEN
                <br />
                <span>WE CONNECT.</span>
              </h2>
              <div className="j-manifesto-bottom">
                <span className="j-manifesto-star" aria-hidden="true">
                  ✳
                </span>
                <p>
                  People. Places. Possibilities.
                  <br />
                  We bring a connected perspective to
                  <br />
                  the systems your business depends on.
                </p>
                <Link className="j-underlink" to="/about">
                  MEET ESSPL <ArrowUpRight size={19} />
                </Link>
              </div>
            </section>
          </>
        )}
      </main>

      {/* Editorial Pre-Footer Call to Action */}
      <section className="bg-[#12161f] text-slate-100 py-16 px-6 sm:px-12 border-t border-white/10">
        <div className="max-w-[1360px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <span className="text-[11px] font-bold tracking-[0.14em] text-sky-400 uppercase block mb-3">
              LET’S START SOMETHING
            </span>
            <h3 className="text-2xl sm:text-4xl font-display font-medium tracking-tight text-white leading-tight">
              A conversation can change
              <br className="hidden sm:inline" /> your facility's security perspective.
            </h3>
            <p className="text-slate-400 text-sm mt-3 max-w-xl">
              Connect directly with ESSPL senior security architects and telematics engineers in Karachi.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2.5 bg-electric hover:bg-electric-dark text-white font-semibold text-sm px-6 py-3.5 rounded-xl transition-all shadow-md hover:shadow-lg shrink-0"
          >
            <span>Consult an ESSPL Engineer</span>
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  )
}
