import type { MetadataRoute } from 'next'
import { posts } from '@/content/posts'
import { projects } from '@/content/projects'
import { site } from '@/content/site'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: 'monthly', priority: 1 },
    { url: `${site.url}/projects`, changeFrequency: 'monthly', priority: 0.8 },
    ...projects.map((project) => ({ url: `${site.url}/projects/${project.slug}`, changeFrequency: 'monthly' as const, priority: 0.8 })),
    { url: `${site.url}/blog`, changeFrequency: 'weekly', priority: 0.6 },
    ...posts.map((post) => ({ url: `${site.url}/blog/${post.slug}`, lastModified: post.date, priority: 0.5 })),
  ]
}
