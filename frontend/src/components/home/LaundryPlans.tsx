import React from 'react'
import { ArrowRight, Building2, CalendarDays, MessageCircle, Repeat2 } from 'lucide-react'

import { BRAND, whatsappLink } from '../../shared/laundry/brand'

const personalMessage = (frequency: 'weekly' | 'monthly') =>
  `Hello ${BRAND.name}, I'd like to arrange a ${frequency} laundry plan. Please help me set up recurring pick-up and delivery. My area is: `

const corporateMessage =
  `Hello ${BRAND.name}, I'd like to discuss a corporate laundry arrangement.\n\nBusiness name:\nBusiness type:\nLocation:\nApproximate laundry volume per week:\nServices required (laundry, linen, duvets, ironing):\nPreferred collection frequency:\n\nPlease advise on a suitable service plan and quotation.`

export function LaundryPlans() {
  return (
    <section id="plans" aria-labelledby="plans-title" className="scroll-mt-20 bg-ivory-soft py-24 lg:py-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-gold-deep uppercase">Laundry, on your schedule</p>
          <h2 id="plans-title" className="mt-5 font-display text-5xl leading-[1] font-medium tracking-tight text-forest sm:text-6xl">
            Less planning. <span className="italic">More living.</span>
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted">
            Set up a regular laundry routine and let FreshSpin take care of the repeat bookings.
            Choose a weekly or monthly arrangement, then agree on the collection schedule with our team.
          </p>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          <PlanCard
            icon={<CalendarDays className="size-5" />}
            eyebrow="A regular weekly routine"
            title="Weekly Fresh"
            description="For busy homes and individuals who want laundry picked up regularly, without having to remember to book each time."
            points={['Agree on a weekly collection day', 'Use our published laundry and ironing services', 'Confirm your load and collection details on WhatsApp']}
            message={personalMessage('weekly')}
            button="Arrange a weekly plan"
          />
          <PlanCard
            icon={<Repeat2 className="size-5" />}
            eyebrow="A simpler month, from start to finish"
            title="Monthly Ease"
            description="A convenient monthly arrangement for households that prefer to plan their laundry routine ahead of time."
            points={['Plan your collections across the month', 'Choose the services you need each visit', 'Adjust the schedule with our team in advance']}
            message={personalMessage('monthly')}
            button="Arrange a monthly plan"
          />
        </div>

        <p className="mt-6 text-sm leading-relaxed text-muted">
          Plan pricing is confirmed individually based on the services, laundry volume and collection schedule.
          Standard published prices remain the reference; no subscription discount or fixed package rate is assumed.
        </p>

        <article id="corporate" aria-labelledby="corporate-title" className="mt-20 scroll-mt-24 overflow-hidden bg-forest-deep text-ivory">
          <div className="grid lg:grid-cols-12">
            <div className="p-8 sm:p-12 lg:col-span-7 lg:p-16">
              <div className="flex items-center gap-3 text-gold">
                <Building2 className="size-5" />
                <p className="text-xs font-semibold tracking-[0.2em] uppercase">For organisations & teams</p>
              </div>
              <h2 id="corporate-title" className="mt-7 max-w-2xl font-display text-4xl leading-tight sm:text-5xl">
                Reliable laundry support for your business.
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-ivory/75">
                Keep your team's garments, linen and everyday laundry in order with a service arrangement
                built around your business needs. We’ll discuss your volumes, collection schedule and service mix,
                then provide a tailored quotation.
              </p>
              <a
                href={whatsappLink(corporateMessage)}
                target="_blank"
                rel="noreferrer"
                className="mt-9 inline-flex items-center justify-center gap-3 rounded-full bg-ivory px-7 py-4 text-xs font-semibold tracking-[0.12em] text-forest uppercase transition-colors hover:bg-stone"
              >
                <MessageCircle className="size-4" /> Discuss a business account <ArrowRight className="size-4" />
              </a>
            </div>
            <div className="flex flex-col justify-center border-t border-ivory/12 bg-ivory/[0.04] p-8 sm:p-12 lg:col-span-5 lg:border-t-0 lg:border-l lg:p-12">
              <h3 className="font-display text-2xl text-ivory">Who can enquire?</h3>
              <ul className="mt-6 space-y-4 text-sm leading-relaxed text-ivory/80">
                {['Offices and professional teams', 'Hotels, guest houses and serviced apartments', 'Salons, spas and wellness businesses', 'Gyms, studios and other customer-facing businesses', 'Property managers and residential communities'].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-8 border-t border-ivory/12 pt-6 text-sm leading-relaxed text-ivory/65">
                Corporate rates and service schedules are quoted after we understand your requirements.
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}

function PlanCard({
  icon,
  eyebrow,
  title,
  description,
  points,
  message,
  button,
}: {
  icon: React.ReactNode
  eyebrow: string
  title: string
  description: string
  points: string[]
  message: string
  button: string
}) {
  return (
    <article className="flex h-full flex-col border border-ink/12 bg-ivory p-7 sm:p-9">
      <div className="flex size-11 items-center justify-center rounded-full bg-forest text-ivory">{icon}</div>
      <p className="mt-7 text-[0.68rem] font-semibold tracking-[0.17em] text-gold-deep uppercase">{eyebrow}</p>
      <h3 className="mt-3 font-display text-3xl text-forest sm:text-4xl">{title}</h3>
      <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-muted">{description}</p>
      <ul className="mt-7 space-y-3 text-sm text-ink">
        {points.map((point) => (
          <li key={point} className="flex items-start gap-3">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold-deep" />
            {point}
          </li>
        ))}
      </ul>
      <a
        href={whatsappLink(message)}
        target="_blank"
        rel="noreferrer"
        className="mt-9 inline-flex items-center gap-2 self-start rounded-full bg-forest px-6 py-3.5 text-xs font-semibold tracking-[0.12em] text-ivory uppercase transition-colors hover:bg-forest-deep"
      >
        {button} <ArrowRight className="size-4" />
      </a>
    </article>
  )
}
