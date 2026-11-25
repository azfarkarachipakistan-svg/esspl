import { useState } from 'react'
import PageHero from '../components/PageHero.jsx'
import SectionHead from '../components/SectionHead.jsx'
import ESSTrackSubNav from '../components/ESSTrackSubNav.jsx'
import ESSTrackChatbot from '../components/ESSTrackChatbot.jsx'
import { Phone, Mail, MapPin, Send, CheckCircle2 } from 'lucide-react'

export default function ESSTrackContact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    vehicle_count: '1 Personal Vehicle',
    service_interest: 'GPS Vehicle Tracker',
    message: ''
  })
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setError('')
    try {
      const res = await fetch('/api/v1/esstrack/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Failed to send inquiry.')
      setSuccess(true)
      setFormData({ name: '', phone: '', email: '', vehicle_count: '1 Personal Vehicle', service_interest: 'GPS Vehicle Tracker', message: '' })
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="esstrack-theme bg-white text-ink2 font-sans selection:bg-electric selection:text-white">
      <PageHero
        video="./videos/fleet-tracker-highway.mp4"
        crumb="Contact Telematics"
        title="Speak with a telematics engineer."
        lede="Contact the ESSPL command room or arrange an on-site corporate fleet consultation."
        badges={['24/7 Emergency Line', 'Karachi PECHS HQ', 'Nationwide Engineers']}
      />

      <ESSTrackSubNav />

      <section className="py-[80px] bg-paper">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Contact Details */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white p-8 rounded-[16px] border border-line shadow-xs space-y-6">
                <div>
                  <span className="text-[12px] font-bold tracking-[0.16em] uppercase text-electric block mb-1">Direct Lines</span>
                  <h3 className="font-display font-extrabold text-ink text-[20px]">Operations & Hotline</h3>
                </div>

                <div className="space-y-5 text-[14px]">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-mute block mb-1">Control Room Phones</span>
                    <a href="tel:02134330887" className="font-display font-bold tracking-tight text-electric text-[16px] hover:underline">021-34330887</a>
                    <span className="text-mute mx-2">/</span>
                    <a href="tel:02134330888" className="font-display font-bold tracking-tight text-electric text-[16px] hover:underline">021-34330888</a>
                  </div>

                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-mute block mb-1">WhatsApp Dispatch</span>
                    <a href="https://wa.me/923342011104" target="_blank" rel="noopener noreferrer" className="font-display font-bold tracking-tight text-emerald-700 text-[15px] hover:underline">
                      +92 334 2011104
                    </a>
                  </div>

                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-mute block mb-1">Email Correspondence</span>
                    <a href="mailto:info@esspl.com.pk" className="text-ink hover:underline">
                      info@esspl.com.pk
                    </a>
                  </div>

                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-mute block mb-1">Headquarters</span>
                    <p className="text-ink2 leading-relaxed">
                      Suite 201, Kawish Crown, Block 6 PECHS, Karachi, Pakistan.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-[16px] bg-white border border-line text-[13px] text-mute space-y-1.5">
                <strong className="text-ink font-display font-bold block text-[14px]">Vehicle Theft Emergency?</strong>
                <p>Call the 24/7 SOC immediately at <strong>021-34330887</strong> for emergency remote vehicle immobilization and police notification.</p>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-7">
              <div className="bg-white p-8 rounded-[16px] border border-line shadow-xs space-y-6">
                <div>
                  <h3 className="font-display font-extrabold text-ink text-[22px]">Schedule a Consultation</h3>
                  <p className="text-[14px] text-mute mt-1">Submit your vehicle fleet details and an engineer will respond within 4 business hours.</p>
                </div>

                {success && (
                  <div className="p-4 rounded-[10px] bg-emerald-50 border border-emerald-200 text-emerald-800 text-[13.5px] flex items-center gap-2">
                    <CheckCircle2 size={16} />
                    <span>Inquiry submitted. Our technical team will contact you shortly.</span>
                  </div>
                )}

                {error && (
                  <div className="p-4 rounded-[10px] bg-rose-50 border border-rose-200 text-rose-800 text-[13.5px]">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4 text-[13px]">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="font-semibold block mb-1 text-ink">Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Asad Ali"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full p-2.5 rounded-lg border border-line bg-white focus:outline-none focus:border-electric"
                      />
                    </div>
                    <div>
                      <label className="font-semibold block mb-1 text-ink">Phone *</label>
                      <input
                        type="tel"
                        required
                        placeholder="0300-1234567"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full p-2.5 rounded-lg border border-line bg-white focus:outline-none focus:border-electric"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="font-semibold block mb-1 text-ink">Email Address</label>
                      <input
                        type="email"
                        placeholder="name@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full p-2.5 rounded-lg border border-line bg-white focus:outline-none focus:border-electric"
                      />
                    </div>
                    <div>
                      <label className="font-semibold block mb-1 text-ink">Vehicles to Track</label>
                      <select
                        value={formData.vehicle_count}
                        onChange={(e) => setFormData({ ...formData, vehicle_count: e.target.value })}
                        className="w-full p-2.5 rounded-lg border border-line bg-white"
                      >
                        <option value="1 Personal Vehicle">1 Personal Vehicle</option>
                        <option value="2-5 Vehicles">2-5 Vehicles (Small Fleet)</option>
                        <option value="6-20 Vehicles">6-20 Vehicles (Medium Fleet)</option>
                        <option value="20+ Vehicles">20+ Vehicles (Enterprise)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="font-semibold block mb-1 text-ink">Message *</label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Vehicle makes, installation cities, special telematics requirements..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full p-2.5 rounded-lg border border-line bg-white focus:outline-none focus:border-electric"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="font-display font-bold px-7 py-3 rounded-[10px] bg-electric hover:bg-electric-dark text-white text-[14px] transition-colors shadow-xs disabled:opacity-50"
                  >
                    {submitting ? 'Submitting...' : 'Send Message'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ESSTrackChatbot />
    </div>
  )
}
