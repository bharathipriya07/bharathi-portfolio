import SectionHeading from '@/components/ui/SectionHeading'
import Reveal from '@/components/ui/Reveal'
import CertificationCard from './CertificationCard'
import { certifications } from '@/data/portfolio'

export default function Certifications() {
  return (
    <section id="certifications" className="section-container py-24 md:py-32">
      <SectionHeading eyebrow="Certifications" heading="Continuous, structured learning" />

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {certifications.map((cert, i) => (
          <Reveal key={cert.title} delay={i * 0.08}>
            <CertificationCard {...cert} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
