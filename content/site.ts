/**
 * Global site details. Replace every value marked PLACEHOLDER before publishing.
 */
export const site = {
  name: 'Hani Sannuga',
  /** PLACEHOLDER: set to your production domain once deployed (no trailing slash). */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://hanisannuga.example.com',
  email: 'h.sannuga@gmail.com',
  emailIsPlaceholder: false,
  /** PLACEHOLDER: replace with your GitHub profile URL. */
  github: 'https://github.com/your-github-username',
  linkedin: 'https://www.linkedin.com/in/hani-sannuga-739885363',
  cvPath: '/cv/Hani_Sannuga_CV.docx',
  graduationYear: 2027,
} as const
