import { motion } from 'framer-motion'
import { Database, LineChart, BrainCircuit, Sparkles, ArrowRight } from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'
import Reveal from '@/components/ui/Reveal'

const stages = [
  {
    icon: Database,
    label: 'Data',
    detail: 'Collecting and cleaning raw, messy business and behavioral data.',
  },
  {
    icon: LineChart,
    label: 'Analytics',
    detail: 'Exploratory analysis and BI dashboards that surface real KPIs.',
  },
  {
    icon: BrainCircuit,
    label: 'Machine Learning',
    detail: 'Models that learn patterns and turn signal into prediction.',
  },
  {
    icon: Sparkles,
    label: 'Intelligent Apps',
    detail: 'Generative-AI-powered products people actually interact with.',
  },
]

export default function Pipeline() {
  return (
    <section className="section-container py-24 md:py-28">
      <SectionHeading
        eyebrow="How it connects"
        heading="Data doesn't stop at the dashboard"
        description="Every dashboard I build feeds the same question every model I train asks: what should happen next? This is the pipeline that connects the two sides of my work."
        align="center"
      />

      <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stages.map((stage, i) => (
          <Reveal key={stage.label} delay={i * 0.12} className="relative">
            <div className="glass-card group h-full p-6 transition-transform duration-300 hover:-translate-y-1">
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-glow/10 text-cyan-glow transition-colors group-hover:text-violet-glow">
                <stage.icon size={20} />
              </div>
              <h3 className="font-display text-base font-semibold text-ink">
                {stage.label}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {stage.detail}
              </p>
            </div>

            {i < stages.length - 1 && (
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 + 0.3 }}
                className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 lg:block"
              >
                <ArrowRight size={18} className="text-ink-faint" />
              </motion.div>
            )}
          </Reveal>
        ))}
      </div>
    </section>
  )
}
