import type { Project } from '@/lib/types'

export const mandarinTalk: Project = {
  slug: 'mandarintalk',
  order: 3,
  featured: true,
  category: 'personal',
  title: { en: 'MandarinTalk', zh: 'MandarinTalk' },
  tagline: {
    en: 'An iOS app for conversational Mandarin practice with AI.',
    zh: '一款借助人工智能练习中文会话的 iOS 应用。',
  },
  summary: {
    en: 'A personal iOS application that helps learners practise conversational Mandarin through AI-driven dialogue, built with SwiftUI and a Node.js / Express backend that integrates a large language model API.',
    zh: '一款个人开发的 iOS 应用，通过 AI 驱动的对话帮助学习者练习中文会话。前端使用 SwiftUI，后端使用 Node.js / Express 并集成大语言模型 API。',
  },
  context: { en: 'Personal project', zh: '个人项目' },
  period: { en: 'Add project dates', zh: '请填写项目时间', placeholder: true },
  role: { en: 'Solo developer — design, iOS and backend', zh: '独立开发者：设计、iOS 与后端' },
  stack: ['SwiftUI', 'Swift', 'Node.js', 'Express', 'LLM API'],
  links: {
    github: undefined,
  },
  overview: [
    {
      en: 'MandarinTalk grew out of my own Mandarin studies. It gives learners a low-pressure way to practise speaking and responding in Mandarin by holding conversations with an AI partner on their phone.',
      zh: 'MandarinTalk 源于我自己的中文学习经历。它为学习者提供一种轻松的方式，通过在手机上与 AI 伙伴对话来练习中文表达与回应。',
    },
  ],
  problem: [
    {
      en: 'Classroom and textbook study rarely provide enough opportunities for spontaneous conversation. Learners need frequent, judgement-free practice that adapts to what they say.',
      zh: '课堂和教材学习很少提供足够的即兴会话机会。学习者需要频繁、无压力且能根据其表达进行调整的练习。',
    },
  ],
  approach: [
    {
      title: { en: 'Native iOS client', zh: '原生 iOS 客户端' },
      body: {
        en: 'The app is built in SwiftUI, providing a native conversational interface on iPhone.',
        zh: '应用使用 SwiftUI 构建，在 iPhone 上提供原生的对话界面。',
      },
    },
    {
      title: { en: 'Backend service', zh: '后端服务' },
      body: {
        en: 'A Node.js and Express server sits between the app and the language model, so API credentials never ship inside the iOS client.',
        zh: 'Node.js 与 Express 服务器位于应用与语言模型之间，确保 API 凭证不会包含在 iOS 客户端中。',
      },
    },
    {
      title: { en: 'LLM integration', zh: '大语言模型集成' },
      body: {
        en: 'The backend calls a large language model API to generate conversational replies. Add which model is used and how prompts are designed for language learners.',
        zh: '后端调用大语言模型 API 生成会话回复。请补充所使用的模型以及面向语言学习者的提示词设计方式。',
        placeholder: true,
      },
    },
  ],
  contributions: [
    {
      en: 'Designed and built the SwiftUI application.',
      zh: '设计并开发 SwiftUI 应用。',
    },
    {
      en: 'Built the Node.js / Express backend and LLM API integration.',
      zh: '开发 Node.js / Express 后端及大语言模型 API 集成。',
    },
  ],
  media: [
    { kind: 'mobile', caption: { en: 'Conversation screen', zh: '对话界面' } },
    { kind: 'mobile', caption: { en: 'Home / topic selection', zh: '首页 / 话题选择' } },
    { kind: 'mobile', caption: { en: 'Settings or feedback view', zh: '设置或反馈界面' } },
    {
      kind: 'diagram',
      caption: { en: 'Architecture: SwiftUI app ↔ Express API ↔ LLM', zh: '架构：SwiftUI 应用 ↔ Express API ↔ 大语言模型' },
    },
  ],
  results: [
    {
      en: 'Add the current status of the app (e.g. in development, TestFlight, App Store) and any user feedback.',
      zh: '请填写应用当前状态（例如开发中、TestFlight、App Store）以及用户反馈。',
      placeholder: true,
    },
  ],
  lessons: [
    {
      en: 'Add what you learned building a full-stack mobile product on your own.',
      zh: '请填写独立开发全栈移动产品的收获。',
      placeholder: true,
    },
  ],
}
