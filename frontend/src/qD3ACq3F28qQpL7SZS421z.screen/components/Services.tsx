import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Plus } from 'lucide-react'

import { SERVICES, formatPrice, type Service } from '../../shared/laundry/content'

type Props = { onEnquire: (serviceId: string) => void }

const ease = [0.23, 1, 0.32, 1] as const

export function Services({ onEnquire }: Props) {
  const [activeId, setActiveId] = useState(SERVICES[0].id)
  const active = SERVICES.find((s) => s.id === activeId) ?? SERVICES[0]

  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-20 py-24 lg:py-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2
            id="services-title"
            className="font-display text-5xl leading-[1] font-medium tracking-tight text-forest sm:text-6xl lg:col-span-7"
          >
            Every garment, <span className="italic">properly</span> cared for.
          </h2>
          <p className="max-w-md text-base leading-relaxed text-muted lg:col-span-5 lg:justify-self-end">
            From the week’s washing to the suit you wear to close a deal — eight services for
            Nairobi homes and businesses, each handled with the same attention.
          </p>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Index */}
          <ul className="border-t border-ink/12 lg:col-span-5">
            {SERVICES.map((s) => {
              const isActive = s.id === activeId
              return (
                <li key={s.id} className="border-b border-ink/12">
                  <button
                    type="button"
                    onClick={() => setActiveId(s.id)}
                    aria-expanded={isActive}
                    className="group flex w-full items-center justify-between gap-4 py-5 text-left"
                  >
                    <span
                      className={`font-display text-[1.75rem] leading-tight transition-colors duration-150 sm:text-[2rem] ${
                        isActive ? 'text-forest' : 'text-ink/55 group-hover:text-ink'
                      }`}
                    >
                      {s.name}
                    </span>
                    <span
                      className={`grid size-8 shrink-0 place-items-center rounded-full border transition-[transform,background-color,border-color,color] duration-200 ${
                        isActive
                          ? 'rotate-45 border-forest bg-forest text-ivory lg:rotate-0'
                          : 'border-ink/20 text-ink/50'
                      }`}
                    >
                      <Plus className="size-4 lg:hidden" />
                      <ArrowRight className="hidden size-4 lg:block" />
                    </span>
                  </button>

                  {/* Mobile inline detail */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease }}
                        className="overflow-hidden lg:hidden"
                      >
                        <div className="pb-8">
                          <ServiceDetail service={s} onEnquire={onEnquire} compact />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              )
            })}
          </ul>

          {/* Desktop detail */}
          <div className="hidden lg:col-span-7 lg:block">
            <div className="sticky top-28">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2, ease }}
                >
                  <ServiceDetail service={active} onEnquire={onEnquire} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ServiceDetail({
  service,
  onEnquire,
  compact = false,
}: {
  service: Service
  onEnquire: (id: string) => void
  compact?: boolean
}) {
  return (
    <article className={compact ? '' : 'grid grid-cols-[1.1fr_1fr] gap-10'}>
      <div className={`overflow-hidden bg-stone ${compact ? 'aspect-[4/3]' : 'aspect-[4/5]'}`}>
        <img src={service.image} alt={service.name} loading="lazy" className="size-full object-cover" />
      </div>
      <div className={`flex flex-col ${compact ? 'mt-6' : 'py-2'}`}>
        <h3 className={`font-display font-medium text-forest ${compact ? 'sr-only' : 'text-4xl leading-tight'}`}>
          {service.name}
        </h3>
        <p className={`text-lg leading-relaxed text-ink ${compact ? '' : 'mt-5'}`}>{service.summary}</p>
        <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{service.detail}</p>

        <dl className="mt-8 border-t border-ink/12 pt-5">
          <dt className="text-xs font-semibold tracking-[0.16em] text-gold-deep uppercase">From</dt>
          <dd className="mt-1 flex items-baseline gap-2">
            <span className="font-display text-3xl text-forest">{formatPrice(service.priceFrom)}</span>
            <span className="text-sm text-muted">{service.unit}</span>
          </dd>
          {service.priceFrom === null && (
            <dd className="mt-1 text-xs text-muted">Pricing confirmed on enquiry.</dd>
          )}
        </dl>

        <button
          type="button"
          onClick={() => onEnquire(service.id)}
          className="group mt-8 inline-flex items-center justify-center gap-3 self-start rounded-full bg-forest px-7 py-3.5 text-[0.75rem] font-semibold tracking-[0.14em] whitespace-nowrap text-ivory uppercase transition-colors duration-150 hover:bg-forest-deep lg:mt-auto"
        >
          Enquire about this service
          <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
        </button>
      </div>
    </article>
  )
}
