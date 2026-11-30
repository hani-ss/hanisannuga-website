'use client'

import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { Container } from '@/components/container'
import { ProjectCard } from '@/components/project-card'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { featuredProjects, projects } from '@/content/projects'
import { useI18n } from '@/lib/i18n/locale-provider'

export function FeaturedProjects() {
  const { t } = useI18n()
  return (
    <section id="projects" aria-labelledby="projects-title" className="py-20 sm:py-28">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading id="projects-title" eyebrow={t.projects.eyebrow} title={t.projects.title} description={t.projects.description} />
          {projects.length > featuredProjects.length ? (
            <Link href="/projects" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground">
              {t.projects.viewAll}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          ) : null}
        </div>
        <ol className="mt-12 flex flex-col gap-4">
          {featuredProjects.map((project, index) => (
            <Reveal as="li" key={project.slug} delay={index * 0.06}>
              <ProjectCard project={project} index={index} />
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  )
}
