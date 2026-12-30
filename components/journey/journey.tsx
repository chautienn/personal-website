'use client'

import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, animate, motion, useInView, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { ArrowLeft, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { milestones } from '@/lib/data'
import { cn } from '@/lib/utils'

const VINE = 'M10 110 C 90 40, 150 40, 210 100 S 330 170, 400 100 S 520 30, 590 100 S 710 170, 780 100 S 900 40, 990 100'
const W = 1000
const H = 200
const MILESTONE_PROGRESS = milestones.map((_, i) => 0.04 + (0.92 * i) / (milestones.length - 1))

type Pt = { x: number; y: number }

const MEMORY_IMAGES = [
  { src: '/images/chert-memory-5.png', alt: 'Hackathon audience listening to a presentation' },
  { src: '/images/chert-memory-2.png', alt: 'Three teammates posing together at EmoryHacks' },
  { src: '/images/chert-memory-3.png', alt: 'Team working during the EmoryHacks event' },
  { src: '/images/chert-memory-4.png', alt: 'Emory Goizueta Business School sign' },
]

const NONPROFIT_MEMORY_IMAGES = [
  { src: '/images/nonprofit-memory-1.png', alt: 'Team presenting the nonprofit project at USC' },
]

const INITIATION_MEMORY_IMAGES = [
  { src: '/images/ktp-initiation-memory-1.png', alt: 'KTP members posing together after initiation' },
  { src: '/images/ktp-initiation-memory-2.png', alt: 'Two KTP members holding an initiation certificate' },
]

type MemoryImage = (typeof MEMORY_IMAGES)[number]

function InitiationMemoryGallery({ onExpand }: { onExpand: (image: MemoryImage) => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: false, margin: '-20% 0px -20% 0px' })
  const reducedMotion = useReducedMotion()

  return (
    <motion.div
      ref={ref}
      aria-label="More KTP initiation memories"
      role="group"
      className="mt-6 grid grid-cols-1 gap-3 md:absolute md:left-[calc(100%_+_1.5rem)] md:top-1/2 md:mt-0 md:w-[calc(100%_-_3rem)] md:-translate-y-1/2"
    >
      {INITIATION_MEMORY_IMAGES.map((image, imageIndex) => (
        <motion.button
          key={image.src}
          type="button"
          onClick={() => onExpand(image)}
          aria-label={`Expand photo: ${image.alt}`}
          aria-haspopup="dialog"
          initial={false}
          animate={
            inView
              ? { opacity: 1, x: 0, scale: 1, rotate: imageIndex === 0 ? -3 : 3 }
              : { opacity: 0, x: 90, scale: 0.82, rotate: imageIndex === 0 ? -10 : 10 }
          }
          transition={{
            type: 'spring',
            stiffness: 170,
            damping: 18,
            mass: 0.7,
            delay: inView ? imageIndex * 0.1 : imageIndex * 0.04,
          }}
          className="relative mx-auto aspect-[4/3] w-[72%] touch-manipulation overflow-hidden rounded-xl border border-border/80 bg-card text-left shadow-lg cursor-pointer focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
        >
          <motion.div
            className="pointer-events-none absolute inset-0"
            animate={
              inView && !reducedMotion
                ? {
                    y: imageIndex === 0 ? [0, -5, 0] : [0, 5, 0],
                    rotate: imageIndex === 0 ? [0, 1, 0] : [0, -1, 0],
                  }
                : { y: 0, rotate: 0 }
            }
            transition={{
              duration: 5.5,
              ease: 'easeInOut',
              repeat: inView && !reducedMotion ? Infinity : 0,
              delay: imageIndex * 0.35,
            }}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 768px) 220px, 45vw"
              className="object-cover"
            />
          </motion.div>
        </motion.button>
      ))}
    </motion.div>
  )
}

function NonprofitMemoryGallery({ onExpand }: { onExpand: (image: MemoryImage) => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: false, margin: '-20% 0px -20% 0px' })

  return (
    <motion.div
      ref={ref}
      aria-label="More nonprofit project memories"
      role="group"
      className="mt-6 grid grid-cols-1 gap-3 md:absolute md:left-auto md:right-[calc(100%_+_.5rem)] md:top-0 md:mt-0 md:w-[calc(100%_-_1rem)]"
    >
      {NONPROFIT_MEMORY_IMAGES.map((image, imageIndex) => (
        <motion.button
          key={image.src}
          type="button"
          onClick={() => onExpand(image)}
          aria-label={`Expand photo: ${image.alt}`}
          aria-haspopup="dialog"
          initial={false}
          animate={
            inView
              ? { opacity: 1, scale: 1, filter: 'blur(0px)', rotate: -2 }
              : { opacity: 0, scale: 0.72, filter: 'blur(10px)', rotate: 0 }
          }
          transition={{
            duration: 1.25,
            ease: [0.22, 1, 0.36, 1],
            delay: inView ? imageIndex * 0.09 : 0,
          }}
          className={cn(
            'relative aspect-[4/3] w-[72%] touch-manipulation overflow-hidden rounded-xl border border-border/80 bg-card text-left shadow-lg cursor-pointer focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none',
            imageIndex === 1 && 'ml-auto',
          )}
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 768px) 260px, 45vw"
            className="object-cover"
          />
        </motion.button>
      ))}
    </motion.div>
  )
}

