import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import SectionHeading from '@/components/ui/SectionHeading'
import ProjectFilter from './ProjectFilter'
import ProjectCard from './ProjectCard'
import { projects, type ProjectCategory } from '@/data/portfolio'

export default function Projects() {
  const [active, setActive] = useState<ProjectCategory | 'All'>('All')

  const filtered = useMemo(
    () => (active === 'All' ? projects : projects.filter((p) => p.category === active)),
    [active],
  )

  return (
    <section id="projects" className="section-container py-24 md:py-32">
      <SectionHeading
        eyebrow="Featured Work"
        heading="Projects across ML, GenAI and analytics"
        description="A mix of AI-powered applications and business-intelligence dashboards, filterable by discipline."
        align="center"
      />

      <div className="mt-10">
        <ProjectFilter active={active} onChange={setActive} />
      </div>

      <motion.div layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
