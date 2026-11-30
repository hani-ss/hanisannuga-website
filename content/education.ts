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
    period: { en: 'Sep 2024 – 2027 (expected)', zh: '2024 年 9 月 – 2027 年（预计）' },
    description: {
      en: 'Final-year undergraduate on track for a 2:1. Selected results: Databases & Interfaces (73%) and the Software Engineering Group Project (70%). Coursework spans machine learning, intelligent agents, human–AI interaction, software engineering and data systems.',
      zh: '本科毕业班学生，预计取得二等一级荣誉学位（2:1）。部分成绩：数据库与界面（73%）、软件工程团队项目（70%）。课程涵盖机器学习、智能体、人机交互、软件工程与数据系统。',
    },
  },
  {
    institution: { en: 'University of Nottingham Ningbo China', zh: '宁波诺丁汉大学' },
    qualification: { en: 'International exchange year', zh: '国际交换学年' },
    location: { en: 'Ningbo, China', zh: '中国 宁波' },
    period: { en: '2025 – 2026', zh: '2025 – 2026' },
    description: {
      en: 'A year of study at the university’s China campus, including a collaborative software engineering project. Studied Mandarin for Business, earning 74% in Mandarin 4A, and spoke at a university language forum.',
      zh: '在诺丁汉大学中国校区学习一年，期间参与团队软件工程项目。修读商务汉语，Mandarin 4A 成绩 74%，并在学校语言论坛上发言。',
    },
  },
  {
    institution: { en: 'All Saints RC School', zh: 'All Saints RC School' },
    qualification: { en: 'A levels', zh: 'A-Level 课程' },
    location: { en: 'York, United Kingdom', zh: '英国 约克' },
    period: { en: 'Sep 2022 – Jun 2024', zh: '2022 年 9 月 – 2024 年 6 月' },
    description: {
      en: 'Computer Science, Mathematics and Further Mathematics — AAA.',
      zh: '计算机科学、数学与高等数学，成绩 AAA。',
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
