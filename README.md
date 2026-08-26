# HHHHHHMM

A SaaS app for tracking a pet's quality of life over time, together with the
rest of your household. Named after the **HHHHHMM Quality of Life Scale**
(Hurt, Hunger, Hydration, Hygiene, Happiness, Mobility, More good days than
bad) developed by Dr. Alice Villalobos and widely used by veterinarians and
pet hospice caregivers.

## Features

- **Accounts** — email/password registration and login (Auth.js / NextAuth).
- **Households** — every account gets a household; invite other caregivers
  by email so everyone sees the same pets and check-in history.
- **Pets** — register dogs, cats, or other pets per household.
- **HHHHHMM check-ins** — log a 0–10 score across all seven categories, with
  notes, and see the running total against the "acceptable quality of life"
  threshold.
- **Trends** — a chart of each pet's score over time, plus a check-in
  history table with who logged what.

## Stack

- **Next.js 16** (App Router), rendered server-side wherever possible —
  every page is a Server Component that fetches its own data, and mutations
  go through Server Actions. Client Components are used only where genuinely
  needed (the score sliders, the trend chart, form status/pending state).
- **Chakra UI v3** for the component library and theming (light/dark mode
  via `next-themes`).
- **Auth.js (NextAuth v5)** with the Prisma adapter, credentials provider,
  JWT sessions.
- **Prisma + PostgreSQL** for data.
- **Recharts** for the trend chart.
- **Resend** (optional) for invite emails — if no API key is configured,
  invite links are shown directly in the UI instead of emailed.

> Next.js 16 defaults to Turbopack, which currently has a known SSR/Emotion
> hydration bug with Chakra UI v3 under dev/build
> ([vercel/next.js#75830](https://github.com/vercel/next.js/issues/75830)).
> The `dev`/`build` scripts here pass `--webpack` to avoid it.

## Getting started

1. **Start Postgres.** Either via Docker:

   ```bash
   docker compose up -d
   ```

   or point `DATABASE_URL` at any Postgres instance you already have.

2. **Configure environment variables:**

   ```bash
   cp .env.example .env
   npx auth secret   # writes a random AUTH_SECRET into .env
   ```

   Set `NEXTAUTH_URL` to whatever origin you're actually serving on (it
   must match the host/port you load the app from — Auth.js validates the
   request `Host` header against it).

3. **Install dependencies and set up the database:**

   ```bash
   npm install
   npm run db:push     # create tables from prisma/schema.prisma
   npm run db:seed      # optional: creates demo@hhhhhhmm.app / password123
   ```

4. **Run it:**

   ```bash
   npm run dev
   ```

   Visit http://localhost:3000.

## Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Run the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run db:push` | Push the Prisma schema to the database (no migration history) |
| `npm run db:migrate` | Create/run a Prisma migration |
| `npm run db:seed` | Seed a demo user, household, and pet |
| `npm run db:studio` | Open Prisma Studio |

## Project structure

```
app/
  actions/            Server Actions (register/login, pets, QoL entries, invites)
  api/auth/[...nextauth]/  Auth.js route handler
  dashboard/          Protected app (household list, pet detail, invites)
  invite/[token]/     Public invite-acceptance page
  login/, register/   Auth pages
components/
  ui/                 Chakra provider, theme, color mode
lib/
  auth.ts             Auth.js config
  data.ts             Access-controlled Prisma queries for Server Components
  qol.ts              The HHHHHMM scale definition and scoring helpers
  mail.ts             Invite email sending (Resend, with a no-op fallback)
prisma/
  schema.prisma        Data model
  seed.ts               Demo data
```

## Notes on deployment

- `trustHost: true` is set in the Auth.js config, which is required for any
  self-hosted deployment (behind a proxy/load balancer, Docker, etc.) that
  isn't Vercel — otherwise every request is rejected with `UntrustedHost`.
- Set `RESEND_API_KEY` and `EMAIL_FROM` to actually send invite emails; until
  then, invite links are surfaced directly in the household page so you can
  share them manually.
