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
        {/* Founder story */}
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <figure className="mx-auto w-full max-w-[420px] lg:col-span-5 lg:mx-0">
            <div className="overflow-hidden bg-stone">
              <img
                src="/images/freshspin-founder.webp"
                alt="Founder of FreshSpin Laundry"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover object-center"
              />
            </div>
            <figcaption className="mt-4 text-xs font-semibold tracking-[0.16em] text-gold-deep uppercase">
              The founder of FreshSpin Laundry
            </figcaption>
          </figure>
          <div className="space-y-6 text-[1.05rem] leading-relaxed text-muted lg:col-span-6 lg:col-start-7">
            <p className="text-xs font-semibold tracking-[0.2em] text-gold-deep uppercase">
              The person behind the care
            </p>
            <h2
              id="story-title"
              className="font-display text-5xl leading-[1] font-medium tracking-tight text-forest sm:text-6xl"
            >
              A little more time for <span className="italic text-ink">what matters.</span>
            </h2>
            <p className="text-ink">
              FreshSpin Laundry began with a simple belief: laundry may be part of everyday life,
              but it shouldn't have to take over your day. Behind the business is a founder who
              wants people to feel confident handing over the things they wear and the things they
              make a home with.
            </p>
            <p>
              That belief shapes the way we serve our customers — with care for every load,
              clear communication and convenient pick-up and delivery. Whether it is a family's
              weekly wash, fresh bedding, or regular laundry support for a business, the aim is
              the same: make the experience dependable and uncomplicated.
            </p>
            <p>
              We know your time matters. FreshSpin is here to take one task off your list, return
              your laundry fresh and ready, and give you a little more room for the people and
              moments that matter most.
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
