'use client'

import { Container } from '@/components/container'
import { LocalizedText } from '@/components/localized-text'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { education, modules } from '@/content/education'
import { useI18n } from '@/lib/i18n/locale-provider'

export function Education() {
  const { t, l } = useI18n()
  return (
    <section id="education" aria-labelledby="education-title" className="border-t border-border py-20 sm:py-28">
      <Container>
        <SectionHeading id="education-title" eyebrow={t.education.eyebrow} title={t.education.title} />
        <ol className="mt-12 flex flex-col">
          {education.map((entry, index) => (
            <Reveal
              as="li"
              key={entry.institution.en}
              delay={index * 0.06}
              className="grid gap-3 border-t border-border py-8 first:border-t-0 first:pt-0 md:grid-cols-[14rem_1fr] md:gap-10"
            >
              <p className="font-mono text-sm text-muted-foreground">
                <LocalizedText value={entry.period} />
              </p>
              <div>
                <h3 className="text-xl font-semibold tracking-tight">{l(entry.qualification)}</h3>
                <p className="mt-1 text-muted-foreground">
                  {l(entry.institution)} · {l(entry.location)}
                </p>
                <p className="mt-4 max-w-2xl leading-relaxed text-pretty text-foreground/80">{l(entry.description)}</p>
              </div>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-12 rounded-2xl border border-border bg-card p-6 sm:p-8">
          <h3 className="font-mono text-xs tracking-widest text-muted-foreground uppercase">{t.education.modulesTitle}</h3>
          <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
            {modules.map((module) => (
              <li key={module.en} className="flex items-center gap-3 text-sm sm:text-base">
                <span className="size-1.5 shrink-0 rounded-full bg-foreground/30" aria-hidden="true" />
                {l(module)}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  )
}
