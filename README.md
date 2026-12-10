# WildTrails USA — Four-phase full-stack starter

Next.js 16 / React 19 / TypeScript / Prisma 7 / PostgreSQL / MapLibre / NPS API.

## Requirements
Node 22.12+ (or supported Prisma Node 20.19+ / 24+), npm, Docker Desktop, NPS developer API key.

## Local setup
```bash
npm install
cp .env.example .env
# Add NPS_API_KEY; generate AUTH_SECRET and CRON_SECRET with: openssl rand -hex 32
# Docker Desktop must be running
docker compose up -d
npm run db:generate
npm run db:push
npm run sync
npm run dev
```

Visit http://localhost:3000. Use /account to register, /dashboard to save trips, and /map for park markers.

## Features
- Phase 1: park discovery, search, details, NPS ingestion, map.
- Phase 2: live NPS alerts, fees, visitor centers, campgrounds, activities, SEO sitemap/robots and metadata.
- Phase 3: email/password authentication, signed HTTP-only session cookies, favorites, trip CRUD, stop creation/deletion, itinerary dashboard.
- Phase 4: CI smoke tests and typecheck, protected sync cron, deployment configuration, accessibility improvements, environment-based map style.

## Important production work
- Use `npx prisma migrate dev --name init` to create and commit migrations for controlled production deployment; `prisma db push` is for local development.
- For deployment, set DATABASE_URL, NPS_API_KEY, AUTH_SECRET, CRON_SECRET, NEXT_PUBLIC_SITE_URL, NEXT_PUBLIC_MAP_STYLE_URL in your hosting environment.
- Provision managed PostgreSQL and run `npx prisma migrate deploy` on production using committed migrations.
- Configure a licensed production map style/tiles provider. Demo tiles are not for production traffic.
- Vercel cron schedule/availability depends on plan; if unsupported, configure an external scheduler that sends `Authorization: Bearer $CRON_SECRET`.
- Add persistent rate limiting and bot protection to registration/login, password reset/email verification, monitoring, backups, error tracking, structured analytics, and integration/E2E tests before a real public launch.
- Use `npm run typecheck`, `npm test`, `npm run build` as release gates.
- Trip stop ordering currently appends; reordering and route optimization are future improvements.
- Live NPS endpoints may return incomplete fields and require validation against current NPS API documentation.
- The NPS API includes many NPS units, not exclusively designated National Parks; add a designation filter for that distinction.
- Avoid displaying secrets in client code. This project is not affiliated with NPS.

## API
`GET /api/parks`, `GET /api/parks/:code`, `GET /api/parks/:code/{alerts,entrancefees,visitorcenters,campgrounds,activities}`, `POST /api/auth/{register,login,logout}`, `GET /api/auth/me`, `GET|POST|DELETE /api/favorites`, `GET|POST /api/trips`, `PATCH|DELETE /api/trips/:id`, `POST /api/trips/:id/stops`, `DELETE /api/trips/:id/stops/:stopId`, `GET /api/cron/sync` (Bearer secret).


## Dark mode

A persistent Light/Dark toggle is available in the header. On the first visit, the website follows the device's preferred color scheme. After a manual selection, it remembers the choice using `localStorage` (`wildtrails-theme`). The initial theme is applied before hydration to avoid flashing.

**Where to edit:**
- `components/ThemeToggle.tsx`: button label, icons, behavior, localStorage key.
- `app/globals.css`: theme colors under `THEME CUSTOMIZATION` (`:root` and `html[data-theme="dark"]`).
- `app/layout.tsx`: header placement and early theme initialization.

To change the dark background, edit `--page-bg` under `html[data-theme="dark"]`. To change the accent button color, edit `--accent` and `--accent-text`.
