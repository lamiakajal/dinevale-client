# DineVale Client

**Order delivery, order pickup, or reserve a table, all from one platform of local restaurants.**

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white) ![React](https://img.shields.io/badge/React-19-20232a?logo=react&logoColor=61dafb) ![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?logo=tailwindcss&logoColor=white) ![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47a248?logo=mongodb&logoColor=white) ![Stripe](https://img.shields.io/badge/Stripe-Subscriptions-635bff?logo=stripe&logoColor=white)

DineVale is a multi-restaurant food platform. Customers browse burgers, pizza, fried chicken, wings, tacos, desserts and more from local restaurants, then order for delivery or pickup, or book a table and dine in. Restaurants manage their menu, orders, tables and reservations from a dashboard. Admins moderate users, menu items and platform payments.

This repository is the Next.js web app. The REST API lives in the [server repository](https://github.com/lamiakajal/dinevale-server).

| | |
| --- | --- |
| Live website | https://dinevale-lamiakajal.vercel.app |
| Live server (API) | https://dinevale-server-lamiakajal.vercel.app |
| Client repository | https://github.com/lamiakajal/dinevale-client |
| Server repository | https://github.com/lamiakajal/dinevale-server |

## Features

**Customers**
- Browse and search the menu, filter by category, location, dietary tag, price range and rating, and sort by price or rating.
- Choose a size and add-ons, build a cart (one restaurant at a time) and place an order for delivery or pickup.
- Track an order on a status timeline, cancel pending orders and reorder past ones.
- Book a table: pick a date, party size and time slot, add notes, and cancel before the cut-off.
- Save favourite items and restaurants, and review items after a delivered order.

**Restaurants (vendors)**
- Restaurant profile with opening hours, service modes (delivery, pickup, dine-in) and booking rules.
- Create, edit and delete menu items with size variants, add-ons, dietary tags and images (hosted on ImgBB).
- Accept, reject and move orders through preparing, out for delivery and delivered.
- Manage tables and see reservations on a day timeline, confirm or decline bookings.
- Sales and order analytics, and a Free or Premium subscription (Premium gives unlimited active items, a badge and featured placement).

**Admins**
- Manage users (search, filter by role, block and unblock).
- Review pending menu items, approve, reject, deactivate or delete them.
- Manage food categories, see reservation and order statistics, and view transactions (read only).

**Platform**
- Better Auth with email and password and Google sign-in, role based dashboards (customer, vendor, admin).
- Light and dark mode, responsive layouts for mobile, tablet and desktop, loading skeletons and custom error pages.
- Premium is activated only after a verified Stripe webhook event, never from the success redirect.

## Tech stack

- Next.js (App Router), React and TypeScript
- Tailwind CSS v4 and shadcn/ui (Radix UI)
- Motion for page and section animations
- Better Auth with the MongoDB adapter and the JWT plugin
- `mongodb` driver (Better Auth and the admin seed script) with `@vercel/functions` for connection pooling
- TanStack Query for data fetching and caching
- React Hook Form and Zod for forms and validation
- Recharts for dashboard charts
- Sonner for toast notifications
- next-themes for light and dark mode
- date-fns and react-day-picker for dates and the booking calendar
- Lucide React for icons

## How it works

1. A user signs up as a customer or a vendor. Admin accounts are created only by the seed script, never through public sign up.
2. Better Auth stores the session and issues a signed JWT. The client sends it to the API in the `Authorization` header.
3. The API verifies the token, then checks the user's role and who owns the resource before every change.
4. Orders and reservations follow fixed status flows, and every change is validated on the server.
5. A vendor upgrades to Premium through Stripe Checkout. The API activates the plan only when Stripe's signed webhook confirms the payment.

## Environment variables

Create `.env.local` from `.env.example`. Never commit the real file.

| Name | Purpose |
| --- | --- |
| `MONGODB_URI` | MongoDB connection string used by Better Auth |
| `BETTER_AUTH_SECRET` | Secret used to sign sessions and tokens |
| `BETTER_AUTH_URL` | Public URL of this app |
| `NEXT_PUBLIC_APP_URL` | Public URL of this app for the browser |
| `NEXT_PUBLIC_API_URL` | Base URL of the server API |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID |
| `GOOGLE_CLIENT_SECRET` | Google OAuth client secret |
| `IMGBB_API_KEY` | ImgBB key used for menu item image uploads |
| `ADMIN_EMAIL` | Email for the admin created by the seed script |
| `ADMIN_PASSWORD` | Password for the admin created by the seed script |

## Getting started

Requirements: Node.js 22 and a MongoDB database (Atlas or local).

```bash
git clone https://github.com/lamiakajal/dinevale-client.git
cd dinevale-client
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. Start the [server](https://github.com/lamiakajal/dinevale-server) as well so orders, bookings and payments work.

Create the first admin account (reads `ADMIN_EMAIL` and `ADMIN_PASSWORD` from the environment):

```bash
npm run seed:admin
```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run the TypeScript compiler without emitting files |
| `npm run seed:admin` | Create or promote the admin account |

## Deployment

Deploy to Vercel with Node.js 22.x. Add every variable from the table above in the project settings before the first build. In Google Cloud, add `https://dinevale-lamiakajal.vercel.app/api/auth/callback/google` as an authorized redirect URI.

## Project structure

```
src/
  app/            routes, layouts and API route handlers
  components/     shared UI and feature components
  lib/            auth, database, session and helpers
  hooks/          custom React hooks
  types/          shared TypeScript types
scripts/          seed and maintenance scripts
```
