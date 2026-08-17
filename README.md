# Bharathi Priya Y — Portfolio

A premium, dark, animated personal portfolio built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion — targeting AI/ML Engineer and Data Analyst roles.

**Live sections:** Hero &middot; About &middot; AI/ML + Data Analytics Skills &middot; Data→AI Pipeline &middot; Featured Projects (filterable) &middot; Experience &middot; Certifications &middot; Education &middot; Contact

---

## Tech stack

- **React 18 + TypeScript + Vite** — app shell and build tooling
- **Tailwind CSS** — styling, using a custom design-token theme (see `tailwind.config.js`)
- **Framer Motion** — page-load, scroll-reveal, and micro-interaction animations
- **lucide-react** — icon set
- **Canvas API** (no Three.js) — the neural-network/data-particle hero animation is hand-built on `<canvas>` for reliability and a small bundle; see `src/components/hero/NeuralCanvas.tsx`
- **Vercel serverless function** (`api/contact.ts`) + **Resend** — sends contact-form emails server-side, so no API key is ever exposed in the browser
- **EmailJS** *(optional, secondary channel)* — client-safe by design (its public key is meant to be exposed; access is restricted by domain allow-listing in the EmailJS dashboard, not by key secrecy)

---

## Project structure

```
├── api/
│   └── contact.ts          # Serverless function: validates + sends the contact email
├── public/
│   └── assets/
│       ├── favicon.svg
│       └── Bharathi_Priya_Resume.pdf   # Served by the "Download Resume" buttons
├── src/
│   ├── components/
│   │   ├── layout/          # Navbar, Footer, AnimatedBackground, ScrollProgress, CustomCursor
│   │   ├── hero/             # Hero, NeuralCanvas (signature animation)
│   │   ├── sections/         # About, Pipeline ("AI + Data Analytics"), Education
│   │   ├── skills/           # SkillSection, SkillBar
│   │   ├── projects/         # Projects, ProjectFilter, ProjectCard
│   │   ├── experience/       # ExperienceTimeline
│   │   ├── certifications/   # Certifications, CertificationCard
│   │   ├── contact/          # Contact, ContactForm
│   │   └── ui/                # SectionHeading, Reveal, AnimatedCounter
│   ├── data/portfolio.ts     # ALL résumé content lives here — edit this file to update copy
│   ├── hooks/                 # useInView, useIsTouchDevice
│   └── lib/validateContact.ts
└── index.html                 # SEO/OpenGraph metadata, fonts, favicon
```

**To update any content** (roles, projects, skills, experience, certifications, links), edit `src/data/portfolio.ts` only — no component files contain hardcoded résumé text.

---

## Local development

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy the example file and fill in real values:

```bash
cp .env.example .env
```

| Variable | Required | Where it's used | Notes |
|---|---|---|---|
| `RESEND_API_KEY` | Yes, for the contact form to send mail | `api/contact.ts` (server-only) | Get one free at [resend.com](https://resend.com). Never exposed to the client. |
| `CONTACT_FROM_EMAIL` | No | `api/contact.ts` | Defaults to Resend's shared test sender. Set this once you verify your own domain in Resend. |
| `VITE_EMAILJS_SERVICE_ID` / `VITE_EMAILJS_TEMPLATE_ID` / `VITE_EMAILJS_PUBLIC_KEY` | No | `src/components/contact/ContactForm.tsx` (client) | Optional secondary notification channel. Leave blank to skip it entirely — the primary Resend flow works on its own. |

> Without `RESEND_API_KEY` set, the contact form's primary send path will return a friendly error ("Email service is not configured"). Set it before deploying to production.

### 3. Run the dev server

```bash
npm run dev
```

Vite will print a local URL (default `http://localhost:5173`). Note: the `/api/contact` serverless function only runs under `vercel dev` or once deployed to Vercel — plain `vite dev` will 404 on that route. To test the contact form locally end-to-end, install the Vercel CLI and run:

```bash
npm i -g vercel
vercel dev
```

### 4. Build for production

```bash
npm run build
```

Type-checks (`tsc -b`) then builds with Vite into `dist/`.

### 5. Preview the production build

```bash
npm run preview
```

---

## Deployment (Vercel — recommended)

The project is structured for zero-config Vercel deployment (Vite frontend + `api/` serverless functions).

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the repo in the [Vercel dashboard](https://vercel.com/new).
3. Add the environment variables from the table above under **Project Settings → Environment Variables** (at minimum `RESEND_API_KEY`).
4. Deploy. Vercel auto-detects the Vite framework and the `api/contact.ts` function.

### Deploying elsewhere (Netlify, etc.)

The frontend (`npm run build` → `dist/`) is a static site and will deploy anywhere. The `api/contact.ts` function uses the Vercel serverless function signature (`req`/`res` from `@vercel/node`); on another platform, port its logic into that platform's function format (e.g. a Netlify Function) — the validation, honeypot, rate-limiting, and Resend-call logic underneath is platform-agnostic and can be reused as-is.

---

## Contact form — how it works

1. **Client-side validation** (`src/lib/validateContact.ts`) checks all fields before submitting; errors render inline.
2. **Honeypot field** (`company`) is visually hidden and unreachable by keyboard (`tabIndex={-1}`) — real users never fill it, bots often do. Submissions with it filled are silently accepted and dropped.
3. A **time-on-form check** rejects submissions completed in under 2 seconds (a common bot signature), and a **client-side throttle** blocks repeat submissions within 20 seconds.
4. On submit, the form `POST`s to `/api/contact`, which re-validates server-side, applies a best-effort IP-based rate limit, and sends the email via the **Resend API** using a server-only API key — to `bharathipriya768@gmail.com`, with **Reply-To set to the visitor's email** so you can reply directly.
5. Loading, success, and error states are all shown with accessible (`role="status"`) inline notifications.
6. If EmailJS environment variables are configured, a **secondary notification** is also fired after a successful primary send — this never blocks or breaks the main flow if it fails.

> **On serverless rate limiting:** the in-memory limiter in `api/contact.ts` is best-effort — serverless instances are ephemeral, so it won't catch every abuse pattern alone. For stronger protection in production, pair it with a platform-level control (e.g. Vercel's Attack Challenge Mode / Firewall, or a Resend-side sending limit).

---

## Before you go live — checklist

- [ ] Set `RESEND_API_KEY` (and ideally a verified `CONTACT_FROM_EMAIL`) in your deployment's environment variables
- [ ] Replace `public/assets/Bharathi_Priya_Resume.pdf` with whichever résumé version you want visitors to download (the AI/ML or Data Analyst version)
- [ ] Add a real `public/assets/og-cover.png` (1200×630) social preview image — referenced in `index.html`'s Open Graph tags but not included by default
- [ ] Update `<link rel="canonical">` and the `og:url` in `index.html` to your real deployed domain
- [ ] Test the contact form end-to-end via `vercel dev` or a Vercel preview deployment
- [ ] Run `npm run build` locally once to confirm a clean TypeScript build in your own environment (this project was authored in a sandboxed environment without npm registry access, so run this before your first deploy)

---

## Accessibility & performance notes

- Skip-to-content link, visible focus rings (`:focus-visible`), semantic landmarks (`header`, `main`, `footer`, `nav`), and `aria-*` labels throughout interactive elements
- `prefers-reduced-motion` is respected — the hero canvas animation renders a single static frame instead of animating when the user has reduced motion enabled
- Custom animated cursor is desktop-only and automatically disabled on coarse-pointer (touch) devices
- Images/animations are CSS/canvas-driven rather than large media assets to keep load times low
