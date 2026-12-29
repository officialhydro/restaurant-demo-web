# Maison Savior — Restaurant Website & Digital QR Menu

A modern, responsive, multi-page demonstration website and 60-item digital QR menu for **Maison Savior**, a fictional casual multi-cuisine restaurant in Salt Lake, Kolkata.

Built with **React**, **Vite**, **TypeScript**, **Tailwind CSS**, **React Router**, and **Lucide React**.

## Pages & Routes

| Route | Description |
| --- | --- |
| `/` | Home page — Hero banner, Popular Dishes, 10% Off Sign-Up banner, About preview, Gallery preview, interactive right-to-left Guest Reviews carousel, and embedded Google Map |
| `/menu` | Mobile-first digital QR menu with 60 unique dishes across 8 categories, search, and category filters |
| `/about` | Restaurant story, food philosophy, kitchen showcase, highlights, and interior photos |
| `/gallery` | Filterable photo gallery with interactive lightbox (keyboard & button navigation) |
| `/contact` | Demo phone, WhatsApp, email, opening hours, social links, and Google Maps directions |
| `/welcome` | Dedicated QR landing screen (`?table=01`) with View Digital Menu, Give Feedback (5-star rating, Google Review link, WhatsApp manager contact), and Get 10% Off Sign-Up modals |

## Features

- **Dark & Light Themes:** Dark mode by default with smooth transitions and `localStorage` persistence (zero flash on load).
- **QR Welcome & Feedback Flow:** Customers scanning printed table QR codes pointing to `/welcome?table=01` land directly on a focused mobile modal experience.
- **10% Off Sign-Up Banner & Modal:** Name, phone number, and birthdate sign-up with validation and instant demo code (`WELCOME10`).
- **Browsing-Only Menu:** No cart, checkout, payment, or table booking controls.
- **Cloudflare Ready:** Includes `wrangler.jsonc` with `assets.not_found_handling = "single-page-application"` and `public/_headers` for security and asset caching.

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Deploy to Cloudflare (Workers Static Assets / Pages)

1. In the **Cloudflare Dashboard**, connect the **`officialhydro/restaurant-demo-web`** GitHub repository.
2. Use these build settings:
   - **Production branch:** `main`
   - **Build command:** `npm run build`
   - **Deploy command (Workers):** `npx wrangler deploy`
   - **Output directory (Pages):** `dist`
3. Deploy.

SPA client-side routes (`/menu`, `/about`, `/gallery`, `/contact`, `/welcome?table=01`) are handled automatically via `not_found_handling: "single-page-application"` in `wrangler.jsonc` (no `/* /index.html 200` rule needed in `public/_redirects`, which triggers Cloudflare Workers error `100324`).

## Configuration

Centralized demo settings (restaurant info, WhatsApp number, Google Maps link, and `GOOGLE_REVIEW_URL`) live in `src/data/restaurant.ts`.
Menu items (60 items across 8 categories) live in `src/data/menuItems.ts`.

> **Note:** Maison Savior is a fictional demonstration restaurant. Contact details, location, review ratings, and sample testimonials are demo data.
