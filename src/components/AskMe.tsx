import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { postJSON } from '../lib/api'

type Msg = { role: 'user' | 'assistant'; content: string }

const SUGGESTIONS = [
  'What does he do at Microsoft?',
  'Tell me about apgrid',
  'What is memcore?',
  'How can I contact him?',
]

const GREETING: Msg = {
  role: 'assistant',
  content:
    "Hi! I'm Avinash's assistant 🤖 Ask me about his work at Microsoft, his projects, or how to reach him.",
}

function Typing() {
  return (
    <span className="inline-flex gap-1">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="h-1.5 w-1.5 rounded-full bg-cyan"
          animate={{ opacity: [0.2, 1, 0.2], y: [0, -2, 0] }}
          transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }}
        />
      ))}
    </span>
  )
}

export default function AskMe({ className = '' }: { className?: string }) {
  const [messages, setMessages] = useState<Msg[]>([GREETING])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, busy])

  async function send(text: string) {
    const content = text.trim()
    if (!content || busy) return
    setError('')
    const next = [...messages, { role: 'user' as const, content }]
    setMessages(next)
    setInput('')
    setBusy(true)
    try {
      const { reply } = await postJSON<{ reply: string }>('/api/chat', {
        messages: next.filter((m) => m !== GREETING),
      })
      setMessages((m) => [...m, { role: 'assistant', content: reply }])
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className={`panel flex h-full flex-col overflow-hidden ${className}`}>
      {/* header */}
      <div className="flex items-center gap-3 border-b border-white/8 bg-white/[0.02] px-4 py-3">
        <div className="relative grid h-9 w-9 place-items-center rounded-full bg-cyan/15 text-cyan">
          🤖
          <span className="absolute -bottom-0 -right-0 h-2.5 w-2.5 rounded-full border-2 border-bg bg-green" />
        </div>
        <div className="leading-tight">
          <p className="text-sm font-bold text-slate-100">ask-me.sh</p>
          <p className="text-[11px] text-green">● online · powered by AI</p>
        </div>
        <span className="ml-auto text-[10px] text-dim">~/assistant</span>
      </div>

      {/* messages */}
      <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4 text-sm">
        {messages.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-3.5 py-2 leading-relaxed ${
                m.role === 'user'
                  ? 'rounded-br-sm bg-green/15 text-slate-100'
                  : 'rounded-bl-sm border border-white/8 bg-white/[0.03] text-slate-300'
              }`}
            >
              {m.content}
            </div>
          </motion.div>
        ))}

        <AnimatePresence>
          {busy && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex justify-start"
            >
              <div className="rounded-2xl rounded-bl-sm border border-white/8 bg-white/[0.03] px-4 py-3">
                <Typing />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {error && <p className="text-xs text-magenta">! {error}</p>}
      </div>

      {/* suggestions */}
      {messages.length <= 1 && !busy && (
        <div className="flex flex-wrap gap-1.5 px-4 pb-2">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              onClick={() => send(s)}
              className="rounded-full border border-line px-2.5 py-1 text-[11px] text-slate-400 transition hover:border-cyan hover:text-cyan"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {/* input */}
      <form
        onSubmit={(e) => {
          e.preventDefault()
          send(input)
        }}
        className="flex items-center gap-2 border-t border-white/8 p-3"
      >
        <span className="text-green">$</span>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="ask anything…"
          disabled={busy}
          className="flex-1 bg-transparent text-sm text-slate-100 outline-none placeholder:text-dim"
        />
        <button
          type="submit"
          disabled={busy || !input.trim()}
          className="rounded-lg bg-cyan/15 px-3 py-1.5 text-xs font-semibold text-cyan transition hover:bg-cyan/25 disabled:opacity-40"
        >
          send ↵
        </button>
      </form>
    </div>
  )
}
