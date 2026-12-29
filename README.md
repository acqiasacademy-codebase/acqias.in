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
  assets/          Optimized ACQ IAS logo asset
  components/
    illustrations/ Original SVG illustrations and profile placeholders
    performance/   Adaptive Auto, Lite and Full experience controls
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

## Apply the adaptive performance update

For an existing project that already contains the earlier overall-audit fixes, extract `acqias-website-adaptive-fix-patch.zip` into the repository root, then run:

```powershell
.\apply-adaptive-performance.ps1
npm ci
npm run check
```

The script removes the obsolete PNG logo and old cleanup script, clears `.next`, and leaves `.env.local` and `node_modules` untouched. The complete-project ZIP already has the new asset layout; you can instead extract that into a clean folder.

## Content and production notes

- Course descriptions and FAQs are aligned with the ACQ IAS brochure supplied for this project and focus on the Odisha Civil Services (OCS) examination.
- Edit `src/data/site-content.ts` to replace student, faculty and testimonial placeholders. Publish names, results, photographs, quotes and videos only after verification and consent.
- Confirm the academy address, primary phone number, email, WhatsApp destination and social profile URLs before launch. Only the primary phone number is displayed until any secondary number is verified.
- The hero poster and About section use the optimized local WebP academy-building image at `public/images/about-academy.webp`. Confirm image reuse rights before production.
- Anime.js 4 is dynamically imported only when an eligible animation is needed. Animations are scoped, paused outside the viewport and reverted on cleanup; reduced-motion preferences are respected.
- Automatic performance mode uses available Save-Data, effective connection type, downlink, round-trip time, device-memory and CPU hints. Visitors can choose Auto, Lite or Full from the footer; the choice is saved locally. Browsers without IntersectionObserver use the manual-scroll fallback and do not request the decorative hero video.
- Lite mode preserves all content and controls while disabling decorative motion and background video. Student and testimonial carousels remain manually scrollable.
- The hero MP4 is requested only on eligible larger screens, after the page load and while the hero is visible. Testimonial MP4 and YouTube videos load only after a visitor selects Play.
- Images use Next.js image optimization, responsive `sizes`, WebP/AVIF output where supported, and explicit remote-host allowlists. The local logo is a lossless WebP asset.

## Before production

1. Set `NEXT_PUBLIC_SITE_URL` to the canonical domain.
2. Verify all academy contact details and CTA destinations.
3. Replace all placeholder student, faculty and testimonial content with verified, approved material.
4. Confirm image rights and review the production Content Security Policy.
5. Run typecheck, lint and production build in CI with dependencies installed.
6. Test mobile, tablet and desktop layouts, keyboard access, faculty controls, testimonial scrolling and video embeds.
7. In Chrome DevTools, repeat with Slow 3G network throttling, 4× CPU slowdown, Save-Data where supported, and reduced motion. Confirm the footer Lite Mode setting persists after refresh.
8. Test at least one real lower-end Android device and one iPhone/Safari browser; verify the media CDN supports byte-range requests for MP4 playback.
