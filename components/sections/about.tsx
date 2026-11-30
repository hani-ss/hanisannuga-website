'use client'

import { Container } from '@/components/container'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { useI18n } from '@/lib/i18n/locale-provider'

export function About() {
  const { t } = useI18n()
  return (
    <section id="about" aria-labelledby="about-title" className="border-t border-border py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-[1fr_22rem] lg:gap-20">
        <div>
          <SectionHeading id="about-title" eyebrow={t.about.eyebrow} title={t.about.title} />
          <div className="mt-8 flex max-w-2xl flex-col gap-5 text-base leading-relaxed text-pretty text-foreground/80 sm:text-lg">
            {t.about.paragraphs.map((paragraph, index) => (
              <Reveal key={index} delay={index * 0.05}>
                <p>{paragraph}</p>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal delay={0.1} className="lg:pt-24">
          <aside aria-labelledby="about-glance" className="rounded-2xl border border-border bg-card p-6">
            <h3 id="about-glance" className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
              {t.about.highlights.title}
            </h3>
            <ul className="mt-5 flex flex-col gap-4">
              {t.about.highlights.items.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-highlight" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        </Reveal>
      </Container>
    </section>
  )
}
