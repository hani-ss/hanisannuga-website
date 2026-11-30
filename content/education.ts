import type { Localized } from '@/lib/types'

export type EducationEntry = {
  institution: Localized
  qualification: Localized
  location: Localized
  period: Localized
  description: Localized
}

export const education: EducationEntry[] = [
  {
    institution: { en: 'University of Nottingham', zh: '诺丁汉大学' },
    qualification: { en: 'BSc Computer Science', zh: '计算机科学 理学学士' },
    location: { en: 'Nottingham, United Kingdom', zh: '英国 诺丁汉' },
    period: { en: '2024 – 2027', zh: '2024 – 2027' },
    description: {
      en: 'Final-year undergraduate, graduating in 2027. Coursework spans machine learning, intelligent agents, human–AI interaction, software engineering and data systems.',
      zh: '本科毕业班学生，将于 2027 年毕业。课程涵盖机器学习、智能体、人机交互、软件工程与数据系统。',
    },
  },
  {
    institution: { en: 'University of Nottingham Ningbo China', zh: '宁波诺丁汉大学' },
    qualification: { en: 'International exchange year', zh: '国际交换学年' },
    location: { en: 'Ningbo, China', zh: '中国 宁波' },
    period: { en: 'Add exchange dates', zh: '请填写交换日期', placeholder: true },
    description: {
      en: 'A year of study at the university’s China campus, including a collaborative software engineering project and Mandarin language study.',
      zh: '在诺丁汉大学中国校区学习一年，期间参与团队软件工程项目并学习中文。',
    },
  },
]

export const modules: Localized[] = [
  { en: 'Machine Learning', zh: '机器学习' },
  { en: 'Human-AI Interaction', zh: '人机交互与人工智能' },
  { en: 'Data Visualisation', zh: '数据可视化' },
  { en: 'Designing Intelligent Agents', zh: '智能体设计' },
  { en: 'Software Engineering', zh: '软件工程' },
  { en: 'Databases', zh: '数据库' },
]
