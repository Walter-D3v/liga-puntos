# Liga de Puntos

Progressive Web App dashboard for student rankings powered by Google Sheets.

## Stack

- Next.js 15 (App Router)
- React 19
- TypeScript
- Tailwind CSS v4
- shadcn/ui
- Framer Motion
- Recharts
- SWR
- next-pwa (`@ducanh2912/next-pwa`)

## Getting Started

1. Copy environment variables:

```bash
cp .env.example .env.local
```

2. Place your Google service account JSON in the project root and set `GOOGLE_APPLICATION_CREDENTIALS` in `.env.local`.

3. Install dependencies and run:

```bash
npm install
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

## API

`GET /api/alumnos` — Read-only endpoint that fetches student data from Google Sheets.

## Architecture

Feature-based structure under `src/`:

- `app/` — Routes and API
- `components/` — UI by feature (dashboard, charts, leaderboard)
- `services/` — Data fetching layer
- `hooks/` — Custom React hooks
- `lib/` — Google Sheets integration
- `types/` — TypeScript interfaces
- `utils/` — Pure helper functions

## PWA

The app is installable with offline fallback support. PWA is disabled in development and enabled on production builds.

```bash
npm run build
npm start
```
