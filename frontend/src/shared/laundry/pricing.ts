/**
 * THE PRICE LIST — the only place prices live.
 *
 * Proposed launch prices in Kenya Shillings. Every price on the site
 * (the pricing section and the "From" prices on each service) reads from here.
 *
 * To change the list:
 *  - Update a price:            change `price`.
 *  - "From KSh …" pricing:       set `from: true`.
 *  - Add a service:              add an item to a category's `items`.
 *  - Remove a service:           delete its item.
 *  - Temporarily unavailable:    set `available: false` (stays listed, greyed, not bookable).
 *  - Most-requested marker:      set `popular: true`.
 *  - Promotional offer:          set `promo: { label: '…', price: 150 }` (price optional —
 *                                leave it out for a label-only offer such as "Free pickup this week").
 *  - Site-wide offer banner:     add an entry to `PROMOTIONS` below.
 */

export type PriceUnit = 'kg' | 'item' | 'quote'

export type PriceItem = {
  id: string
  name: string
  /** KSh amount. null = quoted individually. */
  price: number | null
  unit: PriceUnit
  from?: boolean
  detail?: string
  popular?: boolean
  available?: boolean
  promo?: { label: string; price?: number }
}

export type PriceCategory = {
  id: string
  name: string
  intro: string
  /** Service pre-selected in the booking flow when booking from this category. */
  bookService: string
  items: PriceItem[]
}

export const PRICE_CATEGORIES: PriceCategory[] = [
  {
    id: 'everyday',
    name: 'Everyday Laundry',
    intro: 'The weekly wash, priced by weight. Sorted by colour and fabric, and returned folded.',
    bookService: 'wash-fold',
    items: [
      { id: 'wash-fold', name: 'Wash & Fold', price: 180, unit: 'kg', detail: 'Washed and folded' },
      { id: 'wash-dry-fold', name: 'Wash, Dry & Fold', price: 200, unit: 'kg', detail: 'Fully dried before folding' },
      { id: 'wash-iron-fold', name: 'Wash, Iron & Fold', price: 300, unit: 'kg', detail: 'Pressed and ready to wear', popular: true },
      { id: 'express', name: 'Express Laundry', price: 350, unit: 'kg', detail: 'Faster turnaround, subject to capacity' },
    ],
  },
  {
    id: 'garment',
    name: 'Garment Care',
    intro: 'Dry cleaning and hand-finishing for tailoring, workwear and occasion pieces.',
    bookService: 'dry-cleaning',
    items: [
      { id: 'shirt', name: 'Shirt', price: 250, unit: 'item' },
      { id: 'trousers', name: 'Trousers', price: 300, unit: 'item' },
      { id: 'dress', name: 'Dress', price: 500, unit: 'item' },
      { id: 'blazer', name: 'Blazer', price: 600, unit: 'item' },
      { id: 'suit-2', name: 'Two-piece Suit', price: 1000, unit: 'item', popular: true },
      { id: 'suit-3', name: 'Three-piece Suit', price: 1300, unit: 'item' },
      { id: 'wedding-gown', name: 'Wedding Gown', price: 3500, unit: 'item', from: true, detail: 'Assessed individually' },
    ],
  },
  {
    id: 'bedding',
    name: 'Bedding & Household',
    intro: 'Duvets, linen and soft furnishings, cleaned thoroughly and dried completely.',
    bookService: 'bedding',
    items: [
      { id: 'bedsheet', name: 'Bedsheet', price: 200, unit: 'item' },
      { id: 'pillowcase', name: 'Pillowcase', price: 100, unit: 'item' },
      { id: 'pillow', name: 'Pillow', price: 350, unit: 'item' },
      { id: 'duvet-s', name: 'Small Duvet', price: 600, unit: 'item' },
      { id: 'duvet-m', name: 'Medium Duvet', price: 800, unit: 'item', popular: true },
      { id: 'duvet-k', name: 'King-size Duvet', price: 1000, unit: 'item' },
      { id: 'blanket', name: 'Blanket', price: 500, unit: 'item', from: true },
      { id: 'curtains', name: 'Curtains', price: 350, unit: 'kg' },
    ],
  },
  {
    id: 'additional',
    name: 'Additional Services',
    intro: 'Pressing only, sneakers and faster handling when the week runs ahead of you.',
    bookService: 'ironing',
    items: [
      { id: 'sneakers', name: 'Sneaker Cleaning', price: 600, unit: 'item', from: true },
      { id: 'shirt-ironing', name: 'Shirt Ironing Only', price: 150, unit: 'item' },
      { id: 'trouser-ironing', name: 'Trouser Ironing Only', price: 200, unit: 'item' },
      { id: 'express-handling', name: 'Express Handling', price: 300, unit: 'item', from: true, detail: 'Added to any order' },
      { id: 'pickup-delivery', name: 'Pickup & Delivery', price: null, unit: 'quote', detail: 'Depends on your location' },
    ],
  },
]

/** Packages. Set `price` (KSh) once agreed; null shows as "KSh [—]". */
export type Plan = {
  id: string
  name: string
  forWho: string
  includes: string[]
  price: number | null
  period: string
  featured?: boolean
}

export const PLANS: Plan[] = [
  {
    id: 'weekly',
    name: 'Weekly',
    forWho: 'Professionals who want one less thing on the list.',
    includes: ['[Weekly allowance — kg or items]', 'Scheduled collection', 'Wash, fold & press'],
    price: null,
    period: 'per week',
  },
  {
    id: 'monthly',
    name: 'Monthly',
    forWho: 'Regular care, planned around your month.',
    includes: ['[Monthly allowance — kg or items]', 'Priority scheduling', 'Ironing included'],
    price: null,
    period: 'per month',
    featured: true,
  },
  {
    id: 'household',
    name: 'Household',
    forWho: 'Families and shared homes with larger loads.',
    includes: ['[Household allowance]', 'Bedding & towels', 'Flexible collection days'],
    price: null,
    period: 'per month',
  },
]

/** Site-wide offers, shown as a banner above the price list. Empty = no banner. */
export const PROMOTIONS: { id: string; text: string }[] = [
  // { id: 'launch', text: 'Launch offer: [describe the offer and its end date].' },
]

export const PRICING_NOTE =
  'Prices are indicative and may vary depending on garment condition, fabric type, size and special-care requirements. Final charges will be confirmed before cleaning.'

export const DELIVERY_NOTE =
  'Pickup and delivery charges depend on the service location and are quoted when you book.'

export const UNIT_LABEL: Record<PriceUnit, string> = {
  kg: 'per kg',
  item: 'per item',
  quote: 'quoted',
}

export function formatKsh(amount: number) {
  return `KSh ${amount.toLocaleString('en-KE')}`
}

/** Price of one item by id, for "From" prices elsewhere on the site. */
export function priceOf(id: string): number | null {
  for (const c of PRICE_CATEGORIES) {
    const item = c.items.find((i) => i.id === id)
    if (item) return item.available === false ? null : item.price
  }
  return null
}
