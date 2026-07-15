import { useState } from 'react'
import { motion } from 'framer-motion'
import { PROFILE } from '../data'
import { pageTransition } from '../components/motion'
import { Window, Prompt } from '../components/Terminal'
import { postJSON } from '../lib/api'

type Status = 'idle' | 'sending' | 'sent' | 'error'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('sending')
    setError('')
    try {
      await postJSON('/api/contact', form)
      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
    } catch (err) {
      setStatus('error')
      setError(err instanceof Error ? err.message : 'Failed to send.')
    }
  }

  return (
    <motion.div {...pageTransition} className="mx-auto max-w-3xl px-6 pt-20 pb-24 sm:pt-28">
      <Prompt path="~/contact" cmd={<span className="text-amber">./send-message.sh</span>} />
      <h1 className="mt-4 text-3xl font-extrabold text-slate-100 sm:text-4xl">
        <span className="text-dim">~/</span>get-in-touch
      </h1>
      <p className="mt-3 max-w-xl text-sm text-slate-400">
        <span className="text-green"># </span>
        {PROFILE.status}. Send a message below — it's delivered straight to my inbox. Or reach me
        directly at{' '}
        <a href={`mailto:${PROFILE.email}`} className="link-underline text-cyan">
          {PROFILE.email}
        </a>
        .
      </p>

      <div className="mt-8">
        <Window title="~/contact — new message" accent="#f472b6">
          {status === 'sent' ? (
            <div className="py-8 text-center">
              <p className="text-2xl text-green glow-green">✓ message sent</p>
              <p className="mt-2 text-sm text-slate-400">
                Thanks — I'll reply to your email soon.
              </p>
              <button
                onClick={() => setStatus('idle')}
                className="mt-5 rounded border border-line px-4 py-2 text-sm text-slate-200 transition hover:border-green hover:text-green"
              >
                ./send-another
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-4 text-sm">
              <label className="block">
                <span className="text-cyan">name</span>
                <span className="text-dim"> = </span>
                <input
                  required
                  value={form.name}
                  onChange={set('name')}
                  placeholder='"Your name"'
                  className="mt-1.5 w-full rounded border border-line bg-black/40 px-3 py-2 text-slate-100 outline-none transition focus:border-cyan"
                />
              </label>
              <label className="block">
                <span className="text-cyan">email</span>
                <span className="text-dim"> = </span>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={set('email')}
                  placeholder='"you@company.com"'
                  className="mt-1.5 w-full rounded border border-line bg-black/40 px-3 py-2 text-slate-100 outline-none transition focus:border-cyan"
                />
              </label>
              <label className="block">
                <span className="text-cyan">message</span>
                <span className="text-dim"> = </span>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={set('message')}
                  placeholder='"""Tell me about the role, project, or idea…"""'
                  className="mt-1.5 w-full resize-none rounded border border-line bg-black/40 px-3 py-2 text-slate-100 outline-none transition focus:border-cyan"
                />
              </label>

              {status === 'error' && <p className="text-magenta">! {error}</p>}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full rounded bg-green/15 px-4 py-2.5 font-semibold text-green transition hover:bg-green/25 disabled:opacity-50"
              >
                {status === 'sending' ? 'sending…' : '$ submit --send'}
              </button>
            </form>
          )}
        </Window>
      </div>

      <div className="mt-8 flex flex-wrap gap-5 text-sm">
        <a href={PROFILE.github} target="_blank" rel="noreferrer" className="link-underline text-slate-400 hover:text-green">
          → github/avi-pathak
        </a>
        <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="link-underline text-slate-400 hover:text-green">
          → linkedin
        </a>
      </div>
    </motion.div>
  )
}
