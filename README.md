# DineVale Client

![DineVale](docs/banner.png)

**Order delivery, order pickup, or reserve a table, all from one platform of local restaurants.**

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white) ![React](https://img.shields.io/badge/React-19-20232a?logo=react&logoColor=61dafb) ![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?logo=tailwindcss&logoColor=white) ![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47a248?logo=mongodb&logoColor=white) ![Stripe](https://img.shields.io/badge/Stripe-Subscriptions-635bff?logo=stripe&logoColor=white)

DineVale is a multi-restaurant food platform. Customers browse dishes from restaurants of many cuisines, then order for delivery or pickup, or book a table and dine in. Restaurant owners run their menu, orders, tables and bookings from a dashboard, and admins moderate dishes, accounts and payments.

This repository is the Next.js web app. The REST API lives in the [server repository](https://github.com/lamiakajal/dinevale-server).

| | |
| --- | --- |
| Live website | https://dinevale-lamiakajal.vercel.app |
| Live server (API) | https://dinevale-server-lamiakajal.vercel.app |
| Client repository | https://github.com/lamiakajal/dinevale-client |
| Server repository | https://github.com/lamiakajal/dinevale-server |

## Features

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

## Tech stack

- Next.js 16 (App Router), React 19 and TypeScript
- Tailwind CSS v4 with shadcn/ui style components
- Motion for animations
- Better Auth with the MongoDB adapter and the JWT plugin
- TanStack Query for data, React Hook Form and Zod for forms
- Recharts for charts, Sonner for toasts, Lucide for icons
- Vitest for tests, GitHub Actions for CI

## How it works

1. A person signs up as a customer or a restaurant owner. Admin accounts are only created by the seed script.
2. Better Auth keeps the session. For API calls the app asks it for a short-lived signed token and sends it in the `Authorization` header.
3. The API verifies the token, then checks the role and who owns the data before every change.
4. Prices, totals and booking availability are always worked out on the server. The browser only sends choices.
5. Pages that anyone can read (menu, restaurants, reviews) are rendered on the server with their own titles and share previews.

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

## Getting started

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

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production build |
| `npm test` | Run the tests |
| `npm run seed:admin` | Create the admin account |
| `npx tsc --noEmit` | Type check |

## Tests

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

## Author

Built by [Lamia Kajal](https://github.com/lamiakajal).
