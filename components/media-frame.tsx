'use client'

import { ImagePlus } from 'lucide-react'
import Image from 'next/image'
import { useI18n } from '@/lib/i18n/locale-provider'
import type { MediaItem } from '@/lib/types'
import { cn } from '@/lib/utils'
import { LocalizedText } from './localized-text'

export function MediaFrame({ item }: { item: MediaItem }) {
  const { t, l } = useI18n()
  const isMobile = item.kind === 'mobile'
  const aspect = isMobile ? 'aspect-[9/16]' : 'aspect-[16/10]'

  return (
    <figure className={cn('flex flex-col gap-3', isMobile && 'mx-auto w-full max-w-56')}>
      <div className={cn('relative overflow-hidden rounded-xl border border-border bg-muted', aspect)}>
        {item.src ? (
          <Image
            src={item.src}
            alt={item.alt ? l(item.alt) : l(item.caption)}
            fill
            sizes={isMobile ? '224px' : '(min-width: 1024px) 640px, 100vw'}
            className="object-cover"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-2 border-2 border-dashed border-border/80 text-muted-foreground [background-image:repeating-linear-gradient(135deg,transparent,transparent_10px,color-mix(in_oklch,var(--border)_50%,transparent)_10px,color-mix(in_oklch,var(--border)_50%,transparent)_11px)]">
            <ImagePlus className="size-5" aria-hidden="true" />
            <span className="font-mono text-xs tracking-wide uppercase">{t.caseStudy.mediaKinds[item.kind]}</span>
            <span className="text-xs">{t.caseStudy.mediaPlaceholder}</span>
          </div>
        )}
      </div>
      <figcaption className="text-sm text-muted-foreground">
        <LocalizedText value={item.caption} />
      </figcaption>
    </figure>
  )
}
