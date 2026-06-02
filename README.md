# EliteTrades

EliteTrades is a premium trading analytics and journaling web app built with Next.js 15, React, TailwindCSS, Framer Motion, ShadCN-style local UI primitives, Recharts, and Supabase-ready APIs.

The P&L Calendar is the signature feature: monthly, weekly, yearly heatmap, and streak modes with clickable day review modals, dynamic profit/loss intensity, trade details, notes, mood tags, screenshots, and AI insights.

## Features

- Dark-mode fintech dashboard with responsive sidebar and mobile bottom navigation
- PWA manifest and service worker for installability and offline shell caching
- Login, signup, password recovery, Google OAuth route, and local demo session persistence
- Dashboard widgets for net P&L, win rate, profit factor, expectancy, max drawdown, current balance, trade count, streaks, best/worst trade, and average hold time
- Interactive P&L calendar with monthly, weekly, yearly heatmap, streak mode, social snapshot mode, and SVG image export
- Trade journal with add/edit/delete, screenshot upload UI, emotions, strategies, search, sort, filter, pagination, and CSV export
- Advanced analytics with equity, drawdown, weekday, session, strategy, distribution, and AI insight panels
- Accounts, simulated broker sync for MT4, MT5, Binance, Bybit, alerts, leaderboard, calculators, charts, settings, and subscription controls
- Supabase schema covering users, trades, accounts, analytics, journals, notifications, subscriptions, strategies, comments, followers, sync connections, and import history
- Docker-ready and Vercel-compatible

## Local Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment

Copy `.env.example` to `.env.local` and fill in Supabase keys when ready:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
JWT_SECRET=
NEXT_PUBLIC_GOOGLE_CLIENT_ID=
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

Without Supabase keys, API routes return local mock data so the app remains fully explorable.

## Supabase

1. Create a Supabase project.
2. Enable Email and Google auth providers.
3. Run `supabase/schema.sql` in the SQL editor.
4. Add environment variables to `.env.local` and Vercel.
5. Replace mock write paths with service-role edge functions if you want broker API secrets stored server-side only.

## API Routes

- `GET/POST /api/trades`
- `GET/POST /api/accounts`
- `GET /api/analytics`
- `GET/POST /api/notifications`
- `GET/POST /api/sync`
- `POST /api/auth/email`
- `GET /api/auth/google`

## Docker

```bash
docker build -t elitetrades .
docker run -p 3000:3000 --env-file .env.local elitetrades
```

## Deployment

### Vercel

```bash
npm install
npm run build
```

Then deploy the repository to Vercel and add the same environment variables from `.env.example`.

### Localhost

Development:

```bash
npm run dev
```

Production preview:

```bash
npm run build
npm run start
```
