import { ArrowUpRight, Github, ExternalLink } from 'lucide-react'
import type { Project } from '../data/types'

export function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <article className="glass group flex h-full flex-col overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-1 hover:border-neon-blue/50 hover:shadow-glow">
      <button onClick={onOpen} className="relative block text-left" aria-label={`View details of ${project.title}`}>
        <img
          src={project.image ?? '/projects/placeholder.svg'}
          alt={project.image ? `Screenshot of ${project.title}` : ''}
          loading="lazy"
          width={800}
          height={450}
          className="aspect-video w-full object-cover transition duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute right-3 top-3 rounded-full bg-ink-950/80 p-2 text-neon-cyan opacity-0 transition group-hover:opacity-100">
          <ArrowUpRight size={16} />
        </span>
      </button>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-semibold text-white">{project.title}</h3>
        <p className="mt-2 text-sm text-slate-400">{project.shortDescription}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.technologies.map((t) => (
            <li key={t} className="tag">
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap gap-2 pt-5">
          <button onClick={onOpen} className="btn btn-ghost !px-4 !py-2">
            Details
          </button>
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !px-4 !py-2">
              <Github size={16} /> GitHub
            </a>
          )}
          {project.liveDemo && (
            <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" className="btn btn-primary !px-4 !py-2">
              <ExternalLink size={16} /> Live demo
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
