// @ts-nocheck
import React from 'react'

import { BRAND } from '../../shared/laundry/brand'
import { IMAGES } from '../../shared/laundry/content'

export function Story() {
  return (
    <section id="story" aria-labelledby="story-title" className="scroll-mt-20 bg-ivory-soft">
      <div className="relative">
        <img
          src={IMAGES.lake}
          alt="A fisherman casting his net from a wooden boat on Lake Victoria at golden hour"
          loading="lazy"
          className="aspect-[4/3] max-h-[560px] w-full object-cover sm:aspect-[21/9]"
        />
        <div className="absolute inset-0 bg-forest-deep/35" aria-hidden />
        <div className="absolute inset-0 flex items-end">
          <div className="mx-auto w-full max-w-[1320px] px-5 pb-10 sm:px-8 lg:px-12 lg:pb-14">
            <p className="font-display text-2xl text-ivory italic sm:text-3xl">
              Care is personal. <span className="text-ivory/80">It always has been.</span>
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1320px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <figure className="mx-auto w-full max-w-[420px] overflow-hidden bg-stone lg:col-span-5">
            <img
              src="/images/Otis.jpeg"
              alt="Founder of FreshSpin Laundry"
              loading="lazy"
              className="aspect-[5/8] w-full object-cover object-[center_34%]"
            />
            <figcaption className="bg-forest px-5 py-4 text-sm text-ivory">
              The founder of FreshSpin Laundry
            </figcaption>
          </figure>

          <div className="lg:col-span-6 lg:col-start-7">
            <p className="text-xs font-semibold tracking-[0.2em] text-gold-deep uppercase">The person behind the care</p>
            <h2
              id="story-title"
              className="mt-5 font-display text-5xl leading-[1] font-medium tracking-tight text-forest sm:text-6xl"
            >
              A simple belief. <span className="block italic text-ink">A personal promise.</span>
            </h2>
            <div className="mt-8 space-y-6 text-[1.05rem] leading-relaxed text-muted">
              <p className="text-ink first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-[4.2rem] first-letter:leading-[0.8] first-letter:text-forest">
                {BRAND.name} was built around a belief that good service should make everyday life feel a little lighter. Laundry may be a routine, but the clothes and home essentials entrusted to us are personal.
              </p>
              <p>
                Behind the business is a founder who wants customers to feel confident that their garments are being handled with attention, respect and care. That belief shapes the way we approach every wash, every press and every collection.
              </p>
              <p>
                We know Nairobi life is busy. Work, family and the people who matter deserve your time. FreshSpin is here to take one recurring task off your list with dependable laundry care and convenient pick-up and delivery.
              </p>
              <p>
                Whether it is the clothes you wear to work, the bedding your family comes home to, or the linen your business relies on, our promise is simple: treat every item with care and make the experience straightforward.
              </p>
            </div>
            <blockquote className="mt-10 border-l-2 border-gold pl-6">
              <p className="font-display text-[1.9rem] leading-snug text-forest italic">
                “Fresh clean care — with the attention every item deserves.”
              </p>
              <footer className="mt-3 text-xs font-semibold tracking-[0.16em] text-gold-deep uppercase">
                The FreshSpin promise
              </footer>
            </blockquote>
          </div>
        </div>

        <RippleRule />

        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <h3 className="font-display text-2xl text-forest">Care in every wash</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">Thoughtful handling for everyday garments and household essentials.</p>
          </div>
          <div>
            <h3 className="font-display text-2xl text-forest">Convenience that counts</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">Regular plans and pick-up and delivery help make laundry easier to manage.</p>
          </div>
          <div>
            <h3 className="font-display text-2xl text-forest">Service you can rely on</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">Clear prices, straightforward communication and care taken with every order.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Subtle lake-ripple motif: thin concentric arcs, used once as a section divider. */
function RippleRule() {
  return (
    <div className="my-20 flex items-center gap-6 lg:my-28" aria-hidden>
      <span className="h-px flex-1 bg-ink/12" />
      <svg width="120" height="28" viewBox="0 0 120 28" fill="none" className="text-gold">
        {[0, 1, 2, 3].map((i) => (
          <path
            key={i}
            d={`M${8 + i * 12} 26 Q60 ${-6 + i * 8} ${112 - i * 12} 26`}
            stroke="currentColor"
            strokeWidth="1"
            opacity={1 - i * 0.2}
          />
        ))}
      </svg>
      <span className="h-px flex-1 bg-ink/12" />
    </div>
  )
}
