'use client'

import { Languages, Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import { useI18n } from '@/lib/i18n/locale-provider'

const controlClass =
  'inline-flex h-9 items-center justify-center gap-1.5 rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none'

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const { t } = useI18n()
  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
      className={`${controlClass} w-9`}
      aria-label={t.controls.theme}
    >
      <Sun className="size-4 dark:hidden" aria-hidden="true" />
      <Moon className="hidden size-4 dark:block" aria-hidden="true" />
    </button>
  )
}

export function LanguageToggle() {
  const { locale, setLocale, t } = useI18n()
  const next = locale === 'en' ? 'zh' : 'en'
  return (
    <button
      type="button"
      onClick={() => setLocale(next)}
      className={`${controlClass} px-2.5 text-sm`}
      aria-label={t.controls.language}
      lang={next === 'zh' ? 'zh-Hans' : 'en'}
    >
      <Languages className="size-4" aria-hidden="true" />
      <span>{t.controls.switchTo}</span>
    </button>
  )
}
