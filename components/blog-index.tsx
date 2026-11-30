'use client'

import { ArrowLeft, ArrowUpRight, PenLine } from 'lucide-react'
import Link from 'next/link'
import { getSortedPosts } from '@/content/posts'
import { useI18n } from '@/lib/i18n/locale-provider'
import type { Post } from '@/lib/types'
import { Container } from './container'
import { Reveal } from './reveal'

function formatDate(date: string, locale: string) {
  return new Intl.DateTimeFormat(locale === 'zh' ? 'zh-CN' : 'en-GB', { dateStyle: 'long' }).format(new Date(date))
}

export function BlogIndex() {
  const { t, l, locale } = useI18n()
  const posts = getSortedPosts()
  return (
    <Container className="py-16 sm:py-24">
      <Reveal className="max-w-2xl">
        <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">{t.blog.eyebrow}</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tighter text-balance sm:text-5xl">{t.blog.title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t.blog.description}</p>
      </Reveal>
      {posts.length === 0 ? (
        <Reveal className="mt-12 flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border px-6 py-16 text-center">
          <PenLine className="size-5 text-muted-foreground" aria-hidden="true" />
          <p className="text-muted-foreground">{t.blog.empty}</p>
        </Reveal>
      ) : (
        <ol className="mt-12 flex flex-col border-t border-border">
          {posts.map((post) => (
            <li key={post.slug} className="border-b border-border">
              <Link href={`/blog/${post.slug}`} className="group grid gap-2 py-8 md:grid-cols-[12rem_1fr_auto] md:gap-8">
                <time dateTime={post.date} className="font-mono text-sm text-muted-foreground">
                  {formatDate(post.date, locale)}
                </time>
                <div>
                  <h2 className="text-xl font-semibold tracking-tight group-hover:underline">{l(post.title)}</h2>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{l(post.excerpt)}</p>
                </div>
                <ArrowUpRight className="hidden size-5 text-muted-foreground md:block" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ol>
      )}
    </Container>
  )
}

export function BlogPost({ post }: { post: Post }) {
  const { t, l, locale } = useI18n()
  return (
    <Container className="py-16 sm:py-24">
      <article className="mx-auto max-w-2xl">
        <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-4" aria-hidden="true" />
          {t.blog.back}
        </Link>
        <header className="mt-10">
          <time dateTime={post.date} className="font-mono text-sm text-muted-foreground">
            {formatDate(post.date, locale)}
          </time>
          <h1 className="mt-3 text-4xl font-semibold tracking-tighter text-balance sm:text-5xl">{l(post.title)}</h1>
          {post.tags.length ? (
            <ul className="mt-5 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <li key={tag} className="rounded-md border border-border px-2 py-1 font-mono text-xs text-muted-foreground">
                  {tag}
                </li>
              ))}
            </ul>
          ) : null}
        </header>
        <div className="mt-10 flex flex-col gap-5 text-lg leading-relaxed text-foreground/85">
          {post.body.map((paragraph, index) => (
            <p key={index}>{l(paragraph)}</p>
          ))}
        </div>
      </article>
    </Container>
  )
}
