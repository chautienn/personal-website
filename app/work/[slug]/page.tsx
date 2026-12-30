import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CaseStudy } from '@/components/case-study/case-study'
import { ContactFooter } from '@/components/site/contact-footer'
import { getNextProject, getProject, projects } from '@/lib/data'

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) return {}
  return { title: `${project.title} — Chau Tien`, description: project.summary }
}

export default async function WorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()
  const next = getNextProject(slug)
  return (
    <>
      <main id="main">
        <CaseStudy project={project} next={next} />
      </main>
      <ContactFooter />
    </>
  )
}
