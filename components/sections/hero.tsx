'use client'

import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react'
import Link from 'next/link'
import { Container } from '@/components/container'
import { buttonVariants } from '@/components/ui/button'
import { site } from '@/content/site'
import { useI18n } from '@/lib/i18n/locale-provider'
import { cn } from '@/lib/utils'

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const { t } = useI18n()
  const facts = [
    { label: t.hero.facts.university, value: t.hero.facts.universityValue },
    { label: t.hero.facts.exchange, value: t.hero.facts.exchangeValue },
    { label: t.hero.facts.focus, value: t.hero.facts.focusValue },
    { label: t.hero.facts.languages, value: t.hero.facts.languagesValue },
  ]

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 [background-image:linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_70%_60%_at_30%_0%,black,transparent)] opacity-60"
      />
      <Container className="pt-16 pb-20 sm:pt-24 sm:pb-28 lg:pt-32">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="flex items-center gap-2 font-mono text-xs tracking-wide text-muted-foreground"
        >
          <span className="relative flex size-2" aria-hidden="true">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-highlight opacity-40 motion-reduce:animate-none" />
            <span className="relative inline-flex size-2 rounded-full bg-highlight" />
          </span>
          {t.hero.eyebrow}
        </motion.p>

        <motion.h1
          id="hero-title"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05, ease }}
          className="mt-6 text-5xl font-semibold tracking-tighter text-balance sm:text-7xl lg:text-8xl"
        >
          {t.hero.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12, ease }}
          className="mt-4 text-lg font-medium tracking-tight text-muted-foreground sm:text-2xl"
        >
          {t.hero.title}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease }}
          className="mt-8 max-w-2xl text-base leading-relaxed text-pretty text-foreground/80 sm:text-lg"
        >
          {t.hero.intro}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.28, ease }}
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <Link href="#projects" className={cn(buttonVariants({ size: 'lg' }), 'h-10 gap-2 px-4')}>
            {t.hero.exploreProjects}
            <ArrowDown className="size-4" aria-hidden="true" />
          </Link>
          <a href={site.cvPath} download className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'h-10 gap-2 px-4')}>
            <Download className="size-4" aria-hidden="true" />
            {t.common.downloadCv}
          </a>
          <Link href="#contact" className={cn(buttonVariants({ variant: 'ghost', size: 'lg' }), 'h-10 px-4')}>
            {t.hero.contact}
          </Link>
          <span className="mx-1 hidden h-5 w-px bg-border sm:block" aria-hidden="true" />
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-md px-2 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            {t.common.github}
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-md px-2 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            {t.common.linkedin}
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
        </motion.div>

        <motion.dl
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4, ease }}
          className="mt-16 grid grid-cols-2 overflow-hidden rounded-xl border border-border bg-card/60 backdrop-blur-sm sm:mt-24 lg:grid-cols-4"
        >
          {facts.map((fact, index) => (
            <div
              key={fact.label}
              className={cn(
                'flex flex-col gap-1.5 p-5 sm:p-6',
                index % 2 === 1 && 'border-l border-border',
                index >= 2 && 'border-t border-border lg:border-t-0',
                index === 2 && 'lg:border-l',
              )}
            >
              <dt className="font-mono text-[0.7rem] tracking-widest text-muted-foreground uppercase">{fact.label}</dt>
              <dd className="text-sm font-medium text-pretty">{fact.value}</dd>
            </div>
          ))}
        </motion.dl>
      </Container>
    </section>
  )
}
