'use client'

import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { innerSkills, outerSkills, type Skill } from '@/lib/data'
import { cn } from '@/lib/utils'

function WheelChip({
  skill,
  angle,
  radius,
  tier,
  active,
  dimmed,
  onHover,
  onSelect,
}: {
  skill: Skill
  angle: number
  radius: number
  tier: 'inner' | 'outer'
  active: boolean
  dimmed: boolean
  onHover: (s: Skill | null) => void
  onSelect: (s: Skill) => void
}) {
  const rad = (angle * Math.PI) / 180
  const left = 50 + Math.cos(rad) * radius
  const top = 50 + Math.sin(rad) * radius
  return (
    <div className="absolute -translate-1/2" style={{ left: `${left}%`, top: `${top}%` }}>
      <div className="animate-spin-slow-reverse group-hover/wheel:[animation-play-state:paused] group-has-[:focus-visible]/wheel:[animation-play-state:paused] motion-reduce:animate-none">
        <button
          type="button"
          aria-pressed={active}
          onMouseEnter={() => onHover(skill)}
          onMouseLeave={() => onHover(null)}
          onFocus={() => onHover(skill)}
          onBlur={() => onHover(null)}
          onClick={() => onSelect(skill)}
          className={cn(
            'rounded-[60%_40%_60%_40%/50%] border px-2.5 py-1.5 text-[11px] font-semibold whitespace-nowrap shadow-sm transition-all duration-300 focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none sm:px-3.5 sm:py-2 sm:text-sm',
            tier === 'inner' ? 'border-burgundy/30 bg-lilac text-foreground' : 'border-gold/60 bg-card text-foreground',
            active && 'scale-115 border-gold bg-primary text-primary-foreground shadow-lg',
            dimmed && 'opacity-35',
          )}
        >
          {skill.name}
        </button>
      </div>
    </div>
  )
}

function InfoPanel({ skill }: { skill: Skill | null }) {
  return (
    <div aria-live="polite" className="min-h-40 rounded-2xl border border-gold/40 bg-card p-6 text-foreground">
      <AnimatePresence mode="wait">
        {skill ? (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col gap-3"
          >
            <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">Where I&apos;ve used it</p>
            <p className="font-serif text-3xl">{skill.name}</p>
            <ul className="flex flex-wrap gap-2">
              {skill.usedIn.map((u) => (
                <li key={u} className="rounded-full bg-muted px-3 py-1 text-sm">
                  {u}
                </li>
              ))}
            </ul>
          </motion.div>
        ) : (
          <motion.p key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="leading-relaxed text-muted-foreground">
            Hover a petal to pause the bloom and see where I&apos;ve used each skill. Click one to spotlight it.
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

export function Skills() {
  const [hovered, setHovered] = useState<Skill | null>(null)
  const [selected, setSelected] = useState<Skill | null>(null)
  const shown = hovered ?? selected

  const select = (s: Skill) => setSelected((cur) => (cur?.name === s.name ? null : s))

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 py-24 md:px-8 md:py-28">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="flex flex-col gap-4">
          <p className="text-xs font-semibold tracking-[0.25em] text-gold uppercase">Skills</p>
          <h2 className="font-serif text-5xl leading-none text-balance md:text-7xl">
            Tools in <em>bloom.</em>
          </h2>
        </div>
      </div>

      <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 120, damping: 18 }}
              className="group/wheel relative mx-auto aspect-square w-full max-w-[34rem]"
            >
              <div aria-hidden="true" className="absolute inset-[6%] rounded-full border border-dashed border-gold/50" />
              <div aria-hidden="true" className="absolute inset-[24%] rounded-full border border-dashed border-gold/60" />
              <div className="absolute inset-0 animate-spin-slow group-hover/wheel:[animation-play-state:paused] group-has-[:focus-visible]/wheel:[animation-play-state:paused] motion-reduce:animate-none">
                {outerSkills.map((s, i) => (
                  <WheelChip
                    key={s.name}
                    skill={s}
                    tier="outer"
                    angle={(360 / outerSkills.length) * i - 90}
                    radius={44}
                    active={selected?.name === s.name}
                    dimmed={!!selected && selected.name !== s.name}
                    onHover={setHovered}
                    onSelect={select}
                  />
                ))}
                {innerSkills.map((s, i) => (
                  <WheelChip
                    key={s.name}
                    skill={s}
                    tier="inner"
                    angle={(360 / innerSkills.length) * i - 70}
                    radius={26}
                    active={selected?.name === s.name}
                    dimmed={!!selected && selected.name !== s.name}
                    onHover={setHovered}
                    onSelect={select}
                  />
                ))}
              </div>
              <div className="absolute inset-[39%] flex flex-col items-center justify-center rounded-full border-2 border-gold bg-primary text-center text-primary-foreground shadow-xl">
                <span className="font-serif text-xl italic sm:text-2xl">Chau&apos;s</span>
                <span className="text-[10px] font-semibold tracking-[0.2em] text-gold uppercase">toolkit</span>
              </div>
            </motion.div>

        <div className="flex flex-col gap-4">
          <InfoPanel skill={shown} />
          <div className="flex items-center gap-5 text-sm text-primary-foreground/80">
            <span className="flex items-center gap-2">
              <span className="size-3 rounded-full border border-burgundy/30 bg-lilac" aria-hidden="true" /> Inner ring · languages
            </span>
            <span className="flex items-center gap-2">
              <span className="size-3 rounded-full border border-gold bg-card" aria-hidden="true" /> Outer ring · tools
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
