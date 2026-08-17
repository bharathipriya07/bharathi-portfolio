import { motion } from 'framer-motion'
import type { ProjectCategory } from '@/data/portfolio'

const CATEGORIES: Array<ProjectCategory | 'All'> = [
  'All',
  'AI/ML',
  'NLP',
  'Generative AI',
  'Data Analytics',
  'Dashboards',
  'Full Stack',
]

interface ProjectFilterProps {
  active: ProjectCategory | 'All'
  onChange: (category: ProjectCategory | 'All') => void
}

export default function ProjectFilter({ active, onChange }: ProjectFilterProps) {
  return (
    <div
      className="flex flex-wrap justify-center gap-2"
      role="tablist"
      aria-label="Filter projects by category"
    >
      {CATEGORIES.map((cat) => (
        <button
          key={cat}
          type="button"
          role="tab"
          aria-selected={active === cat}
          onClick={() => onChange(cat)}
          className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
            active === cat ? 'text-bg' : 'text-ink-muted hover:text-ink'
          }`}
        >
          {active === cat && (
            <motion.span
              layoutId="filter-pill"
              className="absolute inset-0 rounded-full bg-cta-gradient"
              transition={{ type: 'spring', stiffness: 350, damping: 30 }}
            />
          )}
          <span className="relative z-10">{cat}</span>
        </button>
      ))}
    </div>
  )
}
