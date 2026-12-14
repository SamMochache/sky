import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Phone, X } from 'lucide-react'

import { Logo } from './Logo'
import { BRAND, telLink } from '../../shared/laundry/brand'

export const NAV_LINKS = [
  { id: 'services', label: 'Services' },
  { id: 'how-it-works', label: 'How it works' },
  { id: 'story', label: 'Our story' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'plans', label: 'Weekly & Monthly' },
  { id: 'contact', label: 'Contact' },
]

type Props = {
  onNavigate?: (sectionId: string) => void
  onBook?: () => void
  onHome?: () => void
  initiallyOpen?: boolean
}

export function SiteHeader({ onNavigate, onBook, onHome, initiallyOpen = false }: Props) {
  const [open, setOpen] = useState(initiallyOpen)

  const go = (id: string) => {
    setOpen(false)
    onNavigate?.(id)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-ink/8 bg-ivory/92 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-[1320px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        <button
          type="button"
          onClick={() => {
            setOpen(false)
            onHome?.()
          }}
          aria-label={`${BRAND.name} — home`}
          className="shrink-0 text-left"
        >
          <Logo />
        </button>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => go(l.id)}
              className="relative text-[0.9rem] font-medium whitespace-nowrap text-ink/80 transition-colors duration-150 hover:text-forest"
            >
              {l.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-4">
          <a
            href={telLink}
            className="hidden items-center gap-2 text-[0.85rem] font-medium whitespace-nowrap text-ink/80 transition-colors duration-150 hover:text-forest md:flex"
          >
            <Phone className="size-4 text-gold-deep" strokeWidth={1.75} />
            {BRAND.phoneDisplay}
          </a>
          <button
            type="button"
            onClick={() => {
              setOpen(false)
              onBook?.()
            }}
            className="hidden rounded-full bg-forest px-5 py-2.5 text-[0.78rem] font-semibold tracking-[0.12em] whitespace-nowrap text-ivory uppercase transition-colors duration-150 hover:bg-forest-deep sm:inline-flex"
          >
            Book a pickup
          </button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid size-11 place-items-center rounded-full border border-ink/15 text-forest lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="border-t border-ink/8 bg-ivory px-5 pt-4 pb-8 sm:px-8 lg:hidden"
          >
            <ul className="divide-y divide-ink/8">
              {NAV_LINKS.map((l) => (
                <li key={l.id}>
                  <button
                    type="button"
                    onClick={() => go(l.id)}
                    className="w-full py-4 text-left font-display text-3xl text-forest"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => {
                  setOpen(false)
                  onBook?.()
                }}
                className="rounded-full bg-forest px-6 py-4 text-[0.8rem] font-semibold tracking-[0.12em] text-ivory uppercase"
              >
                Book a pickup
              </button>
              <a
                href={telLink}
                className="flex items-center justify-center gap-2 rounded-full border border-forest/30 px-6 py-4 text-[0.85rem] font-semibold text-forest"
              >
                <Phone className="size-4" strokeWidth={1.75} /> Call {BRAND.phoneDisplay}
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
