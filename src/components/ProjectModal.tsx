import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Check, ExternalLink, Github, X } from 'lucide-react'
import type { Project } from '../data/types'

export function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      prev?.focus()
    }
  }, [onClose])

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        onClick={(e) => e.stopPropagation()}
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-white/10 bg-ink-900 sm:rounded-3xl"
      >
        <div className="relative">
          <img src={project.image ?? '/projects/placeholder.svg'} alt="" className="aspect-video w-full object-cover" />
          <button
            ref={closeRef}
            onClick={onClose}
            aria-label="Close project details"
            className="btn btn-ghost absolute right-3 top-3 !min-h-0 !p-2"
          >
            <X size={18} />
          </button>
        </div>
        <div className="p-6 sm:p-8">
          <h3 className="font-display text-2xl font-bold text-white">{project.title}</h3>
          <p className="mt-3 text-slate-300">{project.description}</p>
          <h4 className="mt-6 text-xs uppercase tracking-widest text-neon-cyan">Key features</h4>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {project.features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm">
                <Check size={16} className="mt-0.5 shrink-0 text-neon-cyan" aria-hidden /> {f}
              </li>
            ))}
          </ul>
          <h4 className="mt-6 text-xs uppercase tracking-widest text-neon-cyan">Technologies</h4>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.technologies.map((t) => (
              <li key={t} className="tag">
                {t}
              </li>
            ))}
          </ul>
          {(project.github || project.liveDemo) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  <Github size={16} /> View on GitHub
                </a>
              )}
              {project.liveDemo && (
                <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  <ExternalLink size={16} /> Live demo
                </a>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}
