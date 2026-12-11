export type SkillStatus = 'familiar' | 'learning'

export interface Skill {
  name: string
  status: SkillStatus
}

export interface SkillCategory {
  title: string
  skills: Skill[]
}

/**
 * "familiar"  = technologies I have worked with.
 * "learning"  = technologies I am currently learning.
 * No percentages by design.
 */
export const skillCategories: SkillCategory[] = [
  {
    title: 'Programming Languages',
    skills: [
      { name: 'Java', status: 'familiar' },
      { name: 'JavaScript', status: 'familiar' },
      { name: 'Python', status: 'familiar' },
    ],
  },
  {
    title: 'Frontend Development',
    skills: [
      { name: 'HTML5', status: 'familiar' },
      { name: 'CSS3', status: 'familiar' },
      { name: 'React.js', status: 'learning' },
    ],
  },
  {
    title: 'Backend Development',
    skills: [
      { name: 'Core Java', status: 'familiar' },
      { name: 'JDBC', status: 'learning' },
      { name: 'Spring Boot', status: 'learning' },
      { name: 'Hibernate', status: 'learning' },
      { name: 'REST APIs', status: 'learning' },
    ],
  },
  {
    title: 'Database',
    skills: [
      { name: 'SQL', status: 'familiar' },
      { name: 'MySQL', status: 'familiar' },
    ],
  },
  {
    title: 'Developer Tools',
    skills: [
      { name: 'Git', status: 'familiar' },
      { name: 'GitHub', status: 'familiar' },
      { name: 'IntelliJ IDEA', status: 'familiar' },
      { name: 'Visual Studio Code', status: 'familiar' },
    ],
  },
  {
    title: 'Design',
    skills: [
      { name: 'Responsive Web Design', status: 'familiar' },
      { name: 'UI/UX Fundamentals', status: 'familiar' },
    ],
  },
]
