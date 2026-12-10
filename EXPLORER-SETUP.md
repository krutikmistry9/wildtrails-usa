# US National Parks Explorer — Installation

This is an updated full source tree based on the WildTrails USA dark-mode edition. **Back up your existing project and `.env` before replacing files.**

## Requirements
Node.js 22.12+, running PostgreSQL, configured NPS API key, and the original project's `.env`.

## Commands
```bash
npm install
npm run db:generate
npm run db:push
npm run sync
npm run typecheck
npm test
npm run build
npm run dev
```
Visit `http://localhost:3000/map`.

## Edit locations
- `components/NationalParksExplorer.tsx`: map behavior, sidebar, visited status, search.
- `app/map/page.tsx`: PostgreSQL query and national-park-only filter.
- `app/globals.css`: explorer layout and colors, under `MAP EXPLORER`.
- `app/layout.tsx`: header/navigation.
- `.env`: `NEXT_PUBLIC_MAP_STYLE_URL` for your licensed production map tile style.

## Important
- Visited status uses browser localStorage, not your signed-in account. Other account features remain as implemented in the prior project.
- Only NPS records with designated national-park labels and coordinates appear; designation labels may need auditing to cover all 63 designated parks.
- MapLibre needs a licensed production tile source with adequate limits; OpenFreeMap's public style is a convenient development default, not a service-level guarantee.
- NPS data is synchronized with `npm run sync`, not fetched on every browser request.
- Review accessibility, security, database migrations, tile-provider terms, and end-to-end browser behavior before public deployment.
