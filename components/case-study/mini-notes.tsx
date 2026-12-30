'use client'

import { motion, useInView, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import type { Project } from '@/lib/data'
import { cn } from '@/lib/utils'

type Note = Project['notes'][number]

const FAN_PHOTOS = [
  { src: '/images/lor-note-forms.png', width: 910, height: 742, alt: 'Jotform menu with Lowcountry and Midlands inventory and referral forms' },
  { src: '/images/lor-note-solution-summary.png', width: 698, height: 588, alt: 'Annual inventory summary card for Lowcountry Orphan Relief' },
  { src: '/images/lor-note-signout.png', width: 1190, height: 684, alt: 'Signed-out screen with a sign-in button' },
] as const

function windowFor(i: number, total: number) {
  const span = 1 / total
  const start = i * span
  return [start, start + span * 0.25, start + span * 0.8, start + span] as const
}

function FanNote({ note, i, total, progress }: { note: Note; i: number; total: number; progress: MotionValue<number> }) {
  const [activeFile, setActiveFile] = useState<'photo' | 'description'>('description')
  const touchStart = useRef<{ x: number; y: number } | null>(null)
  useMotionValueEvent(progress, 'change', () => setActiveFile('description'))
  const [a, b] = windowFor(i, total)
  const rotate = useTransform(progress, [a, b], [i === 0 ? -8 : i === 2 ? 8 : 0, i === 0 ? -2 : i === 2 ? 2 : 0])
  const x = useTransform(progress, [a, b], [i === 0 ? '-12%' : i === 2 ? '12%' : '0%', '0%'])
  const opacity = useTransform(progress, [Math.max(0, a - 0.05), a + 0.02], [0, 1])
  const y = useTransform(progress, [a, b], [80, 0])
  const flapRotate = useTransform(progress, [a, b], [0, 18])
  const photo = FAN_PHOTOS[i]

  return (
    <motion.article
      style={{ rotate, x, y, opacity, originY: 1.4 }}
      className="relative flex w-[min(86vw,22rem)] shrink-0 flex-col md:w-[22rem]"
    >
      <div
        className="relative mb-5 h-72 touch-pan-y"
        style={{ perspective: '900px' }}
        onTouchStart={(event) => {
          const touch = event.touches[0]
          touchStart.current = { x: touch.clientX, y: touch.clientY }
        }}
        onTouchEnd={(event) => {
          const start = touchStart.current
          const touch = event.changedTouches[0]
          touchStart.current = null
          if (!start || !touch) return

          const horizontalDistance = touch.clientX - start.x
          const verticalDistance = touch.clientY - start.y
          if (Math.abs(horizontalDistance) < 45 || Math.abs(horizontalDistance) <= Math.abs(verticalDistance)) return

          setActiveFile(horizontalDistance < 0 ? 'photo' : 'description')
        }}
        onTouchCancel={() => {
          touchStart.current = null
        }}
      >
        <motion.div
          animate={{
            y: activeFile === 'photo' ? -18 : 72,
            scale: activeFile === 'photo' ? 1 : 0.9,
            opacity: activeFile === 'photo' ? 1 : 0,
          }}
          transition={{ type: 'spring', stiffness: 220, damping: 24 }}
          style={{ zIndex: 4 }}
          className="absolute inset-x-3 top-0 h-64 overflow-hidden rounded-[1rem] border border-white/80 bg-[#f5f6f3] shadow-[0_18px_45px_-24px_rgb(35_17_46/0.7)]"
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            className="h-full w-full object-contain"
            sizes="(min-width: 768px) 22rem, 86vw"
          />
        </motion.div>

        <motion.div
          animate={{
            y: activeFile === 'description' ? -18 : 72,
            scale: activeFile === 'description' ? 1 : 0.9,
            opacity: activeFile === 'description' ? 1 : 0,
          }}
          transition={{ type: 'spring', stiffness: 220, damping: 24 }}
          style={{ zIndex: 4 }}
          className="absolute inset-x-3 top-0 h-64 overflow-hidden rounded-[1rem] border border-white/80 bg-white p-5 shadow-[0_18px_45px_-24px_rgb(35_17_46/0.7)]"
        >
          {note.eyebrow && <p className="mb-1 font-mono text-[0.65rem] font-semibold tracking-widest text-gold uppercase">{note.eyebrow}</p>}
          <h3 className="mb-3 font-serif text-2xl leading-tight">{note.title}</h3>
          <p className="text-sm leading-relaxed text-muted-foreground">{note.body}</p>
        </motion.div>

        <div className="absolute inset-x-3 bottom-0 h-32 rounded-[1.1rem] border border-burgundy/15 bg-[#f2bfd2] shadow-[0_22px_45px_-24px_rgb(35_17_46/0.55)]" style={{ zIndex: 2 }}>
          <div className="absolute inset-0 overflow-hidden rounded-[1.1rem]" aria-hidden="true">
            <div className="absolute inset-x-0 top-0 h-full bg-[linear-gradient(35deg,transparent_49.5%,rgb(110_31_51/0.12)_50%,transparent_50.5%)]" />
            <div className="absolute inset-x-0 top-0 h-full bg-[linear-gradient(-35deg,transparent_49.5%,rgb(110_31_51/0.12)_50%,transparent_50.5%)]" />
          </div>
          <motion.div
            style={{ rotateX: flapRotate, transformOrigin: 'top', zIndex: 3 }}
            className="absolute inset-x-0 top-0 h-24 bg-[#df91b1] [clip-path:polygon(0_0,50%_68%,100%_0)]"
            aria-hidden="true"
          />
          <div className="absolute right-5 bottom-5 h-2 w-16 rounded-full bg-burgundy/15" aria-hidden="true" />
        </div>

        <div className="absolute inset-x-5 bottom-4 flex justify-center gap-2" style={{ zIndex: 5 }}>
          {(['description', 'photo'] as const).map((file) => (
            <button
              key={file}
              type="button"
              aria-pressed={activeFile === file}
              onClick={() => setActiveFile(file)}
              className={cn(
                'rounded-full px-3 py-1.5 text-[0.65rem] font-semibold tracking-wide uppercase transition-colors',
                activeFile === file ? 'bg-burgundy text-white' : 'bg-white/85 text-burgundy hover:bg-white',
              )}
            >
              {file}
            </button>
          ))}
        </div>
        <p className="absolute right-5 bottom-14 left-5 text-center text-[0.62rem] font-medium tracking-wide text-burgundy/70 md:hidden" aria-hidden="true">
          Swipe to switch
        </p>
      </div>
    </motion.article>
  )
}

function BlueprintNote({ note, i, total, progress }: { note: Note; i: number; total: number; progress: MotionValue<number> }) {
  const [a, b, c, d] = windowFor(i, total)
  const fromLeft = i % 2 === 0
  const xRaw = useTransform(progress, [a, b, c, d], [fromLeft ? -120 : 120, 0, 0, fromLeft ? -40 : 40])
  const x = useSpring(xRaw, { stiffness: 180, damping: 18 })
  const opacity = useTransform(progress, [a, b, c, d], [0, 1, 1, i === total - 1 ? 1 : 0])
  return (
    <motion.article
      style={{ x, opacity }}
      className={cn(
        'absolute w-64 border-l-2 border-gold bg-primary/90 p-5 text-primary-foreground md:w-80',
        fromLeft ? 'left-4 md:left-10' : 'right-4 md:right-10',
        ['top-[12%]', 'top-[40%]', 'top-[66%]'][i],
      )}
    >
      <h3 className="mb-2 font-mono text-xs tracking-widest text-gold uppercase">{note.title}</h3>
      <p className="font-serif text-lg leading-snug">{note.body}</p>
    </motion.article>
  )
}

function Ticker({ value, progress, at }: { value: number; progress: MotionValue<number>; at: number }) {
  const [display, setDisplay] = useState(0)
  const raw = useTransform(progress, [at, at + 0.15], [0, value])
  useMotionValueEvent(raw, 'change', (v) => setDisplay(Math.round(Math.min(value, Math.max(0, v)))))
  return <span className="font-serif text-7xl leading-none tabular-nums md:text-8xl">{display}</span>
}

function MobileTicker({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView || value === 0) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      setDisplay(value)
      return
    }

    let frame = 0
    const startedAt = performance.now()
    const duration = 900
    const animate = (now: number) => {
      const elapsed = Math.min(1, (now - startedAt) / duration)
      const eased = 1 - (1 - elapsed) ** 3
      setDisplay(Math.round(value * eased))
      if (elapsed < 1) frame = requestAnimationFrame(animate)
    }
    frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [inView, value])

  return (
    <span ref={ref} className="font-serif text-6xl leading-none tabular-nums">
      {display}
    </span>
  )
}

