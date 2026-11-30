import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CaseStudy } from '@/components/case-study'
import { getAdjacentProjects, getProject, projects } from '@/content/projects'

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) return {}
  return {
    title: project.title.en,
    description: project.summary.en,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { title: project.title.en, description: project.summary.en, type: 'article', url: `/projects/${project.slug}` },
  }
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()
  const { previous, next } = getAdjacentProjects(slug)
  return (
    <CaseStudy
      project={project}
      previous={previous ? { slug: previous.slug, title: previous.title } : null}
      next={next ? { slug: next.slug, title: next.title } : null}
    />
  )
}
