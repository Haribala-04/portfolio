export type SocialId = 'github' | 'linkedin' | 'leetcode'

export interface SocialLink {
  id: SocialId
  label: string
  url: string
}

export const socialLinks: SocialLink[] = [
  { id: 'github', label: 'GitHub', url: 'https://github.com/Haribala-04' },
  { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/hari-bala-a0709a264/' },
  { id: 'leetcode', label: 'LeetCode', url: 'https://leetcode.com/u/8m1431Lo2j/' },
]

export const githubUsername = 'Haribala-04'
