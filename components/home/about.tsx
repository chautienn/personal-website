'use client'

import Image from 'next/image'
import { AnimatePresence, motion } from 'motion/react'
import { X } from 'lucide-react'
import { useEffect, useState } from 'react'

const photos = [
  { src: '/images/photo-library.png', alt: 'Frozen yogurt with colorful toppings', caption: 'Frozen Yogurt', rotate: -7 },
  { src: '/images/photo-hackathon.png', alt: 'Ocean sunset with orange clouds', caption: 'Sunsets', rotate: 4 },
  { src: '/images/photo-campus.png', alt: 'A woman in a pink top seated at a cafe', caption: 'DECA State Conference', rotate: -2 },
]

export function About() {
  const [active, setActive] = useState<number | null>(null)

  useEffect(() => {
    if (active === null) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setActive(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active])

  return (
    <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 py-24 md:px-8 md:py-32 lg:grid-cols-[1.1fr_0.9fr]">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8 }}
        className="woven relative flex flex-col gap-6 rounded-[1.75rem] border border-gold/40 p-8 md:p-12"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-3 rounded-[1.3rem] border border-dashed border-gold/60" />
        <p className="text-xs font-semibold tracking-[0.25em] text-gold uppercase">About</p>
        <h2 className="font-serif text-5xl leading-none md:text-6xl">
          Hi, I&apos;m <em>Chau!</em>
        </h2>
        <div className="flex flex-col gap-4 leading-relaxed text-foreground/85">
          <p>
            I&apos;m a computer science student and developer who loves turning thoughtful ideas into apps and websites
            that solve real problems. I still remember sitting at a quiet corner table in the library, waiting for coding
            to click. Watching my first program actually run felt like pure magic, and I&apos;ve been chasing that feeling
            of bringing logic to life ever since.
          </p>
          <p>
            The best advice I&apos;ve ever received is that curiosity is the root of empathy, and it shapes how I build.
            Before writing any code, I focus on asking the right questions about the people behind a problem so we can
            design something genuinely helpful together.
          </p>
          <p>
            Away from my screen, you can usually find me buried in a good book or hunting down interesting watches for my collection.
            Currently, I'm teaching myself electronics and hardware by coding and building projects with Arduino.
          </p>
          <p>I&apos;m open to internships, research, and website projects.</p>
        </div>
      </motion.div>

      <div className="relative mx-auto h-[26rem] w-full max-w-md md:h-[30rem]">
        {photos.map((p, i) => (
          <motion.button
            key={p.src}
            type="button"
            layoutId={`photo-${i}`}
            onClick={() => setActive(i)}
            aria-label={`Expand photo: ${p.caption}`}
            initial={{ opacity: 0, y: 40, rotate: 0 }}
            whileInView={{ opacity: 1, y: 0, rotate: p.rotate }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
            transition={{ type: 'spring', stiffness: 220, damping: 18, delay: i * 0.08 }}
            className="absolute w-52 rounded-md border border-border bg-card p-2.5 pb-9 shadow-xl md:w-60"
            style={{
              left: ['0%', '42%', '14%'][i],
              top: ['4%', '0%', '42%'][i],
            }}
          >
            <span className="relative block aspect-square overflow-hidden rounded-sm">
              <Image src={p.src || '/placeholder.svg'} alt={p.alt} fill sizes="240px" className="object-cover" />
            </span>
            <span className="absolute inset-x-0 bottom-2.5 text-center font-serif text-base text-foreground italic">
              {p.caption}
            </span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[55] flex items-center justify-center bg-primary/70 p-6 backdrop-blur-sm"
          >
            <motion.figure
              layoutId={`photo-${active}`}
              role="dialog"
              aria-modal="true"
              aria-label={photos[active].caption}
              onClick={(e) => e.stopPropagation()}
              animate={{ rotate: [0, -2.5, 1.5, 0] }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="relative w-full max-w-xl rounded-md bg-card p-4 pb-14 shadow-2xl"
            >
              <span className="relative block aspect-square overflow-hidden rounded-sm">
                <Image src={photos[active].src || '/placeholder.svg'} alt={photos[active].alt} fill sizes="600px" className="object-cover" />
              </span>
              <figcaption className="absolute inset-x-0 bottom-4 text-center font-serif text-2xl italic">
                {photos[active].caption}
              </figcaption>
              <button
                type="button"
                onClick={() => setActive(null)}
                autoFocus
                aria-label="Close photo"
                className="absolute -top-4 -right-4 flex size-10 items-center justify-center rounded-full border border-gold bg-primary text-primary-foreground"
              >
                <X className="size-4" />
              </button>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
