import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Github, ExternalLink, Sparkles, Terminal, Activity } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { Project } from '@/data/portfolio'

const categoryStyles: Record<Project['category'], string> = {
  'AI/ML': 'text-cyan-glow bg-cyan-glow/10',
  'Data Analytics': 'text-violet-glow bg-violet-glow/10',
  'Full Stack': 'text-emerald-300 bg-emerald-400/10',
  'NLP': 'text-fuchsia-400 bg-fuchsia-400/8',
  'Generative AI': 'text-amber-300 bg-amber-400/10',
  'Dashboards': 'text-violet-glow bg-violet-glow/6',
}

const iconMap: Record<Project['category'], LucideIcon> = {
  'AI/ML': Sparkles,
  'Data Analytics': Activity,
  'Full Stack': Terminal,
  'NLP': Sparkles,
  'Generative AI': Sparkles,
  'Dashboards': Activity,
}

export default function ProjectCard({ project }: { project: Project }) {
  const [expanded, setExpanded] = useState(false)
  const CategoryIcon = iconMap[project.category] || Sparkles

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4 }}
      className="glass-card flex h-full flex-col p-6"
    >
      <div className="mb-3 flex items-start justify-between gap-3">
        <span
          className={`inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-wide ${categoryStyles[project.category]}`}
        >
          <CategoryIcon size={14} />
          {project.category}
        </span>
        <div className="flex items-center gap-2">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} GitHub repository`}
              className="text-ink-faint transition-colors hover:text-ink"
            >
              <Github size={16} />
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} live demo`}
              className="text-ink-faint transition-colors hover:text-ink"
            >
              <ExternalLink size={16} />
            </a>
          )}
        </div>
      </div>

      <h3 className="font-display text-lg font-semibold text-ink">{project.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-muted">{project.summary}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.tech.map((t) => (
          <span key={t} className="badge">
            {t}
          </span>
        ))}
      </div>

      <button
        type="button"
        onClick={() => setExpanded((e) => !e)}
        aria-expanded={expanded}
        className="mt-5 flex items-center gap-1.5 text-sm font-medium text-cyan-glow"
      >
        {expanded ? 'Hide details' : 'Key capabilities'}
        <motion.span animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown size={15} />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="mt-3 space-y-2 overflow-hidden"
          >
            {project.highlights.map((h, i) => (
              <li key={i} className="flex gap-2 text-sm leading-relaxed text-ink-muted">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan-glow" />
                {h}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
