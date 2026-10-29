import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/** Fade-up reveal on scroll. Props: delay, y, duration, className, as */
export default function Reveal({ children, delay = 0, y = 36, duration = 0.9, className = '', as: Tag = 'div' }) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(ref.current,
        { y, opacity: 0 },
        {
          y: 0, opacity: 1, duration, delay, ease: 'power3.out',
          scrollTrigger: { trigger: ref.current, start: 'top 88%', once: true },
        })
    }, ref)
    return () => ctx.revert()
  }, [delay, y, duration])
  return <Tag ref={ref} className={className} style={{ opacity: 0 }}>{children}</Tag>
}

/** Split a heading into animated lines (each child line animates with stagger) */
export function RevealLines({ children, className = '', stagger = 0.12 }) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(ref.current.querySelectorAll('.rl-line'),
        { yPercent: 110 },
        { yPercent: 0, duration: 1, stagger, ease: 'power4.out',
          scrollTrigger: { trigger: ref.current, start: 'top 86%', once: true } })
    }, ref)
    return () => ctx.revert()
  }, [stagger])
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}

export function Line({ children, className = '' }) {
  return (
    <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
      <span className={`rl-line block will-change-transform ${className}`}>{children}</span>
    </span>
  )
}
