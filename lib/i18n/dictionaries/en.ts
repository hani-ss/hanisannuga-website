export const en = {
  meta: {
    languageName: 'English',
  },
  nav: {
    label: 'Main navigation',
    projects: 'Work',
    about: 'About',
    education: 'Education',
    skills: 'Skills',
    blog: 'Writing',
    contact: 'Contact',
    skipToContent: 'Skip to content',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    home: 'Hani Sannuga — home',
  },
  controls: {
    theme: 'Toggle colour theme',
    light: 'Light',
    dark: 'Dark',
    system: 'System',
    language: 'Change language',
    switchTo: '中文',
  },
  common: {
    placeholder: 'Placeholder',
    viewCaseStudy: 'Read case study',
    backToWork: 'All work',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    downloadCv: 'Download CV',
    universityProject: 'University project',
    personalProject: 'Personal project',
    repoUnavailable: 'Repository link to be added',
    viewRepo: 'View repository',
  },
  hero: {
    eyebrow: 'BSc Computer Science · University of Nottingham · Class of 2027',
    name: 'Hani Sannuga',
    title: 'Computer Science Student | AI & Software Engineering',
    intro:
      'I’m a final-year Computer Science student at the University of Nottingham, working where artificial intelligence meets practical software engineering. I’ve built machine learning pipelines for financial data, an LLM-powered multi-agent simulation and a full-stack iOS app — and spent a year studying at the university’s campus in Ningbo, China.',
    exploreProjects: 'Explore projects',
    contact: 'Get in touch',
    facts: {
      university: 'University',
      universityValue: 'University of Nottingham',
      exchange: 'Exchange year',
      exchangeValue: 'UNNC, Ningbo, China',
      focus: 'Focus',
      focusValue: 'AI, ML & software engineering',
      languages: 'Languages',
      languagesValue: 'English (native) · Mandarin (HSK 4–5)',
    },
  },
  projects: {
    eyebrow: 'Selected work',
    title: 'Projects',
    description:
      'University and personal projects spanning machine learning, multi-agent AI systems and mobile development.',
    viewAll: 'View all projects',
    indexTitle: 'All work',
    indexDescription: 'A complete list of projects. Each one has a detailed case study.',
  },
  caseStudy: {
    overview: 'Overview',
    problem: 'Problem',
    approach: 'Technical approach',
    stack: 'Technology stack',
    contributions: 'My contributions',
    media: 'Screenshots & visualisations',
    results: 'Results',
    lessons: 'Lessons learned',
    role: 'Role',
    context: 'Context',
    period: 'Period',
    links: 'Links',
    previous: 'Previous project',
    next: 'Next project',
    onThisPage: 'On this page',
    mediaPlaceholder: 'Add image',
    mediaKinds: {
      screenshot: 'Screenshot',
      chart: 'Chart',
      diagram: 'Diagram',
      mobile: 'Mobile screenshot',
    },
  },
  about: {
    eyebrow: 'About',
    title: 'Technology, built across cultures',
    paragraphs: [
      'I’m drawn to technology because of what it lets people do: a well-designed system can make complex information understandable, and a good model can turn raw data into a useful decision. That is why my work keeps returning to AI — not as an end in itself, but as part of software that people actually use.',
      'My exchange year at the University of Nottingham Ningbo China shaped how I think about building things. Studying and collaborating on a software engineering team in a different country showed me how much good work depends on clear communication across languages, cultures and expectations.',
      'Alongside my degree I study Mandarin, which led directly to building MandarinTalk. I’m especially interested in where technology and international business meet, and I’m working towards a career that brings together engineering, AI and global collaboration.',
    ],
    highlights: {
      title: 'At a glance',
      items: [
        'Final-year BSc Computer Science student, graduating 2027 (expected 2:1)',
        'Exchange year at the University of Nottingham Ningbo China, 2025 – 2026',
        'First place, intermediate category — “China and Me” Chinese speaking competition, Nottingham Confucius Institute (2026)',
        'Mandarin at self-assessed HSK 4–5; 74% in Mandarin 4A',
        'Customer-facing experience as a Retail Assistant at Primark, York (2023)',
        'Interested in software engineering, AI/ML, technology consulting and tech-focused business roles',
      ],
    },
  },
  education: {
    eyebrow: 'Education',
    title: 'Academic background',
    modulesTitle: 'Relevant modules',
  },
  skills: {
    eyebrow: 'Skills',
    title: 'Technical toolkit',
    description: 'Technologies and techniques I have used in coursework and projects.',
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Let’s talk',
    description:
      'I’m looking for graduate opportunities in software engineering, AI and machine learning, technology consulting and technology-focused business roles. The best way to reach me is by email.',
    email: 'Email',
    copy: 'Copy email address',
    copied: 'Copied',
    elsewhere: 'Elsewhere',
  },
  blog: {
    eyebrow: 'Writing',
    title: 'Notes & project updates',
    description: 'Occasional technical writing about projects, machine learning and software engineering.',
    empty: 'No posts yet. The first article is on its way.',
    back: 'All posts',
    readMore: 'Read post',
  },
  footer: {
    rights: 'All rights reserved.',
    builtWith: 'Built with Next.js and deployed on Vercel.',
    backToTop: 'Back to top',
  },
  notFound: {
    title: 'Page not found',
    description: 'The page you’re looking for doesn’t exist or has moved.',
    home: 'Return home',
  },
}

type DeepStringify<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? DeepStringify<U>[]
    : { [K in keyof T]: DeepStringify<T[K]> }

export type Dictionary = DeepStringify<typeof en>
