import { githubUsername } from '../data/socialLinks'

export interface Repo {
  id: number
  name: string
  description: string | null
  html_url: string
  language: string | null
  topics?: string[]
  fork: boolean
  updated_at: string
}

/** Fetches real public repositories. Returns [] on any failure (never fake data). */
export async function fetchRepos(signal?: AbortSignal): Promise<Repo[]> {
  const res = await fetch(
    `https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=12`,
    { signal, headers: { Accept: 'application/vnd.github+json' } },
  )
  if (!res.ok) throw new Error(`GitHub API ${res.status}`)
  const data = (await res.json()) as Repo[]
  return data.filter((r) => !r.fork)
}
