/**
 * Single source of truth for every business detail on the site.
 * Replace the bracketed placeholders once the business confirms them —
 * nothing else in the design needs to change.
 */
export const BRAND = {
  name: '[BRAND NAME]',
  /** Short wordmark used in the logo lockup. */
  wordmark: '[BRAND NAME]',
  tagline: 'Garment care · Nairobi',
  positioning: 'Exceptional garment care for the rhythm of modern Kenyan living.',
  city: 'Nairobi',
  country: 'Kenya',
  address: '[Street address], [Area], Nairobi',
  /** E.164 format without spaces, used for tel: and wa.me links. */
  phoneE164: '+254700000000',
  phoneDisplay: '+254 7XX XXX XXX',
  whatsappE164: '254700000000',
  whatsappDisplay: '+254 7XX XXX XXX',
  email: 'hello@[brandname].co.ke',
  hours: [
    { days: 'Monday – Friday', time: '[07:00 – 19:00]' },
    { days: 'Saturday', time: '[08:00 – 17:00]' },
    { days: 'Sunday & public holidays', time: '[By appointment]' },
  ],
  /** Collection areas are not confirmed — keep as an editable list. */
  serviceAreas: '[Collection areas to be confirmed]',
  currency: 'KSh',
} as const

export function whatsappLink(message: string) {
  return `https://wa.me/${BRAND.whatsappE164}?text=${encodeURIComponent(message)}`
}

export const telLink = `tel:${BRAND.phoneE164}`
export const mailLink = `mailto:${BRAND.email}`
