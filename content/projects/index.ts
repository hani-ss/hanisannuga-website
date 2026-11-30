import type { Project } from '@/lib/types'
import { mandarinTalk } from './mandarintalk'
import { mlFinancialMarkets } from './ml-financial-markets'
import { multiAgentMedicalSimulation } from './multi-agent-medical-simulation'

/** To add a project: create a file in this folder and add it to this array. */
const allProjects: Project[] = [mlFinancialMarkets, multiAgentMedicalSimulation, mandarinTalk]

export const projects = [...allProjects].sort((a, b) => a.order - b.order)

export const featuredProjects = projects.filter((project) => project.featured)

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug)
}

export function getAdjacentProjects(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug)
  return {
    previous: index > 0 ? projects[index - 1] : undefined,
    next: index >= 0 && index < projects.length - 1 ? projects[index + 1] : undefined,
  }
}
