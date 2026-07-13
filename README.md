# DevLoom

DevLoom is a developer-first link-in-bio SaaS that behaves more like a lightweight developer homepage than a list of buttons.

The MVP includes:

- A public profile page at `/<username>`
- A dashboard with live editing, reorderable links, projects, themes, and analytics
- A sign-up flow with Supabase-ready auth scaffolding
- Supabase SQL for schema and seed data
- Zod validation and reusable UI primitives in a shadcn-style structure

## Name choice

`DevLoom` is intentionally coined so it is broad enough to grow into an ecosystem later and less likely to collide with a crowded generic link-in-bio naming space.

## Folder structure

```text
.
├─ supabase/
│  ├─ schema.sql
│  └─ seed.sql
├─ src/
│  ├─ app/
│  │  ├─ api/analytics/route.ts
│  │  ├─ [username]/page.tsx
│  │  ├─ dashboard/page.tsx
│  │  ├─ globals.css
│  │  ├─ layout.tsx
│  │  ├─ not-found.tsx
│  │  ├─ page.tsx
│  │  └─ sign-up/page.tsx
│  ├─ components/
│  │  ├─ dashboard-studio.tsx
│  │  ├─ landing-page.tsx
│  │  ├─ public-profile.tsx
│  │  ├─ sign-up-form.tsx
│  │  ├─ site-footer.tsx
│  │  ├─ site-header.tsx
│  │  └─ ui/
│  ├─ lib/
│  │  ├─ data.ts
│  │  ├─ schema.ts
│  │  ├─ supabase/
│  │  ├─ themes.ts
│  │  └─ utils.ts
│  └─ types/
│     └─ devloom.ts
├─ package.json
├─ tailwind.config.ts
├─ postcss.config.mjs
├─ next.config.mjs
├─ tsconfig.json
└─ components.json
```

## Setup

1. Install dependencies.
2. Copy `.env.example` to `.env.local`.
3. Fill in the Supabase values.
4. Run `pnpm dev`.

## Supabase environment variables

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `NEXT_PUBLIC_SITE_URL`

## Local development

```bash
pnpm install
pnpm dev
```

## Build

```bash
pnpm typecheck
pnpm build
```

## Deployment

1. Push the repo to GitHub.
2. Connect it to Vercel.
3. Add the environment variables in Vercel.
4. Apply the SQL in `supabase/schema.sql` and `supabase/seed.sql` to your Supabase project.

## Notes

- The MVP uses seeded demo data so the UI works even before Supabase is wired up.
- The Supabase client helpers are ready for a future authenticated implementation.
- The analytics route is scaffolded so you can attach persistence without changing the page architecture.
