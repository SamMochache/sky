import React from 'react'

import { BRAND } from '../../shared/laundry/brand'
import { IMAGES } from '../../shared/laundry/content'

export function Story() {
  return (
    <section id="story" aria-labelledby="story-title" className="scroll-mt-20 bg-ivory-soft">
      {/* Lake band */}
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
              Nam Lolwe — <span className="text-ivory/80">the lake without end.</span>
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1320px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        {/* Heritage */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <h2
            id="story-title"
            className="font-display text-5xl leading-[1] font-medium tracking-tight text-forest sm:text-6xl lg:col-span-5"
          >
            Rooted in Heritage. <span className="block italic text-ink">Made for Modern Living.</span>
          </h2>
          <div className="space-y-6 text-[1.05rem] leading-relaxed text-muted lg:col-span-6 lg:col-start-7">
            <p className="text-ink first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-[4.2rem] first-letter:leading-[0.8] first-letter:text-forest">
              {BRAND.name} is a Kenyan-owned business, built in Nairobi by a family whose roots run back
              to the shores of Lake Victoria. Where we come from, a guest is welcomed before they are
              asked anything — and what they bring into your home is treated as your own.
            </p>
            <p>
              We carry that hospitality into every order. Your clothes arrive as belongings, not
              tickets: the shirt for Monday’s meeting, the dress for a wedding in Kisumu, the bedding
              your children sleep in.
            </p>
            <p>
              The city moves fast. Our work is to keep pace with it — reliably, on time and without
              cutting corners — so you can spend your time on the things that matter more than laundry.
            </p>
          </div>
        </div>

        <RippleRule />

        {/* Standard of care */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <figure className="overflow-hidden bg-stone lg:col-span-5">
            <img
              src={IMAGES.delicates}
              alt="Hands placing a folded silk blouse and knit cardigan into a green garment box"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
          </figure>
          <div className="flex flex-col justify-center lg:col-span-6 lg:col-start-7">
            <h2 className="font-display text-5xl leading-[1] font-medium tracking-tight text-forest sm:text-6xl">
              More Than Laundry. <span className="block italic text-ink">A Standard of Care.</span>
            </h2>
            <p className="mt-8 text-[1.05rem] leading-relaxed text-muted">
              Quality workmanship is a matter of pride. It shows in a collar pressed flat, a hem left
              untouched by heat, a duvet returned completely dry. It shows in answering the phone, and
              in arriving when we said we would.
            </p>
            <blockquote className="mt-10 border-l-2 border-gold pl-6">
              <p className="font-display text-[1.9rem] leading-snug text-forest italic">
                “Treat every garment as if its owner were standing beside you.”
              </p>
              <footer className="mt-3 text-xs font-semibold tracking-[0.16em] text-gold-deep uppercase">
                The principle we work by
              </footer>
            </blockquote>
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
