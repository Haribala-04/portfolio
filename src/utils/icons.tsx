import { Github, Linkedin, Code2, type LucideProps } from 'lucide-react'
import type { SocialId } from '../data/socialLinks'

const map: Record<SocialId, (p: LucideProps) => JSX.Element> = {
  github: (p) => <Github {...p} />,
  linkedin: (p) => <Linkedin {...p} />,
  leetcode: (p) => <Code2 {...p} />,
}

export function SocialIcon({ id, ...props }: { id: SocialId } & LucideProps) {
  return map[id](props)
}
