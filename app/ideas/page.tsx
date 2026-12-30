import type { Metadata } from 'next'
import { IdeasLab } from '@/components/ideas/ideas-lab'
import { ContactFooter } from '@/components/site/contact-footer'

export const metadata: Metadata = {
  title: 'Ideas Lab — Chau Tien',
  description: 'An ongoing archive of raw problems and the product concepts I am exploring.',
}

export default function IdeasPage() {
  return (
    <>
      <main id="main">
        <IdeasLab />
      </main>
      <ContactFooter />
    </>
  )
}
