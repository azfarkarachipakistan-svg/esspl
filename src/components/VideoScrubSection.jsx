import { useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { I } from './Navbar.jsx'

gsap.registerPlugin(ScrollTrigger)

export default function VideoScrubSection() {
  const containerRef = useRef(null)
  const videoRef = useRef(null)
  const phase1Ref = useRef(null)
  const phase2Ref = useRef(null)
  const barRef = useRef(null)
  const [progressVal, setProgressVal] = useState(0)

  useLayoutEffect(() => {
    const video = videoRef.current
    const container = containerRef.current
    if (!video || !container) return

    // Ensure video is actively playing smoothly without stalls
    video.play().catch(() => {})

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: '+=110%',
          pin: true,
          scrub: 0.5,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setProgressVal(Math.round(self.progress * 100))
            if (barRef.current) {
              barRef.current.style.transform = `scaleX(${self.progress})`
            }
            // Dynamically modulate video playback speed based on scroll velocity without blanking
            if (video && !video.paused) {
              const speed = Math.min(3, Math.max(0.6, 1 + Math.abs(self.getVelocity() / 1200)))
              video.playbackRate = speed
            }
          },
        },
      })

      // Smooth camera scale scrub on the video (Apple-style subtle cinematic zoom)
      tl.fromTo(
        video,
        { scale: 1.14 },
        { scale: 1.0, ease: 'none' },
        0
      )

      // Phase 1 (Headline) fades out gracefully as user scrubs forward
      tl.fromTo(
        phase1Ref.current,
        { opacity: 1, y: 0 },
        { opacity: 0, y: -28, duration: 0.35, ease: 'power2.inOut' },
        0.15
      )

      // Phase 2 (Disciplines & CTA) fades in smoothly
      tl.fromTo(
        phase2Ref.current,
        { opacity: 0, y: 28, pointerEvents: 'none' },
        { opacity: 1, y: 0, pointerEvents: 'auto', duration: 0.35, ease: 'power2.inOut' },
        0.5
      )
    }, container)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={containerRef} className="relative bg-navy text-white overflow-hidden w-full" style={{ backgroundColor: '#0B192C' }}>
      {/* Pinned Viewport Container */}
      <div className="relative h-screen w-full flex flex-col justify-between overflow-hidden" style={{ backgroundColor: '#0B192C' }}>
        {/* Background Scrubbed Video */}
        <div className="absolute inset-0 z-0 overflow-hidden" style={{ backgroundColor: '#0B192C' }}>
          <video
            ref={videoRef}
            src="./videos/Laptop-software-services.mp4"
            className="w-full h-full object-cover will-change-transform"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            style={{ backgroundColor: '#0B192C' }}
            aria-hidden="true"
          />
          {/* Subtle Contrast Overlay for Maximum Text Legibility */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'linear-gradient(180deg, rgba(11,25,44,0.85) 0%, rgba(11,25,44,0.48) 45%, rgba(11,25,44,0.92) 100%)',
            }}
          />
        </div>

        {/* Top Header Bar */}
        <div className="relative z-10 max-w-[1280px] mx-auto px-6 pt-10 w-full flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-electric animate-pulse" />
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-300 font-mono">
              Enterprise IT & Software Engineering
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-wider text-slate-400">
              Scroll to scrub video
            </span>
            <div className="w-24 h-[3px] bg-white/20 rounded-full overflow-hidden">
              <div
                ref={barRef}
                className="h-full w-full bg-electric origin-left transition-transform duration-75"
                style={{ transform: 'scaleX(0)' }}
              />
            </div>
            <span className="font-mono text-[11px] text-slate-300 min-w-[28px] text-right">
              {progressVal}%
            </span>
          </div>
        </div>

        {/* Center Content Over Video */}
        <div className="relative z-10 max-w-[1280px] mx-auto px-6 w-full flex-1 flex flex-col justify-center items-center text-center">
          {/* Phase 1: Minimal Hero Headline */}
          <div ref={phase1Ref} className="max-w-[880px] mx-auto w-full transition-all">
            <span className="inline-block text-[11.5px] font-bold tracking-[0.2em] uppercase text-amber mb-3">
              Digital Infrastructure
            </span>
            <h2 className="font-display font-extrabold text-[clamp(2.1rem,4.4vw,3.6rem)] text-white tracking-tight leading-[1.08] mb-4">
              Software architecture engineered for enterprise scale.
            </h2>
            <p className="text-slate-300 text-[clamp(15px,1.4vw,17px)] font-normal max-w-[620px] mx-auto leading-relaxed">
              Custom B2B client portals, mission-critical ERP workflows, and cloud database backbones—engineered by the same team that secures your premises.
            </p>
          </div>

          {/* Phase 2: Disciplines & CTA (Reveals as user scrubs) */}
          <div
            ref={phase2Ref}
            className="absolute max-w-[960px] mx-auto w-full px-6 flex flex-col items-center opacity-0 pointer-events-none"
          >
            <span className="inline-block text-[11.5px] font-bold tracking-[0.2em] uppercase text-electric mb-3 font-mono">
              One Unified Practice
            </span>
            <h3 className="font-display font-extrabold text-[clamp(1.9rem,3.8vw,3rem)] text-white tracking-tight leading-tight mb-8">
              Connecting physical hardware to business software.
            </h3>

            {/* 4 Minimalist Discipline Pills */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 w-full max-w-[820px] mb-8">
              {[
                ['01', 'Managed IT & NOC', '24/7 SLA Support'],
                ['02', 'Software House', 'B2B Custom Portals'],
                ['03', 'Enterprise ERP', 'Supply & Ledger Sync'],
                ['04', 'Cloud & Database', 'PostgreSQL & Backups'],
              ].map(([num, title, sub]) => (
                <div
                  key={num}
                  className="bg-white/10 backdrop-blur-md border border-white/15 rounded-xl p-3.5 text-left hover:bg-white/15 transition-colors"
                >
                  <span className="font-mono text-[10.5px] text-electric font-bold block mb-1">{num}</span>
                  <div className="font-display font-bold text-white text-[13.5px] leading-snug">{title}</div>
                  <div className="text-[11.5px] text-slate-400 mt-0.5">{sub}</div>
                </div>
              ))}
            </div>

            <Link
              to="/it-consultancy"
              className="inline-flex items-center gap-2.5 bg-electric hover:bg-electric-dark text-white font-display font-bold text-[14.5px] px-7 py-3.5 rounded-xl transition-all shadow-[0_8px_24px_rgba(29,78,216,0.3)] hover:-translate-y-0.5"
            >
              Explore All IT & Software Services
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
                {I.arrow}
              </svg>
            </Link>
          </div>
        </div>

        {/* Bottom Footer Cue */}
        <div className="relative z-10 max-w-[1280px] mx-auto px-6 pb-8 w-full flex items-center justify-between text-[12px] font-mono text-slate-400">
          <span>ESSPL Systems Integration Lab</span>
          <span className="flex items-center gap-1.5">
            <span>Scroll down</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5 animate-bounce">
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
          </span>
        </div>
      </div>
    </section>
  )
}
