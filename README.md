# SaiRam Ganesh Neelam — Portfolio

Personal portfolio site for SaiRam Ganesh Neelam (Mechanical Engineer | Researcher | Author),
built as an "engineering blueprint / machine shop" themed experience: a scroll-driven ball
bearing animation, technical-drawing dividers, and spec-callout stats alongside the usual
resume sections (experience, projects, research & publications, leadership, writing/podcast,
certifications, contact).

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Framer Motion (`useScroll` / `useTransform` for the scroll-linked bearing rotation)

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Replacing placeholder assets

Two placeholder images ship in `public/images/` and are safe to overwrite in place — the app
already references these exact filenames, so no code changes are needed:

- `public/images/profile.jpg` — headshot, used in the Hero section (4:5 aspect ratio recommended)
- `public/images/gita-podcast-thumbnail.jpg` — Bhagavad Gita podcast thumbnail, used in the
  Writing & Podcast section (16:9 aspect ratio recommended)

## Notable implementation details

- `components/BallBearing.tsx` — SVG ball-bearing cross-section. The outer race is static; the
  inner race and the ball cage rotate via Framer Motion transforms driven by page scroll
  progress, at different angular speeds (matching how a real bearing's inner ring and ball cage
  move relative to a fixed outer race). Falls back to a static diagram when
  `prefers-reduced-motion` is set.
- `components/PersistentBearing.tsx` — positions the bearing so it persists on screen while
  scrolling (fixed, side-anchored on desktop; compact corner badge on mobile).
- `components/SectionDivider.tsx`, `GearIcon.tsx`, `SpecStat.tsx`, `ProjectCard.tsx` — the other
  mechanical motifs (technical-drawing dividers, hover-rotating gear icons, dimensioned stat
  callouts, blueprint-line project card hover effect).

## Security note

`npm audit` currently reports advisories against `next@14.2.35` that affect Server
Actions, middleware, and rewrites (SSRF/DoS/cache-poisoning classes). This site is fully static
with no API routes, middleware, or Server Actions, so those advisories don't apply to its actual
attack surface. Fixing them requires the Next.js 15/16 major upgrade — worth doing at some point,
but out of scope for the initial build.

## Deployment

Ready to deploy on Vercel — import the repo and it will detect the Next.js framework automatically.
