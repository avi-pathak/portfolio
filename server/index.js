import express from 'express'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import nodemailer from 'nodemailer'
import OpenAI from 'openai'
import { SYSTEM_PROMPT } from './persona.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const PORT = process.env.PORT || 80
const DIST = path.resolve(__dirname, 'public')

const app = express()
app.use(express.json({ limit: '32kb' }))

// ---- basic in-memory rate limiting (per IP) ----
const hits = new Map()
function rateLimit(key, max, windowMs) {
  const now = Date.now()
  const rec = hits.get(key) || { count: 0, reset: now + windowMs }
  if (now > rec.reset) {
    rec.count = 0
    rec.reset = now + windowMs
  }
  rec.count++
  hits.set(key, rec)
  return rec.count <= max
}
const ipOf = (req) => req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.ip

// ---- health ----
app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    chat: Boolean(process.env.OPENAI_API_KEY),
    mail: Boolean(process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD),
  })
})

// ---- chat (OpenAI) ----
const openai = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null

app.post('/api/chat', async (req, res) => {
  if (!openai) return res.status(503).json({ error: 'Chat is not configured yet.' })
  if (!rateLimit(`chat:${ipOf(req)}`, 20, 60_000))
    return res.status(429).json({ error: 'Too many messages — give it a minute.' })

  const messages = Array.isArray(req.body?.messages) ? req.body.messages : []
  const clean = messages
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .slice(-10)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 2000) }))

  if (!clean.length) return res.status(400).json({ error: 'No message provided.' })

  try {
    const completion = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
      temperature: 0.5,
      max_tokens: 400,
      messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...clean],
    })
    const reply = completion.choices[0]?.message?.content?.trim() || '…'
    res.json({ reply })
  } catch (err) {
    const detail = err?.error?.message || err?.message || String(err)
    const code = err?.status || err?.code || 'unknown'
    console.error('chat error:', code, detail)
    res.status(502).json({
      error: 'The assistant is unavailable right now.',
      code,
      detail: process.env.CHAT_DEBUG === '1' ? detail : undefined,
    })
  }
})

// ---- contact (Gmail via nodemailer) ----
let transporter = null
if (process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD) {
  transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_APP_PASSWORD },
  })
}

app.post('/api/contact', async (req, res) => {
  if (!transporter) return res.status(503).json({ error: 'Contact is not configured yet.' })
  if (!rateLimit(`contact:${ipOf(req)}`, 5, 10 * 60_000))
    return res.status(429).json({ error: 'Too many messages — try again later.' })

  const name = String(req.body?.name || '').trim().slice(0, 120)
  const email = String(req.body?.email || '').trim().slice(0, 160)
  const message = String(req.body?.message || '').trim().slice(0, 4000)

  if (!name || !email || !message) return res.status(400).json({ error: 'All fields are required.' })
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: 'Invalid email.' })

  const to = process.env.CONTACT_TO || process.env.GMAIL_USER
  try {
    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.GMAIL_USER}>`,
      to,
      replyTo: `${name} <${email}>`,
      subject: `Portfolio message from ${name}`,
      text: `From: ${name} <${email}>\n\n${message}`,
      html: `<p><strong>From:</strong> ${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;</p><p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
    })
    res.json({ ok: true })
  } catch (err) {
    console.error('contact error:', err?.message || err)
    res.status(502).json({ error: 'Could not send your message. Try emailing directly.' })
  }
})

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
}

// ---- static SPA ----
app.use(express.static(DIST, { maxAge: '1y', index: false }))
app.get('*', (_req, res) => {
  res.sendFile(path.join(DIST, 'index.html'))
})

app.listen(PORT, () => {
  console.log(`avinash-portfolio server listening on :${PORT}`)
})
