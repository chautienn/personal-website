'use client'

import Link from 'next/link'
import { motion, useScroll, useTransform } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { useRef, type CSSProperties } from 'react'
import type { Project } from '@/lib/data'

function FileCard({
  file,
  i,
  total,
  slug,
}: {
  file: Project['files'][number]
  i: number
  total: number
  slug: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const isLast = i === total - 1
  const scale = useTransform(scrollYProgress, [0, 1], [1, isLast ? 1 : 0.9])
  const filter = useTransform(scrollYProgress, [0, 1], ['brightness(1)', isLast ? 'brightness(1)' : 'brightness(0.85)'])

  return (
    <div ref={ref} className="pb-6 md:h-[85vh] md:pb-0">
      <motion.article
        style={{ scale, filter, '--file-card-top': `calc(6rem + ${i * 2.5}rem)` } as CSSProperties}
        className="file-card relative top-auto mx-auto flex max-w-5xl flex-col md:sticky md:top-[var(--file-card-top)]"
      >
        <span className="ml-8 self-start rounded-t-xl border border-b-0 border-gold/60 bg-lilac px-5 py-2 text-xs font-semibold tracking-widest uppercase">
          {file.label}
        </span>
        <div className="grid gap-8 rounded-[1.5rem] rounded-tl-none border border-gold/60 bg-card p-8 shadow-[0_-10px_50px_-25px_rgb(35_17_46/0.5)] md:grid-cols-[1.1fr_0.9fr] md:p-12">
          <div className="flex flex-col gap-4">
            <h3 className="font-serif text-4xl leading-tight text-balance md:text-5xl">{file.title}</h3>
            <p className="leading-relaxed text-foreground/80">{file.body}</p>
          </div>
          <ul className="flex flex-col gap-3">
            {file.points.map((pt) => (
              <li key={pt} className="flex gap-3 border-b border-dashed border-border pb-3 text-sm leading-relaxed last:border-0">
                <span className="mt-1.5 size-2 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                {pt}
              </li>
            ))}
          </ul>
          {slug === 'palmettohacks' && isLast && (
            <div className="md:col-span-2 md:flex md:justify-end">
              <Link
                href="/ideas"
                className="group inline-flex items-center gap-2 rounded-full border border-gold bg-gold px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-gold focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
              >
                More similar ideas
                <ArrowUpRight
                  className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          )}
        </div>
      </motion.article>
    </div>
  )
}

export function FileStack({ project }: { project: Project }) {
  return (
    <section aria-label="Project files" className="relative bg-background px-5 pt-24 pb-16 md:px-8">
      <div className="mx-auto mb-12 flex max-w-5xl flex-col gap-3">
        <p className="text-xs font-semibold tracking-[0.25em] text-gold uppercase">The process</p>
        <h2 className="font-serif text-5xl leading-none md:text-6xl">
          Opening the <em>files.</em>
        </h2>
      </div>
      {project.files.map((f, i) => (
        <FileCard key={f.label} file={f} i={i} total={project.files.length} slug={project.slug} />
      ))}
    </section>
  )
}
