import type { Project } from './types'

/**
 * Add a project: copy an entry. Remove: delete its entry.
 * Add `image` (e.g. '/projects/traffic.png'), `github` and `liveDemo` when you have them.
 * Buttons only appear when a URL is provided.
 */
export const projects: Project[] = [
  {
    id: 'smart-traffic',
    title: 'Smart Traffic Management System using YOLOv8',
    shortDescription:
      'Vehicle detection, tracking and counting from traffic videos, with signal status based on traffic density.',
    description:
      'Developed a smart traffic management application using YOLOv8 for vehicle detection and tracking. The application processes uploaded traffic videos, identifies vehicles and tracks their movement to support traffic monitoring.',
    technologies: ['Python', 'OpenCV', 'YOLOv8', 'Streamlit'],
    features: [
      'Vehicle detection',
      'Vehicle tracking',
      'Vehicle counting',
      'Traffic density monitoring',
      'Traffic signal status based on traffic conditions',
    ],image: '/projects/traffic.png',
    github: 'https://github.com/Haribala-04/SMART-TRAFFIC-MANAGEMENT-SYSTEM-USING-YOLOV8',
  },
  {
    id: 'arusuvai',
    title: 'Arusuvai – Restaurant Application',
    shortDescription:
      'Restaurant discovery and table reservation system with customer, owner and admin dashboards.',
    description:
      'Restaurant discovery and table reservation system with customer, owner and admin dashboards. Helps users explore nearby restaurants, view menus and check table availability. Built with React, Spring Boot and MySQL.',
    technologies: ['Java', 'React', 'Spring Boot', 'MySQL', 'JWT'],
    features: [
      'Restaurant discovery',
      'Restaurant details and menu viewing',
      'Table availability and reservation',
      'Customer, owner and admin dashboards',
      'User-friendly interface',
    ],image: '/projects/arusuvai.png',
    github: 'https://github.com/Haribala-04/Arusuvai',
  },
  {
    id: 'resumeiq',
    title: 'ResumeIQ – AI-Powered Resume Analyzer',
    shortDescription: 'AI-powered resume analyzer with skill matching, match score and improvement tips.',
    description:
      'AI-powered resume analyzer built with Java Spring Boot, React and MySQL: skill matching, match score and improvement tips.',
    technologies: ['Java', 'Spring Boot', 'React', 'MySQL'],
    features: ['Skill matching', 'Match score', 'Improvement tips'],
    image: '/projects/resumeiq.png',
    github: 'https://github.com/Haribala-04/ResumeIQ-AI-Powered-Resume-Analyzer',
  },
  {
    id: 'serpent-snake',
    title: 'Serpent Snake Game',
    shortDescription: 'A neon-themed Snake game with smooth controls, score tracking and bonus food.',
    description:
      'A neon-themed Snake Game built using HTML, CSS and JavaScript, featuring smooth controls, score tracking, special bonus food and more.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    features: ['Neon-themed visuals', 'Smooth controls', 'Score tracking', 'Special bonus food'],
    image: '/projects/snake.png',
    github: 'https://github.com/Haribala-04/Serpent-Snake-Game',
  },
  {
    id: 'tic-tac-toe',
    title: 'Tic Tac Toe Game',
    shortDescription: 'Console-based game with a two-player mode and a computer opponent.',
    description:
      'Developed a console-based Tic Tac Toe game that allows players to play against another player or a computer opponent.',
    technologies: ['Core Java', 'Object-Oriented Programming'],
    features: [
      'Player vs Player',
      'Player vs Computer',
      'Random computer moves',
      'Winner detection',
      'Game draw detection',
    ],
    github: 'https://github.com/Haribala-04/TicTacToe',
  },
  {
    id: 'movie-review',
    title: 'Movie Review Website',
    shortDescription: 'A simple, user-friendly site presenting movie information and reviews.',
    description:
      'A movie review website designed to present movie information and reviews through a simple and user-friendly interface.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    features: ['Movie information', 'Movie reviews', 'Simple, user-friendly interface'],
    image: '/projects/movie-review.png',
    github: 'https://github.com/Haribala-04/Movie-Review',
  },
]
