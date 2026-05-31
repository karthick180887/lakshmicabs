# Lakshmi Cab Service 24/7

A conversion-focused taxi booking website for **Lakshmi Cab Service 24/7**, a Coimbatore-based 24/7 taxi and cab service.

Built with **Next.js 15**, **TypeScript**, and **Tailwind CSS 4**.

## Features

- Online booking form with fare calculator (one way, round trip, hourly, airport, traveller)
- Transparent per-km tariff with fare breakdown
- 130 km minimum distance enforcement for intercity trips
- SEO-optimized city, route, service, airport, and tourist pages
- Schema.org structured data (LocalBusiness, TaxiService, FAQ, Breadcrumb)
- Dynamic sitemap and robots.txt
- WhatsApp booking integration
- Mobile sticky CTA bar
- Config-driven rates, cities, and routes

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production Build

```bash
npm run build
npm start
```

## Updating Configuration

### Theme & Colors

Edit `src/app/globals.css` (`@theme` block) or `src/config/theme.ts` to change the site colour palette. Current theme: **Emerald & Midnight**.

| Token | Color | Usage |
|-------|-------|-------|
| `brand` | Emerald `#059669` | Primary buttons, links, CTAs |
| `accent` | Sky blue `#0284c7` | Secondary highlights |
| `navy` | Midnight `#0c1929` | Hero, footer, dark sections |
| `cream` | `#f5faf9` | Page background |

### Contact & Brand Details

Edit `src/config/siteConfig.ts`:

```typescript
export const siteConfig = {
  brandName: "Lakshmi Cab Service 24/7",
  phone: "9790671409",
  whatsapp: "9790671409",
  location: "Coimbatore, Tamil Nadu",
  minimumDistanceKm: 130,
  // ...
};
```

### Taxi Rates

Edit `src/config/fareConfig.ts`:

- `vehicleTypes` — per km rates, driver bata, seat capacity
- `hourlyPackages` — hourly rental packages
- `extraChargeRules` — toll, parking, night charges
- `calculateFare()` — central fare calculation logic

### Cities

Add or edit cities in `src/config/cities.ts`. Each city needs:

- `slug`, `name`, `state`, `description`, `intro`
- `popularRoutes` (route slugs)
- `nearbyDestinations`, `faqs`

City pages are auto-generated at `/cities/[city]`.

### Routes

Add or edit routes in `src/config/routes.ts`. Each route needs:

- `slug`, `from`, `to`, `distanceKm`, `travelTime`
- `description`, `highlights`, `faqs`

Route pages are auto-generated at `/routes/[slug]`.

### Airports & Tourist Destinations

- `src/config/airports.ts` → `/airport-taxi/[slug]`
- `src/config/touristDestinations.ts` → `/tourist-taxi/[destination]`

## Booking API

`POST /api/bookings` accepts booking form data and stores it in an in-memory placeholder store.

**Backend integration:** Replace `src/lib/bookingStore.ts` with your database (MongoDB, PostgreSQL, etc.) or connect to an existing CRM.

## Project Structure

```
src/
├── app/                  # Next.js App Router pages
│   ├── api/bookings/     # Booking API
│   ├── cities/[city]/    # City SEO pages
│   ├── routes/[slug]/    # Route SEO pages
│   ├── services/[slug]/  # Service pages
│   ├── airport-taxi/     # Airport taxi pages
│   └── tourist-taxi/     # Tourist destination pages
├── components/           # Reusable UI components
├── config/               # Admin-editable configuration
│   ├── siteConfig.ts
│   ├── fareConfig.ts
│   ├── cities.ts
│   ├── routes.ts
│   ├── airports.ts
│   └── services.ts
└── lib/                  # Utilities (SEO, schema, booking)
```

## Contact

**Lakshmi Cab Service 24/7**
Coimbatore, Tamil Nadu
Phone / WhatsApp: 9790671409
