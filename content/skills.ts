import type { Localized } from '@/lib/types'

export type SkillGroup = {
  id: string
  title: Localized
  items: string[]
}

/**
 * Only list skills you can discuss confidently in an interview.
 * These are drawn from the technologies used in the projects on this site — extend as needed.
 */
export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    title: { en: 'Programming languages', zh: '编程语言' },
    items: ['Python', 'Swift', 'JavaScript', 'SQL', 'C'],
  },
  {
    id: 'ai-ml',
    title: { en: 'Artificial intelligence & machine learning', zh: '人工智能与机器学习' },
    items: ['scikit-learn', 'pandas', 'NumPy', 'Time-series validation', 'LLM API integration', 'Multi-agent systems'],
  },
  {
    id: 'frontend',
    title: { en: 'Frontend development', zh: '前端开发' },
    items: ['Vue.js', 'Phaser', 'SwiftUI', 'HTML & CSS'],
  },
  {
    id: 'backend',
    title: { en: 'Backend development', zh: '后端开发' },
    items: ['Flask', 'Node.js', 'Express', 'REST APIs'],
  },
  {
    id: 'databases',
    title: { en: 'Databases', zh: '数据库' },
    items: ['Relational database design', 'SQL querying'],
  },
  {
    id: 'tools',
    title: { en: 'Development tools & version control', zh: '开发工具与版本控制' },
    items: ['Git', 'GitHub', 'Xcode', 'Jupyter'],
  },
]
