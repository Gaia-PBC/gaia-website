# Gaia PBC website

The public website for Gaia Advanced Intelligence Alliance, PBC, built with
[Astro](https://astro.build) and Bun as a static site for `gaiapbc.com`.

This repository contains the Astro site source and builds a static site to `dist/`.
The source proposal and earlier exploratory layouts (mockups and placeholder drafts)
live separately in `Gaia-PBC/networking-materials` for reference.

## Run locally

```bash
bun install
bun run dev       # http://localhost:4321
bun run build     # static output in dist/
bun run preview   # preview the production build
```

## Pages

| Route | File | Purpose |
| --- | --- | --- |
| `/` | `src/pages/index.astro` | Hero, four research traits, Riverflow summary, lab ask, record |
| `/brief` | `src/pages/brief.astro` | Printable one-page lab brief, also available as `/brief.pdf` |
| `/riverflow` | `src/pages/riverflow.astro` | Problem, working model, what exists today, charter, next step |
| `/about` | `src/pages/about.astro` | Founder, PBC commitments, transparency, updates, contact |

Shared pieces:

- `src/config.ts` — legal name, email, GitHub, stage, dates, optional LinkedIn URLs
- `src/layouts/BaseLayout.astro` — page title, description, canonical URL, Open Graph tags
- `src/components/` — header, footer, Riverflow diagram
- `src/styles/global.css` — the complete design system, responsive rules, and print styles
- `public/` — favicon, OG image, robots.txt, hero Earth background (`earth-crescent-*.webp`), platform river background (`river-flowing-*.webp`, photo by Jon Flobrant on Unsplash), and the generated `brief.pdf`

## Before announcing the site

A few values in the proposal are not public yet. Fill these in when they exist:

- Founder and company LinkedIn URLs: set `founderLinkedin` / `companyLinkedin` in `src/config.ts`
  (currently omitted from the footer).
- Founder full name / portrait: the site currently uses "Leo" and an `L` monogram.
- Riverflow demo: replace the "Demo in progress" status panel on `/riverflow` with the recording
  and screenshots when they are ready, and update the status table.
- Lab brief quotes: the equipment table currently says "In scope"; add a real cost range once two
  or three current quotes exist.
- `public/brief.pdf`: regenerate after changing `/brief` copy or styles (open `/brief`, Print →
  Save as PDF, US Letter, background graphics off, one page).
- `public/og-image.png`: regenerate if the tagline or wordmark changes.

## Deploy to Vercel

The site is fully static and needs no Astro adapter.

**Option A — Git integration (recommended):** push this repo to a GitHub remote (a mirror of the
Forgejo remote is fine), then import it in Vercel with:

- Framework preset: **Astro**
- Install command: `bun install`
- Build command: `bun run build`
- Output directory: `dist`

**Option B — Vercel CLI from this machine:**

```bash
bunx vercel        # preview deployment
bunx vercel --prod # production deployment
```

`vercel.json` enables `cleanUrls`, so `about.html` is served at `/about` and `brief.html` at
`/brief`. Add `gaiapbc.com` as the production domain in the Vercel project; `site` in
`astro.config.mjs` and the canonical/OG URLs already point there.

## Design decisions

- **Astro + Bun over React + Vite:** the site is four content pages with no client-side state.
  Astro ships zero JavaScript by default, keeps the pages fast on a phone at an event, and still
  allows React islands later if a demo viewer needs one.
- **Paper/ink/teal palette from the original draft, Dossier structure from the mockups:** the
  proposal calls for one accent, high contrast, no gradients, and no stock AI imagery. The
  Riverflow photo/glass themes stay with the product console; the company site uses the plain
  public-record treatment.
- **Type:** local system serif/sans/mono stacks — no external font requests and instant first
  paint.
- **No analytics or cookie banner:** measurements from the proposal (card scans via `?src=card`,
  email clicks) can be added at the hosting/DNS layer or with a privacy-friendly tool later.
