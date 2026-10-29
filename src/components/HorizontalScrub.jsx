import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Pinned horizontal-scroll gallery. Scroll vertically → panels scrub horizontally.
 * panels: [{ img, tag, title, text }]
 */
export default function HorizontalScrub({ eyebrow, title, panels }) {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const barRef = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current
      const getDist = () => track.scrollWidth - window.innerWidth
      gsap.to(track, {
        x: () => -getDist(),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${getDist()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (barRef.current) barRef.current.style.transform = `scaleX(${self.progress})`
          },
        },
      })
      // subtle parallax inside each panel image
      gsap.utils.toArray('.hscrub-img').forEach((img) => {
        gsap.fromTo(img, { xPercent: -8 }, {
          xPercent: 8, ease: 'none',
          scrollTrigger: { trigger: img.closest('.hscrub-panel'), containerAnimation: undefined, start: 'left right', end: 'right left', scrub: true },
        })
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative bg-navy text-white overflow-hidden">
      <div className="h-screen flex flex-col justify-center pt-20 lg:pt-24 pb-6">
        <div className="max-w-[1280px] mx-auto px-6 w-full mb-6">
          <div className="flex items-center justify-between gap-4 flex-wrap mb-3">
            <span className="inline-flex items-center gap-2.5 text-[12px] font-bold tracking-[0.16em] uppercase text-electric">
              <span className="w-[26px] h-[2px] rounded bg-electric" />{eyebrow}
            </span>
            <span className="inline-flex items-center gap-2 text-slate-400 font-mono text-[12px] tracking-wider uppercase bg-white/[0.05] border border-white/10 px-3 py-1 rounded-full">
              <span>Scroll to scrub</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-3.5 h-3.5 text-electric">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </span>
          </div>
          <h2 className="font-display font-extrabold tracking-[-0.02em] leading-[1.08] text-[clamp(1.8rem,3.2vw,2.7rem)] text-white max-w-[760px]">{title}</h2>
        </div>
        <div ref={trackRef} className="flex gap-6 px-6 w-max will-change-transform items-stretch">
          {panels.map((p, i) => (
            <article key={i} className="hscrub-panel relative w-[78vw] md:w-[50vw] lg:w-[38vw] shrink-0 rounded-2xl overflow-hidden border border-white/10 bg-navy2">
              <div className="overflow-hidden h-[38vh] md:h-[44vh]">
                <img src={p.img} alt={p.title} className="hscrub-img w-[116%] max-w-none h-full object-cover -ml-[8%]" loading="lazy" />
              </div>
              <div className="p-7">
                <span className="font-mono text-[12px] text-amber font-bold tracking-wider">{p.tag}</span>
                <h3 className="font-display font-bold text-[22px] text-white mt-2 mb-2">{p.title}</h3>
                <p className="text-slate-400 text-[14.5px] leading-relaxed">{p.text}</p>
              </div>
              <span className="absolute top-5 right-6 font-display font-extrabold text-[15px] text-white/30">0{i + 1}</span>
            </article>
          ))}
          <div className="w-[10vw] shrink-0" />
        </div>
        <div className="max-w-[1280px] mx-auto px-6 w-full mt-8">
          <div className="h-[2px] bg-white/10 rounded overflow-hidden">
            <div ref={barRef} className="h-full bg-electric origin-left" style={{ transform: 'scaleX(0)' }} />
          </div>
        </div>
      </div>
    </section>
  )
}
