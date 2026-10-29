import { useState } from 'react'
import { X, Check, ArrowRight, Shield, CheckCircle2 } from 'lucide-react'

export default function SLABookingModal({ isOpen, onClose, selectedPackage, planType, addons = [] }) {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    customer_name: '',
    phone: '',
    email: '',
    city: 'Karachi',
    cnic: '',
    vehicle_type: 'Car / Sedan',
    vehicle_make: '',
    vehicle_model: '',
    vehicle_year: '',
    vehicle_reg: '',
    chassis_no: '',
    engine_no: '',
    sla_agree: false
  })
  const [otpInput, setOtpInput] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [orderResult, setOrderResult] = useState(null)
  const [error, setError] = useState('')

  if (!isOpen) return null

  const calculateTotal = () => {
    let base = parseInt((selectedPackage?.price || '0').replace(/[^0-9]/g, '')) || 0
    let addonSum = addons.reduce((sum, a) => {
      let p = parseInt((a.price || '0').replace(/[^0-9]/g, '')) || 0
      return sum + p
    }, 0)
    return 'PKR ' + (base + addonSum).toLocaleString()
  }

  const handleNextToSLA = (e) => {
    e.preventDefault()
    if (!formData.customer_name || !formData.phone || !formData.vehicle_reg) {
      setError('Please provide your name, phone number, and vehicle registration / applied-for status.')
      return
    }
    setError('')
    setStep(2)
  }

  const handleNextToOTP = () => {
    if (!formData.sla_agree) {
      setError('You must accept the Terms of Service & Service Level Agreement (SLA).')
      return
    }
    setError('')
    setStep(3)
  }

  const handleFinalSubmit = async (e) => {
    e.preventDefault()
    if (otpInput.trim() !== '7860' && otpInput.trim().length < 4) {
      setError('Please enter the 4-digit verification code (Demo: 7860).')
      return
    }

    setSubmitting(true)
    setError('')

    try {
      const payload = {
        ...formData,
        package_name: selectedPackage?.name || 'Standard / Gold',
        package_price: selectedPackage?.price || 'PKR 18,500',
        plan_type: planType || 'rental',
        addons: addons,
        total_amount: calculateTotal()
      }

      const res = await fetch('/api/v1/esstrack/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Failed to submit order.')

      setOrderResult(data)
      setStep(4)
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  const getWhatsAppDirectLink = () => {
    const text = `*ESS-TRACK SERVICE AGREEMENT & BOOKING*
*Order #:* ${orderResult?.order_number || 'PENDING'}
*Customer:* ${formData.customer_name}
*Phone:* ${formData.phone}
*City:* ${formData.city}
*Vehicle Reg:* ${formData.vehicle_reg} (${formData.vehicle_make} ${formData.vehicle_model} ${formData.vehicle_year})
*Selected Plan:* ${selectedPackage?.name} (${planType?.toUpperCase()})
*Total Payable:* ${calculateTotal()}
*SLA Signed:* Confirmed Online`

    return `https://wa.me/923342011104?text=${encodeURIComponent(text)}`
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-[20px] max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-xl border border-line">
        {/* Header */}
        <div className="p-6 border-b border-line flex items-center justify-between sticky top-0 bg-white z-10">
          <div>
            <div className="text-[12px] font-bold tracking-[0.16em] uppercase text-electric">Service Agreement</div>
            <h2 className="text-[18px] font-display font-extrabold text-ink mt-0.5">
              Book {selectedPackage?.name} ({planType === 'rental' ? 'Rental Plan' : 'With Device'})
            </h2>
          </div>
          <button onClick={onClose} className="p-2 rounded-lg text-mute hover:text-ink hover:bg-paper">
            <X size={18} />
          </button>
        </div>

        {/* Stepper */}
        <div className="bg-paper px-6 py-2.5 border-b border-line flex items-center justify-between text-[12px] font-medium text-mute">
          <span className={step >= 1 ? 'text-electric font-bold' : ''}>1. Particulars</span>
          <span>→</span>
          <span className={step >= 2 ? 'text-electric font-bold' : ''}>2. SLA Terms</span>
          <span>→</span>
          <span className={step >= 3 ? 'text-electric font-bold' : ''}>3. Verify</span>
          <span>→</span>
          <span className={step >= 4 ? 'text-emerald-700 font-bold' : ''}>4. Confirmed</span>
        </div>

        {error && (
          <div className="m-6 mb-0 p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 text-[13px]">
            {error}
          </div>
        )}

        {/* Step 1: Customer & Vehicle Particulars */}
        {step === 1 && (
          <form onSubmit={handleNextToSLA} className="p-6 space-y-6 text-[13.5px] text-ink2">
            <div className="p-4 rounded-[12px] bg-paper border border-line flex items-center justify-between">
              <div>
                <span className="text-[11px] uppercase font-bold text-mute tracking-wider block">Selected Package</span>
                <span className="font-display font-bold text-ink text-[16px]">{selectedPackage?.name}</span>
                {addons.length > 0 && (
                  <span className="text-[12px] text-mute block">+ {addons.length} Add-on accessory</span>
                )}
              </div>
              <div className="text-right">
                <span className="text-[20px] font-extrabold text-electric font-mono">{calculateTotal()}</span>
                <span className="text-[11px] text-mute block">{planType === 'rental' ? 'Annual Plan' : 'Hardware Included'}</span>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-display font-bold text-ink text-[14px] uppercase tracking-wider text-slate-500 border-b border-line pb-1">
                Customer Information
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-semibold block mb-1 text-[12.5px] text-ink">Full Legal Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Tariq Mehmood"
                    value={formData.customer_name}
                    onChange={(e) => setFormData({ ...formData, customer_name: e.target.value })}
                    className="w-full p-2.5 rounded-lg border border-line text-[13px] bg-white focus:outline-none focus:border-electric"
                  />
                </div>
                <div>
                  <label className="font-semibold block mb-1 text-[12.5px] text-ink">Mobile Phone (WhatsApp) *</label>
                  <input
                    type="tel"
                    required
                    placeholder="0300-1234567"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full p-2.5 rounded-lg border border-line text-[13px] bg-white focus:outline-none focus:border-electric font-mono"
                  />
                </div>
                <div>
                  <label className="font-semibold block mb-1 text-[12.5px] text-ink">CNIC Number</label>
                  <input
                    type="text"
                    placeholder="42101-1234567-1"
                    value={formData.cnic}
                    onChange={(e) => setFormData({ ...formData, cnic: e.target.value })}
                    className="w-full p-2.5 rounded-lg border border-line text-[13px] bg-white focus:outline-none focus:border-electric font-mono"
                  />
                </div>
                <div>
                  <label className="font-semibold block mb-1 text-[12.5px] text-ink">Installation City *</label>
                  <select
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full p-2.5 rounded-lg border border-line text-[13px] bg-white focus:outline-none focus:border-electric"
                  >
                    <option value="Karachi">Karachi</option>
                    <option value="Lahore">Lahore</option>
                    <option value="Islamabad / Rawalpindi">Islamabad / Rawalpindi</option>
                    <option value="Faisalabad">Faisalabad</option>
                    <option value="Multan">Multan</option>
                    <option value="Peshawar">Peshawar</option>
                    <option value="Other Nationwide">Other Nationwide</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <h3 className="font-display font-bold text-ink text-[14px] uppercase tracking-wider text-slate-500 border-b border-line pb-1">
                Vehicle Details
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="font-semibold block mb-1 text-[12.5px] text-ink">Registration # (or "Applied For") *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. BEX-482 or Applied For"
                    value={formData.vehicle_reg}
                    onChange={(e) => setFormData({ ...formData, vehicle_reg: e.target.value })}
                    className="w-full p-2.5 rounded-lg border border-line text-[13px] font-mono font-bold text-ink focus:outline-none focus:border-electric"
                  />
                </div>
                <div>
                  <label className="font-semibold block mb-1 text-[12.5px] text-ink">Category</label>
                  <select
                    value={formData.vehicle_type}
                    onChange={(e) => setFormData({ ...formData, vehicle_type: e.target.value })}
                    className="w-full p-2.5 rounded-lg border border-line text-[13px] bg-white"
                  >
                    <option value="Car / Sedan">Car / Sedan</option>
                    <option value="SUV / 4x4">SUV / 4x4</option>
                    <option value="Commercial Pickup">Commercial Pickup</option>
                    <option value="Prime Mover / Truck">Prime Mover / Truck</option>
                    <option value="Motorcycle">Motorcycle</option>
                  </select>
                </div>
                <div>
                  <label className="font-semibold block mb-1 text-[12.5px] text-ink">Make</label>
                  <input
                    type="text"
                    placeholder="Toyota, Honda..."
                    value={formData.vehicle_make}
                    onChange={(e) => setFormData({ ...formData, vehicle_make: e.target.value })}
                    className="w-full p-2.5 rounded-lg border border-line text-[13px]"
                  />
                </div>
                <div>
                  <label className="font-semibold block mb-1 text-[12.5px] text-ink">Model</label>
                  <input
                    type="text"
                    placeholder="Corolla, Civic..."
                    value={formData.vehicle_model}
                    onChange={(e) => setFormData({ ...formData, vehicle_model: e.target.value })}
                    className="w-full p-2.5 rounded-lg border border-line text-[13px]"
                  />
                </div>
                <div>
                  <label className="font-semibold block mb-1 text-[12.5px] text-ink">Year</label>
                  <input
                    type="text"
                    placeholder="2024"
                    value={formData.vehicle_year}
                    onChange={(e) => setFormData({ ...formData, vehicle_year: e.target.value })}
                    className="w-full p-2.5 rounded-lg border border-line text-[13px]"
                  />
                </div>
              </div>
            </div>

            <div className="pt-4 flex items-center justify-end gap-3 border-t border-line">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-lg text-mute hover:bg-paper text-[13px] font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-lg bg-electric hover:bg-electric-dark text-white font-display font-bold text-[13.5px] flex items-center gap-2 transition-colors shadow-xs"
              >
                <span>Continue to SLA</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </form>
        )}

        {/* Step 2: Terms of Service */}
        {step === 2 && (
          <div className="p-6 space-y-5 text-[13.5px] text-ink2">
            <div className="p-4 rounded-lg bg-paper border border-line space-y-2">
              <h3 className="font-display font-bold text-ink text-[15px]">Terms of Service & Service Level Agreement</h3>
              <p className="text-[12px] text-mute">ESS-TRACK by ESSPL (Electronic Safety & Security Pvt. Ltd.)</p>
              <div className="h-44 overflow-y-auto p-3 bg-white rounded-lg border border-line space-y-2 text-[12px] text-mute leading-relaxed">
                <p><strong>1. Telematics Service Scope:</strong> ESS-Track provides 24/7 central SOC monitoring, live GPS mapping, ignition sensing, and stolen vehicle recovery assistance.</p>
                <p><strong>2. Remote Engine Cutoff:</strong> In confirmed theft scenarios, the vehicle engine will be immobilized safely in coordination with the authorized owner and local police squads.</p>
                <p><strong>3. Warranty Integrity:</strong> All device harnesses are fitted by trained technicians using OEM non-intrusive connectors to protect vehicle factory warranties.</p>
                <p><strong>4. Compliance:</strong> Operates strictly under PTA vehicle-tracking licence and national telemetry regulations.</p>
              </div>
            </div>

            <label className="flex items-start gap-3 p-3.5 rounded-lg border border-line bg-paper cursor-pointer">
              <input
                type="checkbox"
                checked={formData.sla_agree}
                onChange={(e) => setFormData({ ...formData, sla_agree: e.target.checked })}
                className="mt-0.5 rounded text-electric h-4 w-4"
              />
              <span className="text-[12.5px] text-ink2 leading-relaxed">
                I have reviewed and agree to the <strong>Terms of Service & SLA</strong>. I confirm that all information provided is accurate and authorize ESS-Track to proceed with installation.
              </span>
            </label>

            <div className="pt-3 flex items-center justify-between border-t border-line">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-4 py-2 text-mute hover:text-ink font-semibold text-[13px]"
              >
                Back
              </button>
              <button
                type="button"
                onClick={handleNextToOTP}
                disabled={!formData.sla_agree}
                className="px-6 py-2.5 rounded-lg bg-electric hover:bg-electric-dark disabled:opacity-50 text-white font-display font-bold text-[13.5px] flex items-center gap-2 transition-colors shadow-xs"
              >
                <span>Proceed to Verify</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Verification */}
        {step === 3 && (
          <form onSubmit={handleFinalSubmit} className="p-8 space-y-5 text-center max-w-sm mx-auto">
            <div>
              <h3 className="font-display font-bold text-ink text-[17px]">Security Code Verification</h3>
              <p className="text-[13px] text-mute mt-1">
                Enter the 4-digit code sent to <strong>{formData.phone}</strong>
              </p>
              <span className="inline-block mt-1 text-[11px] font-mono text-electric bg-sky-soft px-2 py-0.5 rounded">
                Demo Verification Code: <strong>7860</strong>
              </span>
            </div>

            <input
              type="text"
              required
              maxLength={6}
              value={otpInput}
              onChange={(e) => setOtpInput(e.target.value)}
              placeholder="7860"
              className="w-40 text-center py-2.5 text-[22px] font-mono font-bold tracking-widest border border-line rounded-lg focus:outline-none focus:border-electric mx-auto"
            />

            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="px-4 py-2 text-mute hover:text-ink font-semibold text-[13px]"
              >
                Back
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="px-6 py-2.5 rounded-lg bg-electric hover:bg-electric-dark text-white font-display font-bold text-[13.5px] transition-colors shadow-xs disabled:opacity-50"
              >
                {submitting ? 'Confirming...' : 'Place Booking'}
              </button>
            </div>
          </form>
        )}

        {/* Step 4: Success */}
        {step === 4 && (
          <div className="p-8 text-center space-y-5">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 size={32} />
            </div>

            <div>
              <div className="text-[12px] font-mono text-mute uppercase tracking-wider">Booking Logged</div>
              <h3 className="text-[20px] font-display font-extrabold text-ink mt-0.5">
                Agreement #{orderResult?.order_number} Confirmed
              </h3>
              <p className="text-[13.5px] text-mute mt-2 max-w-md mx-auto leading-relaxed">
                Thank you, <strong>{formData.customer_name}</strong>. Your tracking request for <strong>{formData.vehicle_reg}</strong> has been registered in the ESSPL central queue.
              </p>
            </div>

            <div className="p-4 rounded-lg bg-paper border border-line max-w-sm mx-auto text-[13px] text-ink2 space-y-1.5 text-left">
              <div className="flex justify-between"><span>Plan:</span> <strong>{selectedPackage?.name}</strong></div>
              <div className="flex justify-between"><span>City:</span> <strong>{formData.city}</strong></div>
              <div className="flex justify-between"><span>Payable:</span> <strong className="text-electric">{calculateTotal()}</strong></div>
            </div>

            <div className="space-y-2 pt-2 max-w-sm mx-auto">
              <a
                href={getWhatsAppDirectLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-display font-bold text-[13.5px] flex items-center justify-center gap-2 transition-colors shadow-sm"
              >
                <span>Dispatch to WhatsApp Support</span>
                <ArrowRight size={14} />
              </a>

              <button
                onClick={onClose}
                className="w-full py-2 px-4 rounded-lg text-mute hover:bg-paper text-[13px] font-semibold"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
