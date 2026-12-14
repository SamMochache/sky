import React from 'react'
import { ArrowRight, MessageCircle } from 'lucide-react'

import { BRAND, whatsappLink } from '../../shared/laundry/brand'
import { PRICE_CATEGORIES, UNIT_LABEL, formatKsh, type PriceCategory, type PriceItem } from '../../shared/laundry/pricing'

type Props = { onEnquire: (serviceId: string) => void }

export function Pricing({ onEnquire }: Props) {
  const jump = (id: string) => document.getElementById(`price-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="scroll-mt-20 py-24 lg:py-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="pricing-title" className="font-display text-5xl leading-[1] font-medium tracking-tight text-forest sm:text-6xl lg:col-span-7">
            Simple, clear <span className="italic">laundry prices.</span>
          </h2>
          <p className="max-w-md text-base leading-relaxed text-muted lg:col-span-5 lg:justify-self-end">
            All prices are in Kenya Shillings. Wash and fold and curtains are charged by weight; other listed services are charged per item.
          </p>
        </div>

        <nav aria-label="Price categories" className="mt-12">
          <ul className="flex flex-wrap gap-2">
            {PRICE_CATEGORIES.map((category) => (
              <li key={category.id}>
                <button type="button" onClick={() => jump(category.id)} className="rounded-full border border-ink/15 px-4 py-2 text-sm font-medium text-ink hover:border-forest hover:text-forest">
                  {category.name}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-8">
          {PRICE_CATEGORIES.map((category) => (
            <Category key={category.id} category={category} onBook={() => onEnquire(category.bookService)} />
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-5 bg-forest px-6 py-10 text-ivory sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <div>
            <h3 className="font-display text-3xl">Ready to book?</h3>
            <p className="mt-2 text-sm text-ivory/75">Pick-up and delivery are available.</p>
          </div>
          <a href={whatsappLink(`Hello ${BRAND.name}, I'd like to book a laundry service.`)} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-ivory px-7 py-4 text-xs font-semibold tracking-[0.14em] text-forest uppercase hover:bg-stone">
            <MessageCircle className="size-4" /> Book on WhatsApp <ArrowRight className="size-4" />
          </a>
        </div>
      </div>
    </section>
  )
}

function Category({ category, onBook }: { category: PriceCategory; onBook: () => void }) {
  return (
    <article id={`price-${category.id}`} aria-labelledby={`price-${category.id}-title`} className="grid scroll-mt-24 gap-8 border-t border-ink/12 py-12 lg:grid-cols-12 lg:gap-10 lg:py-16">
      <div className="lg:col-span-4">
        <h3 id={`price-${category.id}-title`} className="font-display text-4xl leading-tight text-forest">{category.name}</h3>
        <p className="mt-3 max-w-sm text-[0.95rem] leading-relaxed text-muted">{category.intro}</p>
        <button type="button" onClick={onBook} className="mt-7 inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-xs font-semibold tracking-[0.14em] text-ivory uppercase hover:bg-forest-deep">
          Book a pickup <ArrowRight className="size-4" />
        </button>
      </div>
      <ul className="lg:col-span-7 lg:col-start-6">
        {category.items.map((item) => <PriceRow key={item.id} item={item} />)}
      </ul>
    </article>
  )
}

function PriceRow({ item }: { item: PriceItem }) {
  return (
    <li className="flex items-baseline gap-4 border-b border-ink/8 py-5 first:pt-0">
      <span className="min-w-0 flex-1 font-display text-2xl leading-tight text-ink">{item.name}</span>
      <span aria-hidden className="hidden h-px min-w-8 flex-1 translate-y-[-0.35em] border-b border-dotted border-ink/25 sm:block" />
      <span className="shrink-0 text-right">
        <span className="block whitespace-nowrap font-display text-2xl text-forest">{formatKsh(item.price)}</span>
        <span className="mt-0.5 block text-xs text-muted">{UNIT_LABEL[item.unit]}</span>
      </span>
    </li>
  )
}
