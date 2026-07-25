export const PROFILE = {
  name: 'Carlos Bermúdez Mancebo',
  shortName: 'Carlos Bermúdez',
  handle: 'd4nthalion',
  email: 'carlosbermudezmancebo@gmail.com',
  github: 'https://github.com/d4nthalion',
  linkedin: 'https://www.linkedin.com/in/carlos-bermúdez-mancebo-8b4a6b285/',
  photo: '/profile.jpg',
  location: 'Spain',
} as const;

export interface SkillGroup {
  key: 'backend' | 'databases' | 'cloud' | 'tools';
  items: string[];
}

export const SKILLS: SkillGroup[] = [
  {
    key: 'backend',
    items: ['Java', 'Spring Boot', 'REST APIs', 'JPA / Hibernate', 'Maven', 'JUnit'],
  },
  {
    key: 'databases',
    items: ['MySQL', 'Oracle', 'SQL', 'PL/SQL', 'Database design', 'Query optimisation'],
  },
  {
    key: 'cloud',
    items: ['AWS', 'EC2', 'S3', 'RDS', 'Lambda', 'Docker'],
  },
  {
    key: 'tools',
    items: ['Git', 'IntelliJ IDEA', 'Postman', 'Linux', 'Jira', 'Agile / Scrum'],
  },
];

export interface Project {
  id: 'codepath' | 'portfolio';
  tags: string[];
  repo?: string;
  live?: string;
  year: string;
}

export const PROJECTS: Project[] = [
  {
    id: 'codepath',
    tags: ['React', 'TypeScript', 'Tailwind', 'Monaco', 'Groq API', 'Cloudflare'],
    repo: 'https://github.com/d4nthalion/code-path',
    live: 'https://codepath.danthalion.com',
    year: '2026',
  },
  {
    id: 'portfolio',
    tags: ['React', 'TypeScript', 'Tailwind', 'Vite'],
    repo: 'https://github.com/d4nthalion',
    year: '2026',
  },
];
