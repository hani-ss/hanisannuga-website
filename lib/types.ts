export type Locale = 'en' | 'zh'

/**
 * A piece of user-facing content. `zh` falls back to `en` when omitted.
 * Set `placeholder: true` for anything that still needs real information;
 * it is rendered with a visible "Placeholder" marker on the site.
 */
export type Localized = {
  en: string
  zh?: string
  placeholder?: boolean
}

export type MediaItem = {
  kind: 'screenshot' | 'chart' | 'diagram' | 'mobile'
  caption: Localized
  /** Path under /public, e.g. "/projects/mandarintalk/home.png". Omit to render a placeholder. */
  src?: string
  alt?: Localized
}

export type ProjectSection = {
  title: Localized
  body: Localized
}

export type Project = {
  slug: string
  /** Lower numbers appear first. */
  order: number
  featured: boolean
  category: 'university' | 'personal'
  title: Localized
  tagline: Localized
  summary: Localized
  context: Localized
  period: Localized
  role: Localized
  stack: string[]
  links: {
    /** Leave undefined if the repository is private or not yet published. */
    github?: string
    live?: string
  }
  overview: Localized[]
  problem: Localized[]
  approach: ProjectSection[]
  contributions: Localized[]
  media: MediaItem[]
  results: Localized[]
  lessons: Localized[]
}

export type Post = {
  slug: string
  title: Localized
  excerpt: Localized
  /** ISO date string, e.g. "2027-01-15" */
  date: string
  tags: string[]
  /** Paragraphs of body content. */
  body: Localized[]
}
