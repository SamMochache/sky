/** Published FreshSpin Laundry prices transcribed from the supplied price list. */
export type PriceUnit = 'kg' | 'item'
export type PriceItem = { id: string; name: string; price: number; unit: PriceUnit }
export type PriceCategory = {
  id: string
  name: string
  intro: string
  bookService: string
  items: PriceItem[]
}

export const PRICE_CATEGORIES: PriceCategory[] = [
  {
    id: 'laundry',
    name: 'Laundry Services',
    intro: 'Wash and fold, household laundry, duvet washing and shoe cleaning.',
    bookService: 'wash-fold',
    items: [
      { id: 'wash-fold', name: 'Wash and Fold', price: 100, unit: 'kg' },
      { id: 'curtains-sheers', name: 'Curtains and Sheers', price: 250, unit: 'kg' },
      { id: 'pillows', name: 'Pillows', price: 250, unit: 'item' },
      { id: 'duvet-4x6', name: 'Duvet Wash — 4×6', price: 500, unit: 'item' },
      { id: 'duvet-5x6', name: 'Duvet Wash — 5×6', price: 600, unit: 'item' },
      { id: 'duvet-6x6', name: 'Duvet Wash — 6×6', price: 700, unit: 'item' },
      { id: 'duvet-7x7', name: 'Duvet Wash — 7×7', price: 800, unit: 'item' },
      { id: 'shoes', name: 'Shoes', price: 200, unit: 'item' },
    ],
  },
  {
    id: 'ironing',
    name: 'Ironing Services',
    intro: 'Professional ironing for duvets, bed sheets, shirts and trousers.',
    bookService: 'ironing',
    items: [
      { id: 'iron-duvets', name: 'Duvets', price: 200, unit: 'item' },
      { id: 'iron-bed-sheets', name: 'Bed Sheets', price: 200, unit: 'item' },
      { id: 'iron-shirts', name: 'Shirts', price: 30, unit: 'item' },
      { id: 'iron-trousers', name: 'Trousers', price: 30, unit: 'item' },
    ],
  },
]

export const UNIT_LABEL: Record<PriceUnit, string> = {
  kg: 'per kg',
  item: 'per item',
}

export function formatKsh(amount: number) {
  return `KSh ${amount.toLocaleString('en-KE')}`
}
