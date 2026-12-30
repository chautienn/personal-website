'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion, type PanInfo } from 'motion/react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { projects } from '@/lib/data'
import { cn } from '@/lib/utils'

export function SelectedWork() {
  const [[index, dir], setPage] = useState<[number, number]>([0, 1])
  const project = projects[index]

  const go = (next: number) => {
    if (next < 0 || next >= projects.length || next === index) return
    setPage([next, next > index ? 1 : -1])
  }

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60) go(index + 1)
    else if (info.offset.x > 60) go(index - 1)
  }

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 py-24 md:px-8 md:py-28">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="flex flex-col gap-4">
          <p className="text-xs font-semibold tracking-[0.25em] text-gold uppercase">Selected work</p>
          <h2 className="font-serif text-5xl leading-none text-balance md:text-7xl">
            A small book of <em>things I&apos;ve built.</em>
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
          Turn the pages with the tabs, the arrows, or a swipe. Click any project title to open its full case study.
        </p>
      </div>

      <div className="relative">
        <div
          role="tablist"
          aria-label="Case study pages"
          className="mb-4 flex gap-2 md:absolute md:top-10 md:-right-3 md:mb-0 md:translate-x-full md:flex-col"
        >
          {projects.map((p, i) => (
            <button
              key={p.slug}
              role="tab"
              type="button"
              aria-selected={i === index}
              onClick={() => go(i)}
              className={cn(
                'rounded-full px-4 py-2 text-xs font-semibold tracking-wide whitespace-nowrap transition-all md:rounded-l-none md:rounded-r-xl md:px-3 md:py-4 md:[writing-mode:vertical-rl]',
                i === index
                  ? 'bg-gold text-primary'
                  : 'bg-card text-muted-foreground hover:bg-lilac hover:text-foreground',
              )}
            >
              {i + 1}. {p.shortTitle}
            </button>
          ))}
        </div>

        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.12}
          onDragEnd={onDragEnd}
          className="relative grid cursor-grab overflow-hidden rounded-[1.75rem] border border-gold/50 bg-card shadow-[0_30px_80px_-40px_rgb(35_17_46/0.5)] [perspective:2200px] active:cursor-grabbing md:grid-cols-2"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/2 z-20 hidden w-10 -translate-x-1/2 bg-gradient-to-r from-transparent via-foreground/10 to-transparent md:block" />

          <motion.div
            key={`l-${index}`}
            initial={{ rotateY: dir > 0 ? 0 : 95, opacity: dir > 0 ? 0 : 1 }}
            animate={{ rotateY: 0, opacity: 1 }}
            transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
            style={{ originX: 1, transformStyle: 'preserve-3d', backfaceVisibility: 'hidden' }}
            className="relative flex flex-col gap-5 border-b border-border p-6 md:border-r md:border-b-0 md:p-10"
          >
              <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-border">
                <Image src={project.image || '/placeholder.svg'} alt={`${project.title} interface preview`} fill sizes="(min-width: 768px) 45vw, 90vw" className="object-contain" draggable={false} />
              </div>
              {project.ribbon && (
                <div className="relative -mx-6 self-start bg-gold py-2 pr-8 pl-6 text-xs font-semibold tracking-wider text-primary uppercase [clip-path:polygon(0_0,100%_0,92%_50%,100%_100%,0_100%)] md:-mx-10 md:pl-10">
                  {project.ribbon}
                </div>
              )}
              <p className="text-xs text-muted-foreground">
                Page {index + 1} of {projects.length}
              </p>
          </motion.div>

          <motion.div
            key={`r-${index}`}
            initial={{ rotateY: dir > 0 ? -95 : 0, opacity: dir > 0 ? 1 : 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
            style={{ originX: 0, transformStyle: 'preserve-3d', backfaceVisibility: 'hidden' }}
            className="relative flex flex-col gap-6 bg-card p-6 md:p-10"
          >
              <div className="flex items-center justify-between text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">
                <span>{project.category}</span>
                <span className="text-gold">{project.year}</span>
              </div>
              <Link href={`/work/${project.slug}`} className="group flex flex-col gap-2 focus-visible:outline-none">
                <h3 className="flex items-start gap-3 font-serif text-4xl leading-none transition-colors group-hover:text-burgundy group-focus-visible:underline md:text-6xl">
                  {project.title}
                  <ArrowUpRight className="mt-1 size-6 shrink-0 text-gold transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" />
                </h3>
                <p className="font-serif text-xl text-muted-foreground italic">{project.subtitle}</p>
              </Link>
              <div className="flex flex-col gap-3 text-sm leading-relaxed text-foreground/85">
                <p>{project.summary}</p>
                {project.disclosure && <p>{project.disclosure}</p>}
              </div>
              {project.links && project.links.length > 0 && (
                <div className="flex flex-wrap gap-2" aria-label="Live project links">
                  {project.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-gold px-4 py-2 text-xs font-semibold text-primary transition-colors hover:bg-gold/85"
                    >
                      {link.label}
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              )}
              <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
                {project.tech.map((t) => (
                  <li key={t} className="rounded-full border border-gold/60 bg-background px-3 py-1 text-xs font-medium">
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex items-center justify-between gap-4 pt-4">
                <Link
                  href={`/work/${project.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
                >
                  Read the case study <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => go(index - 1)}
                    disabled={index === 0}
                    aria-label="Previous page"
                    className="flex size-10 items-center justify-center rounded-full border border-border transition-colors hover:border-gold disabled:opacity-30"
                  >
                    <ArrowLeft className="size-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => go(index + 1)}
                    disabled={index === projects.length - 1}
                    aria-label="Next page"
                    className="flex size-10 items-center justify-center rounded-full border border-border transition-colors hover:border-gold disabled:opacity-30"
                  >
                    <ArrowRight className="size-4" />
                  </button>
                </div>
              </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
