# Uchar Choyxona — MVP

A restaurant discovery and food-ordering marketplace demo for Uzbekistan, built to introduce the
startup to investors, restaurant owners, partners and early customers.

> **Uchar Choyxona is a digital platform connecting customers with restaurants, making food discovery
> and ordering simpler, faster, and more convenient.**

## What is in this MVP

| Area | Status |
| --- | --- |
| Homepage (hero, search, location, categories, popular/featured, best sellers, how it works, benefits, partner CTA, contact) | Working |
| Restaurant discovery (search, cuisine / price / rating / open-now filters, sorting, list ⇄ map) | Working |
| Restaurant detail pages (cover, gallery, description, hours, contact, menu with sections, dish modal) | Working |
| Cart → checkout → demo order | Working, **demonstration only** |
| Map | Google Maps if a key is set, otherwise OpenStreetMap (Leaflet) |
| Partner page + registration form | Working (see "Forms") |
| About, How it works, Contact | Working |
| Languages: Uzbek (default), Russian, English | Working (i18next) |
| Light / dark theme with sun/moon toggle, persisted | Working |
| Login / sign up (customer and restaurant partner) | **Demo authentication only** |
| Responsive (mobile-first), keyboard and screen-reader friendly | Working |

## Honest limitations (please read before presenting)

- **All restaurants, menus, prices, ratings, addresses and phone numbers are fictional sample data**
  (`src/data/`). Every restaurant card is labelled "Demo listing". No awards, partnerships, customer
  numbers or achievements are claimed anywhere.
- **Checkout is a demonstration.** No payment is processed, no card data is collected, and no order is
  sent to any restaurant. The UI says so.
- **Authentication is simulated.** Accounts are stored in the visitor's own browser (`localStorage`),
  passwords are SHA-256 hashed client-side but there is no server, salt, rate limiting or real session.
  This is **not production security**. Replace it with a real backend (see "Next steps") before
  collecting real user data. Two one-click demo accounts are provided on the login page.
- **Forms** (partner registration, contact) POST JSON to `VITE_FORMS_ENDPOINT` if you configure one.
  Without it, submissions are saved only in the visitor's browser and the form tells them so. Configure
  an endpoint before a public launch or you will not receive any enquiries.
- **Photos.** Restaurant and some dish images load from Unsplash as placeholders; where an image fails
  to load, a branded gradient tile with an emoji is shown. For a public launch, replace them with photos
  you own or have licensed (see "Images"). Dishes without a local photo show the emoji tile.
- **Contact details** shown on the site come from `VITE_CONTACT_*` variables and default to placeholders.
- Distances are approximate straight-line distances from the selected city centre, not from the user's GPS.
- Opening status is calculated against Uzbekistan time (Asia/Tashkent).

## Tech stack

React 18 · TypeScript · Vite · Tailwind CSS 3 · React Router 6 · i18next · Leaflet / Google Maps ·
lucide-react icons. No backend is required for the MVP.

## Getting started

Requires Node.js 18+ (tested with Node 22).

```bash
npm install
cp .env.example .env     # optional — edit values
npm run dev              # http://localhost:5173
npm run build            # type-checks, then builds to ./dist
npm run preview          # serve the production build locally
```

## Configuration (`.env`)

All variables are optional and are embedded in the public bundle — never put secrets in them.

| Variable | Purpose |
| --- | --- |
| `VITE_GOOGLE_MAPS_API_KEY` | Enables Google Maps. Leave empty to use OpenStreetMap. Restrict the key by HTTP referrer to your domain. |
| `VITE_FORMS_ENDPOINT` | HTTPS URL that accepts JSON `POST` for the partner and contact forms (Formspree, a serverless function, or your future API). |
| `VITE_CONTACT_EMAIL`, `VITE_CONTACT_PHONE`, `VITE_CONTACT_ADDRESS` | Public contact details. |

### Google Maps setup

1. In Google Cloud Console, create a project and enable **Maps JavaScript API**.
2. Create an API key and restrict it to your site's domain(s) under "Websites" (HTTP referrers).
3. Set `VITE_GOOGLE_MAPS_API_KEY` and rebuild. The map adapter in `src/components/MapView.tsx`
   switches automatically; markers, popups and map/list switching behave the same on both providers.

