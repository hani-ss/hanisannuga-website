'use client'

import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { useI18n } from '@/lib/i18n/locale-provider'
import type { Localized, Project } from '@/lib/types'
import { Container } from './container'
import { LocalizedText } from './localized-text'
import { MediaFrame } from './media-frame'
import { Reveal } from './reveal'

type Neighbour = Pick<Project, 'slug' | 'title'> | null

function Paragraphs({ items }: { items: Localized[] }) {
  return (
    <div className="flex flex-col gap-4">
      {items.map((item, index) => (
        <p key={index}>
          <LocalizedText value={item} />
        </p>
      ))}
    </div>
  )
}

function Bullets({ items }: { items: Localized[] }) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((item, index) => (
        <li key={index} className="flex gap-3">
          <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-highlight" aria-hidden="true" />
          <LocalizedText value={item} />
        </li>
      ))}
    </ul>
  )
}

function Block({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <Reveal as="section" className="scroll-mt-24 border-t border-border pt-10">
      <h2 id={id} className="text-2xl font-semibold tracking-tight">
        {title}
      </h2>
      <div className="mt-6 text-base leading-relaxed text-pretty text-foreground/80 sm:text-lg">{children}</div>
    </Reveal>
  )
}

export function CaseStudy({ project, previous, next }: { project: Project; previous: Neighbour; next: Neighbour }) {
  const { t, l } = useI18n()
  const category = project.category === 'university' ? t.common.universityProject : t.common.personalProject

  const sections = [
    { id: 'overview', title: t.caseStudy.overview },
    { id: 'problem', title: t.caseStudy.problem },
    { id: 'approach', title: t.caseStudy.approach },
    { id: 'stack', title: t.caseStudy.stack },
    { id: 'contributions', title: t.caseStudy.contributions },
    { id: 'media', title: t.caseStudy.media },
    { id: 'results', title: t.caseStudy.results },
    { id: 'lessons', title: t.caseStudy.lessons },
  ]

  const meta = [
    { label: t.caseStudy.role, value: project.role },
    { label: t.caseStudy.context, value: project.context },
    { label: t.caseStudy.period, value: project.period },
  ]

  return (
    <article>
      <header className="border-b border-border">
        <Container className="pt-10 pb-14 sm:pt-14 sm:pb-20">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            {t.common.backToWork}
          </Link>
          <Reveal className="mt-10">
            <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">{category}</p>
            <h1 className="mt-4 max-w-4xl text-4xl font-semibold tracking-tighter text-balance sm:text-6xl">{l(project.title)}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground sm:text-xl">
              {l(project.tagline)}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <dl className="mt-12 grid gap-6 border-t border-border pt-8 sm:grid-cols-2 lg:grid-cols-4">
              {meta.map((item) => (
                <div key={item.label}>
                  <dt className="font-mono text-[0.7rem] tracking-widest text-muted-foreground uppercase">{item.label}</dt>
                  <dd className="mt-2 text-sm font-medium">
                    <LocalizedText value={item.value} />
                  </dd>
                </div>
              ))}
              <div>
                <dt className="font-mono text-[0.7rem] tracking-widest text-muted-foreground uppercase">{t.caseStudy.links}</dt>
                <dd className="mt-2 flex flex-col gap-1 text-sm font-medium">
                  {project.links.github ? (
                    <a href={project.links.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline">
                      {t.common.viewRepo}
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="text-muted-foreground">{t.common.repoUnavailable}</span>
                  )}
                  {project.links.live ? (
                    <a href={project.links.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline">
                      Live
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                </dd>
              </div>
            </dl>
          </Reveal>
        </Container>
      </header>

      <Container className="grid gap-12 py-14 sm:py-20 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-16">
        <nav aria-label={t.caseStudy.onThisPage} className="hidden lg:block">
          <div className="sticky top-24">
            <p className="font-mono text-[0.7rem] tracking-widest text-muted-foreground uppercase">{t.caseStudy.onThisPage}</p>
            <ul className="mt-4 flex flex-col gap-2.5 border-l border-border">
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="-ml-px block border-l border-transparent pl-4 text-sm text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div className="flex max-w-3xl flex-col gap-14">
          <Block id="overview" title={t.caseStudy.overview}>
            <Paragraphs items={project.overview} />
          </Block>
          <Block id="problem" title={t.caseStudy.problem}>
            <Paragraphs items={project.problem} />
          </Block>
          <Block id="approach" title={t.caseStudy.approach}>
            <ol className="flex flex-col gap-8">
              {project.approach.map((step, index) => (
                <li key={index} className="grid gap-2 sm:grid-cols-[2.5rem_1fr]">
                  <span className="font-mono text-sm text-muted-foreground tabular-nums">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">{l(step.title)}</h3>
                    <p className="mt-2">
                      <LocalizedText value={step.body} />
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Block>
          <Block id="stack" title={t.caseStudy.stack}>
            <ul className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <li key={tech} className="rounded-md border border-border bg-card px-3 py-1.5 font-mono text-sm text-foreground">
                  {tech}
                </li>
              ))}
            </ul>
          </Block>
          <Block id="contributions" title={t.caseStudy.contributions}>
            <Bullets items={project.contributions} />
          </Block>
          <Block id="media" title={t.caseStudy.media}>
            <div className="grid gap-6 sm:grid-cols-2">
              {project.media.map((item, index) => (
                <div key={index} className={item.kind === 'mobile' ? '' : 'sm:col-span-2'}>
                  <MediaFrame item={item} />
                </div>
              ))}
            </div>
          </Block>
          <Block id="results" title={t.caseStudy.results}>
            <Bullets items={project.results} />
          </Block>
          <Block id="lessons" title={t.caseStudy.lessons}>
            <Bullets items={project.lessons} />
          </Block>
        </div>
      </Container>

      <nav aria-label="Project navigation" className="border-t border-border">
        <Container className="grid sm:grid-cols-2">
          {previous ? (
            <Link href={`/projects/${previous.slug}`} className="group flex flex-col gap-2 py-10 sm:pr-8">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs tracking-widest text-muted-foreground uppercase">
                <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
                {t.caseStudy.previous}
              </span>
              <span className="text-lg font-semibold tracking-tight group-hover:underline">{l(previous.title)}</span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={`/projects/${next.slug}`}
              className="group flex flex-col gap-2 border-t border-border py-10 sm:items-end sm:border-t-0 sm:border-l sm:pl-8 sm:text-right"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs tracking-widest text-muted-foreground uppercase">
                {t.caseStudy.next}
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
              <span className="text-lg font-semibold tracking-tight group-hover:underline">{l(next.title)}</span>
            </Link>
          ) : null}
        </Container>
      </nav>
    </article>
  )
}
