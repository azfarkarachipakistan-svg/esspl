import { useState, useEffect } from 'react'
import PageHero from '../components/PageHero.jsx'
import SectionHead from '../components/SectionHead.jsx'
import ESSTrackSubNav from '../components/ESSTrackSubNav.jsx'
import ESSTrackChatbot from '../components/ESSTrackChatbot.jsx'
import { Link } from 'react-router-dom'
import { MapPin, Calendar, ArrowRight } from 'lucide-react'

export default function ESSTrackStories() {
  const [stories, setStories] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/v1/esstrack/stories')
      .then(r => r.json())
      .then(d => {
        if (d.stories) setStories(d.stories)
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="bg-white text-ink2 font-sans selection:bg-electric selection:text-white">
      <PageHero
        video="./videos/fleet-tracker-highway.mp4"
        crumb="Case Studies"
        title="Documented recoveries & fleet operations."
        lede="Real operational narratives of vehicle recoveries and cold-chain asset protection across Pakistan."
        badges={['Verified Operations', 'Police 15 Liaison', 'Cold-Chain Protection']}
      />

      <ESSTrackSubNav />

      <section className="py-[80px] bg-paper">
        <div className="max-w-[1080px] mx-auto px-6">
          <SectionHead
            eyebrow="Case Studies"
            title="Verified telemetry operations from the field."
            lede="Detailed operational chronologies of incidents handled by the 24/7 Karachi SOC."
          />

          {loading ? (
            <div className="p-16 text-center text-mute text-[14px]">Loading case archives...</div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="rounded-[16px] overflow-hidden border border-line shadow-xs">
              <img src="./img/fleet-highway.jpg" alt="Highway recovery" className="w-full h-40 object-cover" />
              <div className="p-4 bg-white">
                <span className="text-[11px] font-mono text-emerald-700 font-bold block">CASE RECOVERED IN 28 MINS</span>
                <strong className="text-[13.5px] text-ink font-display block mt-0.5">Toyota Hilux • PECHS Block 6</strong>
              </div>
            </div>
            <div className="rounded-[16px] overflow-hidden border border-line shadow-xs">
              <img src="./img/genset.jpg" alt="Cold chain safeguard" className="w-full h-40 object-cover" />
              <div className="p-4 bg-white">
                <span className="text-[11px] font-mono text-blue-700 font-bold block">PKR 12M MEDICINE SAFEGUARD</span>
                <strong className="text-[13.5px] text-ink font-display block mt-0.5">Pharma Reefer • Sukkur Corridor</strong>
              </div>
            </div>
            <div className="rounded-[16px] overflow-hidden border border-line shadow-xs">
              <img src="./img/soc-wall.jpg" alt="Indus Highway incident" className="w-full h-40 object-cover" />
              <div className="p-4 bg-white">
                <span className="text-[11px] font-mono text-purple-700 font-bold block">INTER-CITY HIJACK INTERCEPT</span>
                <strong className="text-[13.5px] text-ink font-display block mt-0.5">Logistics Freight • Indus Highway</strong>
              </div>
            </div>
          </div>
              <div className="space-y-8">
              {stories.map((story) => (
                <div
                  key={story.id}
                  className="bg-white rounded-[16px] border border-line overflow-hidden shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-6 p-7 sm:p-8"
                >
                  <div className="lg:col-span-12 space-y-3">
                    <div className="flex items-center gap-3 text-[12px] text-mute">
                      <span className="font-bold text-electric uppercase tracking-wider">{story.category}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1"><MapPin size={13} /> {story.location}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1"><Calendar size={13} /> {story.date_text}</span>
                    </div>

                    <h2 className="font-display font-bold text-ink text-[20px] sm:text-[22px]">
                      {story.title}
                    </h2>

                    <p className="text-[14.5px] text-mute leading-relaxed">
                      {story.content}
                    </p>

                    <div className="pt-4 border-t border-line flex items-center justify-between">
                      <span className="text-[11px] font-mono text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded font-bold uppercase">
                        SOC Verified Resolution
                      </span>
                      <Link
                        to="/ess-track/packages"
                        className="font-display font-bold text-electric hover:underline text-[13.5px] inline-flex items-center gap-1"
                      >
                        <span>Protect Your Asset</span>
                        <ArrowRight size={13} />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            </>
          )}
        </div>
      </section>

      <ESSTrackChatbot />
    </div>
  )
}
