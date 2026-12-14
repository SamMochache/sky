import React from 'react'
import { motion } from 'framer-motion'

import { BRAND } from '../../shared/laundry/brand'
import { IMAGES } from '../../shared/laundry/content'

/**
 * Full-width brand statement, inspired by the brand panel on the Inspiron homepage.
 * This is a homepage section, not a separate route.
 */
export function BrandStatement() {
  return (
    <section
      aria-labelledby="brand-statement-title"
      className="relative isolate overflow-hidden bg-forest-deep text-ivory"
    >
      <div className="absolute inset-0 -z-20">
        <img
          src={IMAGES.washFold}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="size-full object-cover object-center opacity-35"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#102923]/95 via-[#193C35]/90 to-[#193C35]/55" />

      <div className="mx-auto flex min-h-[490px] max-w-[1320px] items-center px-5 py-20 sm:px-8 sm:py-24 lg:min-h-[560px] lg:px-12 lg:py-28">
        <div className="w-full max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="flex items-center gap-4">
              <span className="h-px w-12 bg-gold" />
              <p className="text-[0.68rem] font-semibold tracking-[0.28em] text-ivory/75 uppercase">
                {BRAND.name}
              </p>
            </div>

            <div className="mt-10 flex flex-col gap-7 sm:flex-row sm:items-center sm:gap-9">
              <div
                aria-hidden="true"
                className="font-display text-[6.5rem] leading-[0.8] font-medium tracking-[-0.09em] text-ivory sm:text-[8rem] lg:text-[10rem]"
              >
                FS
              </div>
              <div className="hidden h-28 w-px bg-ivory/40 sm:block" />
              <div className="max-w-3xl">
                <h2
                  id="brand-statement-title"
                  className="font-display text-5xl leading-[0.94] font-medium tracking-[-0.025em] text-ivory sm:text-6xl lg:text-7xl"
                >
                  FreshSpin
                </h2>
                <p className="mt-5 text-xs font-semibold tracking-[0.19em] text-ivory/85 uppercase sm:text-sm">
                  Garment Care <span className="px-2 text-gold">·</span> Laundry
                  <span className="px-2 text-gold">·</span> Nairobi
                </p>
              </div>
            </div>

            <p className="mt-10 max-w-2xl font-display text-2xl leading-snug text-ivory/90 italic sm:text-3xl lg:text-4xl">
              Fresh care. A fresher everyday.
            </p>
            <p className="mt-6 text-[0.68rem] font-semibold tracking-[0.2em] text-ivory/65 uppercase">
              Care <span className="px-2 text-gold">·</span> Convenience
              <span className="px-2 text-gold">·</span> Confidence
            </p>
          </motion.div>
        </div>
      </div>

      <div className="h-2 bg-gradient-to-r from-gold via-ivory/70 to-forest" />
    </section>
  )
}
