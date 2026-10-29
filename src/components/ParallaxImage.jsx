import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/** Image with scroll parallax inside an overflow-hidden frame */
export default function ParallaxImage({ src, alt = '', className = '', imgClassName = '', amount = 12 }) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(ref.current.querySelector('img'),
        { yPercent: -amount },
        { yPercent: amount, ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true } })
    }, ref)
    return () => ctx.revert()
  }, [amount])
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <img src={src} alt={alt} loading="lazy" className={`w-full h-[120%] object-cover -mt-[10%] will-change-transform ${imgClassName}`} />
    </div>
  )
}
