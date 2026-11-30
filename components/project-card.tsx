'use client'

import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { useI18n } from '@/lib/i18n/locale-provider'
import type { Project } from '@/lib/types'

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { t, l } = useI18n()
  const category = project.category === 'university' ? t.common.universityProject : t.common.personalProject

  return (
    <article className="group relative">
      <Link
        href={`/projects/${project.slug}`}
        className="relative grid gap-6 rounded-2xl border border-border bg-card p-6 transition-all duration-300 ease-out outline-none hover:-translate-y-0.5 hover:border-foreground/20 hover:shadow-[0_8px_30px_-12px_color-mix(in_oklch,var(--foreground)_18%,transparent)] focus-visible:ring-2 focus-visible:ring-ring motion-reduce:hover:translate-y-0 sm:p-8 md:grid-cols-[4rem_1fr_auto] md:items-start"
      >
        <span className="font-mono text-sm text-muted-foreground tabular-nums">{String(index + 1).padStart(2, '0')}</span>

        <div className="flex min-w-0 flex-col gap-3">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted-foreground">
            <span>{category}</span>
            <span aria-hidden="true">·</span>
            <span>{l(project.context)}</span>
          </div>
          <h3 className="text-xl font-semibold tracking-tight text-balance sm:text-2xl">{l(project.title)}</h3>
          <p className="max-w-2xl leading-relaxed text-pretty text-muted-foreground">{l(project.summary)}</p>
          <ul className="mt-2 flex flex-wrap gap-2" aria-label={t.caseStudy.stack}>
            {project.stack.map((tech) => (
              <li key={tech} className="rounded-md border border-border bg-background px-2 py-1 font-mono text-xs text-foreground/80">
                {tech}
              </li>
            ))}
          </ul>
        </div>

        <span className="inline-flex items-center gap-1.5 self-end text-sm font-medium md:self-start">
          <span className="md:sr-only">{t.common.viewCaseStudy}</span>
          <span className="flex size-9 items-center justify-center rounded-full border border-border transition-all duration-300 group-hover:border-foreground group-hover:bg-foreground group-hover:text-background">
            <ArrowUpRight
              className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </span>
        </span>
      </Link>
    </article>
  )
}
