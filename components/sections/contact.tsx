'use client'

import { ArrowUpRight, Check, Copy, Download, Mail } from 'lucide-react'
import { useState } from 'react'
import { Container } from '@/components/container'
import { PlaceholderBadge } from '@/components/localized-text'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { site } from '@/content/site'
import { useI18n } from '@/lib/i18n/locale-provider'

export function Contact() {
  const { t } = useI18n()
  const [copied, setCopied] = useState(false)

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const links = [
    { href: site.github, label: t.common.github, external: true },
    { href: site.linkedin, label: t.common.linkedin, external: true },
    { href: site.cvPath, label: t.common.downloadCv, download: true },
  ]

  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-border py-20 sm:py-28">
      <Container>
        <SectionHeading id="contact-title" eyebrow={t.contact.eyebrow} title={t.contact.title} description={t.contact.description} />
        <Reveal className="mt-12 grid gap-4 lg:grid-cols-[1fr_20rem]">
          <div className="flex flex-col justify-between gap-8 rounded-2xl border border-border bg-card p-6 sm:p-8">
            <div className="flex items-center gap-3 font-mono text-xs tracking-widest text-muted-foreground uppercase">
              <Mail className="size-4" aria-hidden="true" />
              {t.contact.email}
              {site.emailIsPlaceholder ? <PlaceholderBadge /> : null}
            </div>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <a
                href={`mailto:${site.email}`}
                className="text-2xl font-semibold tracking-tight break-all underline-offset-8 hover:underline sm:text-3xl lg:text-4xl"
              >
                {site.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex h-10 shrink-0 items-center gap-2 self-start rounded-lg border border-border px-4 text-sm font-medium transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none sm:self-auto"
              >
                {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
                <span aria-live="polite">{copied ? t.contact.copied : t.contact.copy}</span>
              </button>
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
            <h3 className="font-mono text-xs tracking-widest text-muted-foreground uppercase">{t.contact.elsewhere}</h3>
            <ul className="mt-4 flex flex-col">
              {links.map((link) => (
                <li key={link.label} className="border-b border-border last:border-b-0">
                  <a
                    href={link.href}
                    {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                    {...(link.download ? { download: true } : {})}
                    className="group flex items-center justify-between py-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                  >
                    {link.label}
                    {link.download ? (
                      <Download className="size-4 text-muted-foreground group-hover:text-foreground" aria-hidden="true" />
                    ) : (
                      <ArrowUpRight
                        className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
