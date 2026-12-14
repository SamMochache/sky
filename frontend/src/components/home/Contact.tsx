import React, { useState } from 'react'
import { ArrowRight, Clock, MapPin, MessageCircle, Phone } from 'lucide-react'

import { BRAND, telLink, whatsappLink } from '../../shared/laundry/brand'

type Props = { initialState?: 'default' | 'error' | 'ready'; onBook: () => void }

export function Contact({ onBook }: Props) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')

  const send = (event: React.FormEvent) => {
    event.preventDefault()
    const text = `Hello ${BRAND.name},\n\n${message}\n\nName: ${name}\nPhone: ${phone}`
    window.open(whatsappLink(text), '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-20 py-24 lg:py-32">
      <div className="mx-auto grid max-w-[1320px] gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
        <div className="lg:col-span-5">
          <h2 id="contact-title" className="font-display text-5xl leading-[1] font-medium tracking-tight text-forest sm:text-6xl">
            Get in touch. <span className="italic text-ink">We’re ready.</span>
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-muted">
            Call or WhatsApp us to ask about a service, arrange collection or get help with your laundry.
          </p>
          <ul className="mt-12 divide-y divide-ink/10 border-y border-ink/10">
            <ContactRow icon={MapPin} label="Address">{BRAND.address}</ContactRow>
            <ContactRow icon={Phone} label="Call"><a href={telLink} className="text-forest underline-offset-4 hover:underline">{BRAND.phoneDisplay}</a></ContactRow>
            <ContactRow icon={MessageCircle} label="WhatsApp"><a href={whatsappLink('Hello FreshSpin Laundry, I have a question.')} target="_blank" rel="noreferrer" className="text-forest underline-offset-4 hover:underline">{BRAND.whatsappDisplay}</a></ContactRow>
            <ContactRow icon={Clock} label="Hours">{BRAND.hours}</ContactRow>
          </ul>
          <div className="mt-8 bg-forest p-7 text-ivory">
            <h3 className="font-display text-2xl">Pick-up & delivery</h3>
            <p className="mt-2 text-sm leading-relaxed text-ivory/75">{BRAND.pickupDelivery}.</p>
            <button type="button" onClick={onBook} className="group mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-gold uppercase">
              Book a pickup <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <form onSubmit={send} className="grid gap-6">
            <h3 className="font-display text-3xl text-forest">Send us a WhatsApp enquiry</h3>
            <label className="block">
              <span className="mb-2 block text-xs font-semibold tracking-[0.12em] text-ink/75 uppercase">Your name</span>
              <input required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className="w-full border border-ink/15 bg-ivory-soft px-4 py-3.5 text-ink outline-none focus:border-forest" />
            </label>
            <label className="block">
              <span className="mb-2 block text-xs font-semibold tracking-[0.12em] text-ink/75 uppercase">Your phone number</span>
              <input required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" className="w-full border border-ink/15 bg-ivory-soft px-4 py-3.5 text-ink outline-none focus:border-forest" />
            </label>
            <label className="block">
              <span className="mb-2 block text-xs font-semibold tracking-[0.12em] text-ink/75 uppercase">How can we help?</span>
              <textarea required minLength={5} rows={5} value={message} onChange={(e) => setMessage(e.target.value)} className="w-full resize-y border border-ink/15 bg-ivory-soft px-4 py-3.5 text-ink outline-none focus:border-forest" />
            </label>
            <button type="submit" className="inline-flex items-center justify-center gap-3 rounded-full bg-forest px-8 py-4 text-xs font-semibold tracking-[0.14em] text-ivory uppercase hover:bg-forest-deep">
              <MessageCircle className="size-4" /> Continue on WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

function ContactRow({ icon: Icon, label, children }: { icon: typeof MapPin; label: string; children: React.ReactNode }) {
  return (
    <li className="grid grid-cols-[1.25rem_5.5rem_1fr] items-start gap-3 py-4 text-[0.95rem]">
      <Icon className="mt-0.5 size-4 text-gold-deep" strokeWidth={1.75} />
      <span className="pt-0.5 text-xs font-semibold tracking-[0.12em] text-ink/60 uppercase">{label}</span>
      <div className="min-w-0 text-ink">{children}</div>
    </li>
  )
}
