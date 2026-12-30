'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { Github, Linkedin } from '@/components/site/brand-icons'
import { AwardBadge } from '@/components/home/award-badge'
import { GITHUB, LINKEDIN, RESUME_REQUEST_MAILTO } from '@/lib/data'

const ease = [0.22, 1, 0.36, 1] as const

const rise = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { delay: 0.12 * i, duration: 0.8, ease } }),
}

function Corner({ className }: { className: string }) {
  return (
    <span aria-hidden="true" className={`absolute size-8 ${className}`}>
      <span className="absolute inset-0 rotate-45 rounded-[60%_0] border border-gold bg-lilac/70" />
      <span className="absolute top-1/2 left-1/2 size-2 -translate-1/2 rounded-full bg-gold" />
    </span>
  )
}

export function Hero() {
  const buttons = [
    { label: 'Request Résumé', href: RESUME_REQUEST_MAILTO, external: true, primary: true },
    { label: 'See My Work', href: '#work' },
    { label: 'GitHub', href: GITHUB, external: true, icon: Github },
    { label: 'LinkedIn', href: LINKEDIN, external: true, icon: Linkedin },
    { label: 'Need a website?', href: '#websites' },
  ]

  return (
    <div id="top" className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-7xl items-center gap-14 px-5 pt-14 pb-24 md:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:pt-10">
      <div className="flex flex-col items-start gap-7">
        <motion.p
          variants={rise}
          initial="hidden"
          animate="show"
          custom={0}
          className="rounded-full border border-gold/70 bg-card px-4 py-1.5 text-[11px] font-semibold tracking-[0.22em] text-foreground uppercase"
        >
          Software, problem-solving, and design
        </motion.p>
        <motion.h1
          variants={rise}
          initial="hidden"
          animate="show"
          custom={1}
          className="font-serif text-7xl leading-[0.9] font-medium tracking-tight text-foreground sm:text-8xl lg:text-[9rem]"
        >
          Chau <em className="font-normal"><span className="mr-[0.5px]">T</span>ien</em>
        </motion.h1>
        <motion.p
          variants={rise}
          initial="hidden"
          animate="show"
          custom={2}
          className="max-w-xl text-lg leading-relaxed text-pretty text-foreground/85 md:text-xl"
        >
          {"I build thoughtful, helpful technology to solve real-world problems, from an award-winning developer tool to a live inventory platform for a children's nonprofit."}
        </motion.p>
        <motion.p
          variants={rise}
          initial="hidden"
          animate="show"
          custom={3}
          className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground"
        >
          <span>Computer Science at the University of South Carolina, Class of 2029</span>
          <span aria-hidden="true" className="text-gold">
            ·
          </span>
          <span>Lexington, SC</span>
        </motion.p>
        <motion.div variants={rise} initial="hidden" animate="show" custom={4} className="flex flex-wrap gap-3 pt-2">
          {buttons.map((b) => {
            const Icon = b.icon
            const cls = b.primary
              ? 'border-gold bg-primary text-primary-foreground hover:-translate-y-0.5'
              : 'border-foreground/20 bg-card text-foreground hover:-translate-y-0.5 hover:border-gold'
            const content = (
              <>
                {Icon && <Icon className="size-4" aria-hidden="true" />}
                {b.label}
                {b.label === 'See My Work' && <ArrowRight className="size-4 rotate-90" aria-hidden="true" />}
              </>
            )
            const className = `inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-all focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none ${cls}`
            return b.href.startsWith('mailto:') ? (
              <a key={b.label} href={b.href} className={className}>
                {content}
              </a>
            ) : b.external ? (
              <a key={b.label} href={b.href} target="_blank" rel="noreferrer" className={className}>
                {content}
              </a>
            ) : (
              <Link key={b.label} href={b.href} className={className}>
                {content}
              </Link>
            )
          })}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.94, rotate: -2 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1, delay: 0.3, ease }}
        className="relative mx-auto w-full max-w-sm"
      >
        <div className="relative rounded-[1.4rem] border-[3px] border-burgundy bg-burgundy p-2 shadow-2xl">
          <div className="rounded-[1rem] border border-gold p-1.5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[0.7rem]">
              <Image
                src="/images/portrait.png"
                alt="Portrait of Chau Tien"
                fill
                priority
                sizes="(min-width: 1024px) 384px, 90vw"
                className="object-cover"
              />
            </div>
          </div>
          <Corner className="-bottom-3 -left-3 -rotate-90" />
        </div>
        <div className="absolute -bottom-12 -left-10 md:-left-16">
          <AwardBadge />
        </div>
      </motion.div>
    </div>
  )
}
