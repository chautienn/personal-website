'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronDown, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Flower } from '@/components/botanical/flower'
import { EMAIL, EMAIL_MAILTO, projects, RESUME_REQUEST_MAILTO } from '@/lib/data'
import { cn } from '@/lib/utils'

const links = [
  { label: 'Skills', href: '/#skills', hover: 'hover:text-sage' },
  { label: 'About', href: '/#about', hover: 'hover:text-burgundy' },
  { label: 'Journey', href: '/journey', hover: 'hover:text-gold' },
  { label: 'Ideas', href: '/ideas', hover: 'hover:text-gold' },
  { label: 'Websites', href: '/#websites', hover: 'hover:text-burgundy' },
  { label: 'Contact', href: '/#contact', hover: 'hover:text-sage' },
]

function BudLink({ project, onNavigate }: { project: (typeof projects)[number]; onNavigate: () => void }) {
  const [open, setOpen] = useState(false)
  return (
    <Link
      href={`/work/${project.slug}`}
      onClick={onNavigate}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      className="group relative flex flex-col items-center gap-3 rounded-2xl px-4 pt-4 pb-3 focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
    >
      <div className="relative flex h-40 w-40 items-center justify-center">
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={open ? { opacity: 1, scale: 1.15 } : { opacity: 0, scale: 0.7 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="absolute inset-5 rounded-full border border-gold/50"
        />
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={open ? { opacity: 0.65, scale: 1.35 } : { opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="absolute inset-8 rounded-full border border-dashed border-burgundy/35"
        />
        <Flower
          open={open}
          petals={9}
          petalColor={project.bloom.petal}
          centerColor={project.bloom.center}
          className="w-36"
        />
      </div>
      <span className="font-serif text-lg leading-tight text-foreground transition-colors group-hover:text-burgundy">
        {project.shortTitle}
      </span>
      <span className="text-xs text-muted-foreground">{project.subtitle}</span>
    </Link>
  )
}

export function Nav() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [dropOpen, setDropOpen] = useState(false)
  const [dropPinned, setDropPinned] = useState(false)
  const [dropHovered, setDropHovered] = useState(false)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    setMenuOpen(false)
    setDropOpen(false)
    setDropPinned(false)
    setDropHovered(false)
  }, [pathname])

  useEffect(() => {
    if (window.location.hash) return
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname])

  const openDrop = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setDropHovered(true)
    setDropOpen(true)
  }
  const scheduleClose = () => {
    setDropHovered(false)
    closeTimer.current = setTimeout(() => {
      if (!dropPinned) setDropOpen(false)
    }, 160)
  }
  const toggleDrop = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    const nextPinned = !dropPinned
    setDropPinned(nextPinned)
    setDropOpen(nextPinned || dropHovered)
  }

  const goHome = (e: React.MouseEvent) => {
    if (pathname === '/') {
      e.preventDefault()
      window.scrollTo({ top: 0, behavior: 'smooth' })
      history.replaceState(null, '', '/')
    }
  }

  const goToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (pathname !== '/' || !href.startsWith('/#')) return

    e.preventDefault()
    setMenuOpen(false)
    const id = href.slice(2)
    history.replaceState(null, '', `/#${id}`)

    window.setTimeout(() => {
      const section = document.getElementById(id)
      const heading = section?.querySelector('h2')
      const target = heading ?? section
      if (!target) return

      const headerOffset = window.innerWidth < 1024 ? 76 : 96
      const top = target.getBoundingClientRect().top + window.scrollY - headerOffset
      const root = document.documentElement
      const previousScrollBehavior = root.style.scrollBehavior
      root.style.scrollBehavior = 'auto'
      window.scrollTo({ top: Math.max(0, top), behavior: 'auto' })
      root.style.scrollBehavior = previousScrollBehavior
    }, 350)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
        <Link
          href="/"
          onClick={goHome}
          aria-label="Chau Tien — back to top of home"
          className="flex size-10 items-center justify-center rounded-full border border-gold font-serif text-lg font-semibold tracking-tight text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          CT
        </Link>

        <ul className="hidden items-center gap-7 text-sm font-medium lg:flex">
          <li onMouseEnter={openDrop} onMouseLeave={scheduleClose}>
            <button
              type="button"
              aria-expanded={dropOpen}
              aria-controls="case-studies-menu"
              onClick={toggleDrop}
              className="flex items-center gap-1 text-foreground transition-colors hover:text-gold"
            >
              Case Studies
              <ChevronDown className="size-4" aria-hidden="true" />
            </button>
          </li>
          {links.map((l) => (
            <li key={l.label}>
              <Link href={l.href} className={cn('relative text-foreground transition-colors', l.hover)}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <motion.a
            href={RESUME_REQUEST_MAILTO}
            target="_blank"
            rel="noreferrer"
            whileHover={{ y: -5 }}
            transition={{ type: 'spring', stiffness: 600, damping: 9 }}
            className="rounded-full border border-gold bg-primary px-5 py-2 text-sm font-medium text-primary-foreground"
          >
            Request Résumé
          </motion.a>
          <button
            type="button"
            className="flex size-10 items-center justify-center rounded-full border border-border lg:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {dropOpen && (
          <motion.div
            id="case-studies-menu"
            onMouseEnter={openDrop}
            onMouseLeave={scheduleClose}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-x-0 top-full hidden border-b border-gold/40 bg-background/95 shadow-xl backdrop-blur-md lg:block"
          >
            <div
              className={cn(
                'mx-auto flex items-start justify-center px-8 py-6 transition-[max-width,gap] duration-300',
                dropPinned ? 'max-w-7xl gap-14' : 'max-w-5xl gap-10',
              )}
            >
              {projects.map((p) => (
                <BudLink key={p.slug} project={p} onNavigate={() => setDropOpen(false)} />
              ))}
            </div>
            <p className="pb-4 text-center text-xs tracking-widest text-muted-foreground uppercase">
              hover a flower to bloom
            </p>
            <div className="border-t border-gold/25 bg-card/60">
              <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-8 py-4">
                <p className="text-sm text-muted-foreground">Have something in mind? Let&apos;s make it bloom.</p>
                <a
                  href={EMAIL_MAILTO}
                  className="font-serif text-lg text-foreground underline decoration-gold underline-offset-4 transition-colors hover:text-burgundy"
                >
                  {EMAIL}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-border bg-background lg:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              <p className="pt-1 pb-2 text-xs font-semibold tracking-widest text-gold uppercase">Case Studies</p>
              {projects.map((p) => (
                <Link key={p.slug} href={`/work/${p.slug}`} className="flex items-baseline justify-between py-2">
                  <span className="font-serif text-xl">{p.shortTitle}</span>
                  <span className="text-xs text-muted-foreground">{p.year}</span>
                </Link>
              ))}
              <div className="my-2 h-px bg-border" />
              {links.map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  onClick={(event) => goToSection(event, l.href)}
                  className={cn('py-2 text-base', l.hover)}
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