function MagneticNote({ note, i, total, progress }: { note: Note; i: number; total: number; progress: MotionValue<number> }) {
  const [a, b] = windowFor(i, total)
  const xRaw = useTransform(progress, [a, b], ['110vw', '0vw'])
  const x = useSpring(xRaw, { stiffness: 120, damping: 16, mass: 0.8 })
  return (
    <motion.article
      style={{ x }}
      className="flex w-full flex-col gap-4 rounded-[1.5rem] border border-sage/40 bg-card p-7 shadow-xl md:w-80"
    >
      {note.stat && (
        <div className="flex items-baseline gap-2 text-sage">
          <Ticker value={note.stat.value} progress={progress} at={a} />
          <span className="text-sm font-semibold text-muted-foreground">{note.stat.label}</span>
        </div>
      )}
      <h3 className="font-serif text-2xl leading-tight">{note.title}</h3>
      <p className="text-sm leading-relaxed text-muted-foreground">{note.body}</p>
    </motion.article>
  )
}

function MobileNotes({ project }: { project: Project }) {
  return (
    <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-5 px-5 pt-8 pb-12 md:hidden">
      {project.notes.map((note, i) => (
        <article
          key={note.title}
          className={cn(
            'rounded-[1.5rem] border p-6 shadow-lg',
            project.motif === 'blueprint'
              ? 'border-gold/50 bg-primary/95 text-primary-foreground'
              : project.motif === 'magnetic'
                ? 'border-sage/40 bg-card'
                : 'border-white/70 bg-card/90',
          )}
        >
          {project.motif === 'fan' && FAN_PHOTOS[i] && (
            <div className="relative mb-5 aspect-[4/3] overflow-hidden rounded-xl border border-white/80 bg-[#f5f6f3]">
              <Image
                src={FAN_PHOTOS[i].src}
                alt={FAN_PHOTOS[i].alt}
                fill
                sizes="(max-width: 767px) calc(100vw - 5rem)"
                className="object-contain"
              />
            </div>
          )}
          {note.stat && (
            <p className="mb-3 text-sage">
              <MobileTicker value={note.stat.value} />
              {note.stat.suffix}
              <span className="ml-2 align-middle font-sans text-sm font-semibold text-muted-foreground">{note.stat.label}</span>
            </p>
          )}
          {note.eyebrow && (
            <p className={cn('mb-2 text-xs font-semibold tracking-widest uppercase', project.motif === 'blueprint' ? 'text-gold' : 'text-burgundy')}>
              {note.eyebrow}
            </p>
          )}
          <h3 className="font-serif text-2xl leading-tight">{note.title}</h3>
          <p className={cn('mt-3 text-sm leading-relaxed', project.motif === 'blueprint' ? 'text-primary-foreground/75' : 'text-muted-foreground')}>
            {note.body}
          </p>
        </article>
      ))}
    </div>
  )
}

