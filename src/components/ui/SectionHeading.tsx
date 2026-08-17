import { motion } from 'framer-motion'

interface SectionHeadingProps {
  eyebrow: string
  heading: string
  description?: string
  align?: 'left' | 'center'
}

export default function SectionHeading({
  eyebrow,
  heading,
  description,
  align = 'left',
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={align === 'center' ? 'text-center mx-auto max-w-2xl' : ''}
    >
      <p className="eyebrow mb-3">{eyebrow}</p>
      <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-ink">
        {heading}
      </h2>
      {description && (
        <p className="mt-4 text-ink-muted leading-relaxed">{description}</p>
      )}
    </motion.div>
  )
}
