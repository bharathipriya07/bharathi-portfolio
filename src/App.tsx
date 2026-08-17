import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import AnimatedBackground from '@/components/layout/AnimatedBackground'
import ScrollProgress from '@/components/layout/ScrollProgress'
import CustomCursor from '@/components/layout/CustomCursor'
import Hero from '@/components/hero/Hero'
import About from '@/components/sections/About'
import SkillSection from '@/components/skills/SkillSection'
import Projects from '@/components/projects/Projects'
import ExperienceTimeline from '@/components/experience/ExperienceTimeline'
import Certifications from '@/components/certifications/Certifications'
import Education from '@/components/sections/Education'
import Contact from '@/components/contact/Contact'

export default function App() {
  return (
    <>
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-cyan-glow focus:px-4 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>

      <AnimatedBackground />
      <ScrollProgress />
      <CustomCursor />
      <Navbar />

      <main>
        <Hero />
        <About />
        <SkillSection />
        <Projects />
        <ExperienceTimeline />
        <Certifications />
        <Education />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