function MobileFanGrass() {
  return (
    <div aria-hidden="true" className="pointer-events-none relative h-28 overflow-hidden md:hidden">
      {Array.from({ length: 10 }, (_, i) => (
        <span
          key={i}
          className="absolute bottom-0 origin-bottom animate-sway"
          style={{
            left: `${5 + i * 10}%`,
            height: `${58 + (i % 4) * 12}px`,
            width: '22px',
            animationDelay: `${(i % 5) * -0.7}s`,
            animationDuration: `${5.2 + (i % 3) * 0.6}s`,
          }}
        >
          <span className="absolute bottom-0 left-1/2 h-[calc(100%-12px)] w-1 -translate-x-1/2 rounded-full bg-[#5f7d55]" />
          <span className="absolute top-0 left-1/2 size-5 -translate-x-1/2">
            {[0, 1, 2, 3, 4].map((petal) => (
              <span
                key={petal}
                className="absolute top-1/2 left-1/2 size-2.5 rounded-full"
                style={{
                  backgroundColor: i % 3 === 0 ? '#e8c5d8' : i % 3 === 1 ? '#6e1f33' : '#c8a96a',
                  transform: `translate(-50%, -50%) rotate(${petal * 72}deg) translateY(-7px)`,
                }}
              />
            ))}
            <span className="absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c8a96a]" />
          </span>
        </span>
      ))}
    </div>
  )
}

