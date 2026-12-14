/**
 * Editable site content: services, pricing and placeholders.
 * Prices are intentionally null until the business supplies real figures.
 */

import { priceOf } from './pricing'

const img = (id: string) => `https://cdn.magicpatterns.com/patterns/generated-images/${id}.jpg`

export const IMAGES = {
  hero: img('b3838b36-7674-4b4c-a0d9-6cd79307d248'),
  washFold: img('f3eee957-dcc0-4965-bcbe-8345af1f62cb'),
  dryCleaning: img('09e796c1-f13e-4d8b-842d-85fcea8823a1'),
  ironing: img('d4856f18-2bfe-4629-9876-13531526aeae'),
  bedding: img('fba04ca1-9c11-4755-b769-f07084de00ae'),
  delicates: img('251d6fef-bf3c-40b1-bb62-06807432eb5b'),
  household: img('9cda73cf-36f7-4fa2-b448-bf46ea0bfa92'),
  corporate: img('9ff951db-011e-41ba-ae81-19dbad07b2f1'),
  delivery: img('708545ce-0dbd-4532-8f28-56e1217242f2'),
  lake: img('2cd0de8d-fd79-46be-bec5-89a6ae132929'),
}

export type Service = {
  id: string
  name: string
  summary: string
  detail: string
  image: string
  /** KSh amount, or null while pricing is unconfirmed. */
  priceFrom: number | null
  unit: string
}

export const SERVICES: Service[] = [
  {
    id: 'wash-fold',
    name: 'Wash & Fold',
    summary: 'Everyday clothing, washed, dried and folded with care.',
    detail:
      'Sorted by colour and fabric, washed at the right temperature, and returned folded and ready for the drawer.',
    image: IMAGES.washFold,
    priceFrom: priceOf('wash-fold'),
    unit: 'per kg',
  },
  {
    id: 'dry-cleaning',
    name: 'Dry Cleaning',
    summary: 'Suits, dresses and tailoring that need a gentler hand.',
    detail:
      'Structured garments are inspected, spot-treated and cleaned to preserve shape, finish and colour.',
    image: IMAGES.dryCleaning,
    priceFrom: priceOf('shirt'),
    unit: 'per item',
  },
  {
    id: 'ironing',
    name: 'Professional Ironing',
    summary: 'Crisp collars, sharp creases and shirts ready for Monday.',
    detail: 'Hand-finished pressing for shirts, trousers and linens, returned on hangers or folded.',
    image: IMAGES.ironing,
    priceFrom: priceOf('shirt-ironing'),
    unit: 'per item',
  },
  {
    id: 'bedding',
    name: 'Duvet & Bedding',
    summary: 'Duvets, sheets and covers refreshed for better rest.',
    detail: 'Large items cleaned thoroughly and dried completely, so bedding comes home fresh.',
    image: IMAGES.bedding,
    priceFrom: priceOf('bedsheet'),
    unit: 'per item',
  },
  {
    id: 'delicates',
    name: 'Delicate Garment Care',
    summary: 'Silk, wool, lace and occasion wear, treated individually.',
    detail:
      'Care labels are read, fibres respected, and each piece is handled on its own — never in a bulk load.',
    image: IMAGES.delicates,
    priceFrom: null,
    unit: 'per item',
  },
  {
    id: 'household',
    name: 'Household Laundry',
    summary: 'Towels, table linen and curtains for the whole home.',
    detail: 'A practical service for busy households that want the week’s laundry handled in one go.',
    image: IMAGES.household,
    priceFrom: priceOf('wash-dry-fold'),
    unit: 'per kg',
  },
  {
    id: 'corporate',
    name: 'Corporate & Commercial',
    summary: 'Uniforms and linens for offices, salons, restaurants and stays.',
    detail:
      'Scheduled collections and consistent standards for businesses, with arrangements agreed per account.',
    image: IMAGES.corporate,
    priceFrom: null,
    unit: 'by arrangement',
  },
  {
    id: 'collection',
    name: 'Collection & Delivery',
    summary: 'We collect from your door and return everything finished.',
    detail: 'Book a time that suits you. Collection areas are confirmed when you enquire.',
    image: IMAGES.delivery,
    priceFrom: null,
    unit: 'quoted by location',
  },
]

export function formatPrice(amount: number | null, unit?: string) {
  if (amount === null) return 'KSh [—]'
  return `KSh ${amount.toLocaleString('en-KE')}${unit ? ` ${unit}` : ''}`
}
