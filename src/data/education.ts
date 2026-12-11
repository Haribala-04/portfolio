export interface Education {
  degree: string
  institution: string
  location: string
  graduation: string
  /** Fill in when ready, e.g. '8.2 / 10'. Hidden while empty. */
  cgpa?: string
  highlights: string[]
}

export const education: Education[] = [
  {
    degree: 'B.Tech – Information Technology',
    institution: 'Dr. Mahalingam College of Engineering and Technology',
    location: 'Pollachi, Tamil Nadu',
    graduation: '2025',
    cgpa: '7.9',
    highlights: [],
  },
  {
    degree: 'Higher Secondary',
    institution: 'Amala Annai Matriculation Higher Secondary School',
    location: 'Ponnamaravathi, Tamil Nadu',
    graduation: '2021',
    cgpa: '84.8%',
    highlights: [],
  },
  {
    degree: 'SSLC',
    institution: 'Amala Annai Matriculation Higher Secondary School',
    location: 'Ponnamaravathi, Tamil Nadu',
    graduation: '2019',
    cgpa: '78.4%',
    highlights: [],
  },

]
