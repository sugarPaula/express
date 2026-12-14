# SwiftExpress Delivery — Service Portal

A delivery/logistics service portal built with **Next.js (App Router) + TypeScript**.
This repository currently contains the **UI layer** — the public website and the admin
console — with illustrative sample data. Live APIs (NeonDB + Prisma) are added in the
next phase.

## Stack

- Next.js 16 (App Router), React 19, TypeScript
- Plain CSS (ported design system in `app/globals.css`)
- Deploy target: **Vercel**
- Database (next phase): **NeonDB** (PostgreSQL) via Prisma

## What's included

**Public site** (`app/(site)/`)

- `/` — Home: hero, tracking bar, service cards, feature band
- `/send` — Postage estimator (demo) + sending services
- `/track` — Tracking lookup (demo)
- `/locations` — Location search (demo)
- `/help` — Support hub + FAQ

**Admin console** (`app/admin/`)

- `/admin/login` — Staff sign in (front-end demo auth)
- `/admin/dashboard` — Overview (stats + recent shipments), Shipments, Customers, Reports

> All figures, records and lookups are illustrative sample data in this phase. Form
> actions show placeholder notices until the APIs are connected.

### Demo admin login

```
Email:    admin@swiftexpress-demo.com
Password: Demo123!
```

Front-end demonstration only — replaced by real authentication in the API phase.

## Local development

```bash
npm install
npm run dev
# http://localhost:3000
```

## Production build

```bash
npm run build
npm start          # serves on $PORT (defaults to 3000)
```

## Deploying to Vercel

1. Go to [vercel.com/new](https://vercel.com/new) → **Import Git Repository** → select
   `sugarPaula/express`.
2. Vercel auto-detects Next.js — no build settings to change (Framework Preset: Next.js,
   Build Command `next build`, Install Command `npm install`).
3. No environment variables are required for this UI-only phase. Click **Deploy**.
4. Once the first deploy is green, we add `DATABASE_URL` (NeonDB) and the API routes as
   environment variables in the Vercel project settings.

## Roadmap (next phase)

- [ ] Add Prisma + NeonDB (`DATABASE_URL`)
- [ ] Real tracking lookups
- [ ] Postage estimate API
- [ ] Admin authentication (sessions)
- [ ] Shipments / customers / reports backed by the database
