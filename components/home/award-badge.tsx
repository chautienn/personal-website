'use client'

import { motion } from 'motion/react'

const PETALS = 12

export function AwardBadge() {
  return (
    <div className="relative size-36 md:size-40" role="img" aria-label="1 Award Won · EmoryHacks 2026">
      <div className="absolute inset-0 animate-spin-badge motion-reduce:animate-none">
        {Array.from({ length: PETALS }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute bottom-1/2 left-1/2 block h-[48%] w-[24%] border border-foreground/20"
            style={{
              x: '-50%',
              originX: 0.5,
              originY: 1,
              rotate: (360 / PETALS) * i,
              background: i % 2 === 0 ? 'var(--lilac)' : 'var(--burgundy)',
              borderRadius: '50% 50% 50% 50% / 72% 72% 28% 28%',
            }}
            animate={{ scaleY: [0.82, 1, 0.82], scaleX: [0.9, 1.05, 0.9] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: (i % 4) * 0.25 }}
          />
        ))}
      </div>
      <div className="absolute inset-[24%] flex flex-col items-center justify-center rounded-full border-2 border-gold bg-primary text-center text-primary-foreground shadow-lg">
          <span className="font-serif text-2xl leading-none font-semibold tabular-nums" style={{ fontFamily: 'var(--font-crimson)' }}>1</span>
          <span className="text-[9px] font-semibold tracking-[0.14em] uppercase">Award Won</span>
          <span className="mt-0.5 text-[8px] leading-tight text-gold">EmoryHacks</span>
          <span className="text-[8px] leading-tight text-gold">2026</span>
      </div>
    </div>
  )
}
