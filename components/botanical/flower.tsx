'use client'

import { motion } from 'motion/react'
import { cn } from '@/lib/utils'

type FlowerProps = {
  open: boolean
  petals?: number
  petalColor?: string
  innerColor?: string
  centerColor?: string
  className?: string
  layers?: 1 | 2
}

export function Flower({
  open,
  petals = 8,
  petalColor = 'var(--lilac)',
  innerColor = 'var(--background)',
  centerColor = 'var(--gold)',
  className,
  layers = 2,
}: FlowerProps) {
  const ring = (count: number, offset: number, color: string, length: number, delayBase: number) =>
    Array.from({ length: count }).map((_, i) => {
      const angle = (360 / count) * i + offset
      const closedAngle = ((i % 3) - 1) * 14
      return (
        <motion.span
          key={`${offset}-${i}`}
          className="absolute bottom-1/2 left-1/2 block border border-foreground/15"
          style={{
            width: `${length * 0.56}%`,
            height: `${length}%`,
            background: color,
            borderRadius: '50% 50% 50% 50% / 72% 72% 28% 28%',
            x: '-50%',
            originX: 0.5,
            originY: 1,
          }}
          initial={false}
          animate={open ? { rotate: angle, scale: 1 } : { rotate: closedAngle, scale: 0.55 }}
          transition={{ type: 'spring', stiffness: 150, damping: 15, delay: open ? delayBase + i * 0.025 : 0 }}
        />
      )
    })

  return (
    <div aria-hidden="true" className={cn('relative aspect-square', className)}>
      {ring(petals, 0, petalColor, 46, 0)}
      {layers === 2 && ring(petals, 180 / petals, innerColor, 30, 0.08)}
      <motion.span
        className="absolute top-1/2 left-1/2 block size-[16%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-foreground/20"
        style={{ background: centerColor }}
        initial={false}
        animate={{ scale: open ? 1 : 0.7 }}
        transition={{ type: 'spring', stiffness: 200, damping: 14 }}
      />
    </div>
  )
}
