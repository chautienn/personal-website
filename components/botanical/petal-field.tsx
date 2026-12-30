'use client'

import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { useEffect, useState } from 'react'

const PETALS = Array.from({ length: 16 }).map((_, i) => {
  const seed = (n: number) => {
    const x = Math.sin(i * 9301 + n * 49297) * 233280
    return x - Math.floor(x)
  }
  return {
    left: i % 2 === 0 ? 2 + seed(1) * 8 : 90 + seed(1) * 6,
    start: seed(2) * 100,
    size: 10 + seed(3) * 14,
    speed: 0.15 + seed(4) * 0.35,
    spin: (seed(5) - 0.5) * 0.6,
    color: ['var(--burgundy)', 'var(--gold)'][i % 2],
    opacity: Math.round((0.35 + seed(6) * 0.35) * 100) / 100,
    sway: 4 + seed(7) * 5,
  }
})

function Petal({ p, scrollY }: { p: (typeof PETALS)[number]; scrollY: MotionValue<number> }) {
  const top = useTransform(scrollY, (v) => {
    const pos = (p.start + v * p.speed * 0.08) % 115
    return `${pos < 0 ? pos + 115 : pos - 8}vh`
  })
  const rotate = useTransform(scrollY, (v) => v * p.spin)

  return (
    <motion.div className="absolute" style={{ left: `${p.left}%`, top, rotate }}>
      <div className="animate-sway" style={{ animationDuration: `${p.sway}s` }}>
        <svg width={p.size} height={p.size * 1.4} viewBox="0 0 20 28" style={{ opacity: p.opacity }}>
          <path d="M10 0 C 18 6, 20 18, 10 28 C 0 18, 2 6, 10 0 Z" fill={p.color} />
          <path d="M10 3 L10 24" stroke="var(--foreground)" strokeOpacity={0.15} strokeWidth={0.8} />
        </svg>
      </div>
    </motion.div>
  )
}

export function PetalField() {
  const { scrollY } = useScroll()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  if (!mounted) return null

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-40 overflow-hidden motion-reduce:hidden">
      {PETALS.map((p, i) => (
        <Petal key={i} p={p} scrollY={scrollY} />
      ))}
    </div>
  )
}
