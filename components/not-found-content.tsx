'use client'

import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import { useI18n } from '@/lib/i18n/locale-provider'
import { cn } from '@/lib/utils'
import { Container } from './container'

export function NotFoundContent() {
  const { t } = useI18n()
  return (
    <Container className="flex flex-col items-start gap-5 py-32">
      <p className="font-mono text-sm text-muted-foreground">404</p>
      <h1 className="text-4xl font-semibold tracking-tighter sm:text-5xl">{t.notFound.title}</h1>
      <p className="max-w-md text-lg text-muted-foreground">{t.notFound.description}</p>
      <Link href="/" className={cn(buttonVariants({ size: 'lg' }), 'mt-2 h-10 px-4')}>
        {t.notFound.home}
      </Link>
    </Container>
  )
}
