export type SocialIcon = 'github' | 'linkedin' | 'mail'

export type SkillIcon =
  | 'typescript' | 'javascript' | 'python' | 'html' | 'css' | 'mysql' | 'postgresql'
  | 'react' | 'tailwind' | 'bootstrap' | 'node' | 'nextjs'
  | 'drawio' | 'figma'
  | 'vitest' | 'eslint' | 'githubactions' | 'docker'

export interface Social { label: string; url: string; icon: SocialIcon }
export interface SkillItem { name: string; icon: SkillIcon }
export interface SkillGroup { title: string; items: SkillItem[] }

export interface Project {
  id: string; title: string; description: string; tags: string[]
  liveUrl?: string; repoUrl?: string; featured?: boolean; year: string
}
export interface Experience {
  company: string; role: string; period: string; location: string
  bullets: string[]; tech: string[]
}
export interface Education { school: string; degree: string; period: string; details?: string }
export interface Stat { label: string; value: string }

export const profile = {
  name: 'Khun Thet Paing',
  role: 'Software Engineer',
  tagline: 'I build fast, accessible interfaces that feel like fire.',
  summary:
    'Software engineer with 1+ years of experience shipping production React applications. I care about performance budgets, design systems, and the small details that make a product feel effortless.',
  location: 'Hmawbi, Yangon, Myanmar',
  email: 'khunthetpaing.it@gmail.com',
  phone: '+95 9 778412600',
  resumeUrl: '/khunthetpaing.pdf',
  avatar: '/khunthetpaing.jpg',
  available: true,
  socials: [
    { label: 'GitHub',   url: 'https://github.com/khunthetpaing796-ship-it?tab=repositories',   icon: 'github' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/khun-thetpaing-043463415/', icon: 'linkedin' },
    { label: 'Email',    url: 'mailto:khunthetpaing.it@gmail.com', icon: 'mail' },
  ] as Social[],
}

export const stats: Stat[] = [
  { label: 'Years of experience', value: '1+' },
  { label: 'Projects shipped', value: '2+' },
  // { label: 'Lighthouse score', value: '99' },
  { label: 'Open-source PRs', value: '4+' },
]

// export const skills: SkillGroup[] = [
//   { title: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'HTML5', 'CSS', 'MySQL', 'PostgreSQL'] },
//   { title: 'Frameworks/Libraries', items: ['React', 'Tailwind CSS', 'Bootstrap', 'Node.js', 'Next.js'] },
//   { title: 'UI / Design', items: ['Draw.io', 'Figma'] },
//   { title: 'Tooling & Testing', items: ['Vitest', 'ESLint', 'GitHub Actions', 'Docker'] },
// ]

export const skills: SkillGroup[] = [
  {
    title: 'Languages',
    items: [
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'Python', icon: 'python' },
      { name: 'HTML5', icon: 'html' },
      { name: 'CSS', icon: 'css' },
      { name: 'MySQL', icon: 'mysql' },
      { name: 'PostgreSQL', icon: 'postgresql' },
    ],
  },
  {
    title: 'Frameworks/Libraries',
    items: [
      { name: 'React', icon: 'react' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
      { name: 'Bootstrap', icon: 'bootstrap' },
      { name: 'Node.js', icon: 'node' },
      { name: 'Next.js', icon: 'nextjs' },
    ],
  },
  {
    title: 'UI / Design',
    items: [
      { name: 'Draw.io', icon: 'drawio' },
      { name: 'Figma', icon: 'figma' },
    ],
  },
  {
    title: 'Tooling & Testing',
    items: [
      { name: 'Vitest', icon: 'vitest' },
      { name: 'ESLint', icon: 'eslint' },
      { name: 'GitHub Actions', icon: 'githubactions' },
      { name: 'Docker', icon: 'docker' },
    ],
  },
]

export const experience: Experience[] = [
  {
    company: 'SeinnyaungSo',
    role: 'Software Engineer',
    period: 'Work Experience',
    location: 'Remote',
    bullets: [
      'Led the rebuild of the customer dashboard in React + TypeScript, cutting time-to-interactive by 42%.',
      'Designed and shipped a 40-component design system adopted by 5 product teams.',
      'Introduced Playwright E2E coverage, reducing production regressions by 60%.',
    ],
    tech: ['React', 'TypeScript', 'Tailwind', 'Vite', 'Next.js', 'Figma', 'Draw.io'],
  },
  {
    company: 'MSH online class',
    role: 'Software Engineer',
    period: 'Internship',
    location: 'Remote',
    bullets: [
      'Built the onboarding flow that raised activation from 31% to 58% in one quarter.',
      'Migrated a legacy jQuery codebase to React Router + Vite with zero downtime.',
      'Owned accessibility audits and brought the app to WCAG 2.1 AA compliance.',
    ],
    tech: ['React', 'TypeScript', 'Tailwind', 'Figma', 'Draw.io', 'Vite', 'GitHub'],
  },
]

export const education: Education[] = [
  {
    school: 'GOVERNMENTTECHNICAL INSTITUTE (GTI)',
    degree: 'Diploma in Information Technology',
    period: '2023 — 2026',
    details: 'Graduated with honors. Focus on human-computer interaction and web performance.',
  },
  {
    school: 'TECHNOLOGICAL UNIVERSITY (HMAWBI)',
    degree: '',
    period: 'Currently studying',
    details: 'Currently pursuing a Bachelor of Engineering in Information Technology. Focus on software development and system design.',
  },
]

export const projects: Project[] = [
  {
    id: 'my-portfolio',
    title: 'My Protfolio',
    description: 'An accessible, headless React component library with 40+ components, full keyboard support, and a Tailwind preset.',
    tags: ['React', 'TypeScript', 'Tailwind', 'Storybook'],
    liveUrl: 'https://myportfolio-public-hhmqkt4bs-khun-s-projects1.vercel.app/',
    repoUrl: 'https://github.com/khunthetpaing796-ship-it/MyPortfolio',
    featured: true, year: '2026',
  },
  {
    id: 'clothing-admin-dashboard',
    title: 'Clothing Admin Dashboard',
    description: 'A comprehensive admin dashboard for managing clothing inventory, orders, and customer data.',
    tags: ['React', 'Tailwind', 'Figma', 'MySQL'],
    // liveUrl: 'https://example.com',
    repoUrl: 'https://github.com/khunthetpaing796-ship-it/Clothing-admin/tree/main',
    featured: true, year: '2026',
  },
  {
    id: 'employee-management',
    title: 'Employee Management',
    description: 'A comprehensive employee management system with reporting and analytics.',
    tags: ['Python', 'pyside6 & pyQt6', 'MySQL'],
    repoUrl: 'https://github.com/khunthetpaing796-ship-it/employee-management',
    featured: true, year: '2026',
  },
  // {
  //   id: 'paperweight',
  //   title: 'Paperweight',
  //   description: 'Markdown-first note app with instant search, command palette, and a plugin API.',
  //   tags: ['React', 'Vite', 'IndexedDB'],
  //   repoUrl: 'https://github.com/khunthetpaing/paperweight',
  //   featured: true, year: '2026',
  // },
]