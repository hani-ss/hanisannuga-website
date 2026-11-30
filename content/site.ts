/**
 * Global site details. Replace every value marked PLACEHOLDER before publishing.
 */
export const site = {
  name: 'Hani Sannuga',
  /** PLACEHOLDER: set to your production domain once deployed (no trailing slash). */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://hanisannuga.example.com',
  /** PLACEHOLDER: replace with your real contact email. */
  email: 'your.name@example.com',
  emailIsPlaceholder: true,
  /** PLACEHOLDER: replace with your GitHub profile URL. */
  github: 'https://github.com/your-github-username',
  /** PLACEHOLDER: replace with your LinkedIn profile URL. */
  linkedin: 'https://www.linkedin.com/in/your-linkedin-handle',
  /** Replace /public/cv/hani-sannuga-cv.pdf with your real CV (keep the file name, or update this path). */
  cvPath: '/cv/hani-sannuga-cv.pdf',
  graduationYear: 2027,
} as const
