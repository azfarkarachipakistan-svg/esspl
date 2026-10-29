import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'

/** Inner-page hero: video or image background, breadcrumb, animated title */
export default function PageHero({ video, image, crumb, title, lede, badges = [] }) {
  const ref = useRef(null)
  const videoRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.ph-el',
        { y: 36, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, stagger: 0.08, ease: 'power3.out', delay: 0.1 }
      )
    }, ref)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    const v = videoRef.current
    if (v) {
      v.muted = true
      v.defaultMuted = true
      const playPromise = v.play()
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Retry on user interaction if browser policy requires it
          const playOnInteract = () => {
            v.play().catch(() => {})
            window.removeEventListener('click', playOnInteract)
            window.removeEventListener('scroll', playOnInteract)
          }
          window.addEventListener('click', playOnInteract, { once: true })
          window.addEventListener('scroll', playOnInteract, { once: true })
        })
      }
    }
  }, [video])

  return (
    <header ref={ref} className="relative bg-[#070F1E] text-white overflow-hidden -mt-[76px] min-h-[440px]">
      {/* Background Media */}
      {video ? (
        <div className="absolute inset-0 overflow-hidden z-0">
          <video
            ref={videoRef}
            src={video}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="w-full h-full object-cover"
          />
        </div>
      ) : (
        <div className="absolute inset-0 z-0">
          <img src={image} alt="" className="w-full h-full object-cover" />
        </div>
      )}

      {/* Cinematic Gradient Scrim: Deep on the left for text contrast, open and visible on the right */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background: 'linear-gradient(90deg, rgba(7,15,30,0.74) 0%, rgba(7,15,30,0.42) 50%, rgba(7,15,30,0.20) 100%)',
        }}
      />
      {/* Subtle top and bottom vignettes */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background: 'linear-gradient(180deg, rgba(7,15,30,0.32) 0%, transparent 45%, rgba(7,15,30,0.62) 100%)',
        }}
      />

      {/* Hero Content */}
      <div className="relative z-[2] max-w-[1280px] mx-auto px-6 pt-[165px] pb-[75px]">
        <nav className="ph-el flex items-center gap-2.5 text-[13px] font-semibold text-slate-300 mb-5">
          <Link to="/" className="hover:text-white transition-colors">Home</Link>
          <span className="text-slate-500">/</span>
          <span className="text-blue-300 font-medium">{crumb}</span>
        </nav>
        <h1 className="ph-el font-display font-extrabold tracking-[-0.02em] leading-[1.08] text-[clamp(2.2rem,4.5vw,3.6rem)] text-white max-w-[860px] text-balance drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)]">
          {title}
        </h1>
        {lede && (
          <p className="ph-el text-slate-200 text-[16.5px] max-w-[700px] mt-4 leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">
            {lede}
          </p>
        )}
        {badges.length > 0 && (
          <div className="ph-el flex gap-2.5 flex-wrap mt-6">
            {badges.map((b) => (
              <span
                key={b}
                className="inline-flex items-center gap-2 bg-white/10 border border-white/20 backdrop-blur-md text-white text-[11.5px] font-bold uppercase tracking-[0.08em] px-3.5 py-1.5 rounded-full"
              >
                {b}
              </span>
            ))}
          </div>
        )}
      </div>
    </header>
  )
}
