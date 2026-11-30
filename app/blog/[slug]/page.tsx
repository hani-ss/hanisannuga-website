import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { BlogPost } from '@/components/blog-index'
import { getPost, posts } from '@/content/posts'

export const dynamicParams = false

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return {}
  return {
    title: post.title.en,
    description: post.excerpt.en,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: 'article', title: post.title.en, description: post.excerpt.en, publishedTime: post.date },
  }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()
  return <BlogPost post={post} />
}
