import { Github, Star } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { githubUsername, socialLinks } from '../data/socialLinks'
import { fetchRepos, type Repo } from '../utils/github'

export function GitHubSection() {
  const [repos, setRepos] = useState<Repo[] | null>(null)
  const [failed, setFailed] = useState(false)
  const profile = socialLinks.find((s) => s.id === 'github')?.url ?? `https://github.com/${githubUsername}`
const LIMIT = 6 // how many repos to show
  useEffect(() => {
    const ctrl = new AbortController()
    fetchRepos(ctrl.signal)
      .then(setRepos)
      .catch((e) => {
        if (e.name !== 'AbortError') setFailed(true)
      })
    return () => ctrl.abort()
  }, [])

  return (
    <section id="github" className="section">
      <SectionHeading index="07" kicker="GitHub" title="Open Source & Repositories" />
      <Reveal className="mb-8">
        <a href={profile} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
          <Github size={16} /> github.com/{githubUsername}
        </a>
      </Reveal>
      {repos === null && !failed && <p className="text-slate-500">Loading repositories…</p>}
      {failed && (
        <p className="text-slate-400">
          Couldn't load repositories right now. You can browse them directly on{' '}
          <a href={profile} className="text-neon-cyan underline" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          .
        </p>
      )}
      {repos && repos.length === 0 && <p className="text-slate-400">No public repositories to show yet.</p>}
      {repos && repos.length > 0 && (
        
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {repos.slice(0, LIMIT).map((r)=> (
            <a
              key={r.id}
              href={r.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="glass group flex flex-col rounded-2xl p-5 transition hover:-translate-y-1 hover:border-neon-blue/50"
            >
              <h3 className="flex items-center gap-2 font-display font-semibold text-white">
                <Star size={14} className="text-neon-cyan" aria-hidden /> {r.name}
              </h3>
              <p className="mt-2 line-clamp-3 flex-1 text-sm text-slate-400">{r.description ?? 'No description provided.'}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {r.language && <li className="tag">{r.language}</li>}
                {(r.topics ?? []).slice(0, 3).map((t) => (
                  <li key={t} className="tag">
                    {t}
                  </li>
                ))}
              </ul>
            </a>
          ))}
          <div className="mt-8">
  <a href={profile} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
    <Github size={16} /> View all repositories on GitHub
  </a>
</div>
        </div>
      )}
    </section>
  )
}
