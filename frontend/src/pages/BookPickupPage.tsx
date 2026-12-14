import React, { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertCircle, ArrowLeft, ArrowRight, MessageCircle, Phone } from 'lucide-react'

import { Logo } from '../components/layout/Logo'
import { Seo } from '../components/layout/Seo'
import { BRAND, telLink, whatsappLink } from '../shared/laundry/brand'
import { IMAGES } from '../shared/laundry/content'
import { formatKenyanPhone, formatLocalInput, normaliseKenyanPhone } from '../shared/laundry/phone'
import { PRICE_CATEGORIES, formatKsh, type PriceItem } from '../shared/laundry/pricing'

type Step = 'service' | 'details' | 'collection' | 'review' | 'handoff'
type Props = Partial<typeof args> & { onExit?: () => void }

const STEPS: { id: Step; label: string }[] = [
  { id: 'service', label: 'Service' },
  { id: 'details', label: 'Your details' },
  { id: 'collection', label: 'Collection' },
  { id: 'review', label: 'Review' },
]

const ease = [0.23, 1, 0.32, 1] as const

export default function BookAPickup(props: Props) {
  const { step: startStep, service, prefilled, showErrors, onExit } = { ...args, ...props }

  const [step, setStep] = useState<Step>(startStep as Step)
  const [form, setForm] = useState<Form>(() => ({ ...(prefilled ? SAMPLE : EMPTY), service: initialServiceIds(service) }))
  const [quantities, setQuantities] = useState<Record<string, string>>({})
  const [errors, setErrors] = useState<Errors>(() => (showErrors ? validateStep(startStep as Step, { ...(prefilled ? SAMPLE : EMPTY), service: initialServiceIds(service) }) : {}))

  useEffect(() => setStep(startStep as Step), [startStep])
  useEffect(() => setForm((f) => ({ ...f, service: initialServiceIds(service) })), [service])

  const idx = STEPS.findIndex((s) => s.id === step)
  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    setForm((f) => ({ ...f, [k]: v }))
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }))
  }

  const next = () => {
    const errs = validateStep(step, form)
    if (step === 'service' && selectedItems.some((item) => {
      const quantity = Number(quantities[item.id])
      return !Number.isFinite(quantity) || quantity <= 0 || (item.unit === 'item' && !Number.isInteger(quantity))
    })) errs.service = 'Enter a valid quantity for each selected service.'
    setErrors(errs)
    if (Object.keys(errs).length) return
    setStep(STEPS[idx + 1]?.id ?? 'handoff')
  }
  const back = () => (idx > 0 ? setStep(STEPS[idx - 1].id) : onExit?.())

  const message = useMemo(() => composeMessage(form, quantities), [form, quantities])
  const selectedItems = PRICE_CATEGORIES.flatMap((category) => category.items).filter((item) => form.service.includes(item.id))
  const estimate = selectedItems.reduce((sum, item) => sum + item.price * Math.max(0, Number(quantities[item.id] ?? 1)), 0)
  const toggleService = (item: PriceItem, checked: boolean) => {
    setForm((current) => ({ ...current, service: checked ? [...current.service, item.id] : current.service.filter((id) => id !== item.id) }))
    if (checked) setQuantities((current) => ({ ...current, [item.id]: current[item.id] || '1' }))
    if (errors.service) setErrors((current) => ({ ...current, service: undefined }))
  }

  return (
    <div className="min-h-full bg-ivory font-sans text-ink">
      <Seo title="Book a Laundry Pickup in Nairobi" description="Request a laundry, dry cleaning or ironing collection in Nairobi. Choose a service and a preferred date, and send your booking on WhatsApp." />

      <header className="border-b border-ink/8">
        <div className="mx-auto flex h-20 max-w-[1320px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
          <button type="button" onClick={onExit} aria-label="Back to the website" className="text-left">
            <Logo />
          </button>
          <div className="flex items-center gap-2">
            <a href={telLink} aria-label={`Call ${BRAND.phoneDisplay}`} className="grid size-11 place-items-center rounded-full border border-ink/15 text-forest sm:hidden">
              <Phone className="size-4" />
            </a>
            <a href={telLink} className="hidden items-center gap-2 text-sm font-medium whitespace-nowrap text-ink/80 hover:text-forest sm:flex">
              <Phone className="size-4 text-gold-deep" strokeWidth={1.75} /> {BRAND.phoneDisplay}
            </a>
            <button type="button" onClick={onExit} className="hidden rounded-full border border-ink/15 px-5 py-2.5 text-sm font-medium whitespace-nowrap text-ink transition-colors duration-150 hover:border-forest hover:text-forest md:inline-flex">
              Back to site
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1320px] grid-cols-[minmax(0,1fr)] lg:grid-cols-12">
        {/* Editorial side */}
        <aside className="relative hidden lg:col-span-5 lg:block">
          <div className="sticky top-0 p-12 pr-6">
            <div className="overflow-hidden bg-stone">
              <img src={IMAGES.delivery} alt="A courier handing a green garment bag and parcel to a resident at her Nairobi apartment door" className="aspect-[4/5] w-full object-cover" />
            </div>
            <p className="mt-8 font-display text-3xl leading-snug text-forest italic">
              Collected from your door. Returned ready to wear.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Prefer to talk it through? WhatsApp us on {BRAND.whatsappDisplay}.
            </p>
          </div>
        </aside>

        {/* Flow */}
        <main className="min-w-0 px-5 pt-8 pb-32 sm:px-8 lg:col-span-7 lg:px-12 lg:pt-12 lg:pb-16">
          {step !== 'handoff' && (
            <>
              <h1 className="font-display text-[2.6rem] leading-[1] font-medium tracking-tight text-forest sm:text-6xl">
                Book a pickup
              </h1>
              <ol className="mt-8 grid grid-cols-[repeat(4,minmax(0,1fr))] gap-2" aria-label="Booking progress">
                {STEPS.map((s, i) => (
                  <li key={s.id} aria-current={i === idx ? 'step' : undefined}>
                    <span className={`block h-[3px] transition-colors duration-200 ${i <= idx ? 'bg-forest' : 'bg-ink/12'}`} />
                    <span className={`mt-2 block truncate text-[0.7rem] font-semibold tracking-[0.1em] uppercase sm:text-xs ${i === idx ? 'text-forest' : 'text-muted'}`}>
                      {s.label}
                    </span>
                  </li>
                ))}
              </ol>
            </>
          )}

          {Object.values(errors).some(Boolean) && step !== 'handoff' && (
            <p role="alert" className="mt-8 flex items-center gap-2 bg-[#f3e3dc] px-4 py-3 text-sm text-[#7a2e1b]">
              <AlertCircle className="size-4 shrink-0" /> Please complete the highlighted fields to continue.
            </p>
          )}

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.2, ease }}
              className="mt-10"
            >
              {step === 'service' && (
                <fieldset>
                  <legend className="text-lg font-semibold">What would you like us to take care of?</legend>
                  <div className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-[repeat(2,minmax(0,1fr))]">
                    {PRICE_CATEGORIES.map((category) => (
                      <section key={category.id} className="sm:col-span-2">
                        <h3 className="mb-3 text-sm font-semibold tracking-[0.12em] text-forest uppercase">{category.name}</h3>
                        <div className="grid gap-2 sm:grid-cols-2">
                          {category.items.map((item) => {
                            const on = form.service.includes(item.id)
                            return (
                              <div key={item.id} className={`border p-3 transition-colors ${on ? 'border-forest bg-forest/[0.04]' : 'border-ink/12'}`}>
                                <label className="flex cursor-pointer items-center gap-3">
                                  <input type="checkbox" checked={on} onChange={(event) => toggleService(item, event.target.checked)} className="size-5 shrink-0 accent-[#193C35]" />
                                  <span className="min-w-0 flex-1 text-sm font-medium text-ink">{item.name}</span>
                                  <span className="whitespace-nowrap text-sm font-semibold text-forest">{formatKsh(item.price)} <span className="text-xs font-normal text-muted">/{item.unit === 'kg' ? 'kg' : 'item'}</span></span>
                                </label>
                                {on && (
                                  <label className="mt-3 flex items-center justify-between gap-3 border-t border-ink/10 pt-3 text-xs text-muted">
                                    <span>{item.unit === 'kg' ? 'Weight (kg)' : 'Number of items'}</span>
                                    <input type="number" min="0.1" step={item.unit === 'kg' ? '0.1' : '1'} value={quantities[item.id] ?? '1'} onChange={(event) => setQuantities((current) => ({ ...current, [item.id]: event.target.value }))} className="w-24 border border-ink/15 bg-ivory px-2 py-1.5 text-right text-sm text-ink outline-none focus:border-forest" />
                                  </label>
                                )}
                              </div>
                            )
                          })}
                        </div>
                      </section>
                    ))}
                    {selectedItems.length > 0 && (
                      <div className="sm:col-span-2 border border-forest/20 bg-forest/[0.04] p-4">
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-sm font-semibold text-forest">Estimated total</span>
                          <strong className="text-xl text-forest">{formatKsh(estimate)}</strong>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-muted">This is an estimate based on the quantities entered. Final pricing is confirmed after weighing or checking your items.</p>
                      </div>
                    )}
                  </div>
                  {errors.service && <ErrorText>{errors.service}</ErrorText>}
                </fieldset>
              )}

              {step === 'details' && (
                <div className="grid gap-6">
                  <h2 className="text-lg font-semibold">How can we reach you?</h2>
                  <Field label="Full name" error={errors.name}>
                    <input value={form.name} onChange={(e) => set('name', e.target.value)} autoComplete="name" className={inputCls(errors.name)} />
                  </Field>
                  <Field label="Phone number" error={errors.phone}>
                    <PhoneInput value={form.phone} onChange={(v) => set('phone', v)} error={errors.phone} />
                  </Field>
                  <label className="flex items-center gap-3 text-[0.95rem]">
                    <input type="checkbox" checked={form.whatsappSame} onChange={(e) => set('whatsappSame', e.target.checked)} className="size-5 accent-[#193C35]" />
                    I use this number on WhatsApp
                  </label>
                  {!form.whatsappSame && (
                    <Field label="WhatsApp number" error={errors.whatsapp}>
                      <PhoneInput value={form.whatsapp} onChange={(v) => set('whatsapp', v)} error={errors.whatsapp} />
                    </Field>
                  )}
                </div>
              )}

              {step === 'collection' && (
                <div className="grid gap-6 sm:grid-cols-2">
                  <h2 className="text-lg font-semibold sm:col-span-2">Where and when should we collect?</h2>
                  <Field label="Area / estate" error={errors.area}>
                    <input value={form.area} onChange={(e) => set('area', e.target.value)} placeholder="e.g. your neighbourhood" className={inputCls(errors.area)} />
                  </Field>
                  <Field label="Building, apartment or house no." error={errors.address}>
                    <input value={form.address} onChange={(e) => set('address', e.target.value)} autoComplete="street-address" className={inputCls(errors.address)} />
                  </Field>
                  <Field label="Preferred collection date" error={errors.date}>
                    <input type="date" value={form.date} min={today()} onChange={(e) => set('date', e.target.value)} className={inputCls(errors.date)} />
                  </Field>
                  <fieldset>
                    <legend className="mb-2 block text-xs font-semibold tracking-[0.12em] text-ink/75 uppercase">Time of day</legend>
                    <div className="grid grid-cols-3 gap-2">
                      {['Morning', 'Afternoon', 'Evening'].map((t) => (
                        <label key={t} className={`cursor-pointer border py-3.5 text-center text-sm transition-colors duration-150 ${form.time === t ? 'border-forest bg-forest text-ivory' : 'border-ink/15 hover:border-ink/35'}`}>
                          <input type="radio" name="time" value={t} checked={form.time === t} onChange={() => set('time', t)} className="sr-only" />
                          {t}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                  <Field label="Additional instructions (optional)" className="sm:col-span-2">
                    <textarea rows={4} value={form.notes} onChange={(e) => set('notes', e.target.value)} placeholder="Gate code, stains to look at, delicate items, hangers or folded…" className={`${inputCls()} resize-y`} />
                  </Field>
                  <p className="text-sm text-muted sm:col-span-2">
                    Pick-up and delivery are available. We’ll confirm collection details with you on WhatsApp.
                  </p>
                </div>
              )}

              {step === 'review' && (
                <div>
                  <h2 className="text-lg font-semibold">Check your booking request</h2>
                  <dl className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
                    <ReviewRow label="Services" onEdit={() => setStep('service')}>{selectedItems.map((item) => `${item.name} × ${quantities[item.id] ?? '1'} ${item.unit === 'kg' ? 'kg' : 'item(s)'}`).join(', ')}</ReviewRow>
                    <ReviewRow label="Estimate" onEdit={() => setStep('service')}>{formatKsh(estimate)} · subject to final weighing/check</ReviewRow>
                    <ReviewRow label="Name" onEdit={() => setStep('details')}>{form.name}</ReviewRow>
                    <ReviewRow label="Phone" onEdit={() => setStep('details')}>{displayPhone(form.phone)}</ReviewRow>
                    <ReviewRow label="WhatsApp" onEdit={() => setStep('details')}>{form.whatsappSame ? 'Same as phone' : displayPhone(form.whatsapp)}</ReviewRow>
                    <ReviewRow label="Collection" onEdit={() => setStep('collection')}>{form.address}, {form.area}</ReviewRow>
                    <ReviewRow label="When" onEdit={() => setStep('collection')}>{prettyDate(form.date)} · {form.time}</ReviewRow>
                    {form.notes && <ReviewRow label="Notes" onEdit={() => setStep('collection')}>{form.notes}</ReviewRow>}
                  </dl>
                  <p className="mt-6 text-sm leading-relaxed text-muted">
                    This sends your request to our team. Your pickup is confirmed only once we reply with a collection time.
                  </p>
                  <div className="mt-8 hidden flex-col gap-3 sm:flex sm:flex-row">
                    <SendButtons message={message} onSent={() => setStep('handoff')} />
                  </div>
                </div>
              )}

              {step === 'handoff' && (
                <div className="max-w-xl pt-6" role="status">
                  <span className="grid size-14 place-items-center rounded-full bg-forest text-ivory">
                    <MessageCircle className="size-6" strokeWidth={1.5} />
                  </span>
                  <h1 className="mt-8 font-display text-5xl leading-[1] font-medium tracking-tight text-forest sm:text-6xl">
                    Almost there — <span className="italic text-ink">finish in WhatsApp.</span>
                  </h1>
                  <p className="mt-6 text-[1.05rem] leading-relaxed text-muted">
                    We’ve opened WhatsApp with your booking request written out. Press send there, and our team
                    will reply during opening hours to confirm your collection time.
                  </p>
                  <p className="mt-4 text-sm text-muted">Your booking is not confirmed until you hear back from us.</p>
                  <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                    <a href={whatsappLink(message)} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-7 py-4 text-[0.75rem] font-semibold tracking-[0.14em] whitespace-nowrap text-ivory uppercase transition-colors duration-150 hover:bg-forest-deep">
                      <MessageCircle className="size-4" /> Open WhatsApp again
                    </a>
                    <button type="button" onClick={onExit} className="inline-flex items-center justify-center rounded-full border border-forest/30 px-7 py-4 text-[0.75rem] font-semibold tracking-[0.14em] whitespace-nowrap text-forest uppercase transition-colors duration-150 hover:border-forest">
                      Back to the website
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation — sticky on phones for thumb reach */}
          {step !== 'handoff' && (
            <div className="fixed inset-x-0 bottom-0 z-30 border-t border-ink/10 bg-ivory/95 px-5 py-4 backdrop-blur sm:static sm:mt-12 sm:border-0 sm:bg-transparent sm:p-0">
              {step === 'review' ? (
                <div className="flex gap-3 sm:hidden">
                  <button type="button" onClick={back} aria-label="Back" className="grid size-14 shrink-0 place-items-center rounded-full border border-ink/15 text-forest">
                    <ArrowLeft className="size-5" />
                  </button>
                  <a href={whatsappLink(message)} target="_blank" rel="noreferrer" onClick={() => setStep('handoff')} className="flex flex-1 items-center justify-center gap-2 rounded-full bg-forest text-[0.78rem] font-semibold tracking-[0.12em] whitespace-nowrap text-ivory uppercase">
                    <MessageCircle className="size-4" /> Send on WhatsApp
                  </a>
                </div>
              ) : (
                <div className="flex items-center justify-between gap-3">
                  <button type="button" onClick={back} className="inline-flex h-14 items-center gap-2 rounded-full border border-ink/15 px-5 text-sm font-medium whitespace-nowrap text-ink transition-colors duration-150 hover:border-forest sm:border-0 sm:px-0">
                    <ArrowLeft className="size-4" /> {idx === 0 ? 'Back to site' : 'Back'}
                  </button>
                  <button type="button" onClick={next} className="group inline-flex h-14 flex-1 items-center justify-center gap-3 rounded-full bg-forest px-8 text-[0.78rem] font-semibold tracking-[0.12em] whitespace-nowrap text-ivory uppercase transition-colors duration-150 hover:bg-forest-deep sm:flex-none">
                    Continue <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </button>
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

export const args = {
  step: 'service',
  service: 'wash-fold',
  prefilled: false,
  showErrors: false,
}

export const argTypes = {
  step: { control: 'select', options: ['service', 'details', 'collection', 'review', 'handoff'] },
  service: { control: 'select', options: ['wash-fold', 'curtains', 'pillows', 'duvet-wash', 'shoes', 'ironing'] },
  prefilled: { control: 'boolean' },
  showErrors: { control: 'boolean' },
}

/* ---------- helpers ---------- */

type Form = {
  service: string[]
  name: string
  phone: string
  whatsappSame: boolean
  whatsapp: string
  area: string
  address: string
  date: string
  time: string
  notes: string
}
type Errors = Partial<Record<keyof Form, string>>

const EMPTY: Form = { service: [], name: '', phone: '', whatsappSame: true, whatsapp: '', area: '', address: '', date: '', time: 'Morning', notes: '' }
const SAMPLE: Form = {
  service: ['wash-fold'],
  name: 'Wanjiru Odhiambo',
  phone: '712 345 678',
  whatsappSame: true,
  whatsapp: '',
  area: 'Thome',
  address: 'Apartment 4B',
  date: plusDays(2),
  time: 'Morning',
  notes: 'Two work shirts need extra attention on the collars. Please return on hangers.',
}

function validateStep(step: Step, f: Form): Errors {
  const e: Errors = {}
  if (step === 'service' && !f.service.length) e.service = 'Choose at least one service to continue.'
  if (step === 'details') {
    if (f.name.trim().length < 2) e.name = 'Please enter your name.'
    if (!normaliseKenyanPhone(f.phone)) e.phone = 'Enter a valid Kenyan number, e.g. 712 345 678.'
    if (!f.whatsappSame && !normaliseKenyanPhone(f.whatsapp)) e.whatsapp = 'Enter a valid WhatsApp number.'
  }
  if (step === 'collection') {
    if (!f.area.trim()) e.area = 'Tell us your area.'
    if (!f.address.trim()) e.address = 'Add your building or house number.'
    if (!f.date) e.date = 'Choose a date.'
    else if (f.date < today()) e.date = 'Choose today or a later date.'
  }
  return e
}

function initialServiceIds(service?: string) {
  if (!service) return []
  if (service === 'curtains') return ['curtains-sheers']
  if (service === 'duvet-wash') return ['duvet-4x6']
  if (service === 'ironing') return ['iron-shirts']
  return [service]
}

function composeMessage(f: Form, quantities: Record<string, string>) {
  const items = PRICE_CATEGORIES.flatMap((category) => category.items).filter((item) => f.service.includes(item.id))
  const s = items.map((item) => `${item.name} × ${quantities[item.id] ?? '1'} ${item.unit === 'kg' ? 'kg' : 'item(s)'} — ${formatKsh(item.price * Number(quantities[item.id] ?? 1))}`).join('\n')
  const estimate = items.reduce((sum, item) => sum + item.price * Number(quantities[item.id] ?? 1), 0)
  return [
    `Hello ${BRAND.name}, I'd like to book a pickup.`,
    '',
    `Services:\n${s}`,
    `Estimated total: ${formatKsh(estimate)} (subject to final weighing/check)`, 
    `Name: ${f.name}`,
    `Phone: ${displayPhone(f.phone)}`,
    `WhatsApp: ${f.whatsappSame ? 'same as phone' : displayPhone(f.whatsapp)}`,
    `Collection: ${f.address}, ${f.area}, Nairobi`,
    `Preferred: ${prettyDate(f.date)}, ${f.time.toLowerCase()}`,
    f.notes ? `Notes: ${f.notes}` : '',
  ].filter(Boolean).join('\n')
}

function displayPhone(v: string) {
  const n = normaliseKenyanPhone(v)
  return n ? formatKenyanPhone(n) : v
}
function today() {
  return new Date().toISOString().slice(0, 10)
}
function plusDays(n: number) {
  const d = new Date()
  d.setDate(d.getDate() + n)
  return d.toISOString().slice(0, 10)
}
function prettyDate(v: string) {
  if (!v) return ''
  return new Date(`${v}T00:00:00`).toLocaleDateString('en-KE', { weekday: 'long', day: 'numeric', month: 'long' })
}
function inputCls(error?: string) {
  return `w-full border bg-ivory-soft px-4 py-3.5 text-base text-ink outline-none transition-[border-color,box-shadow] duration-150 focus-within:border-forest focus-within:shadow-[0_0_0_3px_rgba(25,60,53,0.12)] ${error ? 'border-[#a8452b]' : 'border-ink/15'}`
}

function Field({ label, error, className = '', children }: { label: string; error?: string; className?: string; children: React.ReactNode }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-2 block text-xs font-semibold tracking-[0.12em] text-ink/75 uppercase">{label}</span>
      {children}
      {error && <ErrorText>{error}</ErrorText>}
    </label>
  )
}

function ErrorText({ children }: { children: React.ReactNode }) {
  return <span className="mt-2 block text-sm text-[#a8452b]">{children}</span>
}

function PhoneInput({ value, onChange, error }: { value: string; onChange: (v: string) => void; error?: string }) {
  return (
    <div className={`flex items-stretch !p-0 ${inputCls(error)}`}>
      <span className="flex items-center border-r border-ink/12 px-4 text-base text-muted">+254</span>
      <input value={value} onChange={(e) => onChange(formatLocalInput(e.target.value))} inputMode="tel" autoComplete="tel-national" placeholder="7XX XXX XXX" className="min-w-0 flex-1 bg-transparent px-4 py-3.5 outline-none" />
    </div>
  )
}

function ReviewRow({ label, onEdit, children }: { label: string; onEdit: () => void; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[6.5rem_1fr_auto] items-baseline gap-3 py-4 sm:grid-cols-[9rem_1fr_auto]">
      <dt className="text-xs font-semibold tracking-[0.12em] text-ink/60 uppercase">{label}</dt>
      <dd className="min-w-0 text-[0.95rem] break-words text-ink">{children}</dd>
      <dd>
        <button type="button" onClick={onEdit} className="text-xs font-semibold text-forest underline-offset-4 hover:underline">Edit</button>
      </dd>
    </div>
  )
}

function SendButtons({ message, onSent }: { message: string; onSent: () => void }) {
  return (
    <a href={whatsappLink(message)} target="_blank" rel="noreferrer" onClick={onSent} className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-7 py-4 text-[0.75rem] font-semibold tracking-[0.14em] whitespace-nowrap text-ivory uppercase transition-colors duration-150 hover:bg-forest-deep">
      <MessageCircle className="size-4" /> Send on WhatsApp
    </a>
  )
}
