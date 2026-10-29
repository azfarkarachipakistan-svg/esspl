import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { I } from './Navbar.jsx'

gsap.registerPlugin(ScrollTrigger)

const TOTAL_FRAMES = 120
const pad = (n) => String(n).padStart(3, '0')
const getFrameSrc = (index) => `./frames/frame_${pad(index)}.jpg`

export default function ImageScrubSection() {
  const containerRef = useRef(null)
  const canvasRef = useRef(null)
  const overlayRef = useRef(null)
  const completedTextRef = useRef(null)
  const bottomCueRef = useRef(null)
  const barRef = useRef(null)
  const [progressVal, setProgressVal] = useState(0)
  const imagesRef = useRef([])
  const currentFrameRef = useRef(0)

  // Preload all 120 uncompromised 1080p frames into memory
  useEffect(() => {
    const images = []
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image()
      img.src = getFrameSrc(i)
      images.push(img)
    }
    imagesRef.current = images
  }, [])

  useLayoutEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Draw frame maintaining full original resolution and aspect-ratio cover
    const drawFrame = (frameIndex) => {
      const img = imagesRef.current[frameIndex] || imagesRef.current[0]
      if (!img || !img.complete || img.naturalWidth === 0) return

      const w = canvas.width
      const h = canvas.height
      const imgW = img.naturalWidth
      const imgH = img.naturalHeight

      // Compute cover aspect ratio
      const scale = Math.max(w / imgW, h / imgH)
      const x = (w - imgW * scale) / 2
      const y = (h - imgH * scale) / 2

      ctx.clearRect(0, 0, w, h)
      ctx.drawImage(img, x, y, imgW * scale, imgH * scale)
    }

    // Handle high-DPI retina canvas resize (direct buffer mapping, no scale accumulation)
    const resizeCanvas = () => {
      const rect = container.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(rect.width * dpr)
      canvas.height = Math.round(window.innerHeight * dpr)
      drawFrame(currentFrameRef.current)
    }

    // Initial first frame draw
    const firstImg = imagesRef.current[0] || new Image()
    if (firstImg.complete && firstImg.naturalWidth > 0) {
      resizeCanvas()
    } else {
      firstImg.onload = () => resizeCanvas()
    }

    window.addEventListener('resize', resizeCanvas)

    // GSAP ScrollTrigger Sequence Scrub
    const gsapContext = gsap.context(() => {
      const scrubObj = { frame: 0 }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: '+=320%', // Smooth 3.2x scroll distance for steady, high-definition pacing
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setProgressVal(Math.round(self.progress * 100))
            if (barRef.current) {
              barRef.current.style.transform = `scaleX(${self.progress})`
            }
          },
        },
      })

      // Frame scrubbing animation across 0 to 100% of scroll
      tl.to(scrubObj, {
        frame: TOTAL_FRAMES - 1,
        ease: 'none',
        onUpdate: () => {
          const targetIndex = Math.min(
            TOTAL_FRAMES - 1,
            Math.max(0, Math.round(scrubObj.frame))
          )
          currentFrameRef.current = targetIndex
          drawFrame(targetIndex)
        },
      }, 0)

      // Bottom scroll cue fades away as user nears completion
      tl.to(
        bottomCueRef.current,
        { opacity: 0, duration: 0.15 },
        0.68
      )

      // Entire section dark overlay smoothly fades in at completion (clean full-screen wash, no card)
      tl.fromTo(
        overlayRef.current,
        { opacity: 0 },
        { opacity: 0.92, ease: 'power2.inOut', duration: 0.24 },
        0.72
      )

      // Completion text fades and rises gracefully across the darkened section
      tl.fromTo(
        completedTextRef.current,
        { opacity: 0, y: 32, pointerEvents: 'none' },
        { opacity: 1, y: 0, pointerEvents: 'auto', ease: 'power2.out', duration: 0.22 },
        0.76
      )
    }, container)

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      gsapContext.revert()
    }
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative bg-[#CBD5E1] text-slate-900 overflow-hidden w-full"
    >
      {/* Pinned Viewport Container */}
      <div className="relative h-screen w-full flex flex-col justify-between overflow-hidden">
        {/* Full 1080p Canvas Frame Display — Zero filter, 100% natural resolution */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <canvas
            ref={canvasRef}
            className="w-full h-full object-cover block will-change-transform"
            style={{ width: '100%', height: '100%' }}
          />
        </div>

        {/* Full-Section Slate Grey Overlay (Smoothly washes the entire section at completion) */}
        <div
          ref={overlayRef}
          className="absolute inset-0 z-[5] bg-[#CBD5E1]/96 backdrop-blur-md opacity-0 pointer-events-none transition-opacity"
        />

        {/* Top Minimal Status Header */}
        <div className="relative z-10 max-w-[1280px] mx-auto px-6 pt-8 w-full flex items-center justify-between">
          <div className="flex items-center gap-2.5 bg-white/90 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-slate-300/90 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-electric animate-pulse" />
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-800 font-mono">
              Enterprise IT & Software Engineering
            </span>
          </div>

          <div className="flex items-center gap-3 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full border border-slate-300/90 shadow-sm">
            <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-wider text-slate-600">
              Scroll progress
            </span>
            <div className="w-24 h-[4px] bg-slate-300 rounded-full overflow-hidden">
              <div
                ref={barRef}
                className="h-full w-full bg-electric origin-left transition-transform duration-75"
                style={{ transform: 'scaleX(0)' }}
              />
            </div>
            <span className="font-mono text-[11px] font-bold text-slate-900 min-w-[28px] text-right">
              {progressVal}%
            </span>
          </div>
        </div>

        {/* Center: Full-Section Completion Text Over Slate Grey Overlay (Zero text during scrub) */}
        <div className="relative z-10 max-w-[1280px] mx-auto px-6 w-full flex-1 flex flex-col justify-center items-center text-center pointer-events-none">
          <div
            ref={completedTextRef}
            className="max-w-[980px] mx-auto w-full px-4 flex flex-col items-center opacity-0 pointer-events-none"
          >
            <span className="inline-block text-[11.5px] font-bold tracking-[0.18em] uppercase text-electric mb-3 font-mono bg-white/90 border border-slate-300/90 px-3.5 py-1 rounded-full shadow-xs">
              Enterprise IT & Software Engineering
            </span>
            <h2 className="font-display font-extrabold text-[clamp(2.1rem,4.2vw,3.5rem)] text-slate-950 tracking-tight leading-[1.08] mb-4">
              Connecting physical hardware to business software.
            </h2>
            <p className="text-slate-700 text-[clamp(15px,1.3vw,17px)] font-normal max-w-[700px] mx-auto leading-relaxed mb-8">
              Turnkey IT operations, bespoke B2B client portals, and modular ERP systems—delivered by the same engineering practice that secures your facilities.
            </p>

            {/* 4 Minimalist Horizon Cards (Elevated Crisp White on Slate Grey) */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 w-full max-w-[880px] mb-8 text-left">
              {[
                ['01', 'Managed IT & NOC', '24/7 SLA Support'],
                ['02', 'Software House', 'B2B Custom Portals'],
                ['03', 'Enterprise ERP', 'Supply & Ledger Sync'],
                ['04', 'Cloud & Database', 'PostgreSQL & Backups'],
              ].map(([num, title, sub]) => (
                <div
                  key={num}
                  className="bg-white/95 backdrop-blur-md border border-slate-300/90 rounded-xl p-4 shadow-[0_4px_16px_-4px_rgba(15,23,42,0.08)] hover:shadow-lg hover:border-blue-400 transition-all group"
                >
                  <span className="font-mono text-[11px] text-electric font-bold block mb-1">{num}</span>
                  <div className="font-display font-bold text-slate-900 text-[14px] leading-snug group-hover:text-electric transition-colors">{title}</div>
                  <div className="text-[12px] text-slate-500 mt-0.5">{sub}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 pointer-events-auto">
              <Link
                to="/it-consultancy"
                className="inline-flex items-center gap-2.5 bg-electric hover:bg-electric-dark text-white font-display font-bold text-[14.5px] px-7 py-3.5 rounded-xl transition-all shadow-[0_8px_20px_-4px_rgba(29,78,216,0.25)] hover:-translate-y-0.5"
              >
                Explore All IT & Software Services
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
                  {I.arrow}
                </svg>
              </Link>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-800 font-display font-semibold text-[14.5px] px-6 py-3.5 rounded-xl border border-slate-300 shadow-sm transition-all hover:-translate-y-0.5"
              >
                Schedule Architecture Consultation
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Minimal Cue */}
        <div
          ref={bottomCueRef}
          className="relative z-10 max-w-[1280px] mx-auto px-6 pb-6 w-full flex items-center justify-between text-[11.5px] font-mono text-slate-700"
        >
          <span className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-full border border-slate-300/90 shadow-sm">
            ESSPL Systems Integration Lab
          </span>
          <span className="flex items-center gap-1.5 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full border border-slate-300/90 shadow-sm">
            <span>Scroll slowly to scrub</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5 animate-bounce text-electric">
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
          </span>
        </div>
      </div>
    </section>
  )
}