function BlueprintIllustration({ progress }: { progress: MotionValue<number> }) {
  const draw = useTransform(progress, [0, 0.9], [0, 1])
  const seal = useTransform(progress, [0.75, 1], [0, 1])

  return (
    <svg viewBox="0 0 400 600" className="h-full w-full" aria-hidden="true" fill="none">
      <motion.path
        d="M200 590 C 200 480, 170 420, 200 340 C 230 260, 160 220, 200 120"
        stroke="var(--gold)"
        strokeWidth={2}
        style={{ pathLength: draw }}
      />
      {[
        'M196 470 C 140 450, 110 410, 120 380 C 160 390, 190 420, 196 470',
        'M206 330 C 260 310, 290 270, 280 240 C 240 250, 210 290, 206 330',
        'M196 220 C 150 200, 130 170, 140 150 C 170 160, 190 190, 196 220',
      ].map((d, i) => (
        <motion.path key={i} d={d} stroke="var(--lilac)" strokeWidth={1.5} style={{ pathLength: draw }} />
      ))}
      <motion.circle cx={200} cy={90} r={34} stroke="var(--gold)" strokeWidth={2} style={{ pathLength: seal }} />
      <motion.circle cx={200} cy={90} r={26} stroke="var(--gold)" strokeWidth={1} strokeDasharray="3 4" style={{ pathLength: seal }} />
      <motion.text x={200} y={95} textAnchor="middle" fill="var(--gold)" fontSize={14} fontFamily="serif" style={{ opacity: seal }}>
        WINNER
      </motion.text>
    </svg>
  )
}

