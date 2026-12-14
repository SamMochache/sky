/** FreshSpin services and image assets. Prices are maintained in pricing.ts. */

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
}

export const SERVICES: Service[] = [
  {
    id: 'wash-fold',
    name: 'Wash and Fold',
    summary: 'Everyday laundry, washed and neatly folded.',
    detail: 'KSh 100 per kg. Laundry is handled with care and returned ready to put away.',
    image: IMAGES.washFold,
  },
  {
    id: 'curtains',
    name: 'Curtains and Sheers',
    summary: 'Freshen up curtains and sheers.',
    detail: 'KSh 250 per kg.',
    image: IMAGES.household,
  },
  {
    id: 'pillows',
    name: 'Pillows',
    summary: 'Care for the pillows you use every day.',
    detail: 'KSh 250 per pillow.',
    image: IMAGES.bedding,
  },
  {
    id: 'duvet-wash',
    name: 'Duvet Washing',
    summary: 'Duvet washing with size-based pricing.',
    detail: '4×6: KSh 500 · 5×6: KSh 600 · 6×6: KSh 700 · 7×7: KSh 800.',
    image: IMAGES.bedding,
  },
  {
    id: 'shoes',
    name: 'Shoe Cleaning',
    summary: 'A refresh for everyday shoes.',
    detail: 'KSh 200 per pair.',
    image: IMAGES.delicates,
  },
  {
    id: 'ironing',
    name: 'Ironing Services',
    summary: 'Neatly pressed household linen and clothing.',
    detail: 'Duvets: KSh 200 · Bed sheets: KSh 200 · Shirts: KSh 30 · Trousers: KSh 30 (per item).',
    image: IMAGES.ironing,
  },
]
