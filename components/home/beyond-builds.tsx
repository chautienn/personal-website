'use client'

import Link from 'next/link'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { roles } from '@/lib/data'

export function BeyondBuilds() {
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-14 px-5 py-24 md:px-8 md:py-32">
      <div className="flex flex-col gap-4">
        <p className="text-xs font-semibold tracking-[0.25em] text-gold uppercase">Beyond the builds</p>
        <h2 className="max-w-3xl font-serif text-5xl leading-none text-balance md:text-7xl">
          Growing with the <em className="text-lilac">people</em> around me.
        </h2>
      </div>

      <ul className="grid gap-5 md:grid-cols-3">
        {roles.map((r, i) => (
          <motion.li
            key={r.org}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ delay: i * 0.12, type: 'spring', stiffness: 140, damping: 20 }}
            whileHover={{ y: -6 }}
            className="flex flex-col gap-5 rounded-[1.5rem] border border-primary-foreground/15 bg-primary-foreground/5 p-7"
          >
            <span
              className={
                r.status === 'Current'
                  ? 'self-start rounded-full bg-gold px-3 py-1 text-xs font-semibold text-primary'
                  : 'self-start rounded-full border border-lilac px-3 py-1 text-xs font-semibold text-lilac'
              }
            >
              {r.status}
            </span>
            <div className="flex flex-col gap-1">
              <h3 className="font-serif text-3xl leading-tight">{r.role}</h3>
              <p className="text-sm font-medium text-gold">{r.org}</p>
            </div>
            <p className="leading-relaxed text-primary-foreground/70">{r.body}</p>
          </motion.li>
        ))}
      </ul>

      <Link
        href="/journey"
        className="group inline-flex items-center gap-3 self-start rounded-full border border-gold px-6 py-3 text-base font-medium transition-colors hover:bg-gold hover:text-primary"
      >
        See my journey
        <span className="relative flex w-6 overflow-hidden">
          <ArrowRight className="size-5 transition-transform duration-300 group-hover:translate-x-6" aria-hidden="true" />
          <ArrowRight className="absolute size-5 -translate-x-6 transition-transform duration-300 group-hover:translate-x-0" aria-hidden="true" />
        </span>
      </Link>
    </div>
  )
}
