'use client'

import { motion } from 'motion/react'
import { EmailButton } from '@/components/site/copy-email'

const steps = [
  { title: 'Tell me what you need', body: 'Share your goals, your audience, and any sites you love. No tech vocabulary required.' },
  { title: 'I design and build it', body: 'I sketch the layout, build it with modern tools, and check in with you along the way.' },
  { title: 'Launch and handoff', body: 'Your site goes live, and I walk you through updating it so it truly belongs to you.' },
]

export function Websites() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
      <div className="rounded-[2rem] border border-gold/50 bg-card p-8 shadow-[0_30px_80px_-50px_rgb(35_17_46/0.5)] md:p-14">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="flex flex-col gap-6">
            <p className="text-xs font-semibold tracking-[0.25em] text-gold uppercase">Websites</p>
            <h2 className="font-serif text-5xl leading-none text-balance md:text-6xl">
              Need a <em>website?</em>
            </h2>
            <p className="max-w-md leading-relaxed text-foreground/80">
              I build clean, thoughtful websites for student organizations, small businesses, nonprofits, and personal
              brands. Send me a note and let&apos;s talk about yours.
            </p>
            <EmailButton className="self-start" />
          </div>

          <ol className="flex flex-col gap-4">
            {steps.map((s, i) => (
              <motion.li
                key={s.title}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, type: 'spring', stiffness: 150, damping: 20 }}
                className="flex gap-5 rounded-2xl border border-border bg-background p-6"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-lilac font-serif text-xl text-foreground">
                  {i + 1}
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="text-lg font-semibold">{s.title}</h3>
                  <p className="leading-relaxed text-muted-foreground">{s.body}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  )
}
