import { GraduationCap } from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'
import Reveal from '@/components/ui/Reveal'
import { education } from '@/data/portfolio'

export default function Education() {
  return (
    <section id="education" className="section-container py-24 md:py-32">
      <SectionHeading eyebrow="Education" heading="Academic foundation" />

      <div className="mt-12 space-y-5">
        {education.map((item, i) => (
          <Reveal key={item.school} delay={i * 0.1}>
            <div className="glass-card flex flex-col gap-4 p-6 sm:flex-row sm:items-center">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-glow/10 text-violet-glow">
                <GraduationCap size={22} />
              </div>
              <div className="flex-1">
                <h3 className="font-display text-lg font-semibold text-ink">
                  {item.school}
                </h3>
                <p className="mt-1 text-sm text-ink-muted">{item.degree}</p>
              </div>
              <div className="flex shrink-0 flex-col items-start gap-1 sm:items-end">
                <span className="badge">{item.period}</span>
                <span className="font-mono text-xs text-ink-faint">{item.detail}</span>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