Without a key the map uses OpenStreetMap tiles via Leaflet, which is fine for demos. Review the
[OSM tile usage policy](https://operations.osmfoundation.org/policies/tiles/) before heavy public traffic.

## Project structure

```
src/
  components/   Navbar, Footer, CartDrawer, RestaurantCard, MapView, Field, Img, ErrorBoundary …
  context/      Theme, City (location), Cart, Auth providers
  data/         types, dishes catalogue, restaurants (all demo data)
  i18n/         en.ts, ru.ts, uz.ts + i18next setup (Uzbek default)
  lib/          utils (distance, open-now, validation), forms, hooks
  pages/        Home, Restaurants, RestaurantDetail, About, HowItWorks, Partner, Contact, Auth, Account, Checkout
public/
  images/       Drop your own photos here (see below)
```

## Translations

All interface text lives in `src/i18n/{uz,ru,en}.ts`. `ru.ts` and `uz.ts` are typed against `en.ts`, so a
missing key is a **compile error**. Restaurant and dish descriptions are stored per language in
`src/data/`. Language and theme choices are remembered in `localStorage`.

The Uzbek and Russian copy was written for this MVP; have a native speaker review it before public launch.

## Images

Images are looked up in this order, falling back to a branded tile if none load:

- Restaurant cover: `public/images/restaurants/<restaurant-id>/cover.jpg`
- Restaurant gallery: `public/images/restaurants/<restaurant-id>/1.jpg`, `2.jpg`, `3.jpg`
- Dish photo: `public/images/dishes/<dish-id>.jpg`
- Homepage hero: `public/images/hero.jpg` and `public/images/hero-plate.jpg`

Restaurant and dish ids are in `src/data/restaurants.ts` and `src/data/dishes.ts`. Use JPEG/WebP at roughly
1400 px wide for covers and 800 px for dishes.

## Deployment

The build output (`dist/`) is a static single-page app. It needs a host that serves `index.html` for unknown
paths (SPA fallback); configuration for the common hosts is included.

### Vercel (recommended, free tier)

1. Push the project to GitHub.
2. In Vercel: **Add New → Project**, import the repo. Framework preset: **Vite**.
3. Add the environment variables from `.env.example` under *Settings → Environment Variables*.
4. Deploy. `vercel.json` provides the SPA rewrite, security headers and long-lived asset caching.

### Netlify

1. **Add new site → Import from Git.** Build command `npm run build`, publish directory `dist`
   (already set in `netlify.toml`).
2. Add environment variables under *Site configuration → Environment variables*. Deploy.

### Any static host / your own server (nginx)

```bash
npm ci && npm run build
```

Upload `dist/` and serve it with a fallback to `index.html`, e.g. for nginx:

```nginx
server {
  listen 80;
  server_name your-domain.uz;
  root /var/www/uchar-choyxona/dist;
  index index.html;
  location / { try_files $uri /index.html; }
  location /assets/ { add_header Cache-Control "public, max-age=31536000, immutable"; }
  add_header X-Content-Type-Options nosniff;
  add_header X-Frame-Options DENY;
  add_header Referrer-Policy strict-origin-when-cross-origin;
}
```

Always serve over HTTPS (Let's Encrypt, or your host's built-in certificates).

### Pre-launch checklist

- [ ] Replace placeholder contact details (`VITE_CONTACT_*`).
- [ ] Configure `VITE_FORMS_ENDPOINT` so partner and contact submissions reach you.
- [ ] Replace Unsplash placeholders with licensed/own photography.
- [ ] Restrict the Google Maps key by referrer (if used).
- [ ] Have Uzbek and Russian copy reviewed by native speakers.
- [ ] Set a real domain and HTTPS; consider adding a `Content-Security-Policy` header suited to your hosts.
- [ ] Add analytics and error reporting (hook point: `ErrorBoundary.componentDidCatch`).
- [ ] Add privacy policy / terms pages before collecting real personal data.

## Basic security measures included

- No secrets in the codebase; `.env` is git-ignored; only public `VITE_*` values are used.
- All user-supplied text is rendered through React (escaped); map popups are built with DOM `textContent`.
- Form validation, input length limits and a honeypot field against basic bots.
- Security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`)
  in `vercel.json` / `netlify.toml`.
- Global error boundary; graceful fallbacks for failed images and failed map loading.
- Authentication is clearly labelled as a demo (see limitations).

## Next steps toward the full platform

The code is organised so the demo parts can be swapped for real services without rewriting the UI:

1. **Backend**: Django REST Framework + PostgreSQL. Replace `src/data/*` with API calls (restaurants, menus),
   `AuthContext` with token/session auth, and `submitForm` with real endpoints.
2. **Orders**: persist orders, notify restaurants, add order status.
3. **Payments**: integrate a local payment provider (e.g. Payme, Click or Uzum) on the server side.
4. **Partner dashboard**: menu and profile management for restaurant owners.
5. **Real location**: browser geolocation and Google Places for search and distances.
6. Table reservations, reviews, promotions.

Out of scope for this MVP by design: subscription billing, delivery-driver tooling and other advanced features.
