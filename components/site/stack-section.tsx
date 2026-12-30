'use client'

import { motion, useScroll, useTransform } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

type StackSectionProps = {
  id?: string
  children: React.ReactNode
  className?: string
  tone?: 'light' | 'dark'
  label?: string
}

export function StackSection({ id, children, className, tone = 'light', label }: StackSectionProps) {
  const stickyRef = useRef<HTMLElement>(null)
  const sentinelRef = useRef<HTMLDivElement>(null)
  const [top, setTop] = useState(0)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const el = stickyRef.current
    if (!el) return
    const update = () => {
      const mobile = window.innerWidth < 768
      setIsMobile(mobile)
      setTop(mobile ? 0 : Math.min(0, window.innerHeight - el.offsetHeight))
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    window.addEventListener('resize', update)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', update)
    }
  }, [])

  const { scrollYProgress } = useScroll({ target: sentinelRef, offset: ['start end', 'start start'] })
  const scale = useTransform(scrollYProgress, [0, 1], isMobile ? [1, 1] : [1, 0.92])
  const dim = useTransform(scrollYProgress, [0, 1], isMobile ? [0, 0] : [0, 0.45])

  return (
    <>
      <section
        id={id}
        ref={stickyRef}
        aria-label={label}
        className={cn('scroll-mt-16', isMobile ? 'relative' : 'sticky')}
        style={{ top }}
      >
        <motion.div
          style={{ scale, originY: 0 }}
          className={cn(
            'relative overflow-hidden rounded-t-[2rem] shadow-[0_-20px_60px_-30px_rgb(35_17_46/0.45)]',
            tone === 'dark' ? 'bg-primary text-primary-foreground' : 'bg-background text-foreground',
            className,
          )}
        >
          {children}
          <motion.div aria-hidden="true" style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-primary" />
        </motion.div>
      </section>
      <div ref={sentinelRef} aria-hidden="true" />
    </>
  )
}
