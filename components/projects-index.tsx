'use client'

import { projects } from '@/content/projects'
import { useI18n } from '@/lib/i18n/locale-provider'
import { Container } from './container'
import { ProjectCard } from './project-card'
import { Reveal } from './reveal'

export function ProjectsIndex() {
  const { t } = useI18n()
  return (
    <Container className="py-16 sm:py-24">
      <Reveal className="max-w-2xl">
        <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">{t.projects.eyebrow}</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tighter sm:text-5xl">{t.projects.indexTitle}</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t.projects.indexDescription}</p>
      </Reveal>
      <ol className="mt-12 flex flex-col gap-4">
        {projects.map((project, index) => (
          <Reveal as="li" key={project.slug} delay={index * 0.05}>
            <ProjectCard project={project} index={index} />
          </Reveal>
        ))}
      </ol>
    </Container>
  )
}
