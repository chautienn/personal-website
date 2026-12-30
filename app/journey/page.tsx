import type { Metadata } from 'next'
import { Journey } from '@/components/journey/journey'
import { ContactFooter } from '@/components/site/contact-footer'

export const metadata: Metadata = {
  title: 'Journey — Chau Tien',
  description: 'The milestones that shaped how Chau Tien builds: from a first program to hackathon wins and a live nonprofit platform.',
}

export default function JourneyPage() {
  return (
    <>
      <main id="main">
        <Journey />
      </main>
      <ContactFooter />
    </>
  )
}
