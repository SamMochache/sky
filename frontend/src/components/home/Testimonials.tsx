import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'

/**
 * Placeholder slots. Replace with real reviews, quoted with the customer's
 * permission. Do not publish invented testimonials.
 */
const TESTIMONIALS = [
  { quote: '[Customer testimonial — to be added once collected with permission.]', name: '[Customer name]', role: '[Working professional]', area: '[Area], Nairobi' },
  { quote: '[Customer testimonial — a household or family customer.]', name: '[Customer name]', role: '[Household customer]', area: '[Area], Nairobi' },
  { quote: '[Client testimonial — a corporate or commercial account.]', name: '[Contact name]', role: '[Role], [Business name]', area: 'Nairobi' },
]

export function Testimonials() {
  const [i, setI] = useState(0)
  const t = TESTIMONIALS[i]
  const go = (d: number) => setI((v) => (v + d + TESTIMONIALS.length) % TESTIMONIALS.length)

  return (
    <section aria-labelledby="testimonials-title" className="border-y border-ink/8 bg-stone/45 py-24 lg:py-32">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
        <div className="lg:col-span-4">
          <h2 id="testimonials-title" className="font-display text-4xl leading-[1.05] font-medium tracking-tight text-forest sm:text-5xl">
            In our customers’ words
          </h2>
          <div className="mt-10 flex items-center gap-3">
            <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial" className="grid size-12 place-items-center rounded-full border border-forest/25 text-forest transition-colors duration-150 hover:bg-forest hover:text-ivory">
              <ArrowLeft className="size-4" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next testimonial" className="grid size-12 place-items-center rounded-full border border-forest/25 text-forest transition-colors duration-150 hover:bg-forest hover:text-ivory">
              <ArrowRight className="size-4" />
            </button>
            <span className="ml-3 text-sm text-muted tabular-nums">
              {i + 1} / {TESTIMONIALS.length}
            </span>
          </div>
        </div>

        <div className="min-h-[260px] lg:col-span-7 lg:col-start-6" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            >
              <span className="block font-display text-7xl leading-none text-gold" aria-hidden>“</span>
              <blockquote className="mt-2 font-display text-3xl leading-snug text-ink italic sm:text-[2.4rem]">
                {t.quote}
              </blockquote>
              <figcaption className="mt-8 text-sm">
                <span className="font-semibold text-ink">{t.name}</span>
                <span className="text-muted"> · {t.role} · {t.area}</span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
