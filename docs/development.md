# Development notes

## Application shape

SKY is currently a frontend-only React application. It uses Vite for local development and production bundling. No backend, database, authentication layer or API service is created by this restructuring.

## Routes

- `/` — homepage
- `/pages/home/` — legacy homepage entry URL, served by the same React application
- `/pages/book-a-pickup/` — pickup request flow

Navigation between the homepage and booking flow uses the browser history API. The booking flow hands the completed request to WhatsApp or email; a booking is not confirmed or stored until the business responds.

## Source conventions

- `components/home`: reusable homepage sections.
- `pages`: page-level React components.
- `shared/laundry`: shared brand configuration, content, pricing, phone helpers and site chrome.
- `styles`: global CSS, Tailwind theme tokens and typography.

Keep business-specific values in the shared configuration/data modules rather than duplicating them inside components.
