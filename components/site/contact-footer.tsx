'use client'

import { motion } from 'motion/react'
import { ArrowUpRight, FileText, Mail } from 'lucide-react'
import { Github, Linkedin } from '@/components/site/brand-icons'
import { Flower } from '@/components/botanical/flower'
import { EMAIL, EMAIL_MAILTO, GITHUB, LINKEDIN, RESUME_REQUEST_MAILTO } from '@/lib/data'

export function ContactFooter() {
  const items = [
    { label: 'Email', detail: EMAIL, icon: Mail, href: EMAIL_MAILTO, ariaLabel: `Email ${EMAIL}` },
    {
      label: 'Résumé',
      detail: 'Request by email',
      icon: FileText,
      href: RESUME_REQUEST_MAILTO,
      ariaLabel: `Email ${EMAIL} to request a resume`,
    },
    { label: 'LinkedIn', detail: 'in/chautienn', icon: Linkedin, href: LINKEDIN, ariaLabel: undefined },
    { label: 'GitHub', detail: '@chautienn', icon: Github, href: GITHUB, ariaLabel: undefined },
  ]

  return (
    <footer id="contact" className="relative overflow-hidden bg-primary text-primary-foreground">
      <div className="pointer-events-none absolute -top-24 -right-24 w-80 opacity-20 md:w-[28rem]" aria-hidden="true">
        <div className="animate-spin-slow">
          <Flower open petals={12} petalColor="var(--lilac)" innerColor="var(--gold)" centerColor="var(--gold)" className="w-full" />
        </div>
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col gap-14 px-5 py-24 md:px-8 md:py-32">
        <div className="flex flex-col gap-5">
          <p className="text-xs font-semibold tracking-[0.25em] text-gold uppercase">Contact</p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-4xl font-serif text-5xl leading-[1.02] text-balance md:text-7xl"
          >
            {"Let's create something "}
            <em className="text-lilac">meaningful</em> together.
          </motion.h2>
          <p className="max-w-xl leading-relaxed text-primary-foreground/70">
            Whether it is an internship, a research opportunity, or a website for your organization, I would love to hear
            what you are building.
          </p>
        </div>

        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => {
            const Icon = item.icon
            const inner = (
              <>
                <span className="flex size-10 items-center justify-center rounded-full border border-gold/60 text-gold">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <span className="flex flex-col text-left">
                  <span className="text-base font-semibold">{item.label}</span>
                  <span className="text-sm break-all text-primary-foreground/60">{item.detail}</span>
                </span>
                <ArrowUpRight
                  className="ml-auto size-4 shrink-0 text-gold transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </>
            )
            const cls =
              'group flex w-full items-center gap-4 rounded-2xl border border-primary-foreground/15 px-5 py-5 transition-colors hover:border-gold hover:bg-primary-foreground/5 focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none'
            return (
              <motion.li
                key={item.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i, type: 'spring', stiffness: 200, damping: 22 }}
              >
                <a
                  href={item.href}
                  target={item.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel={item.href.startsWith('mailto:') ? undefined : 'noreferrer'}
                  className={cls}
                  aria-label={item.ariaLabel}
                >
                  {inner}
                </a>
              </motion.li>
            )
          })}
        </ul>

        <div className="flex flex-col justify-between gap-3 border-t border-primary-foreground/15 pt-8 text-sm text-primary-foreground/60 md:flex-row">
          <p>© 2027 Chau Tien</p>
          <p>Designed & built with curiosity.</p>
        </div>
      </div>
    </footer>
  )
}
