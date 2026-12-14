/** Central business details used throughout the FreshSpin website. */
export const BRAND = {
  name: 'FreshSpin Laundry',
  wordmark: 'FreshSpin',
  tagline: 'Fresh Clean Care',
  positioning: 'Clean. Reliable. Affordable. Quality service.',
  city: 'Nairobi',
  country: 'Kenya',
  address: 'Mbuni Drive, behind Icon Place, Thome, Nairobi',
  phoneE164: '+254725646557',
  phoneDisplay: '0725646557',
  whatsappE164: '254725646557',
  whatsappDisplay: '0725646557',
  hours: 'Monday–Saturday, 8:00 AM–8:00 PM',
  pickupDelivery: 'Pick-up and delivery available',
  currency: 'KSh',
} as const

export function whatsappLink(message: string) {
  return `https://wa.me/${BRAND.whatsappE164}?text=${encodeURIComponent(message)}`
}

export const telLink = `tel:${BRAND.phoneE164}`
