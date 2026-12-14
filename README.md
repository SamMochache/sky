# SKY — Premium Laundry Website

A React, TypeScript and Vite website for a premium Nairobi laundry and garment-care business.

## Project structure

```text
frontend/
├── index.html
├── pages/
│   ├── home/index.html
│   └── book-a-pickup/index.html
├── vite.config.ts
└── src/
    ├── main.tsx
    ├── components/
    │   ├── home/
    │   └── layout/
    ├── pages/
    │   ├── HomePage.tsx
    │   └── BookPickupPage.tsx
    ├── shared/laundry/
    └── styles/theme.css
```

## Run locally

```bash
cd frontend
npm install
npm run dev
```

Create a production build with `npm run build` and preview it with `npm run preview`.

## Where to edit content

- Business name, address, contact details and service areas: `src/shared/laundry/brand.ts`
- Services and imagery: `src/shared/laundry/content.ts`
- Service prices and package definitions: `src/shared/laundry/pricing.ts`
- Homepage sections: `src/components/home/`
- Shared site chrome: `src/components/layout/`
- Booking flow: `src/pages/BookPickupPage.tsx`
- Global design tokens and typography: `src/styles/theme.css`

The booking flow prepares a request for the customer to send through WhatsApp or email. It does not persist bookings to a database.
