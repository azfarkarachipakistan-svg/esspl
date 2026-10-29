import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function CountUp({ to, decimals = 0, duration = 1.8, className = '', prefix = '', suffix = '' }) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    const el = ref.current
    const obj = { v: 0 }
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        v: to, duration, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        onUpdate: () => {
          el.textContent = prefix + obj.v.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix
        },
      })
    })
    return () => ctx.revert()
  }, [to, decimals, duration, prefix, suffix])
  return <span ref={ref} className={className}>{prefix}0{suffix}</span>
}
