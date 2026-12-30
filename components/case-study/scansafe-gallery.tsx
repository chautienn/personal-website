'use client'

import Image from 'next/image'
import { AnimatePresence, motion } from 'motion/react'
import { Expand, Pause, Play, X } from 'lucide-react'
import { useEffect, useState } from 'react'

const screenshots = [
  { src: '/images/scansafe-1.png', alt: 'ScanSafe link safety checker home screen', width: 1250, height: 768 },
  { src: '/images/scansafe-2.png', alt: 'ScanSafe scam map near you', width: 1390, height: 757 },
  { src: '/images/scansafe-3.png', alt: 'ScanSafe live safety statistics', width: 1386, height: 638 },
  { src: '/images/scansafe-4.png', alt: 'ScanSafe 24-hour scam activity chart', width: 1236, height: 768 },
  { src: '/images/scansafe-5.png', alt: 'ScanSafe link checking call to action', width: 1382, height: 644 },
  { src: '/images/scansafe-6.png', alt: 'ScanSafe feature overview', width: 1262, height: 768 },
]

export function ScanSafeGallery() {
  const [paused, setPaused] = useState(false)
  const [selected, setSelected] = useState<(typeof screenshots)[number] | null>(null)

  useEffect(() => {
    if (!selected) return
    const previousOverflow = document.body.style.overflow
    const onKeyDown = (event: KeyboardEvent) => event.key === 'Escape' && setSelected(null)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selected])

  return (
    <section aria-labelledby="scansafe-gallery-title" className="overflow-hidden bg-primary py-20 text-primary-foreground md:py-28">
      <div className="mx-auto mb-10 flex max-w-7xl items-end justify-between gap-6 px-5 md:px-8">
        <div className="flex flex-col gap-3">
          <p className="text-xs font-semibold tracking-[0.25em] text-gold uppercase">Plugin spotlight</p>
          <h2 id="scansafe-gallery-title" className="font-serif text-5xl leading-none md:text-6xl">
            ScanSafe <em>in action.</em>
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-primary-foreground/70">
            A closer look at the ScanSafe plugin screens built for the Toolstone demo.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setPaused((current) => !current)}
          aria-label={paused ? 'Resume ScanSafe gallery rotation' : 'Pause ScanSafe gallery rotation'}
          aria-pressed={paused}
          className="flex size-12 shrink-0 items-center justify-center rounded-full border border-gold/60 bg-primary text-gold transition-colors hover:bg-gold hover:text-primary"
        >
          {paused ? <Play className="size-5" aria-hidden="true" /> : <Pause className="size-5" aria-hidden="true" />}
        </button>
      </div>

      <div className="scansafe-mask">
        <div className="scansafe-track" style={{ animationPlayState: paused ? 'paused' : 'running' }}>
          <div className="scansafe-set">
            {screenshots.map((screenshot) => (
              <button
                key={screenshot.src}
                type="button"
                onClick={() => setSelected(screenshot)}
                aria-label={`View ${screenshot.alt} fullscreen`}
                className="group relative w-[min(78vw,34rem)] shrink-0 overflow-hidden rounded-[1.25rem] border border-gold/50 bg-[#07120d] shadow-2xl"
              >
                <span className="relative block aspect-[16/9] overflow-hidden">
                  <Image
                    src={screenshot.src}
                    alt={screenshot.alt}
                    width={screenshot.width}
                    height={screenshot.height}
                    sizes="(min-width: 768px) 34rem, 78vw"
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-primary/0 text-primary-foreground opacity-0 group-hover:bg-primary/55 group-hover:opacity-100">
                    <span className="flex items-center gap-2 rounded-full border border-gold/70 bg-primary/90 px-4 py-2 text-sm font-medium">
                      <Expand className="size-4" aria-hidden="true" />
                      View full
                    </span>
                  </span>
                </span>
              </button>
            ))}
          </div>
          <div className="scansafe-set" aria-hidden="true">
            {screenshots.map((screenshot) => (
              <div key={screenshot.src} className="pointer-events-none w-[min(78vw,34rem)] shrink-0 overflow-hidden rounded-[1.25rem] border border-gold/50 bg-[#07120d]">
                <span className="relative block aspect-[16/9] overflow-hidden">
                  <Image
                    src={screenshot.src}
                    alt=""
                    width={screenshot.width}
                    height={screenshot.height}
                    sizes="(min-width: 768px) 34rem, 78vw"
                    className="h-full w-full object-contain"
                  />
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-primary/95 p-4 backdrop-blur-md md:p-8"
          >
            <motion.figure
              role="dialog"
              aria-modal="true"
              aria-label={selected.alt}
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(event) => event.stopPropagation()}
              className="relative flex h-[92svh] w-full max-w-7xl items-center justify-center"
            >
              <Image
                src={selected.src}
                alt={selected.alt}
                width={selected.width}
                height={selected.height}
                sizes="100vw"
                className="h-full w-full object-contain"
              />
              <button
                type="button"
                onClick={() => setSelected(null)}
                autoFocus
                aria-label="Close fullscreen image"
                className="absolute top-0 right-0 flex size-12 items-center justify-center rounded-full border border-gold/60 bg-primary text-primary-foreground transition-colors hover:bg-gold hover:text-primary"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
