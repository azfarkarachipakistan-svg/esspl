import { useRef, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function ESSTrackVideoScrub() {
  const containerRef = useRef(null)
  const videoRef = useRef(null)
  const barRef = useRef(null)

  useLayoutEffect(() => {
    const video = videoRef.current
    const container = containerRef.current
    if (!video || !container) return

    video.play().catch(() => {})

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: container,
        start: 'top top',
        end: '+=150%',
        pin: true,
        scrub: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          if (barRef.current) {
            barRef.current.style.transform = `scaleX(${self.progress})`
          }
          if (video && video.duration) {
            video.currentTime = self.progress * video.duration
          }
        },
      })
    }, container)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={containerRef} className="relative bg-[#E2E8F0] w-full h-screen overflow-hidden">
      <div className="relative w-full h-full overflow-hidden flex items-center justify-center">
        {/* Full-bleed video fitted 100% to screen */}
        <video
          ref={videoRef}
          src="./videos/media-generation-fleet-tracking.mp4"
          className="w-full h-full object-cover will-change-transform"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            display: 'block'
          }}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
        />

        {/* Full Equal Light Grey Overlay */}
        <div
          className="absolute inset-0 pointer-events-none z-10"
          style={{
            backgroundColor: 'rgba(226, 232, 240, 0.40)',
          }}
        />

        {/* Minimal hairline scroll progress indicator at top edge */}
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-slate-200 z-20 pointer-events-none">
          <div
            ref={barRef}
            className="h-full w-full bg-blue-600 origin-left transition-transform duration-75"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
      </div>
    </section>
  )
}
