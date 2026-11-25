import { useEffect, useMemo, useState } from 'react'
import PageHero from '../components/PageHero.jsx'
import SectionHead from '../components/SectionHead.jsx'
import Reveal from '../components/Reveal.jsx'
import { I } from '../components/Navbar.jsx'
import { PRODUCTS, FILTERS, CORP, getProductImage } from '../data/site.js'

export default function Products() {
  const [allProducts, setAllProducts] = useState(PRODUCTS)
  const [filter, setFilter] = useState('all')
  const [q, setQ] = useState('')
  const [basket, setBasket] = useState([])
  const [quantities, setQuantities] = useState({})
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [clientInfo, setClientInfo] = useState({ name: '', company: '', phone: '', city: 'Karachi' })
  const [submittedRef, setSubmittedRef] = useState('')
  const [copied, setCopied] = useState(false)
  const [toast, setToast] = useState('')

  useEffect(() => {
    fetch('/api/v1/products')
      .then(res => res.json())
      .then(data => {
        if (data?.products && data.products.length > 0) {
          const formatted = data.products.map(p => ({
            model: p.model,
            name: p.name,
            brand: p.brand,
            cat: p.cat,
            catLabel: p.cat_label || p.cat,
            img: p.image_url || getProductImage(p),
            specs: Array.isArray(p.specs) ? p.specs.map(s => typeof s === 'string' ? s : `${s.label}: ${s.value}`) : [],
            features: [p.model, p.brand],
            inStock: Boolean(p.in_stock),
            isFeatured: Boolean(p.is_featured)
          }))
          setAllProducts(formatted)
        }
      })
      .catch(() => {})
  }, [])

  const list = useMemo(() => allProducts.filter(p =>
    (filter === 'all' || p.cat === filter) &&
    (!q || (p.model + p.name + p.brand + (p.specs || []).join(' ')).toLowerCase().includes(q.toLowerCase()))
  ), [allProducts, filter, q])


  const add = (p) => {
    if (basket.some(b => b.model === p.model)) {
      showToast('Already in your RFQ basket')
      return
    }
    setBasket(b => [...b, p])
    setQuantities(q => ({ ...q, [p.model]: 1 }))
    showToast(`${p.model} added to RFQ basket`)
  }

  const remove = (model) => {
    setBasket(b => b.filter(item => item.model !== model))
    const updated = { ...quantities }
    delete updated[model]
    setQuantities(updated)
  }

  const setQty = (model, delta) => {
    setQuantities(prev => {
      const current = prev[model] || 1
      const next = Math.max(1, Math.min(999, current + delta))
      return { ...prev, [model]: next }
    })
  }

  const showToast = (msg) => {
    setToast(msg)
    clearTimeout(showToast._t)
    showToast._t = setTimeout(() => setToast(''), 2800)
  }

  const getRfqSummaryText = () => {
    const itemsList = basket.map((i, k) => `${k + 1}. ${i.brand} ${i.model} — ${i.name} (Qty: ${quantities[i.model] || 1})`).join('\n')
    return `Assalam-o-Alaikum ESSPL Sales Team,\n\nPlease provide an official quotation for the following hardware equipment:\n\n${itemsList}\n\nClient Details:\n- Name: ${clientInfo.name || 'Not specified'}\n- Company: ${clientInfo.company || 'Not specified'}\n- Contact / WhatsApp: ${clientInfo.phone || 'Not specified'}\n- Location: ${clientInfo.city || 'Karachi'}\n\nPlease include availability, delivery lead time, and warranty terms.`
  }

  const getSubjectText = () => {
    return `ESSPL RFQ — ${basket.length} Item(s): ${basket.map(i => i.model).join(', ')}`
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(getRfqSummaryText()).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    })
  }

  const handleMailto = () => {
    const subject = encodeURIComponent(getSubjectText())
    const body = encodeURIComponent(getRfqSummaryText())
    window.location.href = `mailto:${CORP.emails.info}?subject=${subject}&body=${body}`
  }

  const handleGmail = () => {
    const subject = encodeURIComponent(getSubjectText())
    const body = encodeURIComponent(getRfqSummaryText())
    window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${CORP.emails.info}&su=${subject}&body=${body}`, '_blank')
  }

  const handleWhatsApp = () => {
    const text = encodeURIComponent(`*ESSPL Hardware Quote Request*\n\n${getRfqSummaryText()}`)
    window.open(`https://wa.me/923337498240?text=${text}`, '_blank')
  }

  const handleOnlineSubmit = async (e) => {
    e.preventDefault()
    const refId = `RFQ-${Math.floor(100000 + Math.random() * 900000)}`
    try {
      const itemsPayload = basket.map(b => ({
        model: b.model,
        name: b.name,
        brand: b.brand,
        qty: quantities[b.model] || 1
      }))

      await fetch('/api/v1/rfq', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          client_name: clientInfo.name || 'Anonymous Online Inquiry',
          company: clientInfo.company || '',
          phone: clientInfo.phone || '',
          email: '',
          location: clientInfo.city || 'Karachi',
          items: itemsPayload,
          notes: 'Submitted via Hardware Hub Online Basket'
        })
      })
    } catch (err) {
      // offline fallback
    }
    setSubmittedRef(refId)
  }


  return (
    <>
      <PageHero
        image="./img/soc-wall.jpg"
        crumb="Hardware Catalog"
        title="Hardware catalog & specification hub."
        lede="Genuine Dahua, ZKTeco and screening hardware — specified, installed and maintained by ESSPL engineers."
        badges={['100% Genuine', 'CE Approved', 'Datasheets included']}
      />

      <section className="py-[80px]">
        <div className="max-w-[1280px] mx-auto px-6">
          <Reveal className="bg-white border border-line rounded-2xl shadow-[0_8px_30px_-6px_rgba(15,23,42,0.1)] p-5 md:p-6 mb-10 flex flex-col md:flex-row gap-4 md:items-center">
            <div className="relative flex-1 min-w-[220px]">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-[18px] h-[18px] absolute left-4 top-1/2 -translate-y-1/2 text-mute">
                <circle cx="11" cy="11" r="7" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                value={q}
                onChange={e => setQ(e.target.value)}
                placeholder="Search model or keyword…"
                className="w-full border border-line rounded-xl pl-11 pr-4 py-3 text-[15px] text-ink focus:outline-none focus:border-electric focus:ring-4 focus:ring-electric/10 transition"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {FILTERS.map(f => (
                <button
                  key={f.v}
                  onClick={() => setFilter(f.v)}
                  className={`font-display font-semibold text-[13.5px] px-5 py-2.5 rounded-full border transition-all ${
                    filter === f.v
                      ? 'bg-navy border-navy text-white'
                      : 'bg-white border-line text-ink2 hover:border-electric hover:text-electric'
                  }`}
                >
                  {f.l}
                </button>
              ))}
            </div>
          </Reveal>

          {list.length === 0 && (
            <div className="text-center py-20 text-mute">
              <p className="font-display font-bold text-ink text-[20px] mb-2">No products match</p>
              <p>Try clearing the search or choosing another category.</p>
            </div>
          )}

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {list.map((p, i) => (
              <Reveal key={p.model} delay={Math.min((i % 6) * 0.06, 0.3)} className="h-full">
                <article className="bg-white border border-line rounded-2xl overflow-hidden shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] hover:shadow-[0_18px_50px_-12px_rgba(15,23,42,0.16)] hover:-translate-y-1.5 transition-all duration-300 h-full flex flex-col">
                  {/* Device Product Photo */}
                  <div className="aspect-[16/10] bg-[#F5F7FA] overflow-hidden border-b border-line">
                    <img
                      src={getProductImage(p)}
                      alt={`${p.brand} ${p.model} ${p.name}`}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="p-6 flex flex-col gap-2 flex-1">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-bold tracking-[0.12em] uppercase">
                      <span className="text-electric">{p.catLabel}</span>
                      <span className="text-slate-400">{p.brand}</span>
                    </div>
                    <h3 className="font-display font-bold text-ink text-[17.5px] leading-snug">{p.name}</h3>
                    <div className="text-[12.5px] font-medium text-mute">{p.model}</div>
                    <ul className="space-y-2 mt-2 mb-5">
                      {p.specs.map(s => (
                        <li key={s} className="flex gap-2.5 text-[13.5px] text-mute">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-3.5 h-3.5 text-mint shrink-0 mt-1">{I.check}</svg>{s}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto flex items-center justify-between gap-3 pt-3 border-t border-line">
                      <span className="text-[11.5px] font-bold uppercase tracking-wider text-emerald-700">CE Approved</span>
                      <div className="flex gap-2">
                        <button
                          onClick={() => add(p)}
                          disabled={basket.some(b => b.model === p.model)}
                          className="font-display font-bold text-[13px] px-4 py-2.5 rounded-lg bg-electric text-white hover:bg-electric-dark transition-colors disabled:opacity-50"
                        >
                          {basket.some(b => b.model === p.model) ? 'In Basket ✓' : 'Add to RFQ'}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12 bg-paper border border-line rounded-2xl p-8 flex flex-col md:flex-row md:items-center gap-5 justify-between">
            <div>
              <h3 className="font-display font-bold text-ink text-[19px] mb-1.5">How the RFQ basket works</h3>
              <p className="text-mute text-[14.5px] m-0">Add any combination of cameras, recorders or screening gates, then click "Review & Send RFQ". You can adjust quantities and send via WhatsApp, Gmail, or direct inquiry.</p>
            </div>
            {basket.length > 0 && (
              <div className="flex items-center gap-3 shrink-0">
                <button onClick={() => setBasket([])} className="font-display font-bold text-[14px] px-4 py-2.5 rounded-lg border border-line text-ink2 hover:border-red-400 hover:text-red-500 transition-colors">Clear ({basket.length})</button>
                <button
                  onClick={() => { setIsModalOpen(true); setSubmittedRef('') }}
                  className="font-display font-bold text-[14px] px-5 py-2.5 rounded-lg bg-amber text-white hover:bg-[#E05E00] shadow-[0_4px_16px_rgba(255,107,0,0.3)] transition-colors flex items-center gap-2"
                >
                  Review & Send RFQ ({basket.length})
                </button>
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {/* Floating RFQ basket trigger */}
      <div className={`fixed right-6 bottom-24 z-[65] transition-all duration-300 ${basket.length ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0 pointer-events-none'}`}>
        <button
          onClick={() => { setIsModalOpen(true); setSubmittedRef('') }}
          className="bg-amber hover:bg-[#E05E00] text-white font-display font-bold text-[15px] pl-5 pr-6 py-3.5 rounded-2xl shadow-[0_12px_28px_-6px_rgba(255,107,0,.5)] flex items-center gap-3 transition-transform hover:-translate-y-0.5"
        >
          <span className="bg-white text-amber font-extrabold text-[13px] min-w-[26px] h-[26px] px-1.5 rounded-full flex items-center justify-center">{basket.length}</span>
          Review & Send RFQ
        </button>
      </div>

      {/* Interactive RFQ Specification Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-navy/70 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white border border-line rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto flex flex-col">
            {/* Modal Header */}
            <div className="p-6 border-b border-line flex items-center justify-between sticky top-0 bg-white z-10">
              <div>
                <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-amber bg-amber-soft px-3 py-1 rounded-full mb-1.5">Official RFQ Hub</span>
                <h3 className="font-display font-extrabold text-ink text-[22px]">Request Hardware Quotation</h3>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="w-9 h-9 rounded-full bg-paper hover:bg-slate-200 text-ink2 flex items-center justify-center font-bold text-[18px] transition-colors">✕</button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-6">
              {submittedRef ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-8 h-8">{I.check}</svg>
                  </div>
                  <h4 className="font-display font-extrabold text-ink text-[22px] mb-2">Quotation Request Dispatched!</h4>
                  <p className="text-mute text-[15px] max-w-md mx-auto mb-4">Your quotation request has been logged under reference <strong className="text-ink font-display font-bold tracking-tight">{submittedRef}</strong>. An ESSPL sales engineer will issue the formal stamped invoice within 2 operational hours.</p>
                  <div className="flex justify-center gap-3">
                    <button onClick={() => { setBasket([]); setIsModalOpen(false) }} className="font-display font-bold text-[14px] bg-electric text-white px-6 py-2.5 rounded-lg hover:bg-electric-dark transition-colors">Done</button>
                  </div>
                </div>
              ) : (
                <>
                  {/* Selected Items */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-display font-bold text-ink text-[15px]">Selected Hardware ({basket.length})</span>
                      <button onClick={() => setBasket([])} className="text-red-500 text-[13px] hover:underline">Clear all</button>
                    </div>
                    <div className="space-y-2.5 max-h-[220px] overflow-y-auto pr-1">
                      {basket.map(item => (
                        <div key={item.model} className="flex items-center justify-between p-3.5 bg-paper border border-line rounded-xl">
                          <div className="flex-1 min-w-0 pr-3">
                            <span className="font-display font-bold text-electric text-[14px] tracking-tight">{item.model}</span>
                            <p className="text-ink text-[14px] font-medium truncate">{item.name}</p>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center border border-line rounded-lg bg-white overflow-hidden">
                              <button onClick={() => setQty(item.model, -1)} className="px-2.5 py-1 text-ink2 hover:bg-slate-100 font-bold text-[14px]">−</button>
                              <span className="px-3 py-1 font-display font-bold text-[14px] text-ink min-w-[32px] text-center tracking-tight">{quantities[item.model] || 1}</span>
                              <button onClick={() => setQty(item.model, 1)} className="px-2.5 py-1 text-ink2 hover:bg-slate-100 font-bold text-[14px]">+</button>
                            </div>
                            <button onClick={() => remove(item.model)} className="text-slate-400 hover:text-red-500 font-bold text-[15px] p-1">✕</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Client Information Form */}
                  <div className="border-t border-line pt-5">
                    <span className="font-display font-bold text-ink text-[15px] block mb-3">Your Procurement Details</span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <input
                        placeholder="Full Name *"
                        value={clientInfo.name}
                        onChange={e => setClientInfo(prev => ({ ...prev, name: e.target.value }))}
                        className="border border-line rounded-xl px-3.5 py-2.5 text-[14px] focus:outline-none focus:border-electric"
                      />
                      <input
                        placeholder="Company / Enterprise Name"
                        value={clientInfo.company}
                        onChange={e => setClientInfo(prev => ({ ...prev, company: e.target.value }))}
                        className="border border-line rounded-xl px-3.5 py-2.5 text-[14px] focus:outline-none focus:border-electric"
                      />
                      <input
                        placeholder="Phone / WhatsApp Number *"
                        value={clientInfo.phone}
                        onChange={e => setClientInfo(prev => ({ ...prev, phone: e.target.value }))}
                        className="border border-line rounded-xl px-3.5 py-2.5 text-[14px] focus:outline-none focus:border-electric"
                      />
                      <select
                        value={clientInfo.city}
                        onChange={e => setClientInfo(prev => ({ ...prev, city: e.target.value }))}
                        className="border border-line rounded-xl px-3.5 py-2.5 text-[14px] focus:outline-none focus:border-electric bg-white"
                      >
                        {['Karachi', 'Lahore', 'Islamabad', 'Faisalabad', 'Multan', 'Peshawar', 'Quetta', 'Other'].map(c => <option key={c}>{c}</option>)}
                      </select>
                    </div>
                  </div>

                  {/* Dispatch Channels (Previous Options Back with Green WhatsApp Button!) */}
                  <div className="border-t border-line pt-5 space-y-3">
                    <span className="font-display font-bold text-ink text-[14.5px] block">Choose How to Send:</span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <button
                        onClick={handleWhatsApp}
                        className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white font-display font-bold text-[14px] py-3.5 px-3 rounded-xl transition-all shadow hover:-translate-y-0.5"
                      >
                        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.861.174.086.275.072.376-.044.101-.116.433-.506.549-.68.116-.173.231-.144.39-.086s1.011.477 1.184.564.289.13.332.202c.043.073.043.419-.101.824z" />
                        </svg>
                        Send via WhatsApp
                      </button>

                      <button
                        onClick={handleGmail}
                        className="flex items-center justify-center gap-2 bg-[#EA4335] hover:bg-[#D93025] text-white font-display font-bold text-[14px] py-3.5 px-3 rounded-xl transition-all shadow hover:-translate-y-0.5"
                      >
                        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                          <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                        </svg>
                        Open in Gmail
                      </button>

                      <button
                        onClick={handleMailto}
                        className="flex items-center justify-center gap-2 bg-navy hover:bg-slate-800 text-white font-display font-bold text-[14px] py-3.5 px-3 rounded-xl transition-all shadow hover:-translate-y-0.5"
                      >
                        <svg className="w-5 h-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                          <polyline points="22,6 12,13 2,6" />
                        </svg>
                        Default Mail App
                      </button>
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
                      <button
                        onClick={handleCopy}
                        className="text-slate-600 hover:text-ink font-display font-semibold text-[13.5px] flex items-center gap-1.5"
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                          <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                        </svg>
                        {copied ? 'Copied to Clipboard ✓' : 'Copy Pre-Formatted RFQ Text'}
                      </button>

                      <button
                        onClick={handleOnlineSubmit}
                        className="text-electric hover:text-electric-dark font-display font-bold text-[13.5px] hover:underline"
                      >
                        Or log RFQ directly on-screen with reference ticket →
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      <div className={`fixed bottom-24 md:bottom-8 left-1/2 -translate-x-1/2 z-[80] bg-navy text-white pl-4 pr-6 py-3.5 rounded-xl font-semibold text-[14px] flex items-center gap-2.5 shadow-2xl transition-all duration-300 max-w-[90vw] ${toast ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0 pointer-events-none'}`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-[18px] h-[18px] text-emerald-400 shrink-0">{I.check}</svg>
        {toast}
      </div>
    </>
  )
}
