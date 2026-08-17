import { motion } from 'framer-motion'
import { useInView } from '@/hooks/useInView'

interface SkillBarProps {
  name: string
  level: number
  accent: 'cyan' | 'violet'
  delay?: number
}

export default function SkillBar({ name, level, accent, delay = 0 }: SkillBarProps) {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)

  return (
    <div ref={ref}>
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="text-ink">{name}</span>
        <span className="font-mono text-xs text-ink-faint">{level}%</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/5">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: inView ? `${level}%` : 0 }}
          transition={{ duration: 1, delay, ease: 'easeOut' }}
          className={`h-full rounded-full ${
            accent === 'cyan'
              ? 'bg-gradient-to-r from-cyan-glow/60 to-cyan-glow'
              : 'bg-gradient-to-r from-violet-glow/60 to-violet-glow'
          }`}
        />
      </div>
    </div>
  )
}
