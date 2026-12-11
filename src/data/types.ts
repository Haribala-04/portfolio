export interface Project {
  id: string
  title: string
  shortDescription: string
  description: string
  technologies: string[]
  features: string[]
  /** Path under /public, e.g. "/projects/traffic.png". Falls back to a placeholder. */
  image?: string
  github?: string
  liveDemo?: string
}
