# Clario

Clario is a responsive analytics dashboard built with React, TypeScript, Vite, Recharts, and Lucide React. It uses local mock data only; no backend or authentication is configured.

## Features

- Dashboard with revenue, orders, users, and growth KPI cards
- Revenue and sales charts with selectable date ranges
- Analytics and transactions pages
- Responsive sidebar navigation and searchable transactions
- CSV export for the currently visible transactions

## Getting started

```sh
npm install
npm run dev
```

Run the production build and lint checks with:

```sh
npm run build
npm run lint
```

## Supabase environment variables

The app reads `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` when Vite builds the client. Set both variables for the Vercel deployment environment you use (Production, Preview, or Development), then create a new deployment; changing dashboard variables does not update an already-built deployment.

These `VITE_*` values are included in the browser bundle. Use only the Supabase project URL and publishable/anon key here—never a service-role key.
