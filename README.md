# ACQ IAS Academy website

A responsive, OCS-focused Next.js App Router website for ACQ IAS Academy. The site uses the supplied ACQ IAS brochure as its primary source for course and institutional information.

## Requirements

- Node.js 20.9 or newer
- npm

## Local development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Validation

```bash
npm run typecheck
npm run lint
npm run build
```

## Project structure

```text
src/app/                  App Router layout, homepage, metadata, sitemap and robots
src/assets/               Official ACQ IAS logo
src/components/base/      Reusable UI primitives
src/components/sections/  Homepage sections
src/components/ui/        Shared section and reveal primitives
src/components/illustrations/ Original inline SVG illustrations and profile placeholders
src/hooks/                Small client-side interaction hooks
src/lib/                  Site-wide institute details
src/services/             Brochure-backed course data
src/styles/               Tailwind, design tokens and global styles
src/types/                Shared TypeScript types
src/utils/                Class and interaction helpers
```

## Environment

Set `NEXT_PUBLIC_SITE_URL` to the canonical production origin before deployment. It is used for canonical metadata, the sitemap, robots directives and structured data.

## Content and integrations

- Course descriptions and FAQs focus on the Odisha Civil Services (OCS) examination and are based on the ACQ IAS brochure supplied for this project.
- The displayed address, phone numbers and email are based on the academy's public contact information; confirm them with the academy before launch.
- Enquiry actions currently open WhatsApp, the phone dialler or map directions. No lead form is shown until a real, secure submission endpoint is available.
- Student and faculty sections use the original two-row achievement marquee and featured-portrait carousel layouts. Their data currently uses clearly labelled placeholders and neutral vector portraits. Replace the `students` and `faculty` arrays in `src/services/index.ts` with verified details before launch; optional `photoUrl` values can point to approved local images in `/public`.
- Publish student names, results, faculty profiles, photographs and testimonials only after verifying the details and obtaining the required consent.
- Admissions, careers, blog and current-affairs resources currently link to the existing `acqias.com` website; update them when those routes are migrated to this project.
- The hero and About section use the academy building image hosted on the existing official `acqias.com` website. For production resilience, consider adding an approved optimised copy to the project assets and serving it locally.
- The About section includes a custom inline SVG illustration. The student and faculty placeholders use original neutral vector portraits until approved profile photography is supplied.
- The visual palette uses warm neutral page and card surfaces, dark text and a restrained ACQ blue accent for primary actions, selected icons and illustration details. Main homepage sections use solid colour surfaces rather than decorative gradients; drop shadows have been removed.
- Anime.js 4 powers the hero and menu entrances, staggered viewport reveals, faculty-detail transitions and the continuous two-row student marquee. Cards remain static on pointer hover; the student rows have no pause button or hover-pause behaviour. Marquee rows become manually scrollable when reduced motion is enabled, and animations clean up on unmount.

## Before production

1. Set `NEXT_PUBLIC_SITE_URL` to the exact canonical domain (including `https://`).
2. Confirm the contact details and WhatsApp destination.
3. Confirm that the official building image may be reused, or replace it with approved local photography.
4. Verify the production CSP against the deployed asset and analytics hosts.
5. Run typecheck, lint and production build in CI with dependencies installed.
6. Test the menu, all contact actions, keyboard navigation, the faculty selector and responsive layouts at small phones, large phones, tablets, laptops and wide desktops.
