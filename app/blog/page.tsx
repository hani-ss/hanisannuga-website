import type { Metadata } from 'next'
import { BlogIndex } from '@/components/blog-index'

export const metadata: Metadata = {
  title: 'Writing',
  description: 'Technical notes and project updates by Hani Sannuga on machine learning and software engineering.',
  alternates: { canonical: '/blog' },
}

export default function BlogPage() {
  return <BlogIndex />
}
