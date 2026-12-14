import React, { useState } from 'react'
import { AlertCircle, ArrowRight, Clock, Mail, MapPin, MessageCircle, Phone, type LucideIcon } from 'lucide-react'

import { BRAND, mailLink, telLink, whatsappLink } from '../../shared/laundry/brand'
import { formatLocalInput, isValidEmail, normaliseKenyanPhone, formatKenyanPhone } from '../../shared/laundry/phone'

type State = 'default' | 'error' | 'ready'
type Props = { initialState?: State; onBook: () => void }

const TOPICS = ['General enquiry', 'Pickup & delivery', 'Corporate & commercial', 'Feedback']

type Fields = { name: string; phone: string; email: string; topic: string; message: string }
type Errors = Partial<Record<keyof Fields, string>>

const SAMPLE: Fields = {
  name: 'Achieng Otieno',
  phone: '712 345 678',
  email: 'achieng@example.co.ke',
  topic: 'Pickup & delivery',
  message: 'Do you collect from apartments in my area on Saturday mornings?',
}

export function Contact({ initialState = 'default', onBook }: Props) {
  const [fields, setFields] = useState<Fields>(
    initialState === 'default' ? { name: '', phone: '', email: '', topic: TOPICS[0], message: '' } : initialState === 'error' ? { ...SAMPLE, phone: '12', email: 'achieng@', message: '' } : SAMPLE,
  )
  const [errors, setErrors] = useState<Errors>(initialState === 'error' ? validate({ ...SAMPLE, phone: '12', email: 'achieng@', message: '' }) : {})
  const [ready, setReady] = useState(initialState === 'ready')

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const v = k === 'phone' ? formatLocalInput(e.target.value) : e.target.value
    setFields((f) => ({ ...f, [k]: v }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate(fields)
    setErrors(errs)
    if (Object.keys(errs).length === 0) setReady(true)
  }

  const phone = normaliseKenyanPhone(fields.phone)
  const composed = `Hello ${BRAND.name},\n\n${fields.message}\n\n— ${fields.name}${phone ? `, ${formatKenyanPhone(phone)}` : ''}${fields.email ? `, ${fields.email}` : ''}\nTopic: ${fields.topic}`

  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-20 py-24 lg:py-32">
      <div className="mx-auto grid max-w-[1320px] gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
        <div className="lg:col-span-5">
          <h2 id="contact-title" className="font-display text-5xl leading-[1] font-medium tracking-tight text-forest sm:text-6xl">
            Karibu. <span className="italic text-ink">Let’s talk.</span>
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-muted">
            Questions about a garment, collection in your part of Nairobi, or a business account — we’re
            happy to help.
          </p>

          <ul className="mt-12 divide-y divide-ink/10 border-y border-ink/10">
            <ContactRow icon={MapPin} label="Studio">{BRAND.address}</ContactRow>
            <ContactRow icon={Phone} label="Call">
              <a href={telLink} className="text-forest underline-offset-4 hover:underline">{BRAND.phoneDisplay}</a>
            </ContactRow>
            <ContactRow icon={MessageCircle} label="WhatsApp">
              <a href={whatsappLink(`Hello ${BRAND.name}, I have a question.`)} target="_blank" rel="noreferrer" className="text-forest underline-offset-4 hover:underline">
                {BRAND.whatsappDisplay}
              </a>
            </ContactRow>
            <ContactRow icon={Mail} label="Email">
              <a href={mailLink} className="break-all text-forest underline-offset-4 hover:underline">{BRAND.email}</a>
            </ContactRow>
            <ContactRow icon={Clock} label="Hours">
              <dl className="space-y-1">
                {BRAND.hours.map((h) => (
                  <div key={h.days} className="flex flex-wrap justify-between gap-x-4">
                    <dt className="text-muted">{h.days}</dt>
                    <dd>{h.time}</dd>
                  </div>
                ))}
              </dl>
            </ContactRow>
          </ul>

          <div className="mt-8 bg-forest p-7 text-ivory">
            <h3 className="font-display text-2xl">Pickup & delivery</h3>
            <p className="mt-2 text-sm leading-relaxed text-ivory/75">
              Collection areas: {BRAND.serviceAreas}. Tell us where you are and we’ll confirm.
            </p>
            <button type="button" onClick={onBook} className="group mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] whitespace-nowrap text-gold uppercase">
              Book a pickup <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          {ready ? (
            <div className="border border-ink/12 bg-ivory-soft p-8 sm:p-10" role="status">
              <h3 className="font-display text-4xl leading-tight text-forest">Your message is ready to send.</h3>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-muted">
                Choose how you’d like to send it. We reply during opening hours — your enquiry reaches us
                once it’s sent from WhatsApp or your email app.
              </p>
              <pre className="mt-6 max-h-48 overflow-auto bg-ivory p-5 font-sans text-sm leading-relaxed whitespace-pre-wrap text-ink">{composed}</pre>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={whatsappLink(composed)} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-7 py-4 text-[0.75rem] font-semibold tracking-[0.14em] whitespace-nowrap text-ivory uppercase transition-colors duration-150 hover:bg-forest-deep">
                  <MessageCircle className="size-4" /> Send on WhatsApp
                </a>
                <a href={`${mailLink}?subject=${encodeURIComponent(fields.topic)}&body=${encodeURIComponent(composed)}`} className="inline-flex items-center justify-center gap-2 rounded-full border border-forest/30 px-7 py-4 text-[0.75rem] font-semibold tracking-[0.14em] whitespace-nowrap text-forest uppercase transition-colors duration-150 hover:border-forest">
                  <Mail className="size-4" /> Send by email
                </a>
              </div>
              <button type="button" onClick={() => setReady(false)} className="mt-6 text-sm text-muted underline underline-offset-4 hover:text-ink">
                Edit message
              </button>
            </div>
          ) : (
            <form noValidate onSubmit={submit} className="grid gap-6 sm:grid-cols-2">
              {Object.keys(errors).some((k) => errors[k as keyof Fields]) && (
                <p role="alert" className="flex items-center gap-2 bg-[#f3e3dc] px-4 py-3 text-sm text-[#7a2e1b] sm:col-span-2">
                  <AlertCircle className="size-4 shrink-0" /> Please check the highlighted fields.
                </p>
              )}
              <Field label="Your name" error={errors.name} className="sm:col-span-2">
                <input value={fields.name} onChange={set('name')} autoComplete="name" className={inputCls(errors.name)} />
              </Field>
              <Field label="Phone" error={errors.phone}>
                <div className={`flex items-stretch ${inputCls(errors.phone)} p-0`}>
                  <span className="flex items-center border-r border-ink/12 px-3 text-sm text-muted">+254</span>
                  <input value={fields.phone} onChange={set('phone')} inputMode="tel" autoComplete="tel-national" placeholder="7XX XXX XXX" className="min-w-0 flex-1 bg-transparent px-3 py-3.5 outline-none" />
                </div>
              </Field>
              <Field label="Email (optional)" error={errors.email}>
                <input value={fields.email} onChange={set('email')} type="email" autoComplete="email" className={inputCls(errors.email)} />
              </Field>
              <Field label="Topic" className="sm:col-span-2">
                <select value={fields.topic} onChange={set('topic')} className={inputCls()}>
                  {TOPICS.map((t) => <option key={t}>{t}</option>)}
                </select>
              </Field>
              <Field label="Message" error={errors.message} className="sm:col-span-2">
                <textarea value={fields.message} onChange={set('message')} rows={5} className={`${inputCls(errors.message)} resize-y`} />
              </Field>
              <div className="sm:col-span-2">
                <button type="submit" className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-forest px-8 py-4 text-[0.8rem] font-semibold tracking-[0.14em] whitespace-nowrap text-ivory uppercase transition-colors duration-150 hover:bg-forest-deep sm:w-auto">
                  Prepare message <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

function validate(f: Fields): Errors {
  const e: Errors = {}
  if (f.name.trim().length < 2) e.name = 'Please tell us your name.'
  if (!normaliseKenyanPhone(f.phone)) e.phone = 'Enter a Kenyan number, e.g. 712 345 678.'
  if (f.email && !isValidEmail(f.email)) e.email = 'That email doesn’t look right.'
  if (f.message.trim().length < 5) e.message = 'Add a short message so we can help.'
  return e
}

function inputCls(error?: string) {
  return `w-full border bg-ivory-soft px-4 py-3.5 text-[0.95rem] text-ink outline-none transition-[border-color,box-shadow] duration-150 focus-within:border-forest focus-within:shadow-[0_0_0_3px_rgba(25,60,53,0.12)] ${
    error ? 'border-[#a8452b]' : 'border-ink/15'
  }`
}

function Field({ label, error, className = '', children }: { label: string; error?: string; className?: string; children: React.ReactNode }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-2 block text-xs font-semibold tracking-[0.12em] text-ink/75 uppercase">{label}</span>
      {children}
      {error && <span className="mt-2 block text-sm text-[#a8452b]">{error}</span>}
    </label>
  )
}

function ContactRow({ icon: Icon, label, children }: { icon: LucideIcon; label: string; children: React.ReactNode }) {
  return (
    <li className="grid grid-cols-[1.25rem_5.5rem_1fr] items-start gap-3 py-4 text-[0.95rem]">
      <Icon className="mt-0.5 size-4 text-gold-deep" strokeWidth={1.75} />
      <span className="text-xs font-semibold tracking-[0.12em] text-ink/60 uppercase pt-0.5">{label}</span>
      <div className="min-w-0 text-ink">{children}</div>
    </li>
  )
}
