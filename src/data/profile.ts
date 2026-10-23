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
    items: ['MySQL', 'Oracle', 'PostgreSQL', 'SQL', 'PL/SQL', 'Database design'],
  },
  {
    key: 'cloud',
    items: ['AWS', 'EC2', 'S3', 'RDS', 'Lambda', 'Docker'],
  },
  {
    key: 'tools',
    items: ['Git', 'VS Code', 'Postman', 'Linux', 'Jira', 'Agile / Scrum'],
  },
];

export interface Project {
  id: 'medialog' | 'ebooks' | 'cinelocal' | 'misgastos' | 'codepath' | 'thirdsOverlay';
  tags: string[];
  repo?: string;
  live?: string;
  year: string;
}

export const PROJECTS: Project[] = [
  {
    id: 'medialog',
    tags: ['Java 21', 'Spring Boot', 'PostgreSQL', 'PL/pgSQL', 'React', 'TypeScript'],
    repo: 'https://github.com/d4nthalion/medialog',
    year: '2026',
  },
  {
    id: 'ebooks',
    tags: ['Java 21', 'Spring Boot', 'Spring Security', 'JavaScript'],
    repo: 'https://github.com/d4nthalion/ebooks-app',
    year: '2026',
  },
  {
    id: 'cinelocal',
    tags: ['Electron', 'JavaScript', 'Lua', 'mpv', 'Kotlin', 'TMDB API'],
    repo: 'https://github.com/d4nthalion/cine-local',
    year: '2026',
  },
  {
    id: 'misgastos',
    tags: ['Kotlin', 'Compose Multiplatform', 'Android', 'Google Apps Script'],
    repo: 'https://github.com/d4nthalion/mis-gastos',
    year: '2026',
  },
  {
    id: 'codepath',
    tags: ['React', 'TypeScript', 'Tailwind', 'Monaco', 'Groq API', 'Cloudflare'],
    repo: 'https://github.com/d4nthalion/code-path',
    live: 'https://codepath.danthalion.com',
    year: '2026',
  },
  {
    id: 'thirdsOverlay',
    tags: ['Python', 'Tkinter', 'Win32 API'],
    repo: 'https://github.com/d4nthalion/thirds-overlay',
    year: '2026',
  },
];
