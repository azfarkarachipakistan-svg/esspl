import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Full-bleed background video with optional scroll-scrubbed scale
 * and a gradient overlay. Children render above.
 */
export default function VideoBg({ src, poster, className = '', overlay = true, overlayStyle = null, scrubScale = false, children }) {
  const wrapRef = useRef(null)
  const videoRef = useRef(null)
  const [isReady, setIsReady] = useState(false)

  useLayoutEffect(() => {
    if (!scrubScale || !videoRef.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(videoRef.current,
        { scale: 1.18 },
        {
          scale: 1, ease: 'none',
          scrollTrigger: { trigger: wrapRef.current, start: 'top bottom', end: 'bottom top', scrub: true }
        })
    }, wrapRef)
    return () => ctx.revert()
  }, [scrubScale])

  return (
    <div ref={wrapRef} className={`relative overflow-hidden ${className}`}>
      <div className="absolute inset-0">
        {poster && (
          <div
            className="absolute inset-0 bg-cover bg-center pointer-events-none"
            style={{ backgroundImage: `url(${poster})` }}
          />
        )}
        <video
          ref={videoRef}
          className={`w-full h-full object-cover video-grade will-change-transform transition-opacity duration-700 ${isReady ? 'opacity-100' : 'opacity-0'}`}
          src={src}
          poster={poster}
          onPlaying={() => setIsReady(true)}
          onCanPlayThrough={() => setIsReady(true)}
          autoPlay muted loop playsInline preload="auto"
        />
      </div>
      {overlay && (
        <div className="absolute inset-0 pointer-events-none"
          style={overlayStyle || { background: 'linear-gradient(100deg,rgba(11,25,44,.94) 0%,rgba(11,25,44,.72) 46%,rgba(11,25,44,.32) 100%)' }} />
      )}
      <div className="relative z-[2] w-full flex flex-col items-center justify-center">{children}</div>
    </div>
  )
}

