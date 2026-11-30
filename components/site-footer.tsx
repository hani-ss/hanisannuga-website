'use client'

import { ArrowUp } from 'lucide-react'
import { site } from '@/content/site'
import { useI18n } from '@/lib/i18n/locale-provider'
import { Container } from './container'

export function SiteFooter() {
  const { t } = useI18n()
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-border">
      <Container className="flex flex-col gap-6 py-10 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <p>
            © {year} {site.name}. {t.footer.rights}
          </p>
          <p>{t.footer.builtWith}</p>
        </div>
        <div className="flex items-center gap-5">
          <a href={site.github} target="_blank" rel="noreferrer" className="hover:text-foreground">
            {t.common.github}
          </a>
          <a href={site.linkedin} target="_blank" rel="noreferrer" className="hover:text-foreground">
            {t.common.linkedin}
          </a>
          <a href="#main" className="inline-flex items-center gap-1.5 hover:text-foreground">
            {t.footer.backToTop}
            <ArrowUp className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </Container>
    </footer>
  )
}
