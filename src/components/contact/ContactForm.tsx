import { useRef, useState, type FormEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react'
import { validateContact, type ContactFormValues, type ContactFormErrors } from '@/lib/validateContact'

type Status = 'idle' | 'loading' | 'success' | 'error'

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
  company: '',
}

const MIN_SUBMIT_INTERVAL_MS = 20_000

export default function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES)
  const [errors, setErrors] = useState<ContactFormErrors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [statusMessage, setStatusMessage] = useState('')
  const lastSubmitRef = useRef<number>(0)
  const formStartRef = useRef<number>(Date.now())

  function handleChange(field: keyof ContactFormValues, value: string) {
    setValues((v) => ({ ...v, [field]: value }))
    if (errors[field as keyof ContactFormErrors]) {
      setErrors((e) => ({ ...e, [field]: undefined }))
    }
  }

  async function trySecondaryNotification(payload: ContactFormValues) {
    // Optional secondary channel via EmailJS. Only runs if the site is
    // configured with EmailJS env vars — otherwise it's a silent no-op.
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

    if (!serviceId || !templateId || !publicKey) return

    try {
      const emailjs = await import('@emailjs/browser')
      await emailjs.default.send(
        serviceId,
        templateId,
        {
          from_name: payload.name,
          reply_to: payload.email,
          subject: payload.subject,
          message: payload.message,
        },
        { publicKey },
      )
    } catch {
      // Secondary channel failing must never block the primary flow.
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()

    // Honeypot: bots that fill hidden fields are silently dropped.
    if (values.company.trim() !== '') {
      setStatus('success')
      setStatusMessage('Thanks! Your message has been sent.')
      return
    }

    // Basic bot heuristic: a human takes at least a couple seconds to fill this out.
    if (Date.now() - formStartRef.current < 2000) {
      setStatus('error')
      setStatusMessage('Please try submitting again.')
      return
    }

    const now = Date.now()
    if (now - lastSubmitRef.current < MIN_SUBMIT_INTERVAL_MS) {
      setStatus('error')
      setStatusMessage('Please wait a few seconds before sending another message.')
      return
    }

    const validationErrors = validateContact(values)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    setStatus('loading')
    lastSubmitRef.current = now

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      })

      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.error || 'Something went wrong. Please try again.')
      }

      await trySecondaryNotification(values)

      setStatus('success')
      setStatusMessage("Thanks — your message is on its way. I'll reply to you directly.")
      setValues(INITIAL_VALUES)
      formStartRef.current = Date.now()
    } catch (err) {
      setStatus('error')
      setStatusMessage(
        err instanceof Error
          ? err.message
          : 'Something went wrong sending your message. Please try again or email me directly.',
      )
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Honeypot field — hidden from real users, visible to bots */}
      <div className="absolute left-[-9999px]" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input
          id="company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.company}
          onChange={(e) => handleChange('company', e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-medium text-ink">
            Name
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(e) => handleChange('name', e.target.value)}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'name-error' : undefined}
            className="w-full rounded-xl border border-border-glass bg-white/[0.02] px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-ink-faint focus:border-cyan-glow/50"
            placeholder="Your name"
          />
          {errors.name && (
            <p id="name-error" className="mt-1.5 text-xs text-red-400">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium text-ink">
            Email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => handleChange('email', e.target.value)}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className="w-full rounded-xl border border-border-glass bg-white/[0.02] px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-ink-faint focus:border-cyan-glow/50"
            placeholder="you@example.com"
          />
          {errors.email && (
            <p id="email-error" className="mt-1.5 text-xs text-red-400">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="mb-2 block text-sm font-medium text-ink">
          Subject
        </label>
        <input
          id="subject"
          type="text"
          value={values.subject}
          onChange={(e) => handleChange('subject', e.target.value)}
          aria-invalid={!!errors.subject}
          aria-describedby={errors.subject ? 'subject-error' : undefined}
          className="w-full rounded-xl border border-border-glass bg-white/[0.02] px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-ink-faint focus:border-cyan-glow/50"
          placeholder="What's this about?"
        />
        {errors.subject && (
          <p id="subject-error" className="mt-1.5 text-xs text-red-400">
            {errors.subject}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium text-ink">
          Message
        </label>
        <textarea
          id="message"
          rows={5}
          value={values.message}
          onChange={(e) => handleChange('message', e.target.value)}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'message-error' : undefined}
          className="w-full resize-none rounded-xl border border-border-glass bg-white/[0.02] px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-ink-faint focus:border-cyan-glow/50"
          placeholder="Tell me a bit about the role, project, or opportunity."
        />
        {errors.message && (
          <p id="message-error" className="mt-1.5 text-xs text-red-400">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === 'loading'}
        className="btn-primary w-full justify-center sm:w-auto disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === 'loading' ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            Sending…
          </>
        ) : (
          <>
            <Send size={16} />
            Send Message
          </>
        )}
      </button>

      <AnimatePresence mode="wait">
        {(status === 'success' || status === 'error') && (
          <motion.div
            key={status}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            role="status"
            className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm ${
              status === 'success'
                ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                : 'border-red-500/30 bg-red-500/10 text-red-300'
            }`}
          >
            {status === 'success' ? (
              <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
            ) : (
              <AlertCircle size={18} className="mt-0.5 shrink-0" />
            )}
            <span>{statusMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  )
}
