// Serverless function (Vercel-style: /api/contact -> POST /api/contact).
// All secrets (RESEND_API_KEY) live only in server environment variables —
// never in client-side code or the built bundle.
//
// If you deploy somewhere other than Vercel, adapt the handler signature
// (req/res) to your platform's serverless/function format; the logic below
// is otherwise platform-agnostic.

import type { VercelRequest, VercelResponse } from '@vercel/node'

const TO_EMAIL = 'bharathipriya768@gmail.com'
const RESEND_ENDPOINT = 'https://api.resend.com/emails'

// Very small in-memory rate limiter. Note: serverless instances are
// ephemeral and may be replaced between invocations, so this is a
// best-effort guard, not a hard limit — pair it with the client-side
// throttle in ContactForm.tsx and/or a platform-level rate limit
// (e.g. Vercel Firewall) for stronger protection in production.
const submissions = new Map<string, number[]>()
const WINDOW_MS = 60_000
const MAX_PER_WINDOW = 3

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const timestamps = (submissions.get(ip) || []).filter((t) => now - t < WINDOW_MS)
  timestamps.push(now)
  submissions.set(ip, timestamps)
  return timestamps.length > MAX_PER_WINDOW
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const ip =
    (req.headers['x-forwarded-for'] as string)?.split(',')[0]?.trim() ||
    req.socket?.remoteAddress ||
    'unknown'

  if (isRateLimited(ip)) {
    return res.status(429).json({ error: 'Too many requests. Please try again in a minute.' })
  }

  const { name, email, subject, message, company } = req.body || {}

  // Honeypot — silently accept but never send.
  if (typeof company === 'string' && company.trim() !== '') {
    return res.status(200).json({ ok: true })
  }

  if (
    typeof name !== 'string' ||
    typeof email !== 'string' ||
    typeof subject !== 'string' ||
    typeof message !== 'string' ||
    !name.trim() ||
    !email.trim() ||
    !subject.trim() ||
    !message.trim()
  ) {
    return res.status(400).json({ error: 'Please fill in all fields.' })
  }

  if (!EMAIL_RE.test(email.trim())) {
    return res.status(400).json({ error: 'Please provide a valid email address.' })
  }

  if (message.trim().length > 5000) {
    return res.status(400).json({ error: 'Message is too long.' })
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error('RESEND_API_KEY is not configured on the server.')
    return res.status(500).json({ error: 'Email service is not configured.' })
  }

  const fromAddress = process.env.CONTACT_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>'

  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [TO_EMAIL],
        reply_to: email.trim(),
        subject: `Portfolio contact: ${subject.trim()}`,
        html: `
          <div style="font-family: sans-serif; font-size: 14px; line-height: 1.6;">
            <p><strong>Name:</strong> ${escapeHtml(name.trim())}</p>
            <p><strong>Email:</strong> ${escapeHtml(email.trim())}</p>
            <p><strong>Subject:</strong> ${escapeHtml(subject.trim())}</p>
            <p><strong>Message:</strong></p>
            <p>${escapeHtml(message.trim()).replace(/\n/g, '<br/>')}</p>
          </div>
        `,
      }),
    })

    if (!response.ok) {
      const errText = await response.text().catch(() => '')
      console.error('Resend API error:', response.status, errText)
      return res.status(502).json({ error: 'Failed to send your message. Please try again shortly.' })
    }

    return res.status(200).json({ ok: true })
  } catch (err) {
    console.error('Contact form send failed:', err)
    return res.status(500).json({ error: 'Something went wrong. Please try again.' })
  }
}
