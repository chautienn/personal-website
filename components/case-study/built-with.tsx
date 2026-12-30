'use client'

import { AnimatePresence, motion } from 'motion/react'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import type { Project } from '@/lib/data'

export function BuiltWith({ project }: { project: Project }) {
  const [open, setOpen] = useState(false)
  return (
    <section aria-label="Built with" className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 py-24 md:px-8 md:py-28">
        <div className="flex flex-col gap-3">
          <p className="text-xs font-semibold tracking-[0.25em] text-gold uppercase">Built with</p>
          <h2 className="font-serif text-5xl leading-none md:text-6xl">
            The <em className="text-lilac">ingredients.</em>
          </h2>
        </div>

        <ul className="flex flex-wrap gap-6">
          {project.tech.map((t, i) => (
            <motion.li
              key={t}
              initial={{ opacity: 0, scale: 1.6, rotate: -20 }}
              whileInView={{ opacity: 1, scale: 1, rotate: [-8, 6, -4][i % 3] }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, type: 'spring', stiffness: 400, damping: 16 }}
              className="flex size-32 items-center justify-center rounded-full border-2 border-dashed border-gold p-2 md:size-36"
            >
              <span className="flex size-full items-center justify-center rounded-full border border-gold/60 bg-primary-foreground/5 px-3 text-center font-serif text-lg leading-tight">
                {t}
              </span>
            </motion.li>
          ))}
        </ul>

        <div className="rounded-2xl border border-primary-foreground/15">
          <button
            type="button"
            aria-expanded={open}
            aria-controls="full-stack"
            onClick={() => setOpen((v) => !v)}
            className="flex w-full items-center justify-between px-6 py-5 text-left text-lg font-medium"
          >
            Full stack
            <ChevronDown className={`size-5 text-gold transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
          </button>
          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                id="full-stack"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="grid gap-6 border-t border-primary-foreground/15 px-6 py-6 sm:grid-cols-3">
                  {project.fullStack.map((g) => (
                    <div key={g.group} className="flex flex-col gap-3">
                      <h3 className="text-xs font-semibold tracking-widest text-gold uppercase">{g.group}</h3>
                      <ul className="flex flex-col gap-1.5 text-primary-foreground/80">
                        {g.items.map((it) => (
                          <li key={it}>{it}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
