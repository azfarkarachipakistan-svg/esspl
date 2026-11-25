import Reveal, { RevealLines, Line } from './Reveal.jsx'

export default function SectionHead({ eyebrow, title, lede, dark = false, center = true, amber = false }) {
  const eyebrowColor = dark
    ? (amber ? 'text-amber-400' : 'text-[#F6AD55]')
    : (amber ? 'text-amber' : 'text-electric')

  const ledeColor = dark ? 'text-slate-200' : 'text-mute'

  return (
    <div className={`${center ? 'max-w-[780px] mx-auto text-center' : 'max-w-[780px]'} mb-[52px]`}>
      <Reveal>
        <span className={`inline-block text-[12px] font-bold tracking-[0.16em] uppercase mb-4 ${eyebrowColor}`}>
          {eyebrow}
        </span>
      </Reveal>
      <RevealLines className={`font-display font-extrabold tracking-[-0.02em] leading-[1.08] text-[clamp(1.9rem,3.6vw,2.9rem)] ${dark ? 'text-white' : 'text-ink'} text-balance`}>
        {(typeof title === 'string' ? title.split(/\r?\n|\\n/) : [title]).map((l, i) => <Line key={i}>{l}</Line>)}
      </RevealLines>
      {lede && (
        <Reveal delay={0.15}>
          <p className={`text-[17px] mt-5 ${ledeColor} leading-relaxed`}>{lede}</p>
        </Reveal>
      )}
    </div>
  )
}
