import type { Post } from '@/lib/types'

/**
 * Technical blog posts. Add an object to this array to publish a new post —
 * see README.md for a template. Posts are sorted by date (newest first).
 */
export const posts: Post[] = []

export function getSortedPosts() {
  return [...posts].sort((a, b) => b.date.localeCompare(a.date))
}

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug)
}
