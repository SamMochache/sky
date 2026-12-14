import React from 'react'

import { IMAGES } from '../../shared/laundry/content'

const COMMITMENTS = [
  {
    title: 'Professional garment handling',
    body: 'Every item is inspected before cleaning, and treated according to its fabric and care label.',
  },
  {
    title: 'Convenience and time savings',
    body: 'Collection at your door and flexible drop-off, so laundry fits around work and family.',
  },
  {
    title: 'Attention to detail',
    body: 'Buttons, collars, cuffs and hems are checked. The small things are the standard.',
  },
  {
    title: 'Reliable communication',
    body: 'Clear updates on WhatsApp or by phone from booking to return — no chasing.',
  },
  {
    title: 'Transparent pricing',
    body: 'You know what you are paying before we begin, agreed with you before the service begins.',
  },
  {
    title: 'Customer-focused service',
    body: 'Special requests are listened to, noted on your order and followed through.',
  },
]

export function WhyUs() {
  return (
    <section aria-labelledby="why-title" className="py-24 lg:py-32">
      <div className="mx-auto grid max-w-[1320px] gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
        <div className="lg:col-span-5">
          <h2 id="why-title" className="font-display text-5xl leading-[1] font-medium tracking-tight text-forest sm:text-6xl">
            Trusted with the clothes you <span className="italic">care about most.</span>
          </h2>
          <figure className="mt-12 overflow-hidden bg-stone">
            <img
              src={IMAGES.ironing}
              alt="A garment care professional hand-pressing a white shirt with a steam iron"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover lg:aspect-[4/5]"
            />
          </figure>
        </div>

        <div className="lg:col-span-7 lg:pt-4">
          <p className="max-w-lg text-lg leading-relaxed text-muted">
            Our commitments are simple — and they apply to a single shirt as much as a hotel’s weekly
            linen.
          </p>
          <dl className="mt-12 grid gap-x-12 sm:grid-cols-2">
            {COMMITMENTS.map((c) => (
              <div key={c.title} className="border-t border-ink/12 py-7">
                <dt className="font-display text-[1.6rem] leading-tight text-forest">{c.title}</dt>
                <dd className="mt-3 text-[0.95rem] leading-relaxed text-muted">{c.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
