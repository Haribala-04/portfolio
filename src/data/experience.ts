export interface Experience {
  organization: string
  role: string
  technologies: string[]
  description: string
  /** Fill in when ready, e.g. 'Jan 2025 – Mar 2025'. Hidden while empty. */
  duration?: string
}

export const experiences: Experience[] = [
  {
    organization: 'TAP Academy',
    role: 'Java Full Stack Development Intern',
    technologies: ['Java', 'JavaScript', 'HTML', 'CSS', 'MySQL'],
    description:
      'Internship focused on Java full stack development, building and strengthening practical development skills.',
    duration: '',
  },
  {
    organization: 'Technitto Web Developers',
    role: 'Web Development Intern',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    description: 'Internship focused on web development and building responsive web pages.',
    duration: '',
  },
]
