# Deploying DineVale

DineVale is two projects that share one database: the web app (`dinevale-client`) and the API (`dinevale-server`). Both run on Vercel, the database is MongoDB Atlas.

The examples use these addresses. Replace them with your own.

- Web app: `https://dinevale-lamiakajal.vercel.app`
- API: `https://dinevale-server-lamiakajal.vercel.app`

## 1. Database (MongoDB Atlas)

1. Create a cluster and a database user with a password.
2. Under Network Access allow `0.0.0.0/0`. Vercel does not have fixed addresses.
3. Copy the connection string and put the database name before the `?`, for example `mongodb+srv://user:password@cluster.mongodb.net/dinevale?retryWrites=true&w=majority`.

Both projects use this same string as `MONGODB_URI`.

## 2. Secrets you will need

- `BETTER_AUTH_SECRET`: a long random value. Create one with `openssl rand -base64 32`. **Use the same value on your computer and on Vercel.** The signing keys in the database are encrypted with it.
- Google OAuth client id and secret (Google Cloud Console, APIs and Services, Credentials).
- ImgBB API key (https://api.imgbb.com).
- Stripe keys (see step 6).

## 3. Deploy the API

1. In Vercel choose Add New Project and import `dinevale-server`. Framework preset: Other. Node.js version: 22.x.
2. Add these environment variables:

| Name | Value |
| --- | --- |
| `MONGODB_URI` | the Atlas string |
| `CLIENT_URL` | the web app address, with no trailing slash |
| `BETTER_AUTH_URL` | the web app address |
| `STRIPE_SECRET_KEY`, `STRIPE_PREMIUM_PRICE_ID` | from Stripe |
| `STRIPE_WEBHOOK_SECRET` | added after step 6 |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM` | optional |

3. Deploy and open `https://<api>/api/health`. It should answer with a short JSON message.

## 4. Deploy the web app

1. Import `dinevale-client`. Framework preset: Next.js. Node.js version: 22.x.
2. Add these environment variables:

| Name | Value |
| --- | --- |
| `MONGODB_URI` | the same Atlas string |
| `BETTER_AUTH_SECRET` | the secret from step 2 |
| `BETTER_AUTH_URL` | the web app address |
| `NEXT_PUBLIC_API_URL` | the API address |
| `NEXT_PUBLIC_SITE_URL` | the web app address |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | from Google |
| `IMGBB_API_KEY` | from ImgBB |

3. Deploy. If the final addresses differ from what you typed, fix the variables and redeploy, because the `NEXT_PUBLIC_` ones are baked into the build.

## 5. Google sign in

In Google Cloud Console open your OAuth client and add:

- Authorized JavaScript origin: the web app address.
- Authorized redirect URI: `https://<web-app>/api/auth/callback/google`.

## 6. Stripe

1. Stay in test mode for a demo. Create a product "DineVale Premium" with a monthly recurring price and copy the price id into `STRIPE_PREMIUM_PRICE_ID`.
2. Settings, Billing, Customer portal: activate it and allow cancelling subscriptions.
3. Developers, Webhooks, Add endpoint: `https://<api>/api/stripe/webhook`. Select these events: `checkout.session.completed`, `invoice.paid`, `invoice.payment_failed`, `customer.subscription.deleted`.
4. Copy the signing secret (`whsec_...`) into `STRIPE_WEBHOOK_SECRET` on the API project and redeploy it.

Test card: `4242 4242 4242 4242`, any future date, any CVC.

## 7. Fill the production database

Run these once from your computer against the Atlas database.

API repository, with `MONGODB_URI` in `.env` pointing at Atlas:

```bash
npm run db:indexes
npm run seed:catalog
npm run seed:demo       # optional, six demo restaurants with photos
```

Web app repository, with the Atlas string, the same `BETTER_AUTH_SECRET` and `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `.env.local`. Start the dev server in one terminal, then in another:

```bash
npm run seed:admin
```

Sign in with that email and password. Change the password from the profile page.

The demo restaurants belong to demo owner accounts that have no password, so nobody can sign in as them. Real owners sign up and create their own restaurant.

## 8. Check it works

Do this with three accounts (customer, restaurant owner, admin), in this order.

1. **Owner:** sign up as a restaurant owner, create the restaurant, switch on dine-in, add two tables, add a dish.
2. **Admin:** approve the dish in Menu review.
3. **Customer:** find the dish, add it to the cart, place a delivery order.
4. **Owner:** accept the order and move it to delivered. A bell notification should appear for both sides.
5. **Customer:** rate the order.
6. **Customer:** book a table, then try the same time from a second browser. The second guest must get another table or a clear message.
7. **Owner:** confirm the booking. Upgrade to Premium with the test card and wait for "You are Premium".
8. **Admin:** the payment shows in Transactions, the actions show in the audit log.
9. Reload on a deep link such as a dish page, open a wrong address to see the 404 page, and try the site on a phone and in dark mode.

## Troubleshooting

- **CORS errors in the browser:** `CLIENT_URL` on the API must match the web app address exactly, with no trailing slash.
- **Everything returns 401:** `BETTER_AUTH_URL` on the API must be the web app address, and both projects must use the same database.
- **Google says redirect_uri_mismatch:** the redirect URI in Google must be exactly `https://<web-app>/api/auth/callback/google`.
- **Premium does not switch on:** check the webhook in Stripe for failed deliveries, and that `STRIPE_WEBHOOK_SECRET` belongs to that endpoint.
- **No emails:** the SMTP variables are optional. Without them notifications only appear in the app.
- **A changed `NEXT_PUBLIC_` value has no effect:** redeploy the web app.
