import { Award } from 'lucide-react'

interface CertificationCardProps {
  title: string
  issuer: string
  year: string
}

export default function CertificationCard({ title, issuer, year }: CertificationCardProps) {
  return (
    <div className="glass-card flex h-full flex-col gap-4 p-6 transition-transform duration-300 hover:-translate-y-1">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-glow/10 text-cyan-glow">
        <Award size={18} />
      </div>
      <div>
        <h3 className="font-display text-base font-semibold leading-snug text-ink">
          {title}
        </h3>
        <p className="mt-1 text-sm text-ink-muted">{issuer}</p>
      </div>
      <span className="mt-auto font-mono text-xs text-ink-faint">{year}</span>
    </div>
  )
}
