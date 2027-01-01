<div align="center">

<img src="docs/banner.png" alt="DineVale" width="100%" />

# DineVale

**Order in, pick up, or book a table.** One platform for local restaurants.

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-20232a?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-C2262E)

[Live site](https://dinevale-lamiakajal.vercel.app) ·
[Server API](https://dinevale-server-lamiakajal.vercel.app/api/health) ·
[Server repository](https://github.com/lamiakajal/dinevale-server) ·
[Report a bug](https://github.com/lamiakajal/dinevale-client/issues/new)

</div>

## At a glance

| Item | Details |
| --- | --- |
| Project | **DineVale**, a multi-restaurant food platform |
| Purpose | Food delivery, pickup and table reservations from many restaurants |
| Roles | Customer, restaurant owner (vendor), admin |
| Live site | https://dinevale-lamiakajal.vercel.app |
| Server API | https://dinevale-server-lamiakajal.vercel.app |
| Client repository | https://github.com/lamiakajal/dinevale-client |
| Server repository | https://github.com/lamiakajal/dinevale-server |

## Demo data

The server has a seed script that adds six demo restaurants and 36 dishes. Demo owner accounts have no password, so sign up to try the customer and owner journeys. The admin account is created with `npm run seed:admin` in the client repository.

Stripe runs in test mode. Test card: `4242 4242 4242 4242`, any future date, any CVC.

## Screenshots

Real captures from the running app are added after the first deployment. The shot list and file names are in [`docs/media/README.md`](docs/media/README.md).

## Highlights

| Area | Detail |
| --- | --- |
| Roles | 3, checked by the API on every request |
| Pricing | Orders and totals are worked out on the server |
| Bookings | A unique database index prevents double booking |
| Payments | Premium starts only from a signed Stripe webhook |
| Tests | 28 in this repository, 44 in the server |

## Overview

Customers browse dishes from many cuisines, then order for delivery or pickup, or book a table. Restaurant owners run their menu, orders, tables and bookings from a dashboard. Admins moderate dishes, accounts and payments. This repository is the web app; the API lives in [dinevale-server](https://github.com/lamiakajal/dinevale-server).

## Key features

**Customers**
- Browse and search the menu, filter by category, cuisine, dietary tag, location, price and rating, sort, and page through results. Every filter lives in the address bar, so a search can be shared.
- Choose a size and add-ons, build a cart (one restaurant at a time) and order for delivery or pickup. Payment is on delivery or pickup, nothing is charged online.
- Follow an order on a status timeline and cancel it while it is pending.
- Book a table: pick a date and party size, see which times still have a free table, choose seating, and cancel before the restaurant's cut-off.
- Save favourite dishes and restaurants, rate the dishes and the restaurant after an order is delivered, and keep a phone number and address in the profile so checkout fills itself in.
- Notifications in the app and by email for orders and bookings.

**Restaurant owners**
- Restaurant profile with cuisines, services (delivery, pickup, dine-in) and photos.
- Dishes with several photos, sizes, add-ons and dietary tags. New dishes wait for admin approval, and changing an approved dish sends it back for review.
- Orders list that refreshes by itself, with accept, reject, preparing, out for delivery and delivered.
- Tables, opening hours for each weekday, closed days, table time, booking window and cut-off, and a daily list of bookings with confirm, decline, seated, completed and no-show.
- Sales and order charts, reviews, and a Free or Premium plan through Stripe. Premium removes the three dish limit and adds a badge and featured placement.

**Admins**
- Review dishes (approve, reject, deactivate, delete), manage users (search, filter, block and unblock), manage categories and cuisines.
- Platform charts, a read-only list of payments and an audit log of every admin action.

**Platform**
- Email and password sign up plus Google sign in. Three roles with separate dashboards, checked on the server.
- Light and dark mode, responsive layouts, loading skeletons, empty and error states, a skip link and keyboard friendly controls.
- Premium turns on only after Stripe's signed webhook confirms the payment, never from the success page.

## Chat assistant

A button in the corner of every page opens the DineVale assistant. It suggests dishes and restaurants as cards with links, and explains ordering and booking. The browser only talks to the DineVale API, which holds the model key.

## Receipts

A delivered order has a printable receipt at `/orders/[id]/receipt`, marked as cash on delivery or pickup. The browser print dialog saves it as a PDF.

## Pages

| Area | Pages |
| --- | --- |
| Public | Home, menu, dish, restaurant, sign in, sign up |
| Customer | Cart, checkout, orders, bookings, favourites, profile, overview |
| Owner | Restaurant, dishes, orders, tables, booking rules, reservations, reviews, subscription, charts |
| Admin | Dish review, users, categories, cuisines, audit log, transactions, charts |

## Tech stack

- Next.js 16 (App Router), React 19 and TypeScript
- Tailwind CSS v4 with shadcn/ui style components
- Motion for animations
- Better Auth with the MongoDB adapter and the JWT plugin
- TanStack Query for data, React Hook Form and Zod for forms
- Recharts for charts, Sonner for toasts, Lucide for icons
- Vitest for tests, GitHub Actions for CI

## Architecture

```mermaid
flowchart LR
  B[Browser] --> W[Next.js web app]
  W --> A[Better Auth]
  A --> DB[(MongoDB Atlas)]
  B -- signed JWT --> API[Express API]
  API -- public keys --> A
  API --> DB
  API --> S[Stripe]
  S -- signed webhook --> API
  API --> M[SMTP email]
```

## How it works

1. A person signs up as a customer or a restaurant owner. Admin accounts are only created by the seed script.
2. Better Auth keeps the session. For API calls the app asks it for a short-lived signed token and sends it in the `Authorization` header.
3. The API verifies the token, then checks the role and who owns the data before every change.
4. Prices, totals and booking availability are always worked out on the server. The browser only sends choices.
5. Pages that anyone can read (menu, restaurants, reviews) are rendered on the server with their own titles and share previews.

## Order lifecycle

```mermaid
stateDiagram-v2
  [*] --> pending
  pending --> accepted
  pending --> rejected
  pending --> cancelled: by the customer
  accepted --> preparing
  preparing --> out_for_delivery: delivery
  preparing --> delivered: pickup
  out_for_delivery --> delivered
  delivered --> [*]
```

Table bookings move through `pending`, `confirmed`, `seated` and `completed`, and can end as `declined`, `cancelled` or `no_show`.

## Data model

```mermaid
erDiagram
  USER ||--o| RESTAURANT : owns
  RESTAURANT ||--o{ MENU_ITEM : serves
  RESTAURANT ||--o{ TABLE : has
  RESTAURANT ||--o| BOOKING_SETTINGS : uses
  USER ||--o{ ORDER : places
  RESTAURANT ||--o{ ORDER : receives
  USER ||--o{ RESERVATION : makes
  TABLE ||--o{ TABLE_LOCK : holds
  ORDER ||--o{ REVIEW : allows
  USER ||--o{ FAVORITE : saves
  USER ||--o{ NOTIFICATION : gets
  USER ||--o{ TRANSACTION : pays
```

## Design system

Lavender Plum and Espresso: flat colours, 1px borders, pill buttons, 16px cards, full light and dark mode.

| Token | Light | Dark |
| --- | --- | --- |
| Background | `#FAF5FA` | `#140A12` |
| Surface | `#FFFFFF` | `#1E101B` |
| Text | `#140A12` | `#EAE2EB` |
| Primary | `#521B41` | `#EAE2EB` |
| Accent | `#D97706` | `#F59E0B` |
| Border | `#E5D6E3` | `#331B2F` |

Headings use Playfair Display and body text uses Inter. Animations respect `prefers-reduced-motion`.

## Local setup

Requirements: Node.js 22 and a MongoDB database (Atlas or local).

```bash
git clone https://github.com/lamiakajal/dinevale-client.git
cd dinevale-client
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. Run the [server](https://github.com/lamiakajal/dinevale-server) too, because orders, bookings and payments need it.

With the dev server running, create the admin account:

```bash
npm run seed:admin
```

## Environment variables

Create `.env.local` from `.env.example`. Never commit the real file.

| Name | Purpose |
| --- | --- |
| `MONGODB_URI` | MongoDB connection string used by Better Auth, with the database name at the end |
| `BETTER_AUTH_SECRET` | Long random secret, use the same value everywhere the app runs against one database |
| `BETTER_AUTH_URL` | Public address of this app |
| `NEXT_PUBLIC_API_URL` | Address of the server API |
| `NEXT_PUBLIC_SITE_URL` | Public address of this app, used for the sitemap and share previews |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Google sign in |
| `IMGBB_API_KEY` | Image uploads for dishes, restaurants and profiles |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | The admin account created by the seed script |

`NEXT_PUBLIC_` values are baked in at build time, so redeploy after changing them.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production build |
| `npm test` | Run the tests |
| `npm run seed:admin` | Create the admin account (reads `.env.local`) |
| `npm run typecheck` | Type check |

## Testing

`npm test` covers the rules that are easy to get wrong: the cart (one restaurant at a time, merged lines, quantity limits), the checkout checks, how filters are kept in the address bar, the order and booking buttons against the steps the server allows, and the money and date helpers. GitHub Actions runs the type check and the tests on every pull request.

## Deployment

See [docs/deployment.md](docs/deployment.md) for the full walkthrough: database, both Vercel projects, Google sign in, Stripe webhook, seeding and a checklist for the first run.

## Project structure

```
src/
  app/            routes: (site) public pages, (dashboard) role dashboards, api/auth, api/upload
  components/     feature components and shared UI
  lib/            API helpers, auth, cart, validators, formatting
  types/          shared TypeScript types
  tests/          unit tests
scripts/          seed script for the admin
docs/             banner and deployment guide
```

## NPM packages

**Dependencies:** `@hookform/resolvers`, `@radix-ui/react-slot`, `@tanstack/react-query`, `better-auth`, `class-variance-authority`, `clsx`, `lucide-react`, `mongodb`, `motion`, `next`, `next-themes`, `react`, `react-dom`, `react-hook-form`, `recharts`, `sonner`, `tailwind-merge`, `zod`

**Development:** `@tailwindcss/turbopack`, `@types/node`, `@types/react`, `@types/react-dom`, `eslint`, `eslint-config-next`, `tailwindcss`, `tsx`, `typescript`, `vitest`

## Contributing and license

Please read [CONTRIBUTING.md](CONTRIBUTING.md). To report a vulnerability, see [SECURITY.md](SECURITY.md). Released under the [MIT License](LICENSE).

## Author

**Lamia Kajal** · [GitHub](https://github.com/lamiakajal) · [LinkedIn](https://www.linkedin.com/in/lamiakajal)
