This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Local setup for this starter

This workspace includes a minimal shopping UI, cart persistence, and a Stripe Checkout API route.

1. Install dependencies:

```bash
npm install
```

2. Add environment variables (copy `.env.example`):

```
cp .env.example .env.local
```

3. Run the dev server:

```bash
npm run dev
```

Notes:
- The Stripe server integration requires setting `STRIPE_SECRET_KEY` in your env.
- The API route uses `NEXT_PUBLIC_BASE_URL` to build success/cancel URLs (default `http://localhost:3000`).
 - Display currency and conversion:
	 - `NEXT_PUBLIC_CURRENCY` (default ILS) controls which currency is shown in the UI.
	 - `NEXT_PUBLIC_EXCHANGE_RATE_USD_TO_ILS` (default 3.26) sets the USD → ILS conversion used for display.
 - Server-side Stripe settings:
	 - `STRIPE_CURRENCY` controls the currency used when creating Stripe Checkout sessions (e.g. `usd` or `ils`).
	 - `EXCHANGE_RATE_USD_TO_ILS` controls the server-side USD → ILS conversion when `STRIPE_CURRENCY=ils`.

