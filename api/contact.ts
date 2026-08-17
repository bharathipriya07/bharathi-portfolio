// Vercel Serverless Function
// /api/contact -> POST /api/contact
//
// The frontend sends the contact form to this API.
// This API forwards the data securely to n8n.
// n8n then handles:
// Webhook -> AI Agent -> OpenRouter -> Gmail -> Google Sheets

import type { VercelRequest, VercelResponse } from '@vercel/node'

// Very small in-memory rate limiter.
// This is a best-effort protection for serverless environments.
const submissions = new Map<string, number[]>()
const WINDOW_MS = 60_000
const MAX_PER_WINDOW = 3

function isRateLimited(ip: string): boolean {
  const now = Date.now()

  const timestamps = (submissions.get(ip) || []).filter(
    (t) => now - t < WINDOW_MS
  )

  timestamps.push(now)
  submissions.set(ip, timestamps)

  return timestamps.length > MAX_PER_WINDOW
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({
      error: 'Method not allowed',
    })
  }

  // Get visitor IP
  const ip =
    (req.headers['x-forwarded-for'] as string)
      ?.split(',')[0]
      ?.trim() ||
    req.socket?.remoteAddress ||
    'unknown'

  // Rate limiting
  if (isRateLimited(ip)) {
    return res.status(429).json({
      error: 'Too many requests. Please try again in a minute.',
    })
  }

  // Get form data
  const {
    name,
    email,
    subject,
    message,
    company,
  } = req.body || {}

  // Honeypot protection
  // If a bot fills this hidden field, silently accept the request
  // without sending it to n8n.
  if (typeof company === 'string' && company.trim() !== '') {
    return res.status(200).json({
      ok: true,
    })
  }

  // Validate required fields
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
    return res.status(400).json({
      error: 'Please fill in all fields.',
    })
  }

  // Validate email
  if (!EMAIL_RE.test(email.trim())) {
    return res.status(400).json({
      error: 'Please provide a valid email address.',
    })
  }

  // Limit message length
  if (message.trim().length > 5000) {
    return res.status(400).json({
      error: 'Message is too long.',
    })
  }

  // Get n8n webhook URL from Vercel environment variables
  const webhookUrl = process.env.N8N_WEBHOOK_URL

  if (!webhookUrl) {
    console.error('N8N_WEBHOOK_URL is not configured on the server.')

    return res.status(500).json({
      error: 'Email automation is not configured.',
    })
  }

  try {
    // Send contact form data to n8n
    const response = await fetch(webhookUrl, {
      method: 'POST',

      headers: {
        'Content-Type': 'application/json',
      },

      body: JSON.stringify({
        name: name.trim(),
        email: email.trim(),
        subject: subject.trim(),
        message: message.trim(),
      }),
    })

    // Check n8n response
    if (!response.ok) {
      const errText = await response.text().catch(() => '')

      console.error(
        'n8n webhook error:',
        response.status,
        errText
      )

      return res.status(502).json({
        error:
          'Failed to process your message. Please try again shortly.',
      })
    }

    // Success
    return res.status(200).json({
      ok: true,
      message: 'Message sent successfully.',
    })
  } catch (err) {
    console.error(
      'n8n contact automation failed:',
      err
    )

    return res.status(500).json({
      error: 'Something went wrong. Please try again.',
    })
  }
}