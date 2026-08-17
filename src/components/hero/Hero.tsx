import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Download, Mail, ChevronDown } from 'lucide-react'
import NeuralCanvas from './NeuralCanvas'
import { profile } from '@/data/portfolio'

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-24">
      <div className="absolute inset-0 -z-[1]">
        <NeuralCanvas className="h-full w-full opacity-70" />
      </div>

      <div className="section-container grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-8 lg:space-y-10">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-sm uppercase tracking-[0.35em] text-ink-faint"
          >
            Hello, I&apos;m
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl font-semibold leading-tight tracking-tight text-ink sm:text-6xl lg:text-7xl"
          >
            {profile.name}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="max-w-2xl space-y-5"
          >
            <p className="text-lg leading-relaxed text-ink-muted sm:text-xl">
              {profile.summary}
            </p>
            {profile.careerSummary && (
              <p className="text-base font-medium leading-relaxed text-ink">
                {profile.careerSummary}
              </p>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
            <a href="#contact" className="btn-primary">
              Hire Me
            </a>
            <a href="#projects" className="btn-secondary">
              View Projects
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.35em] text-ink-faint"
          >
            <span>Available for Internship</span>
            <span className="h-1 w-1 rounded-full bg-ink-faint" />
            <span>AI/ML Engineer</span>
            <span className="h-1 w-1 rounded-full bg-ink-faint" />
            <span>Data Analyst</span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="relative mx-auto lg:ml-auto lg:mr-0 lg:translate-x-6 flex max-w-[30rem] items-center justify-center"
        >
          <div className="absolute inset-0 rounded-full bg-white/5 blur-3xl" />
          <div className="relative flex h-[28rem] w-[28rem] items-center justify-center rounded-full border border-white/10 bg-bg/80 p-8 shadow-[0_40px_120px_rgba(0,0,0,0.35)] backdrop-blur-xl">
            <div className="absolute inset-0 rounded-full border border-cyan-glow/20" />
            <div className="absolute inset-10 rounded-full bg-gradient-to-br from-cyan-500/10 via-transparent to-violet-500/10" />
            <div className="relative flex h-full w-full items-center justify-center">
              <div className="relative h-72 w-72 overflow-hidden rounded-full border border-white/10 bg-ink/5 shadow-inner shadow-black/20">
                <HeroPhoto />
                <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-white/10" />
              </div>
            </div>
          </div>

          <div className="absolute right-2 top-6 hidden rounded-3xl border border-white/10 bg-bg/80 p-4 text-left shadow-xl shadow-black/20 md:block">
            <p className="text-[11px] uppercase tracking-[0.35em] text-ink-faint">CGPA</p>
            <p className="mt-2 font-display text-xl font-semibold text-ink">8.7 Grade</p>
          </div>

          <div className="absolute left-2 bottom-6 hidden rounded-3xl border border-white/10 bg-bg/80 p-4 text-left shadow-xl shadow-black/20 md:block">
            <p className="text-[11px] uppercase tracking-[0.35em] text-ink-faint">Graduate</p>
            <p className="mt-2 font-display text-xl font-semibold text-ink">Batch 2027</p>
          </div>

          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-ink/10 px-5 py-3 text-sm font-medium text-ink shadow-xl shadow-black/20">
            Available for Internship
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 text-ink-faint"
        aria-label="Scroll to About section"
      >
        <span className="font-mono text-[10px] uppercase tracking-widest">Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={18} />
        </motion.span>
      </motion.a>
    </section>
  )
}

function HeroPhoto() {
  const photoCandidates = [profile.photo, '/assets/profile.png', '/assets/profile.jpg'].filter(Boolean)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [failed, setFailed] = useState(false)
  const currentPhoto = photoCandidates[currentIndex]

  if (failed || !currentPhoto) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-cyan-500/10 via-violet-500/10 to-slate-900 text-6xl font-semibold text-ink-faint">
        {profile.name
          .split(' ')
          .map((word) => word[0])
          .slice(0, 2)
          .join('')}
      </div>
    )
  }

  return (
    <img
      src={currentPhoto}
      alt={`${profile.name} photo`}
      className="h-full w-full object-cover"
      onError={() => {
        if (currentIndex + 1 < photoCandidates.length) {
          setCurrentIndex(currentIndex + 1)
        } else {
          setFailed(true)
        }
      }}
    />
  )
}
