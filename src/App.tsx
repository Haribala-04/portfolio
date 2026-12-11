import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Navbar, navItems } from './components/Navbar'
import { Loader } from './components/Loader'
import { CustomCursor } from './components/CustomCursor'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Skills } from './sections/Skills'
import { Projects } from './sections/Projects'
import { Experience } from './sections/Experience'
import { Achievements } from './sections/Achievements'
import { GitHubSection } from './sections/GitHubSection'
import { ResumeSection } from './sections/ResumeSection'
import { Contact } from './sections/Contact'
import { Footer } from './sections/Footer'
import { useActiveSection } from './hooks/useActiveSection'

const sectionIds = [...navItems.map((n) => n.id), 'github', 'resume']

export default function App() {
  const [loading, setLoading] = useState(true)
  const active = useActiveSection(sectionIds)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1400)
    return () => clearTimeout(t)
  }, [])

  return (
    <>
      <AnimatePresence>{loading && <Loader />}</AnimatePresence>
      <CustomCursor />
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-black">
        Skip to content
      </a>
      <Navbar active={active} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
        <GitHubSection />
        <ResumeSection />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