function CoffeeAssembly({ progress, total }: { progress: MotionValue<number>; total: number }) {
  const [cupStart, cupEnd] = windowFor(0, total)
  const [creamStart, creamEnd] = windowFor(1, total)
  const [handStart, handEnd] = windowFor(2, total)
  const creamOpacity = useTransform(progress, [creamStart, creamEnd], [0, 1])
  const creamY = useTransform(progress, [creamStart, creamEnd], [18, 0])
  const cupOpacity = useTransform(progress, [cupStart, cupEnd], [0, 1])
  const cupY = useTransform(progress, [cupStart, cupEnd], [36, 0])
  const handOpacity = useTransform(progress, [handStart, handEnd], [0, 1])
  const handX = useTransform(progress, [handStart, handEnd], [150, 0])

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-0 flex h-[70%] justify-center md:h-[46%]">
      <svg viewBox="0 0 600 280" className="h-full w-full max-w-[56rem]" fill="none">
        <rect x="44" y="28" width="144" height="118" rx="12" fill="#fff9ed" fillOpacity=".58" stroke="#b88967" strokeOpacity=".45" strokeWidth="3" />
        <path d="M116 29v116M45 86h142" stroke="#b88967" strokeOpacity=".42" strokeWidth="3" />
        <circle cx="81" cy="59" r="15" fill="#e7b964" fillOpacity=".9" />
        <path d="M81 34v-8m0 66v-8M56 59h-8m66 0h-8M63 41l-6-6m48 48-6-6m-36-36-6-6m48 48-6-6" stroke="#d9a866" strokeWidth="3" strokeLinecap="round" />

        <path d="M264 0v20M340 0v20" stroke="#8c6249" strokeOpacity=".75" strokeWidth="3" />
        <path d="M242 20h44l-8 31h-28zm76 0h44l-8 31h-28z" fill="#d9a866" fillOpacity=".95" stroke="#8c6249" strokeOpacity=".55" strokeWidth="2" />
        <ellipse cx="264" cy="52" rx="23" ry="5" fill="#fff1ca" fillOpacity=".9" />
        <ellipse cx="340" cy="52" rx="23" ry="5" fill="#fff1ca" fillOpacity=".9" />

        <rect x="444" y="36" width="112" height="68" rx="8" fill="#6e1f33" fillOpacity=".88" />
        <text x="500" y="66" textAnchor="middle" fill="#f4d8a0" fontSize="14" fontFamily="serif" letterSpacing="3">
          CAFÉ
        </text>
        <text x="500" y="86" textAnchor="middle" fill="#f4d8a0" fillOpacity=".8" fontSize="8" fontFamily="sans-serif" letterSpacing="1.5">
          FRESHLY BREWED
        </text>

        <path d="M0 186h600v94H0z" fill="#8a5c43" fillOpacity=".82" />
        <path d="M0 186h600" stroke="#c19470" strokeWidth="5" />
        <path d="M0 204h600" stroke="#704a39" strokeOpacity=".3" strokeWidth="2" />

        <ellipse cx="305" cy="226" rx="98" ry="15" fill="#5f3d31" fillOpacity=".2" />
        <ellipse cx="305" cy="222" rx="77" ry="12" fill="#f7e7d1" stroke="#b88967" strokeWidth="3" />

        <motion.g style={{ opacity: cupOpacity, y: cupY }}>
          <path d="M357 132c56-8 55 66-4 61" stroke="#6e1f33" strokeWidth="12" strokeLinecap="round" />
          <path d="M245 111h120l-15 107c-29 15-62 15-90 0z" fill="#fff9ed" stroke="#6e1f33" strokeWidth="4" strokeLinejoin="round" />
          <ellipse cx="305" cy="112" rx="60" ry="12" fill="#684332" />
          <path d="M252 151h106l-7 45c-29 12-62 12-91 0z" fill="#8b3f38" />
          <path d="M251 151h106m-99 43c31 11 61 11 91 0" stroke="#d8b16e" strokeWidth="3" />
          <text x="305" y="181" textAnchor="middle" fill="#fff2d8" fontSize="12" fontFamily="serif" letterSpacing="2">
            ROAM
          </text>
        </motion.g>

        <motion.g style={{ opacity: creamOpacity, y: creamY }}>
          <path
            d="M254 140c-11-10-3-22 9-20-7-15 5-25 17-17 0-17 18-22 25-7 8-17 27-13 28 3 13-7 25 4 18 17 13 3 14 17 1 24-23 7-78 7-98 0z"
            fill="#fffdf7"
            stroke="#e2cdb5"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path d="M278 129c7-5 15-4 20 1m6-20c8-5 15-1 16 6m-45 20c18 4 42 4 57 0" stroke="#ead9c6" strokeWidth="3" strokeLinecap="round" />
        </motion.g>

        <motion.g style={{ opacity: handOpacity, x: handX }}>
          <path d="M600 135h-48c-21 0-37 11-55 26l-35 31 38 47 63-38h37z" fill="#6e1f33" />
          <path d="M509 189c-18-9-34-21-49-34l-28-24c-7-6-15-3-16 4-1 5 5 10 11 15l20 17-21-9c-8-3-14 4-10 11l25 20-15-4c-8-2-12 6-6 12 14 14 31 24 45 27 16 3 29-4 41-13l22-18z" fill="#e8b391" stroke="#b9785a" strokeWidth="3" strokeLinejoin="round" />
          <path d="m440 155-87-30" stroke="#c8a96a" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="348" cy="124" rx="10" ry="6" transform="rotate(19 348 124)" fill="#d9c6a7" stroke="#a9855a" strokeWidth="2" />
        </motion.g>
      </svg>
    </div>
  )
}

