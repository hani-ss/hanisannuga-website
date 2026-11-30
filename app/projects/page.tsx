import type { Metadata } from 'next'
import { ProjectsIndex } from '@/components/projects-index'

export const metadata: Metadata = {
  title: 'All work',
  description: 'Every project by Hani Sannuga, each with a detailed case study.',
  alternates: { canonical: '/projects' },
}

export default function ProjectsPage() {
  return <ProjectsIndex />
}
