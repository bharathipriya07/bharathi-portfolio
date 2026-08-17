import { Mail, MapPin, Github, Linkedin } from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'
import Reveal from '@/components/ui/Reveal'
import ContactForm from './ContactForm'
import { profile } from '@/data/portfolio'

export default function Contact() {
  return (
    <section id="contact" className="section-container py-24 md:py-32">
      <SectionHeading
        eyebrow="Contact"
        heading="Let's build something intelligent"
        description="Open to AI/ML Engineer and Data Analyst roles — reach out and I'll get back to you directly."
      />

      <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <div className="glass-card h-full p-8">
            <h3 className="font-display text-lg font-semibold text-ink">
              Get in touch
            </h3>
            <div className="mt-6 space-y-5">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3 text-sm text-ink-muted transition-colors hover:text-cyan-glow"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5">
                  <Mail size={16} />
                </span>
                {profile.email}
              </a>
              <div className="flex items-center gap-3 text-sm text-ink-muted">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5">
                  <MapPin size={16} />
                </span>
                {profile.location}
              </div>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-sm text-ink-muted transition-colors hover:text-cyan-glow"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5">
                  <Github size={16} />
                </span>
                github.com/bharathipriya07
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-sm text-ink-muted transition-colors hover:text-cyan-glow"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5">
                  <Linkedin size={16} />
                </span>
                linkedin.com/in/bharathipriyay
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="glass-card p-8">
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
