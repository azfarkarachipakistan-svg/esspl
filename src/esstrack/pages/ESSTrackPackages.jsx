import { useState, useEffect } from 'react'
import PageHero from '../components/PageHero.jsx'
import SectionHead from '../components/SectionHead.jsx'
import ESSTrackSubNav from '../components/ESSTrackSubNav.jsx'
import SLABookingModal from '../components/SLABookingModal.jsx'
import ESSTrackChatbot from '../components/ESSTrackChatbot.jsx'
import { Check, ArrowRight, Star } from 'lucide-react'

export default function ESSTrackPackages() {
  const [packages, setPackages] = useState([])
  const [addons, setAddons] = useState([])
  const [loading, setLoading] = useState(true)
  const [planType, setPlanType] = useState('rental')
  const [selectedAddons, setSelectedAddons] = useState([])
  const [modalOpen, setModalOpen] = useState(false)
  const [chosenPkg, setChosenPkg] = useState(null)

  useEffect(() => {
    fetch('/api/v1/esstrack/packages')
      .then(r => r.json())
      .then(d => {
        if (d.packages) setPackages(d.packages)
        if (d.addons) setAddons(d.addons)
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const filtered = packages.filter(p => p.plan_type === planType)

  const toggleAddon = (addon) => {
    if (selectedAddons.some(a => a.id === addon.id)) {
      setSelectedAddons(selectedAddons.filter(a => a.id !== addon.id))
    } else {
      setSelectedAddons([...selectedAddons, addon])
    }
  }

  const handleBook = (pkg) => {
    setChosenPkg(pkg)
    setModalOpen(true)
  }

  return (
    <div className="bg-white text-ink2 font-sans selection:bg-electric selection:text-white">
      <PageHero
        video="./videos/fleet-tracker-highway.mp4"
        crumb="Packages & Pricing"
        title="Transparent telematics plans. No hidden fees."
        lede="Select between zero-CapEx annual rental plans or permanent hardware ownership for individual cars and corporate fleets."
        badges={['Transparent Breakdown', 'PTA Approved', 'OEM Warranty Safe']}
      />

      <ESSTrackSubNav />

      {/* Main Container */}
      <section className="py-[80px] bg-paper">
        <div className="max-w-[1280px] mx-auto px-6">
          {/* Toggle Switch */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-12 gap-4 pb-6 border-b border-line">
            <div>
              <span className="text-[12px] font-bold tracking-[0.16em] uppercase text-electric block mb-1">Pricing Model</span>
              <h2 className="font-display font-extrabold text-ink text-[22px]">
                {planType === 'rental' ? 'Rental Packages (VTU Unit PKR 0)' : 'With Device Packages (Ownership)'}
              </h2>
            </div>

            <div className="inline-flex p-1 rounded-[10px] bg-white border border-line shadow-xs">
              <button
                onClick={() => setPlanType('rental')}
                className={`px-5 py-2 rounded-[8px] font-display font-bold text-[13px] transition-colors ${
                  planType === 'rental'
                    ? 'bg-electric text-white shadow-xs'
                    : 'text-ink2 hover:text-ink'
                }`}
              >
                Rental Plans
              </button>
              <button
                onClick={() => setPlanType('device')}
                className={`px-5 py-2 rounded-[8px] font-display font-bold text-[13px] transition-colors ${
                  planType === 'device'
                    ? 'bg-electric text-white shadow-xs'
                    : 'text-ink2 hover:text-ink'
                }`}
              >
                With Device Plans
              </button>
            </div>
          </div>

          {/* Cards Grid */}
          {loading ? (
            <div className="p-16 text-center text-[14px] text-mute">Loading pricing schedule...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {filtered.map((pkg) => (
                <div
                  key={pkg.id}
                  className={`rounded-[16px] p-7 bg-white border flex flex-col justify-between transition-all shadow-xs hover:shadow-md ${
                    pkg.popular
                      ? 'border-electric ring-1 ring-electric/30'
                      : 'border-line'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-mute">
                        {pkg.badge || (pkg.popular ? 'Recommended' : 'Standard')}
                      </span>
                      {pkg.popular === 1 && (
                        <span className="text-[11px] font-bold text-electric bg-sky-soft px-2 py-0.5 rounded">
                          Popular
                        </span>
                      )}
                    </div>

                    <h3 className="font-display font-bold text-ink text-[18px]">{pkg.name}</h3>

                    <div className="mt-3 flex items-baseline gap-1">
                      <span className="text-[28px] font-extrabold text-ink font-mono">{pkg.price}</span>
                      <span className="text-[12px] text-mute">{pkg.unit || '/Total'}</span>
                    </div>

                    {/* Breakdown */}
                    <div className="mt-5 pt-4 border-t border-line space-y-1.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-mute block">Cost Breakdown</span>
                      {pkg.breakdown?.map(([label, val], idx) => (
                        <div key={idx} className="flex justify-between text-[12px] text-ink2">
                          <span className="text-mute">{label}</span>
                          <span className="font-medium">{val}</span>
                        </div>
                      ))}
                    </div>

                    {/* Features */}
                    <div className="mt-5 pt-4 border-t border-line space-y-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-mute block">Capabilities</span>
                      {pkg.features?.map((f, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-[12.5px] text-ink2 leading-tight">
                          <Check size={14} className="text-electric shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 pt-4 border-t border-line">
                    <button
                      onClick={() => handleBook(pkg)}
                      className={`w-full py-2.5 rounded-[8px] font-display font-bold text-[13px] flex items-center justify-center gap-2 transition-colors shadow-xs ${
                        pkg.popular
                          ? 'bg-electric hover:bg-electric-dark text-white'
                          : 'bg-paper hover:bg-slate-200 text-ink'
                      }`}
                    >
                      <span>Book Online</span>
                      <ArrowRight size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Add-ons */}
      <section className="py-[80px] bg-white border-t border-line">
        <div className="max-w-[1280px] mx-auto px-6">
          <SectionHead
            eyebrow="Hardware Accessories"
            title="Optional sensors & recording hardware."
            lede="Select additional telemetry sensors to accompany your vehicle tracker installation."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {addons.map((addon) => {
              const isSelected = selectedAddons.some(a => a.id === addon.id)
              return (
                <div
                  key={addon.id}
                  onClick={() => toggleAddon(addon)}
                  className={`p-6 rounded-[16px] border cursor-pointer transition-all flex flex-col justify-between ${
                    isSelected
                      ? 'border-electric bg-sky-soft/40 shadow-sm'
                      : 'border-line bg-paper hover:bg-slate-100/60'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-display font-bold text-ink text-[16px]">{addon.name}</h3>
                      <span className="font-mono font-bold text-[13px] text-electric bg-white px-2 py-0.5 rounded border border-line">
                        {addon.price}
                      </span>
                    </div>
                    <p className="text-[13px] text-mute leading-relaxed">{addon.description}</p>
                  </div>

                  <div className="mt-6 pt-3 border-t border-line flex items-center justify-between text-[12px]">
                    <span className="text-mute">{isSelected ? 'Selected' : 'Click to add'}</span>
                    <div className={`w-5 h-5 rounded flex items-center justify-center ${
                      isSelected ? 'bg-electric text-white' : 'border border-line bg-white'
                    }`}>
                      {isSelected && <Check size={13} />}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <SLABookingModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        selectedPackage={chosenPkg}
        planType={planType}
        addons={selectedAddons}
      />

      <ESSTrackChatbot />
    </div>
  )
}
