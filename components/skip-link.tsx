'use client'

import { useI18n } from '@/lib/i18n/locale-provider'

export function SkipLink() {
  const { t } = useI18n()
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:text-background"
    >
      {t.nav.skipToContent}
    </a>
  )
}