export function Journey() {
  const pathRef = useRef<SVGPathElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const storyRef = useRef<HTMLElement>(null)
  const circleRefs = useRef<(HTMLSpanElement | null)[]>([])
  const [samples, setSamples] = useState<Pt[]>([])
  const [marker, setMarker] = useState<Pt>({ x: 10, y: 110 })
  const [dragging, setDragging] = useState(false)
  const [pulse, setPulse] = useState<string | null>(null)
  const [activeMilestone, setActiveMilestone] = useState<string | null>(null)
  const [storyActive, setStoryActive] = useState(-1)
  const [filledMilestones, setFilledMilestones] = useState<boolean[]>(milestones.map(() => false))
  const [expandedImage, setExpandedImage] = useState<MemoryImage | null>(null)
  const progress = useMotionValue(0)
  const { scrollYProgress } = useScroll({
    target: storyRef,
    offset: ['start 70%', 'end 30%'],
  })
  const storyProgress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.35 })

  useMotionValueEvent(storyProgress, 'change', (v) => {
    const story = storyRef.current
    if (!story) return
    const storyRect = story.getBoundingClientRect()
    let active = -1
    const filled = circleRefs.current.map((circle) => {
      if (!circle) return false
      const threshold = (circle.getBoundingClientRect().top - storyRect.top) / storyRect.height
      const reached = v >= threshold
      if (reached) active = circleRefs.current.indexOf(circle)
      return reached
    })
    setFilledMilestones(filled)
    setStoryActive(active)
  })

  useEffect(() => {
    const path = pathRef.current
    if (!path) return
    const len = path.getTotalLength()
    const pts = Array.from({ length: 241 }, (_, i) => {
      const p = path.getPointAtLength((len * i) / 240)
      return { x: p.x, y: p.y }
    })
    setSamples(pts)
  }, [])

  useMotionValueEvent(progress, 'change', (v) => {
    if (!samples.length) return
    setMarker(samples[Math.round(Math.min(1, Math.max(0, v)) * (samples.length - 1))])

    let closest = 0
    let closestDistance = Infinity
    MILESTONE_PROGRESS.forEach((t, i) => {
      const distance = Math.abs(v - t)
      if (distance < closestDistance) {
        closest = i
        closestDistance = distance
      }
    })
    setActiveMilestone(closestDistance < 0.012 ? milestones[closest].id : null)
  })

  useEffect(() => {
    if (!samples.length || dragging) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const forward = MILESTONE_PROGRESS.flatMap((t) => [t, t])
    const reverse = MILESTONE_PROGRESS
      .slice()
      .reverse()
      .flatMap((t) => [t, t])
    const controls = animate(progress, [progress.get(), 0, ...forward, 1, 1, ...reverse, 0], {
      duration: 36,
      ease: 'linear',
      repeat: Infinity,
      repeatType: 'loop',
    })
    return () => controls.stop()
  }, [samples, dragging, progress])

  useEffect(() => {
    if (!expandedImage) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setExpandedImage(null)
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [expandedImage])

  const nodeFor = (i: number) => {
    if (!samples.length) return null
    const t = MILESTONE_PROGRESS[i]
    return samples[Math.round(t * (samples.length - 1))]
  }

  const setFromPointer = (clientX: number) => {
    const svg = svgRef.current
    if (!svg || !samples.length) return
    const rect = svg.getBoundingClientRect()
    const x = ((clientX - rect.left) / rect.width) * W
    let best = 0
    let bestD = Infinity
    samples.forEach((p, i) => {
      const d = Math.abs(p.x - x)
      if (d < bestD) {
        bestD = d
        best = i
      }
    })
    progress.set(best / (samples.length - 1))
  }

  const jumpTo = (id: string) => {
    document.getElementById(`m-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    setPulse(null)
    requestAnimationFrame(() => setPulse(id))
  }

  return (
    <>
      <AnimatePresence>
        {expandedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={expandedImage.alt}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
            onClick={() => setExpandedImage(null)}
          >
            <button
              type="button"
              onClick={() => setExpandedImage(null)}
              aria-label="Close expanded photo"
              className="absolute top-4 right-4 z-10 flex size-11 items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-black focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
            >
              <X className="size-5" />
            </button>
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 240, damping: 24 }}
              className="relative h-[85dvh] w-full max-w-5xl"
              onClick={(event) => event.stopPropagation()}
            >
              <Image
                src={expandedImage.src}
                alt={expandedImage.alt}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <section aria-label="Journey overview" className="relative overflow-hidden bg-background">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 pt-10 md:px-8">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 self-start rounded-full border border-border bg-card px-4 py-2 text-sm font-medium transition-colors hover:border-gold"
          >
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
            Back to Home
          </Link>
          <div className="flex flex-col gap-4">
            <p className="text-xs font-semibold tracking-[0.25em] text-gold uppercase">Journey</p>
            <h1 className="max-w-4xl font-serif text-6xl leading-[0.92] text-balance md:text-8xl">
              A vine of <em>small beginnings.</em>
            </h1>
            <p className="max-w-xl leading-relaxed text-muted-foreground">
              Drag the blossom along the vine, or tap a milestone to jump to its story.
            </p>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-7xl px-2 pt-6 pb-16 md:px-8">
          <svg
            ref={svgRef}
            viewBox={`0 0 ${W} ${H}`}
            className="w-full touch-none overflow-visible select-none"
            onPointerDown={(e) => {
              setDragging(true)
              e.currentTarget.setPointerCapture(e.pointerId)
              setFromPointer(e.clientX)
            }}
            onPointerMove={(e) => dragging && setFromPointer(e.clientX)}
            onPointerUp={() => setDragging(false)}
            onPointerCancel={() => setDragging(false)}
            aria-hidden="true"
          >
            <path ref={pathRef} d={VINE} fill="none" stroke="var(--sage)" strokeWidth={3} strokeLinecap="round" />
            <path d={VINE} fill="none" stroke="var(--sage)" strokeWidth={1} strokeDasharray="2 10" transform="translate(0 8)" opacity={0.5} />
            {samples.length > 0 &&
              [30, 70, 110, 150, 190, 225].map((s, i) => {
                const p = samples[s]
                return (
                  <ellipse
                    key={s}
                    cx={p.x}
                    cy={p.y + (i % 2 ? 14 : -14)}
                    rx={12}
                    ry={5}
                    fill="var(--sage)"
                    opacity={0.55}
                    transform={`rotate(${i % 2 ? 30 : -30} ${p.x} ${p.y + (i % 2 ? 14 : -14)})`}
                  />
                )
              })}
            {milestones.map((m, i) => {
              const p = nodeFor(i)
              if (!p) return null
              const active = activeMilestone === m.id
              return (
                <circle
                  key={m.id}
                  cx={p.x}
                  cy={p.y}
                  r={active ? 10 : 7}
                  fill={active ? 'var(--gold)' : 'var(--background)'}
                  stroke={active ? 'var(--burgundy)' : 'var(--gold)'}
                  strokeWidth={3}
                  className="transition-all"
                />
              )
            })}
            <g transform={`translate(${marker.x} ${marker.y})`} className={cn('cursor-grab', dragging && 'cursor-grabbing')}>
              {Array.from({ length: 6 }).map((_, i) => (
                <ellipse key={i} cx={0} cy={-11} rx={8} ry={12} fill="var(--lilac)" stroke="var(--burgundy)" strokeOpacity={0.3} transform={`rotate(${i * 60})`} />
              ))}
              <circle r={6} fill="var(--gold)" />
            </g>
          </svg>

          <ol className="relative mt-2 flex w-full flex-wrap justify-center gap-2 md:h-20 md:block" aria-label="Milestones">
            {milestones.map((m, i) => {
              const p = nodeFor(i)
              const left = p ? (p.x / W) * 100 : (100 * i) / (milestones.length - 1)
              return (
                <li
                  key={m.id}
                  className={cn('md:absolute md:-translate-x-1/2', i % 2 ? 'md:top-10' : 'md:top-0')}
                  style={{ left: `${left}%` }}
                >
                  <button
                    type="button"
                    onClick={() => jumpTo(m.id)}
                    aria-current={activeMilestone === m.id ? 'true' : undefined}
                    className={cn(
                      'rounded-full border bg-card px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap transition-colors hover:border-gold hover:bg-lilac focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none md:px-3.5 md:text-sm',
                      activeMilestone === m.id ? 'border-gold bg-lilac' : 'border-border',
                    )}
                  >
                    {m.label}
                  </button>
                </li>
              )
            })}
          </ol>
        </div>
      </section>

      <section ref={storyRef} aria-label="Milestone stories" className="relative bg-muted px-5 py-24 md:px-8">
        <div aria-hidden="true" className="absolute inset-y-0 left-8 w-0.5 bg-sage/40 md:left-1/2 md:-translate-x-1/2" />
        <motion.div
          aria-hidden="true"
          className="absolute inset-y-0 left-8 w-0.5 origin-top bg-gold md:left-1/2 md:-translate-x-1/2"
          style={{ scaleY: storyProgress }}
        />
        <ol className="relative mx-auto flex max-w-5xl flex-col gap-16">
          {milestones.map((m, i) => (
            <li key={m.id} id={`m-${m.id}`} className="scroll-mt-28">
              <motion.article
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                className={cn('relative grid gap-6 pl-10 md:w-1/2 md:pl-0', i % 2 ? 'md:ml-auto md:pl-12' : 'md:pr-12')}
              >
                <motion.span
                  ref={(el) => {
                    circleRefs.current[i] = el
                  }}
                  aria-hidden="true"
                  className={cn(
                    'absolute top-6 left-[-0.4rem] size-4 rounded-full border-[3px] border-gold md:left-auto',
                    i % 2 ? 'md:-left-2' : 'md:-right-2',
                  )}
                  animate={{
                    backgroundColor: filledMilestones[i] ? 'var(--gold)' : 'var(--background)',
                    scale: i === storyActive ? 1.25 : 1,
                  }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                />
                <div
                  key={pulse === m.id || activeMilestone === m.id ? `p-${m.id}` : m.id}
                  className={cn(
                    'overflow-hidden rounded-[1.5rem] border bg-card shadow-lg transition-colors',
                    pulse === m.id || activeMilestone === m.id ? 'animate-gold-pulse border-gold' : 'border-border',
                  )}
                >
                  <div className={cn('relative', m.id === 'initiation-ktp' ? 'aspect-square' : 'aspect-[16/9]')}>
                    <Image src={m.image || '/placeholder.svg'} alt={m.title} fill sizes="(min-width: 768px) 480px, 90vw" className="object-cover" />
                  </div>
                  <div className="flex flex-col gap-2 p-6">
                    <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">{m.date}</p>
                    <h2 className="font-serif text-3xl leading-tight">{m.title}</h2>
                    <p className="leading-relaxed text-muted-foreground">{m.body}</p>
                  </div>
                </div>
                {m.id === 'emoryhacks' && (
                  <motion.div
                    aria-label="More EmoryHacks memories"
                    role="group"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ amount: 0.25, margin: '-12% 0px -12% 0px' }}
                    variants={{
                      hidden: { opacity: 0, y: 18 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.55, ease: 'easeOut', staggerChildren: 0.09 },
                      },
                    }}
                    className="mt-6 grid grid-cols-2 gap-3 md:absolute md:left-[calc(100%_+_1.5rem)] md:top-0 md:mt-0 md:w-[calc(100%_-_3rem)]"
                  >
                    {MEMORY_IMAGES.map((image, imageIndex) => (
                      <motion.button
                        key={image.src}
                        type="button"
                        onClick={() => setExpandedImage(image)}
                        aria-label={`Expand photo: ${image.alt}`}
                        aria-haspopup="dialog"
                        variants={{
                          hidden: { opacity: 0, scale: 0.96, y: 12 },
                          visible: {
                            opacity: 1,
                            scale: 1,
                            y: 0,
                            transition: { duration: 0.45, ease: 'easeOut' },
                          },
                        }}
                        className={cn(
                          'relative aspect-[4/3] touch-manipulation overflow-hidden rounded-xl border border-border/80 bg-card text-left shadow-md cursor-pointer focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none',
                          imageIndex === 0 && 'md:-rotate-2',
                          imageIndex === 1 && 'md:translate-y-3 md:rotate-2',
                          imageIndex === 2 && 'md:-translate-y-2 md:rotate-1',
                          imageIndex === 3 && 'md:translate-y-2 md:-rotate-2',
                        )}
                      >
                        <Image
                          src={image.src}
                          alt={image.alt}
                          fill
                          sizes="(min-width: 768px) 240px, 45vw"
                          className="object-cover"
                        />
                      </motion.button>
                    ))}
                  </motion.div>
                )}
                {m.id === 'lor' && <NonprofitMemoryGallery onExpand={setExpandedImage} />}
                {m.id === 'initiation-ktp' && <InitiationMemoryGallery onExpand={setExpandedImage} />}
              </motion.article>
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}
