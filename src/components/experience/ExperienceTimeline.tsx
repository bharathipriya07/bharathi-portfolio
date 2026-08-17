import { Briefcase } from 'lucide-react'
import { motion } from 'framer-motion'
import SectionHeading from '@/components/ui/SectionHeading'
import Reveal from '@/components/ui/Reveal'
import { experience } from '@/data/portfolio'

export default function ExperienceTimeline() {
  const groups = experience.reduce((acc: Record<string, any[]>, item) => {
    const key = item.category || 'Other'
    if (!acc[key]) acc[key] = []
    acc[key].push(item)
    return acc
  }, {})

  return (
    <section id="experience" className="section-container py-24 md:py-32">
      <SectionHeading eyebrow="Experience" heading="Where I've applied it" />

      <div className="mt-8 space-y-10">
        {Object.entries(groups).map(([group, items]) => (
          <div key={group}>
            <div className="mb-6">
              <div className="font-mono text-sm uppercase tracking-widest text-ink-faint">
                {group}
              </div>
            </div>

            <div className="relative border-l border-border-glass pl-8">
              {items.map((item, i) => (
                <Reveal key={`${item.company}-${i}`} delay={i * 0.08} className="relative mb-10 last:mb-0">
                  <span className="absolute -left-[41px] flex h-8 w-8 items-center justify-center rounded-full border border-cyan-glow/30 bg-bg text-cyan-glow">
                    <Briefcase size={14} />
                  </span>

                  <motion.div whileHover={{ scale: 1.02 }} className="glass-card p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold text-ink">
                        {item.role} &middot; {item.company}
                      </h3>
                      <div className="flex items-center gap-2">
                        {item.current && (
                          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-900/10 px-3 py-1 text-xs font-medium text-emerald-300">
                            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                            CURRENTLY WORKING
                          </span>
                        )}

                        <span className="badge">{item.period}</span>
                      </div>
                    </div>

                    <ul className="mt-4 space-y-2">
                      {item.points.map((p: string, idx: number) => (
                        <li key={idx} className="flex gap-2 text-sm leading-relaxed text-ink-muted">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-violet-glow" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
