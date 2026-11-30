import { About } from '@/components/sections/about'
import { Contact } from '@/components/sections/contact'
import { Education } from '@/components/sections/education'
import { FeaturedProjects } from '@/components/sections/featured-projects'
import { Hero } from '@/components/sections/hero'
import { Skills } from '@/components/sections/skills'
import { site } from '@/content/site'

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  url: site.url,
  jobTitle: 'Computer Science Student',
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'University of Nottingham' },
    { '@type': 'CollegeOrUniversity', name: 'University of Nottingham Ningbo China' },
  ],
  knowsAbout: ['Software Engineering', 'Machine Learning', 'Artificial Intelligence'],
  knowsLanguage: ['en', 'zh'],
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, '\\u003c') }}
      />
      <Hero />
      <FeaturedProjects />
      <About />
      <Education />
      <Skills />
      <Contact />
    </>
  )
}
