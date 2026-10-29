import { useState, useEffect } from 'react'
import { Bot, MessageSquare, X, Send } from 'lucide-react'

export default function ESSTrackChatbot() {
  const [open, setOpen] = useState(false)
  const [faqs, setFaqs] = useState([])
  const [messages, setMessages] = useState([
    {
      from: 'bot',
      text: 'Welcome to ESS-TRACK. How can I assist you with vehicle telematics or package pricing today?'
    }
  ])
  const [input, setInput] = useState('')

  useEffect(() => {
    fetch('/api/v1/esstrack/faqs')
      .then(r => r.json())
      .then(d => {
        if (d.faqs) setFaqs(d.faqs)
      })
      .catch(() => {})
  }, [])

  const handleSend = (textToSend = input) => {
    const q = textToSend.trim()
    if (!q) return

    const newMsgs = [...messages, { from: 'user', text: q }]
    setMessages(newMsgs)
    setInput('')

    const lower = q.toLowerCase()
    const match = faqs.find(f => {
      if (f.keywords) {
        const kws = f.keywords.split(',').map(k => k.trim().toLowerCase())
        if (kws.some(k => lower.includes(k))) return true
      }
      return f.question.toLowerCase().includes(lower)
    })

    setTimeout(() => {
      if (match) {
        setMessages(prev => [...prev, { from: 'bot', text: match.answer }])
      } else {
        setMessages(prev => [
          ...prev,
          {
            from: 'bot',
            text: "Our 24/7 Control Room engineers are available directly at 021-34330887 or via WhatsApp at +92 334 2011104."
          }
        ])
      }
    }, 350)
  }

  const quickPrompts = [
    'What packages do you offer?',
    'What is the price of Gold package?',
    'Can I remotely shut down vehicle?',
    'Is ESS-Track PTA licensed?'
  ]

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-40 w-13 h-13 rounded-full bg-electric hover:bg-electric-dark text-white shadow-lg flex items-center justify-center transition-all duration-200 hover:scale-105"
        title="ESS-Track Assistant"
      >
        {open ? <X size={20} /> : <MessageSquare size={20} />}
      </button>

      {open && (
        <div className="fixed bottom-22 right-6 z-40 w-80 sm:w-90 bg-white rounded-[18px] shadow-2xl border border-line overflow-hidden flex flex-col h-[460px] text-[13px]">
          {/* Header */}
          <div className="bg-white border-b border-line p-4 flex items-center justify-between">
            <div>
              <h4 className="font-display font-bold text-ink text-[14px]">ESS-Track Support</h4>
              <span className="text-[11px] text-mute flex items-center gap-1 font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> 24/7 Live Assistance
              </span>
            </div>
            <button onClick={() => setOpen(false)} className="text-mute hover:text-ink">
              <X size={16} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-paper">
            {messages.map((m, idx) => (
              <div key={idx} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] p-3 rounded-[12px] leading-relaxed text-[12.5px] ${
                    m.from === 'user'
                      ? 'bg-electric text-white'
                      : 'bg-white text-ink2 border border-line shadow-xs'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Prompts */}
          <div className="p-2 border-t border-line bg-white flex gap-1.5 overflow-x-auto no-scrollbar">
            {quickPrompts.map((p, i) => (
              <button
                key={i}
                onClick={() => handleSend(p)}
                className="px-2.5 py-1 rounded-full bg-paper hover:bg-sky-soft hover:text-electric text-mute text-[11px] font-medium whitespace-nowrap transition-colors border border-line"
              >
                {p}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault()
              handleSend()
            }}
            className="p-3 border-t border-line bg-white flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Ask a question..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 px-3 py-2 rounded-lg border border-line text-[12.5px] focus:outline-none focus:border-electric bg-white"
            />
            <button
              type="submit"
              className="p-2 rounded-lg bg-electric hover:bg-electric-dark text-white shrink-0"
            >
              <Send size={14} />
            </button>
          </form>
        </div>
      )}
    </>
  )
}
