import React from 'react'
import { ArrowRight, Check, Info, MessageCircle, Truck } from 'lucide-react'

import { BRAND, whatsappLink } from '../../shared/laundry/brand'
import {
  DELIVERY_NOTE,
  PLANS,
  PRICE_CATEGORIES,
  PRICING_NOTE,
  PROMOTIONS,
  UNIT_LABEL,
  formatKsh,
  type PriceCategory,
  type PriceItem,
} from '../../shared/laundry/pricing'

type Props = { onEnquire: (serviceId: string) => void }

export function Pricing({ onEnquire }: Props) {
  const jump = (id: string) =>
    document.getElementById(`price-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="scroll-mt-20 py-24 lg:py-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2
            id="pricing-title"
            className="font-display text-5xl leading-[1] font-medium tracking-tight text-forest sm:text-6xl lg:col-span-7"
          >
            Clear pricing, <span className="italic">agreed upfront.</span>
          </h2>
          <p className="max-w-md text-base leading-relaxed text-muted lg:col-span-5 lg:justify-self-end">
            All prices in Kenya Shillings. Weigh-in orders are charged per kilogram; garments and
            bedding per item. We confirm your total before we start cleaning.
          </p>
        </div>

        {PROMOTIONS.length > 0 && (
          <div className="mt-10 space-y-2">
            {PROMOTIONS.map((p) => (
              <p key={p.id} className="bg-forest px-5 py-3.5 text-sm font-medium text-ivory">
                <span className="mr-2 text-gold">Offer</span>
                {p.text}
              </p>
            ))}
          </div>
        )}

        {/* Category jump links */}
        <nav aria-label="Price categories" className="mt-12 -mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
          <ul className="flex gap-2">
            {PRICE_CATEGORIES.map((c) => (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => jump(c.id)}
                  className="rounded-full border border-ink/15 px-4 py-2 text-sm font-medium whitespace-nowrap text-ink transition-colors duration-150 hover:border-forest hover:text-forest"
                >
                  {c.name}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Categories */}
        <div className="mt-10">
          {PRICE_CATEGORIES.map((c) => (
            <Category key={c.id} category={c} onBook={() => onEnquire(c.bookService)} />
          ))}
        </div>

        {/* Notes */}
        <div className="grid gap-4 border-t border-ink/12 pt-8 text-sm leading-relaxed text-muted md:grid-cols-2 md:gap-10">
          <p className="flex gap-3">
            <Info className="mt-0.5 size-4 shrink-0 text-gold-deep" strokeWidth={1.75} />
            {PRICING_NOTE}
          </p>
          <p className="flex gap-3">
            <Truck className="mt-0.5 size-4 shrink-0 text-gold-deep" strokeWidth={1.75} />
            {DELIVERY_NOTE}
          </p>
        </div>

        {/* Packages */}
        <div className="mt-24 lg:mt-32">
          <div className="grid gap-4 lg:grid-cols-12 lg:items-end">
            <h3 className="font-display text-4xl leading-tight text-forest sm:text-5xl lg:col-span-7">
              Regular care, <span className="italic">planned for you.</span>
            </h3>
            <p className="max-w-md text-sm leading-relaxed text-muted lg:col-span-5 lg:justify-self-end">
              Package rates are being finalised. Tell us what your week looks like and we’ll suggest the
              right plan.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {PLANS.map((p) => (
              <article
                key={p.id}
                className={`grid grid-rows-[auto_auto_auto_1fr_auto] p-8 ${
                  p.featured ? 'bg-forest text-ivory' : 'border border-ink/12 bg-ivory-soft'
                }`}
              >
                <h4 className={`font-display text-3xl ${p.featured ? 'text-ivory' : 'text-forest'}`}>{p.name}</h4>
                <p className={`mt-2 min-h-[3rem] text-sm leading-relaxed ${p.featured ? 'text-ivory/75' : 'text-muted'}`}>
                  {p.forWho}
                </p>
                <p className="mt-6 flex items-baseline gap-2">
                  <span className="font-display text-4xl">{p.price === null ? 'KSh [—]' : formatKsh(p.price)}</span>
                  <span className={`text-sm ${p.featured ? 'text-ivory/70' : 'text-muted'}`}>{p.period}</span>
                </p>
                <ul className={`mt-6 space-y-3 border-t pt-6 text-sm ${p.featured ? 'border-ivory/20' : 'border-ink/10'}`}>
                  {p.includes.map((inc) => (
                    <li key={inc} className="flex gap-3">
                      <Check className={`mt-0.5 size-4 shrink-0 ${p.featured ? 'text-gold' : 'text-gold-deep'}`} />
                      {inc}
                    </li>
                  ))}
                </ul>
                <a
                  href={whatsappLink(`Hello ${BRAND.name}, I'd like to ask about the ${p.name} package.`)}
                  target="_blank"
                  rel="noreferrer"
                  className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[0.75rem] font-semibold tracking-[0.14em] whitespace-nowrap uppercase transition-colors duration-150 ${
                    p.featured
                      ? 'bg-ivory text-forest hover:bg-stone'
                      : 'border border-forest/30 text-forest hover:border-forest'
                  }`}
                >
                  <MessageCircle className="size-4" /> Ask about {p.name.toLowerCase()}
                </a>
              </article>
            ))}
          </div>
        </div>

        {/* Custom quote */}
        <div className="mt-16 grid gap-8 bg-forest px-6 py-12 text-ivory sm:px-10 lg:grid-cols-12 lg:items-center lg:px-14 lg:py-16">
          <div className="lg:col-span-7">
            <h3 className="font-display text-4xl leading-tight sm:text-5xl">
              Something not listed? <span className="italic text-gold">Ask for a quote.</span>
            </h3>
            <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-ivory/75">
              Occasion wear, large household loads, or a regular arrangement for your office, salon,
              restaurant or short-stay apartments in Nairobi. Send us the details and we’ll price it for you.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
            <a
              href={whatsappLink(`Hello ${BRAND.name}, I'd like a custom quote for: `)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-ivory px-7 py-4 text-[0.75rem] font-semibold tracking-[0.14em] whitespace-nowrap text-forest uppercase transition-colors duration-150 hover:bg-stone"
            >
              <MessageCircle className="size-4" /> Quote on WhatsApp
            </a>
            <button
              type="button"
              onClick={() => onEnquire('corporate')}
              className="inline-flex items-center justify-center rounded-full border border-ivory/30 px-7 py-4 text-[0.75rem] font-semibold tracking-[0.14em] whitespace-nowrap text-ivory uppercase transition-colors duration-150 hover:border-ivory"
            >
              Business enquiry
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

function Category({ category, onBook }: { category: PriceCategory; onBook: () => void }) {
  return (
    <article
      id={`price-${category.id}`}
      aria-labelledby={`price-${category.id}-title`}
      className="grid scroll-mt-24 gap-8 border-t border-ink/12 py-12 lg:grid-cols-12 lg:gap-10 lg:py-16"
    >
      <div className="lg:col-span-4">
        <div className="lg:sticky lg:top-28">
          <h3 id={`price-${category.id}-title`} className="font-display text-4xl leading-tight text-forest">
            {category.name}
          </h3>
          <p className="mt-3 max-w-sm text-[0.95rem] leading-relaxed text-muted">{category.intro}</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <button
              type="button"
              onClick={onBook}
              className="group inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-[0.72rem] font-semibold tracking-[0.14em] whitespace-nowrap text-ivory uppercase transition-colors duration-150 hover:bg-forest-deep"
            >
              Book a pickup
              <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </button>
            <a
              href={whatsappLink(`Hello ${BRAND.name}, I have a question about ${category.name}.`)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold whitespace-nowrap text-forest underline-offset-4 hover:underline"
            >
              <MessageCircle className="size-4 text-gold-deep" /> Ask on WhatsApp
            </a>
          </div>
        </div>
      </div>

      <ul className="lg:col-span-7 lg:col-start-6">
        {category.items.map((item) => (
          <PriceRow key={item.id} item={item} />
        ))}
      </ul>
    </article>
  )
}

function PriceRow({ item }: { item: PriceItem }) {
  const unavailable = item.available === false
  const promoPrice = item.promo?.price
  return (
    <li className={`flex items-baseline gap-4 border-b border-ink/8 py-5 first:pt-0 ${unavailable ? 'opacity-55' : ''}`}>
      <div className="min-w-0 flex-1">
        <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="font-display text-2xl leading-tight text-ink">{item.name}</span>
          {item.popular && !unavailable && (
            <span className="text-[0.68rem] font-semibold tracking-[0.14em] whitespace-nowrap text-gold-deep uppercase">
              Most requested
            </span>
          )}
          {item.promo && !unavailable && (
            <span className="bg-gold/20 px-2 py-0.5 text-[0.7rem] font-semibold whitespace-nowrap text-gold-deep">
              {item.promo.label}
            </span>
          )}
        </p>
        {(item.detail || unavailable) && (
          <p className="mt-1 text-sm text-muted">{unavailable ? 'Temporarily unavailable' : item.detail}</p>
        )}
      </div>
      <span aria-hidden className="hidden h-px min-w-8 flex-1 translate-y-[-0.35em] border-b border-dotted border-ink/25 sm:block" />
      <div className="shrink-0 text-right">
        {item.price === null ? (
          <p className="font-display text-xl text-forest italic">Quoted by location</p>
        ) : (
          <p className="flex items-baseline justify-end gap-2 whitespace-nowrap">
            {item.from && <span className="text-xs text-muted">From</span>}
            {promoPrice !== undefined && (
              <span className="text-sm text-muted line-through">{formatKsh(item.price)}</span>
            )}
            <span className="font-display text-2xl text-forest">{formatKsh(promoPrice ?? item.price)}</span>
          </p>
        )}
        {item.price !== null && <p className="mt-0.5 text-xs text-muted">{UNIT_LABEL[item.unit]}</p>}
      </div>
    </li>
  )
}
