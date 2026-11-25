import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import VideoBg from './VideoBg.jsx'

/** Inner-page hero: video or image background, breadcrumb, animated title */
export default function PageHero({ video, poster, image, crumb, title, lede, badges = [] }) {
  const ref = useRef(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.ph-el', { y: 44, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: 'power3.out', delay: 0.15 })
    }, ref)
    return () => ctx.revert()
  }, [])

  const bg = video
    ? <VideoBg src={video} poster={poster} className="absolute inset-0" overlay={false}><div /></VideoBg>
    : <div className="absolute inset-0"><img src={image} alt="" className="w-full h-full object-cover" /></div>

  return (
    <header ref={ref} className="relative bg-navy text-white overflow-hidden -mt-[76px]">
      {bg}
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg,rgba(11,25,44,.82) 0%,rgba(11,25,44,.68) 55%,rgba(11,25,44,.9) 100%)' }} />
      {video && <div className="absolute inset-0" style={{ background: 'linear-gradient(100deg,rgba(11,25,44,.55) 0%,transparent 70%)' }} />}
      <div className="relative z-[2] max-w-[1280px] mx-auto px-6 pt-[170px] pb-[70px]">
        <nav className="ph-el flex items-center gap-2.5 text-[13px] font-semibold text-slate-400 mb-6">
          <Link to="/" className="hover:text-white transition-colors">Home</Link>
          <span className="text-slate-600">/</span>
          <span className="text-slate-200">{crumb}</span>
        </nav>
        <h1 className="ph-el font-display font-extrabold tracking-[-0.02em] leading-[1.05] text-[clamp(2.2rem,4.8vw,3.8rem)] text-white max-w-[860px] text-balance">{title}</h1>
        {lede && <p className="ph-el text-slate-300 text-[17px] max-w-[720px] mt-5">{lede}</p>}
        {badges.length > 0 && (
          <div className="ph-el flex items-center gap-x-5 gap-y-2 flex-wrap mt-7 text-[12px] font-semibold uppercase tracking-[0.12em] text-slate-300">
            {badges.map((b, i) => (
              <span key={b} className="inline-flex items-center gap-5">
                {i > 0 && <span className="w-1 h-1 rounded-full bg-slate-500" aria-hidden="true" />}
                <span>{b}</span>
              </span>
            ))}
          </div>
        )}
      </div>
    </header>
  )
}
