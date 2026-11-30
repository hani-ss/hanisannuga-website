import type { Project } from '@/lib/types'

export const multiAgentMedicalSimulation: Project = {
  slug: 'multi-agent-medical-simulation',
  order: 2,
  featured: true,
  category: 'university',
  title: {
    en: 'Multi-Agent Medical Simulation System',
    zh: '多智能体医疗模拟系统',
  },
  tagline: {
    en: 'An LLM-powered simulation of medical service scenarios with interacting agents.',
    zh: '由大语言模型驱动、多个智能体交互的医疗服务场景模拟。',
  },
  summary: {
    en: 'A collaborative software engineering project developed at the University of Nottingham Ningbo China: a browser-based simulation in which multiple AI agents interact within medical service scenarios.',
    zh: '在宁波诺丁汉大学开发的团队软件工程项目：一个基于浏览器的模拟系统，多个 AI 智能体在医疗服务场景中相互交互。',
  },
  context: {
    en: 'University of Nottingham Ningbo China · Software Engineering',
    zh: '宁波诺丁汉大学 · 软件工程',
  },
  period: { en: 'Add project dates', zh: '请填写项目时间', placeholder: true },
  role: {
    en: 'Team member — add team size and your official role',
    zh: '团队成员（请填写团队人数及您的正式角色）',
    placeholder: true,
  },
  stack: ['Vue.js', 'Phaser', 'Flask', 'Large language models'],
  links: {
    github: undefined,
  },
  overview: [
    {
      en: 'The system simulates medical service scenarios in which several agents — each driven by a large language model — interact with one another. A Phaser-rendered scene visualises the simulation inside a Vue.js interface, while a Flask backend coordinates agent behaviour and communicates with the language model.',
      zh: '该系统模拟医疗服务场景，多个由大语言模型驱动的智能体彼此交互。Phaser 渲染的场景嵌入在 Vue.js 界面中进行可视化，Flask 后端负责协调智能体行为并与语言模型通信。',
    },
    {
      en: 'The project was built collaboratively as part of a university software engineering module, following team-based development practices.',
      zh: '该项目是大学软件工程课程的一部分，以团队协作方式开发，遵循团队开发实践。',
    },
  ],
  problem: [
    {
      en: 'Multi-agent LLM simulations can produce long, complex sequences of interactions that are hard for a user to follow, control or review. The challenge was to make a running simulation understandable and steerable from the interface.',
      zh: '多智能体大语言模型模拟会产生冗长而复杂的交互序列，用户难以追踪、控制或回顾。挑战在于让运行中的模拟在界面上易于理解且可被操控。',
    },
  ],
  approach: [
    {
      title: { en: 'Simulation front end', zh: '模拟前端' },
      body: {
        en: 'Vue.js provides the application shell and controls, with Phaser rendering the simulated environment and agents.',
        zh: 'Vue.js 提供应用框架与控制界面，Phaser 负责渲染模拟环境与智能体。',
      },
    },
    {
      title: { en: 'Agent orchestration', zh: '智能体编排' },
      body: {
        en: 'A Flask backend manages agent state and turn-taking, and calls a large language model to generate agent behaviour. Add which model or API was used.',
        zh: 'Flask 后端管理智能体状态与轮次，并调用大语言模型生成智能体行为。请补充所使用的模型或 API。',
        placeholder: true,
      },
    },
    {
      title: { en: 'Review and summarisation', zh: '回顾与总结' },
      body: {
        en: 'An interactive timeline and generated summaries let users navigate what happened during a simulation without reading every individual message.',
        zh: '交互式时间线与自动生成的总结，让用户无需逐条阅读消息即可了解模拟过程。',
      },
    },
  ],
  contributions: [
    {
      en: 'Interactive timeline functionality for navigating simulation events.',
      zh: '实现用于浏览模拟事件的交互式时间线功能。',
    },
    {
      en: 'Simulation controls for running and managing scenarios from the interface.',
      zh: '实现在界面中运行和管理场景的模拟控制功能。',
    },
    {
      en: 'Summary generation interfaces presenting LLM-generated summaries of simulation activity.',
      zh: '开发展示大语言模型生成的模拟活动总结的界面。',
    },
    {
      en: 'System integration between the Vue.js / Phaser front end and the Flask backend.',
      zh: '负责 Vue.js / Phaser 前端与 Flask 后端之间的系统集成。',
    },
  ],
  media: [
    {
      kind: 'screenshot',
      caption: { en: 'Simulation view with agents in a medical scenario', zh: '医疗场景中的智能体模拟视图' },
    },
    {
      kind: 'screenshot',
      caption: { en: 'Interactive timeline and simulation controls', zh: '交互式时间线与模拟控制' },
    },
    {
      kind: 'diagram',
      caption: { en: 'System architecture: Vue.js + Phaser ↔ Flask ↔ LLM', zh: '系统架构：Vue.js + Phaser ↔ Flask ↔ 大语言模型' },
    },
  ],
  results: [
    {
      en: 'Add the project outcome — for example what was delivered, how it was demonstrated or assessed, and any feedback received.',
      zh: '请填写项目成果，例如交付内容、展示或评估方式，以及收到的反馈。',
      placeholder: true,
    },
  ],
  lessons: [
    {
      en: 'Add your reflections on working in a cross-cultural team, integrating front end and backend work, and designing interfaces for AI-generated content.',
      zh: '请填写您的反思：在跨文化团队中协作、整合前后端工作，以及为 AI 生成内容设计界面的经验。',
      placeholder: true,
    },
  ],
}