export function MiniNotes({ project }: { project: Project }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const total = project.notes.length
  const dark = project.motif === 'blueprint'

  const breezeA = useTransform(scrollYProgress, [0, 1], [80, -160])
  const breezeB = useTransform(scrollYProgress, [0, 1], [-40, 120])
  const forestOpacity = useTransform(scrollYProgress, [0.35, 1], [0, 1])

  return (
    <section
      ref={ref}
      aria-label="Design notes"
      className={cn(
        'relative h-auto md:h-[260vh]',
        dark ? 'bg-primary' : project.motif === 'fan' ? 'fan-landscape' : project.motif === 'magnetic' ? 'cafe-landscape' : 'bg-muted',
      )}
    >
      <div className={cn('relative flex flex-col overflow-visible md:sticky md:top-16 md:h-[calc(100svh-4rem)] md:overflow-hidden', dark && 'blueprint-grid')}>
        {project.motif === 'fan' && (
          <motion.div
            aria-hidden="true"
            style={{ opacity: forestOpacity }}
            className="absolute inset-0 bg-[linear-gradient(180deg,#91ad78_0%,#2f6548_38%,#123e2a_100%)]"
          />
        )}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-10 md:px-8">
          <p className={cn('text-xs font-semibold tracking-[0.25em] uppercase', dark ? 'text-gold' : 'text-burgundy')}>
            {project.motif === 'fan' && 'Notes, fanned out'}
            {project.motif === 'blueprint' && 'Blueprint margins'}
            {project.motif === 'magnetic' && 'By the numbers'}
          </p>
        </div>

        <MobileNotes project={project} />

        {project.motif === 'fan' && <MobileFanGrass />}
        {project.motif === 'blueprint' && (
          <div aria-label="Toolstone winner blueprint illustration" className="relative h-[34rem] overflow-hidden md:hidden">
            <BlueprintIllustration progress={scrollYProgress} />
          </div>
        )}
        {project.motif === 'magnetic' && (
          <div className="relative h-72 overflow-hidden md:hidden">
            <CoffeeAssembly progress={scrollYProgress} total={total} />
          </div>
        )}

        {project.motif === 'fan' && (
          <div className="relative z-10 hidden flex-1 items-center overflow-hidden md:flex">
            <motion.div style={{ y: breezeA }} aria-hidden="true" className="absolute top-[18%] left-[10%] h-12 w-28 rounded-full bg-white/55 blur-[1px]" />
            <motion.div style={{ y: breezeB }} aria-hidden="true" className="absolute top-[28%] right-[8%] h-9 w-24 rounded-full bg-white/45 blur-[1px]" />
            <div className="mx-auto flex w-full max-w-7xl gap-5 overflow-x-auto px-5 pb-8 md:grid md:grid-cols-3 md:overflow-visible md:px-8">
              {project.notes.map((n, i) => (
                <FanNote key={n.title} note={n} i={i} total={total} progress={scrollYProgress} />
              ))}
            </div>
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-24">
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((flower) => {
                const colors = ['#e8c5d8', '#6e1f33', '#23112e']
                const color = colors[flower % colors.length]
                return (
                  <span
                    key={flower}
                    className="absolute bottom-0 origin-bottom animate-sway"
                    style={{
                      left: `${flower * 9}%`,
                      height: `${44 + (flower % 4) * 10}px`,
                      width: '24px',
                      animationDelay: `${(flower % 5) * -0.7}s`,
                    }}
                  >
                    <span className="absolute bottom-0 left-1/2 h-[calc(100%-17px)] w-1 -translate-x-1/2 rounded-full bg-[#5f7d55]" />
                    <span className="absolute top-0 left-1/2 size-5 -translate-x-1/2">
                      {[0, 1, 2, 3, 4].map((petal) => (
                        <span
                          key={petal}
                          className="absolute left-1/2 top-1/2 size-2.5 rounded-full"
                          style={{
                            backgroundColor: color,
                            transform: `translate(-50%, -50%) rotate(${petal * 72}deg) translateY(-7px)`,
                          }}
                        />
                      ))}
                      <span className="absolute left-1/2 top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c8a96a]" />
                    </span>
                  </span>
                )
              })}
            </div>
          </div>
        )}

        {project.motif === 'blueprint' && (
          <div className="relative hidden flex-1 md:block">
            <div className="absolute top-1/2 left-1/2 aspect-[2/3] h-[85%] -translate-1/2">
              <BlueprintIllustration progress={scrollYProgress} />
            </div>
            {project.notes.map((n, i) => (
              <BlueprintNote key={n.title} note={n} i={i} total={total} progress={scrollYProgress} />
            ))}
          </div>
        )}

        {project.motif === 'magnetic' && (
          <div className="relative mx-auto hidden w-full max-w-7xl flex-1 items-center justify-center overflow-hidden px-5 md:flex md:px-8">
            <CoffeeAssembly progress={scrollYProgress} total={total} />
            <div className="relative z-10 flex w-full -translate-y-24 flex-col items-center justify-center gap-4 md:flex-row md:gap-6 md:-translate-y-48">
              {project.notes.map((n, i) => (
                <MagneticNote key={n.title} note={n} i={i} total={total} progress={scrollYProgress} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
