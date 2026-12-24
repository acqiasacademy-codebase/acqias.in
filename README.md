# OCS / OAS coaching platform: Phase 1 frontend

## Run
Requires Node.js 20.9+.

    npm install
    cp .env.example .env.local
    npm run dev        # http://localhost:3000

Also: `npm run build`, `npm run lint`, `npm run typecheck`, `npm run format`.
Commit the generated `package-lock.json` to lock versions.

## Design system
Uses BoardUI (MIT): real free components copied into `src/components/base`, tokens in `src/styles/theme.css` and `typography.css`, `cx()` in `src/utils`. Style with semantic tokens only (see the BoardUI skill rules). Rebrand by repointing `--color-accent-*` in `theme.css`.

## Structure
    src/app/                  layout, metadata, page, OG image
    src/components/ui/        primitives (Card, Button, Section, LazyVideo)
    src/components/sections/  Navbar, Hero, Achievers, About, Courses, WhyUs, Faculty, Stories, Faq, Cta (with LeadForm), Footer
    src/hooks/                useScrollReveal (Anime.js)
    src/lib/                  site config
    src/services/             mock API
    src/types/                domain interfaces

## Phase 2: connecting a backend
- Replace the bodies in `src/services/index.ts`; keep the signatures.
- Reads (`getCourses`, `getToppers`): `fetch(url, { next: { revalidate: 300 } })` and validate the response.
- `submitLead` runs in the browser. Point it at a route handler or Server Action so secrets stay on the server, and add server-side validation, rate limiting and consent capture.
- Add new hosts to `images.remotePatterns` and the CSP in `next.config.mjs`.
- Payments: create orders and verify signatures server-side only.

## Before launch
- Replace all sample names, ranks, fees, dates, video IDs and the campus illustration. Publish only real, consented topper results.
- Set the institute name, city and `NEXT_PUBLIC_SITE_URL`.
- Tighten the CSP (`'unsafe-inline'` scripts) with nonces or hashes if required.
- To test the form's error state, use phone 9999999999.
