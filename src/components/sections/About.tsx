import SectionHeading from '@/components/ui/SectionHeading'
import Reveal from '@/components/ui/Reveal'
import AnimatedCounter from '@/components/ui/AnimatedCounter'
import { about } from '@/data/portfolio'

export default function About() {
  return (
    <section id="about" className="section-container py-24 md:py-32">
      <SectionHeading eyebrow={about.eyebrow} heading={about.heading} />

      <div className="mt-12 grid gap-12 md:grid-cols-[1.3fr_1fr]">
        <div className="space-y-5">
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <p className="leading-relaxed text-ink-muted">{p}</p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <div className="grid grid-cols-2 gap-4">
            {about.stats.map((stat) => (
              <div key={stat.label} className="glass-card p-6">
                <div className="font-display text-3xl font-semibold text-ink">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="mt-2 font-mono text-xs uppercase tracking-widest text-ink-faint">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
