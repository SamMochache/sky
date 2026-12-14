import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

import { IMAGES } from '../../shared/laundry/content'

type Props = { onBook: () => void; onExplore: () => void }

const ease = [0.23, 1, 0.32, 1] as const

export function Hero({ onBook, onExplore }: Props) {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-5 pt-10 pb-16 sm:px-8 md:pt-16 lg:grid-cols-12 lg:gap-8 lg:px-12 lg:pt-20 lg:pb-24">
        <div className="flex flex-col justify-center lg:col-span-6 lg:pr-6">
          <motion.h1
            id="hero-title"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease }}
            className="font-display text-[3.4rem] leading-[0.95] font-medium tracking-[-0.02em] text-forest sm:text-[4.6rem] lg:text-[5.6rem] xl:text-[6.2rem]"
          >
            Life moves.
            <span className="block text-ink italic">We’ll take care</span>
            <span className="block text-ink italic">of the laundry.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.06, ease }}
            className="mt-8 max-w-md text-[1.05rem] leading-relaxed text-muted sm:text-lg"
          >
            Thoughtful garment care, exceptional attention to detail and convenient laundry solutions
            designed around your lifestyle.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.12, ease }}
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6"
          >
            <button
              type="button"
              onClick={onBook}
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-forest px-8 py-4 text-[0.8rem] font-semibold tracking-[0.14em] whitespace-nowrap text-ivory uppercase transition-colors duration-150 hover:bg-forest-deep"
            >
              Book a pickup
              <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </button>
            <button
              type="button"
              onClick={onExplore}
              className="inline-flex items-center justify-center gap-2 border-b border-forest/30 px-1 py-3 text-[0.8rem] font-semibold tracking-[0.14em] whitespace-nowrap text-forest uppercase transition-colors duration-150 hover:border-forest"
            >
              Explore our services
            </button>
          </motion.div>
        </div>

        <div className="relative lg:col-span-6">
          <motion.figure
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, ease }}
            className="relative ml-auto aspect-[4/5] w-full max-w-[560px] overflow-hidden rounded-[2px] bg-stone"
          >
            <img
              src={IMAGES.hero}
              alt="A crisp white shirt on a wooden hanger in a sunlit Nairobi apartment"
              className="size-full object-cover"
              fetchPriority="high"
            />
          </motion.figure>

          <figure className="absolute -bottom-8 left-0 hidden w-[38%] max-w-[220px] overflow-hidden border-[6px] border-ivory bg-stone shadow-[0_20px_40px_-20px_rgba(25,60,53,0.35)] sm:block lg:-left-6">
            <img
              src={IMAGES.washFold}
              alt="Hands folding white linen beside a stack tied with cotton ribbon"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
          </figure>
        </div>
      </div>

      <div className="border-y border-ink/8">
        <p className="mx-auto max-w-[1320px] px-5 py-6 text-center text-sm leading-relaxed text-muted sm:px-8 lg:px-12">
          Garment care for{' '}
          <span className="text-ink">
            working professionals, busy households, apartment residents, entrepreneurs, families and
            businesses
          </span>{' '}
          across Nairobi.
        </p>
      </div>
    </section>
  )
}
