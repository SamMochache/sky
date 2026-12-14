import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, CalendarCheck2, PackageCheck, Shirt, Truck } from 'lucide-react'

type Props = { onBook: () => void }

const STEPS = [
  {
    icon: CalendarCheck2,
    title: 'Book your service',
    body: 'Send an enquiry online or on WhatsApp. Tell us what needs care and any special instructions.',
  },
  {
    icon: Truck,
    title: 'Schedule collection or drop-off',
    body: 'Choose a collection time at your door, or drop off with us at a time that suits your day.',
  },
  {
    icon: Shirt,
    title: 'We clean and care for your garments',
    body: 'Each item is checked, sorted by fabric and treated according to its care label.',
  },
  {
    icon: PackageCheck,
    title: 'Receive fresh, finished laundry',
    body: 'Folded, pressed or on hangers — returned ready to wear, store or put straight on the bed.',
  },
]

export function HowItWorks({ onBook }: Props) {
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="scroll-mt-20 bg-forest text-ivory">
      <div className="mx-auto max-w-[1320px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <h2 id="how-title" className="max-w-xl font-display text-5xl leading-[1] font-medium tracking-tight sm:text-6xl">
            Four steps. <span className="text-gold italic">No fuss.</span>
          </h2>
          <button
            type="button"
            onClick={onBook}
            className="group inline-flex items-center gap-3 self-start rounded-full border border-ivory/30 px-7 py-3.5 text-[0.75rem] font-semibold tracking-[0.14em] whitespace-nowrap uppercase transition-colors duration-150 hover:border-ivory hover:bg-ivory hover:text-forest lg:self-auto"
          >
            Start with step one
            <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </button>
        </div>

        <ol className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <motion.li
              key={step.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.3, delay: i * 0.05, ease: [0.23, 1, 0.32, 1] }}
              className="relative grid grid-rows-[auto_auto_1fr] border-t border-ivory/20 pt-8"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-5xl text-gold">{String(i + 1).padStart(2, '0')}</span>
                <step.icon className="size-6 text-ivory/70" strokeWidth={1.4} />
              </div>
              <h3 className="mt-8 text-lg font-semibold leading-snug">{step.title}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-ivory/70">{step.body}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
