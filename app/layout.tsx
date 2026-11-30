import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Providers } from '@/components/providers'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { SkipLink } from '@/components/skip-link'
import { site } from '@/content/site'
import './globals.css'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans', display: 'swap' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono', display: 'swap' })

const description =
  'Hani Sannuga — final-year BSc Computer Science student at the University of Nottingham (2027), focused on AI, machine learning and software engineering, with an exchange year at UNNC in China.'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Hani Sannuga — Computer Science Student | AI & Software Engineering',
    template: '%s — Hani Sannuga',
  },
  description,
  applicationName: 'Hani Sannuga',
  authors: [{ name: site.name }],
  creator: site.name,
  keywords: [
    'Hani Sannuga',
    'Computer Science',
    'University of Nottingham',
    'Software Engineering',
    'Machine Learning',
    'Artificial Intelligence',
    'Graduate 2027',
    'Portfolio',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    alternateLocale: ['zh_CN'],
    url: '/',
    siteName: 'Hani Sannuga',
    title: 'Hani Sannuga — Computer Science Student | AI & Software Engineering',
    description,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hani Sannuga — Computer Science Student | AI & Software Engineering',
    description,
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fcfcfa' },
    { media: '(prefers-color-scheme: dark)', color: '#0f1012' },
  ],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-dvh antialiased">
        <Providers>
          <SkipLink />
          <div className="flex min-h-dvh flex-col">
            <SiteHeader />
            <main id="main" className="flex-1">
              {children}
            </main>
            <SiteFooter />
          </div>
        </Providers>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
