import { Github, Linkedin, Mail } from 'lucide-react'
import { profile, navLinks } from '@/data/portfolio'

export default function Footer() {
  return (
    <footer className="border-t border-border-glass">
      <div className="section-container flex flex-col gap-8 py-12 md:flex-row md:items-start md:justify-between">
        <div>
          <a href="#home" className="font-display text-lg font-semibold text-ink">
            Bharathi<span className="text-cyan-glow">.</span>
          </a>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-muted">
            AI/ML Engineer &amp; Data Analyst turning data into intelligent, decision-ready systems.
          </p>
          <div className="mt-5 flex items-center gap-3">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-glass text-ink-muted transition-colors hover:border-cyan-glow/40 hover:text-cyan-glow"
            >
              <Github size={16} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-glass text-ink-muted transition-colors hover:border-cyan-glow/40 hover:text-cyan-glow"
            >
              <Linkedin size={16} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-glass text-ink-muted transition-colors hover:border-cyan-glow/40 hover:text-cyan-glow"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>

        <nav aria-label="Footer">
          <p className="font-mono text-xs uppercase tracking-widest text-ink-faint">
            Navigate
          </p>
          <ul className="mt-4 grid grid-cols-2 gap-x-8 gap-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-ink-muted transition-colors hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="section-container flex flex-col items-center justify-between gap-2 border-t border-border-glass py-6 text-xs text-ink-faint sm:flex-row">
        <span>&copy; {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
        <span className="font-mono">Built with React, TypeScript &amp; Tailwind CSS</span>
      </div>
    </footer>
  )
}
