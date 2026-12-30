'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'motion/react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import type { Project } from '@/lib/data'
import { MiniNotes } from '@/components/case-study/mini-notes'
import { FileStack } from '@/components/case-study/file-stack'
import { BuiltWith } from '@/components/case-study/built-with'
import { ScanSafeGallery } from '@/components/case-study/scansafe-gallery'

export function CaseStudy({ project, next }: { project: Project; next: Project }) {
  const projectLinks = [
    ...(project.repoUrl ? [{ label: 'View public repository', url: project.repoUrl }] : []),
    ...(project.slug === 'toolstone' ? [] : (project.links ?? [])),
  ]
  const liveLinks = project.slug === 'toolstone' ? project.links ?? [] : []

  return (
    <>
      <section aria-label="Overview" className="mx-auto flex max-w-7xl flex-col gap-12 px-5 pt-10 pb-20 md:px-8">
        <Link
          href="/#work"
          className="group inline-flex items-center gap-2 self-start rounded-full border border-border bg-card px-4 py-2 text-sm font-medium transition-colors hover:border-gold"
        >
          <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
          Back to Home
        </Link>

        <div className="grid items-start gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-6"
          >
            <p className="text-xs font-semibold tracking-[0.25em] text-gold uppercase">{project.category}</p>
            <h1 className="font-serif text-6xl leading-[0.92] text-balance md:text-8xl">{project.title}</h1>
            <p className="font-serif text-2xl text-muted-foreground italic">{project.subtitle}</p>
            <div className="flex max-w-xl flex-col gap-3 text-lg leading-relaxed text-foreground/85">
              <p>{project.summary}</p>
              {project.disclosure && <p>{project.disclosure}</p>}
            </div>
            {liveLinks.length > 0 && (
              <div className="flex flex-wrap gap-3" aria-label="Live Toolstone demos">
                {liveLinks.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target={link.label === 'ScanSafe App' ? '_self' : '_blank'}
                    rel={link.label === 'ScanSafe App' ? undefined : 'noreferrer'}
                    className="inline-flex items-center gap-2 rounded-full border border-gold/70 bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-gold hover:bg-gold/10"
                  >
                    {link.label}
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
            <dl
              className={
                projectLinks.length > 0
                  ? 'grid grid-cols-1 items-end gap-6 border-t border-border pt-6 sm:grid-cols-[auto_1fr]'
                  : project.slug === 'palmettohacks'
                    ? 'grid grid-cols-2 gap-6 border-t border-border pt-6'
                    : 'grid grid-cols-2 gap-6 border-t border-border pt-6 sm:grid-cols-3'
              }
            >
              <div className="flex flex-col gap-1">
                <dt className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">Role</dt>
                <dd className="text-sm font-medium">{project.role}</dd>
              </div>
              {project.slug === 'palmettohacks' && (
                <div className="flex flex-col justify-center gap-1">
                  <dt className="sr-only">Website inquiry</dt>
                  <dd className="flex justify-end">
                    <Link
                      href="/#websites"
                      className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
                    >
                      Need something similar?
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </Link>
                  </dd>
                </div>
              )}
              {projectLinks.length > 0 ? (
                <dd className="flex flex-wrap gap-2 sm:justify-end">
                  {projectLinks.map((link, i) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className={
                        i === 0
                          ? 'inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5'
                          : 'inline-flex items-center gap-2 rounded-full border border-gold/60 bg-card px-5 py-2.5 text-sm font-medium transition-colors hover:border-gold hover:bg-gold/10'
                      }
                    >
                      {link.label}
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  ))}
                </dd>
              ) : project.slug === 'palmettohacks' ? null : (
                <>
                  {[
                    ['Timeline', project.timeline],
                    ['Year', project.year],
                  ].map(([k, v]) => (
                    <div key={k} className="flex flex-col gap-1">
                      <dt className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">{k}</dt>
                      <dd className="text-sm font-medium">{v}</dd>
                    </div>
                  ))}
                </>
              )}
            </dl>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="relative lg:mt-10"
          >
            <div className="relative aspect-[16/9] overflow-hidden rounded-[1.5rem] border border-gold/50 shadow-2xl">
              <Image src={project.image || '/placeholder.svg'} alt={`${project.title} interface preview`} fill priority sizes="(min-width: 1024px) 45vw, 90vw" className="object-contain" />
            </div>
            {project.ribbon && (
              <div className="absolute -top-4 -right-2 rotate-3 rounded-full border border-primary/20 bg-gold px-4 py-2 text-xs font-semibold tracking-wider text-primary uppercase shadow-lg">
                {project.ribbon}
              </div>
            )}
            {project.roleHighlights && (
              <div className="woven relative mt-6 flex flex-col gap-4 rounded-[1.5rem] border border-gold/40 p-6 md:p-8">
                <div aria-hidden="true" className="pointer-events-none absolute inset-3 rounded-[1.1rem] border border-dashed border-gold/60" />
                <p className="text-xs font-semibold tracking-[0.25em] text-gold uppercase">What I built</p>
                <ul className="flex flex-col gap-3">
                  {project.roleHighlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3 text-sm leading-relaxed text-foreground/85">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      <MiniNotes project={project} />
      {project.slug === 'toolstone' && <ScanSafeGallery />}
      <FileStack project={project} />
      <BuiltWith key={project.slug} project={project} />

      <section aria-label="Next project" className="bg-background">
        <Link
          href={`/work/${next.slug}`}
          className="group mx-auto flex max-w-7xl flex-col gap-3 px-5 py-20 md:flex-row md:items-end md:justify-between md:px-8 md:py-28"
        >
          <div className="flex flex-col gap-3">
            <span className="text-xs font-semibold tracking-[0.25em] text-gold uppercase">Next project</span>
            <span className="font-serif text-5xl leading-none transition-colors group-hover:text-burgundy md:text-7xl">
              {next.title}
            </span>
            <span className="font-serif text-xl text-muted-foreground italic">{next.subtitle}</span>
          </div>
          <span className="flex size-16 items-center justify-center rounded-full border border-gold transition-all group-hover:bg-primary group-hover:text-primary-foreground md:size-20">
            <ArrowRight className="size-6 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </span>
        </Link>
      </section>
    </>
  )
}
