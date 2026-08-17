import { Code2, Cpu, Database, Cloud, Wrench, Star } from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'
import Reveal from '@/components/ui/Reveal'
import { skillGroups } from '@/data/portfolio'

const iconMap = {
  Code2: Code2,
  Cpu: Cpu,
  Database: Database,
  Cloud: Cloud,
  Tools: Wrench,
  Star: Star,
}

export default function SkillSection() {
  return (
    <section id="skills" className="section-container py-24 md:py-32">
      <SectionHeading
        eyebrow="Capabilities"
        heading="Domain-focused skills for AI and analytics"
        description="A recruiter-friendly overview of the technologies, tools, and specialties I use to build intelligent systems and business dashboards."
      />

      <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, index) => {
          const Icon = iconMap[group.icon]
          return (
            <Reveal key={group.title} delay={index * 0.05}>
              <div className="glass-card h-full overflow-hidden p-8 transition-transform duration-300 hover:-translate-y-1 hover:border-cyan-glow/30">
                <div className="mb-5 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-cyan-glow/10 text-cyan-glow">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-ink">
                      {group.title}
                    </h3>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className="badge rounded-full bg-white/5 px-3 py-2 text-sm text-ink-faint ring-1 ring-white/10">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
