# ReSell AI

Trusted second-hand marketplace prototype for Myanmar (individual buyers and sellers).

This first stage is **frontend only**: mock listings, profiles, chat, live rooms, delivery, orders, reports, and a moderation dashboard. There is no AI, payments, real ID checks, video streaming, or external APIs.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:43123](http://localhost:43123).

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS + shadcn/ui
- Client-side mock store (`lib/store.tsx` + `lib/mock-data.ts`)

## Main routes

| Page | Path |
| --- | --- |
| Home | `/` |
| Explore | `/explore` |
| Product | `/products/[id]` |
| Sell | `/sell` |
| Live | `/live`, `/live/[id]` |
| Messages | `/messages`, `/messages/[id]` |
| Profile | `/profile` |
| Seller / buyer | `/sellers/[id]`, `/buyers/[id]` |
| Verification | `/verify` |
| Delivery | `/delivery/[id]` |
| Order tracking | `/transactions/[id]` |
| Report / dispute | `/report` |
| Admin | `/admin` |

Currency is MMK. Names and listings are fictional.
