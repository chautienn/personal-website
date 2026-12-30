'use client'

import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
  ArrowLeft,
  CalendarDays,
  CarFront,
  House,
  LockKeyhole,
  ReceiptText,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react'
import { useEffect, useState } from 'react'

const travelerNodes = [
  { label: '01', x: -118, y: -58 },
  { label: '02', x: -82, y: -88 },
  { label: '03', x: -35, y: -94 },
  { label: '04', x: 35, y: -94 },
  { label: '05', x: 82, y: -88 },
  { label: '06', x: 118, y: -58 },
]

function TripLedgerDiagram() {
  const [split, setSplit] = useState(false)
  const [paused, setPaused] = useState(false)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (paused || reducedMotion) return
    const timer = window.setInterval(() => setSplit((value) => !value), 4200)
    return () => window.clearInterval(timer)
  }, [paused, reducedMotion])

  return (
    <div className="relative overflow-hidden rounded-[1.75rem] border border-primary-foreground/15 bg-primary">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgb(200_169_106_/_0.13),transparent_42%)]" />
      <div className="relative flex flex-col items-start justify-between gap-4 px-5 pt-5 sm:flex-row sm:items-center md:px-7 md:pt-7">
        <div className="min-w-0">
          <p className="text-[10px] font-semibold tracking-[0.24em] text-gold uppercase">System sketch</p>
          <p className="mt-1 text-sm text-primary-foreground/60">
            {split ? 'Two cohorts. One shared foundation.' : 'Six riders. One shared foundation.'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-pressed={paused}
          className="rounded-full border border-primary-foreground/20 px-3 py-1.5 text-xs text-primary-foreground/70 transition-colors hover:border-gold hover:text-gold focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
        >
          {paused ? 'Play sketch' : 'Pause sketch'}
        </button>
      </div>

      <div className="relative mx-auto h-[390px] w-full max-w-2xl md:h-[440px]">
        <svg aria-hidden="true" className="absolute inset-0 h-full w-full" viewBox="0 0 640 440">
          <motion.path
            d="M320 120 C320 170 320 194 320 214"
            fill="none"
            stroke="var(--gold)"
            strokeWidth="1.5"
            strokeDasharray="5 8"
            animate={{ opacity: split ? 0.35 : 0.8 }}
          />
          <motion.path
            d="M320 214 C230 214 178 236 178 278"
            fill="none"
            stroke="var(--lilac)"
            strokeWidth="2"
            animate={{ opacity: split ? 1 : 0.12, pathLength: split ? 1 : 0 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
          />
          <motion.path
            d="M320 214 C410 214 462 236 462 278"
            fill="none"
            stroke="var(--sage)"
            strokeWidth="2"
            animate={{ opacity: split ? 1 : 0.12, pathLength: split ? 1 : 0 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
          />
          <path d="M320 214 C320 232 320 246 320 268" fill="none" stroke="var(--gold)" strokeWidth="1.5" strokeDasharray="4 7" />
        </svg>

        {travelerNodes.map((node, index) => (
          <motion.div
            key={node.label}
            aria-label={`Traveler ${node.label}`}
            className="absolute left-1/2 top-[190px] flex size-9 items-center justify-center rounded-full border border-gold/70 bg-primary text-[10px] font-semibold text-gold shadow-[0_0_18px_rgb(200_169_106_/_0.18)]"
            animate={{
              x: node.x,
              y: node.y,
              scale: split ? 0.82 : 1,
            }}
            transition={{ type: 'spring', stiffness: 150, damping: 18, delay: index * 0.035 }}
            style={{ marginLeft: -18, marginTop: -18 }}
          >
            {node.label}
          </motion.div>
        ))}

        <motion.div
          aria-label="Shared lodging, tolls, and road-trip gas"
          className="absolute left-1/2 top-[214px] flex -translate-x-1/2 items-center gap-2 rounded-full border border-gold/50 bg-primary-foreground/5 px-4 py-2 text-xs text-primary-foreground"
          animate={{ opacity: split ? 0.72 : 1, scale: split ? 0.94 : 1 }}
        >
          <CarFront className="size-4 text-gold" />
          <House className="size-4 text-gold" />
          <span>1 car · 1 house · base pool</span>
        </motion.div>

        <AnimatePresence>
          {split && (
            <>
              <motion.div
                initial={{ opacity: 0, y: 12, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.94 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="absolute top-[280px] left-3 w-[calc(50%_-_1.5rem)] rounded-2xl border border-lilac/50 bg-lilac/10 p-3 text-primary-foreground"
              >
                <div className="mb-2 flex items-center gap-2 text-lilac">
                  <CalendarDays className="size-4" />
                  <p className="text-xs font-semibold tracking-wider uppercase">Cohort A</p>
                </div>
                <p className="text-xs leading-relaxed text-primary-foreground/65">On-campus builders · sponsor meals</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 12, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.94 }}
                transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="absolute top-[280px] right-3 w-[calc(50%_-_1.5rem)] rounded-2xl border border-sage/50 bg-sage/10 p-3 text-primary-foreground"
              >
                <div className="mb-2 flex items-center gap-2 text-sage">
                  <UtensilsCrossed className="size-4" />
                  <p className="text-xs font-semibold tracking-wider uppercase">Cohort B</p>
                </div>
                <p className="text-xs leading-relaxed text-primary-foreground/65">Airbnb crew · groceries + takeout</p>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>

      <div className="relative grid grid-cols-3 gap-px border-t border-primary-foreground/10 bg-primary-foreground/10">
        {[
          { icon: CarFront, label: 'Shared base' },
          { icon: UtensilsCrossed, label: 'Schedule-aware food' },
          { icon: ReceiptText, label: 'Receipt intelligence' },
        ].map((item) => (
          <div key={item.label} className="flex items-center justify-center gap-2 bg-primary px-2 py-4 text-[10px] text-primary-foreground/55 sm:text-xs">
            <item.icon className="size-3.5 text-gold" />
            {item.label}
          </div>
        ))}
      </div>
    </div>
  )
}

export function IdeasLab() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border bg-background">
        <div aria-hidden="true" className="absolute -top-36 right-[-8rem] size-[26rem] rounded-full bg-lilac/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-5 pt-10 pb-20 md:px-8 md:pt-14 md:pb-28">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium transition-colors hover:border-gold"
          >
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
            Back to Home
          </Link>

          <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_0.55fr] lg:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.25em] text-gold uppercase">Ideas Lab</p>
              <h1 className="mt-5 max-w-4xl font-serif text-6xl leading-[0.94] text-balance md:text-8xl">
                Systems shaped by <em>real life.</em>
              </h1>
            </div>
            <div className="border-l border-gold/50 pl-6">
              <p className="max-w-md leading-relaxed text-muted-foreground">
                This is an ongoing archive of raw problems I have lived through and the systems I am designing to solve
                them—before they become polished products.
              </p>
              <p className="mt-5 font-serif text-xl italic text-burgundy">More ideas are always in the works...</p>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Featured idea" className="bg-muted px-5 py-20 md:px-8 md:py-28">
        <motion.article
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-border bg-card shadow-xl"
        >
          <div className="grid gap-10 p-6 md:p-10 lg:grid-cols-[0.78fr_1fr] lg:gap-14 lg:p-14">
            <div className="flex flex-col">
              <p className="text-xs font-semibold tracking-[0.25em] text-gold uppercase">Idea 01</p>
              <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">Cohort-Based Trip Ledger</h2>
              <p className="mt-5 leading-relaxed text-muted-foreground">
                A split-bill system that understands people do not always live the same trip.
              </p>

              <div className="mt-8 border-l border-gold/60 pl-5">
                <p className="text-xs font-semibold tracking-[0.18em] text-burgundy uppercase">The origin</p>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  Born from organizing a 6-person, 1-car hackathon road trip and shared Airbnb—where two sub-teams lived
                  on completely opposite schedules.
                </p>
              </div>

              <div className="mt-8">
                <p className="text-xs font-semibold tracking-[0.18em] text-burgundy uppercase">The flaw</p>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  Standard split-bill tools assume everyone consumes equally. The organizer becomes the human calculator,
                  untangling post-trip math and Venmo fatigue.
                </p>
              </div>

              <div className="mt-10 flex flex-wrap gap-2">
                {['Base-layer pooling', 'Schedule-aware routing', 'Uneven stays', 'AI receipt splits'].map((tag) => (
                  <span key={tag} className="rounded-full border border-border bg-muted px-3 py-1.5 text-xs text-muted-foreground">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <TripLedgerDiagram />
          </div>

          <div className="grid border-t border-border bg-muted/70 md:grid-cols-3">
            {[
              {
                number: '01',
                title: 'Base-Layer Pooling',
                copy: 'Shared lodging, tolls, and MPG-calculated road-trip gas locked in across all 6 riders—automatically.',
              },
              {
                number: '02',
                title: 'Schedule-Aware Food Routing',
                copy: 'Cohort A eats free sponsor meals on campus. Cohort B splits grocery runs and takeout. Neither subsidizes the other.',
              },
              {
                number: '03',
                title: 'The Next Layer',
                copy: 'Uneven nights and Gemini-powered grocery itemization are coming soon. Currently prototyping.',
                teaser: true,
              },
            ].map((item) => (
              <div key={item.number} className="relative flex flex-col gap-3 border-b border-border p-6 last:border-b-0 md:border-r md:border-b-0 md:p-8">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">{item.number} // Concept</p>
                  {item.teaser && <Sparkles className="size-4 text-burgundy" aria-hidden="true" />}
                </div>
                <h3 className="font-serif text-2xl">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.copy}</p>
              </div>
            ))}
          </div>
        </motion.article>
      </section>

      <section aria-label="Incoming ideas" className="bg-background px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.25em] text-gold uppercase">The archive stays open</p>
              <h2 className="mt-3 font-serif text-4xl md:text-5xl">More in the greenhouse.</h2>
            </div>
            <LockKeyhole className="size-6 text-gold" aria-hidden="true" />
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {['IDEA 02', 'INCOMING CONCEPT'].map((label, index) => (
              <motion.div
                key={label}
                animate={{ borderColor: ['rgb(228 220 211)', 'rgb(200 169 106)', 'rgb(228 220 211)'] }}
                transition={{ duration: 3.2, repeat: Infinity, delay: index * 0.7 }}
                className="relative overflow-hidden rounded-[1.5rem] border bg-card p-7 md:p-9"
              >
                <div aria-hidden="true" className="absolute inset-0 bg-[repeating-linear-gradient(135deg,transparent_0_12px,rgb(35_17_46_/_0.025)_12px_13px)]" />
                <div className="relative">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold tracking-[0.22em] text-muted-foreground uppercase">{label}</p>
                    <LockKeyhole className="size-4 text-gold" aria-hidden="true" />
                  </div>
                  <div className="mt-12 h-3 w-3/4 rounded-full bg-border" />
                  <div className="mt-3 h-3 w-1/2 rounded-full bg-border" />
                  <p className="mt-8 font-serif text-xl italic text-burgundy/70">Not ready to bloom yet.</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
