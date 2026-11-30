'use client'

import { useI18n } from '@/lib/i18n/locale-provider'
import type { Localized } from '@/lib/types'
import { cn } from '@/lib/utils'

export function PlaceholderBadge({ className }: { className?: string }) {
  const { t } = useI18n()
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center rounded-sm bg-placeholder px-1.5 py-0.5 align-middle font-mono text-[0.65rem] font-medium tracking-wide text-placeholder-foreground uppercase',
        className,
      )}
    >
      {t.common.placeholder}
    </span>
  )
}

/** Renders localized content, visibly marking anything flagged as a placeholder. */
export function LocalizedText({ value, className }: { value: Localized; className?: string }) {
  const { l } = useI18n()
  if (!value.placeholder) return <span className={className}>{l(value)}</span>
  return (
    <span className={cn('text-muted-foreground italic', className)}>
      <PlaceholderBadge className="mr-2 not-italic" />
      {l(value)}
    </span>
  )
}
