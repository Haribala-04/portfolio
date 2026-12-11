export interface Certification {
  title: string
  issuer: string
  /** e.g. '/certificates/tap.png' once you add the file to public/certificates */
  image?: string
  verifyUrl?: string
}

export const certifications: Certification[] = [
  { title: 'Full Stack Java Developer', issuer: 'TAP Academy' },
  { title: 'Java and JavaScript', issuer: 'Simple Learning' },
  { title: 'Java', issuer: 'Spoken Tutorial – IIT Bombay' },
]
