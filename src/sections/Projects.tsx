import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { projects } from '../data/projects'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { ProjectCard } from '../components/ProjectCard'
import { ProjectModal } from '../components/ProjectModal'

export function Projects() {
  const [openId, setOpenId] = useState<string | null>(null)
  const selected = projects.find((p) => p.id === openId)
  return (
    <section id="projects" className="section">
      <SectionHeading index="04" kicker="Projects" title="Things I've Built" />
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.id} delay={(i % 2) * 0.08} className="h-full">
            <ProjectCard project={p} onOpen={() => setOpenId(p.id)} />
          </Reveal>
        ))}
      </div>
      <AnimatePresence>{selected && <ProjectModal project={selected} onClose={() => setOpenId(null)} />}</AnimatePresence>
    </section>
  )
}
