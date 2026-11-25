import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function ESSTrackVideoScrub() {
  const containerRef = useRef(null)
  const videoRef = useRef(null)

  useEffect(() => {
    const video = videoRef.current
    const container = containerRef.current
    if (!video || !container) return

    video.muted = true
    video.defaultMuted = true

    const playVideo = () => {
      const p = video.play()
      if (p !== undefined) p.catch(() => {})
    }
    playVideo()

    // Resume playback if suspended or user interacts
    const handleInteract = () => {
      if (video.paused) playVideo()
    }
    const handleVisibility = () => {
      if (!document.hidden && video.paused) playVideo()
    }

    window.addEventListener('click', handleInteract, { once: true })
    window.addEventListener('touchstart', handleInteract, { once: true })
    document.addEventListener('visibilitychange', handleVisibility)

    // Subtle GPU camera scale on scroll - does NOT scrub video currentTime so playback stays 100% fluid
    const ctx = gsap.context(() => {
      gsap.fromTo(
        video,
        { scale: 1.06 },
        {
          scale: 1.0,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.3,
          },
        }
      )
    }, container)

    return () => {
      ctx.revert()
      window.removeEventListener('click', handleInteract)
      window.removeEventListener('touchstart', handleInteract)
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [])

  return (
    <section ref={containerRef} className="relative bg-[#EAE0D2] w-full h-[70vh] md:h-screen min-h-[500px] overflow-hidden">
      <div className="relative w-full h-full overflow-hidden flex items-center justify-center">
        {/* Full-bleed video running smoothly and continuously with GPU hardware acceleration */}
        <video
          ref={videoRef}
          src="./videos/media-generation-fleet-tracking.mp4"
          className="w-full h-full object-cover will-change-transform pointer-events-none"
          style={{
            transform: 'translate3d(0, 0, 0)',
            backfaceVisibility: 'hidden',
          }}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
        />

        {/* Soft Warm Tan Overlay for Visual Balance */}
        <div
          className="absolute inset-0 pointer-events-none z-10"
          style={{
            backgroundColor: 'rgba(234, 224, 210, 0.24)',
          }}
        />
      </div>
    </section>
  )
}
