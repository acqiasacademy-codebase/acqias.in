# ACQ IAS Academy

A responsive, OCS-focused landing page built with Next.js App Router, React, TypeScript, Tailwind CSS v4 and Anime.js 4.

## Requirements

- Node.js 20.9 or newer
- npm

## Local development

```bash
npm ci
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
src/
  app/             App Router, metadata, sitemap and robots
  assets/          ACQ IAS logo and Rath Yatra footer artwork
  components/
    illustrations/ Original SVG illustrations and profile placeholders
    sections/      Homepage sections
    ui/            Shared buttons, section layout and reveal component
  data/            Editable course, student, faculty, testimonial and FAQ content
  hooks/           Small client-side hooks
  lib/             Site-wide academy details
  styles/          One global Tailwind/design-token stylesheet
  types/           Shared TypeScript models
  utils/           Small shared utilities
```

## Configuration

Set `NEXT_PUBLIC_SITE_URL` to the exact canonical production origin. It is used for canonical metadata, the sitemap, robots directives and structured data.

## Content and production notes

- Course descriptions and FAQs are aligned with the ACQ IAS brochure supplied for this project and focus on the Odisha Civil Services (OCS) examination.
- Edit `src/data/site-content.ts` to replace student, faculty and testimonial placeholders. Publish names, results, photographs, quotes and videos only after verification and consent.
- Confirm the address, both phone numbers (including the secondary placeholder in `src/lib/site.ts`), email, WhatsApp destination and social profile URLs before launch.
- The hero poster and About section use the optimized local WebP academy-building image at `public/images/about-academy.webp`. Confirm image reuse rights before production.
- Anime.js 4 handles the hero entrance, viewport reveals, faculty profile transitions and student marquee. Animations are scoped and reverted on cleanup; reduced-motion preferences are respected. The hero MP4 is deferred until after the page load and is not requested for reduced-motion, data-saving or very slow-network visitors. Testimonial preview videos also pause for reduced-motion/data-saving preferences and when their cards are not visible.
- Cards intentionally have no hover lift or scale animation. The student marquee becomes manually scrollable when reduced motion is enabled.

## Before production

1. Set `NEXT_PUBLIC_SITE_URL` to the canonical domain.
2. Verify all academy contact details and CTA destinations.
3. Replace all placeholder student, faculty and testimonial content with verified, approved material.
4. Confirm image rights and review the production Content Security Policy.
5. Run typecheck, lint and production build in CI with dependencies installed.
6. Test mobile, tablet and desktop layouts, keyboard access, faculty controls, testimonial scrolling and video embeds.
