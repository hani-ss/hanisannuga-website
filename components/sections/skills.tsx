'use client'

import { Container } from '@/components/container'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { skillGroups } from '@/content/skills'
import { useI18n } from '@/lib/i18n/locale-provider'

export function Skills() {
  const { t, l } = useI18n()
  return (
    <section id="skills" aria-labelledby="skills-title" className="border-t border-border py-20 sm:py-28">
      <Container>
        <SectionHeading id="skills-title" eyebrow={t.skills.eyebrow} title={t.skills.title} description={t.skills.description} />
        <div className="mt-12 grid overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3 [&>*]:bg-card gap-px">
          {skillGroups.map((group, index) => (
            <Reveal key={group.id} delay={(index % 3) * 0.05} className="p-6 sm:p-8">
              <h3 className="text-sm font-semibold tracking-tight">{l(group.title)}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="rounded-md border border-border bg-background px-2.5 py-1 text-sm text-foreground/80">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
