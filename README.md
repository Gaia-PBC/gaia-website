# Gaia PBC website

The public website for Gaia Advanced Intelligence Alliance, PBC, built with
[Astro](https://astro.build) and Bun as a static site for `gaiapbc.com`.

This repository contains the Astro site source and builds a static site to `dist/`.
The source proposal and earlier exploratory layouts (mockups and placeholder drafts)
live separately in `Gaia-PBC/networking-materials` for reference.

## Run locally

```bash
bun install
bun run dev       # http://localhost:4321 (foreground; Ctrl+C stops it)
bun run dev:bg    # optional background server
bun run dev:stop  # stop the background server
bun run build     # static output in dist/
bun run preview   # preview the production build
```

Astro 7 normally auto-backgrounds `astro dev` in agent terminals; the `dev` script pins it to the
foreground so logs stream and `Ctrl+C` stops it as expected.

## Pages

| Route | File | Purpose |
| --- | --- | --- |
| `/` | `src/pages/index.astro` | Hero, four research traits, Riverflow summary, lab ask, record |
| `/investors` | `src/pages/investors.astro` | Printable one-page brief for investors, also available as `/investors.pdf` |
| `/blog` | `src/pages/blog/index.astro` | Dated notes and progress updates |
| `/blog/[slug]` | `src/pages/blog/[slug].astro` | Individual blog posts rendered from Markdown |
| `/riverflow` | `src/pages/riverflow.astro` | Problem, working model, what exists today, charter, next step |
| `/about` | `src/pages/about.astro` | Founders, PBC commitments, transparency, updates, contact |

The old `/brief` and `/brief.pdf` URLs redirect permanently to `/investors` and
`/investors.pdf` via `vercel.json`.

Shared pieces:

- `src/config.ts` — legal name, email, GitHub, stage, dates, navigation, optional LinkedIn URLs
- `src/layouts/BaseLayout.astro` — page title, description, canonical URL, Open Graph tags
- `src/components/` — header, footer, Riverflow diagram
- `src/content/blog/` — blog posts as Markdown; `src/content.config.ts` defines the collection
- `src/lib/blog.ts` — date formatting helpers
- `src/styles/global.css` — the complete design system, responsive rules, and print styles
- `public/` — favicon, OG image, robots.txt, fixed hero background (`marc-zimmer-*.webp`, photo by Marc Zimmer on Unsplash), platform river background (`river-flowing-*.webp`, photo by Jon Flobrant on Unsplash), and the generated `investors.pdf`

## Adding a blog post

Create a Markdown file in `src/content/blog/`, for example `src/content/blog/your-slug.md`:

```md
---
title: 'Your post title'
description: 'One or two sentences for the blog index and link previews.'
date: 2026-12-23
---

Your post, in Markdown. The URL will be `/blog/your-slug`.
```

Set `draft: true` to keep a post out of the build until it is ready. Posts are listed newest first
on `/blog` automatically; no other files need editing.

## Before announcing the site

A few values in the proposal are not public yet. Fill these in when they exist:

- Founder and company LinkedIn URLs: set `founderLinkedin` / `companyLinkedin` in `src/config.ts`
  (currently omitted from the footer).
- Founder full name / portrait: the site currently uses "Leo" and an `L` monogram.
- Riverflow demo: replace the "Demo in progress" status panel on `/riverflow` with the recording
  and screenshots when they are ready, and update the status table.
- Investor brief quotes: the equipment table currently says "In scope"; add a real cost range once
  two or three current quotes exist.
- `public/investors.pdf`: regenerate after changing `/investors` copy or styles (open `/investors`,
  Print → Save as PDF, US Letter, background graphics off, one page).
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

`vercel.json` enables `cleanUrls`, so `about.html` is served at `/about` and `investors.html` at
`/investors`. It also redirects the old `/brief` and `/brief.pdf` URLs to `/investors` and
`/investors.pdf`. Add `gaiapbc.com` as the production domain in the Vercel project; `site` in
`astro.config.mjs` and the canonical/OG URLs already point there.

## Design decisions

- **Astro + Bun over React + Vite:** this is a small content site with no client-side state. Astro
  ships zero JavaScript by default, keeps the pages fast on a phone at an event, and still allows
  React islands later if a demo viewer needs one. Blog posts are plain Markdown in a content
  collection, so adding a note is one file.
- **Paper/ink/teal palette from the original draft, Dossier structure from the mockups:** the
  proposal calls for one accent, high contrast, no gradients, and no stock AI imagery. The
  Riverflow photo/glass themes stay with the product console; the company site uses the plain
  public-record treatment.
- **Type:** local system serif/sans/mono stacks — no external font requests and instant first
  paint.
- **Hero background:** fixed to Marc Zimmer's grass-roof village photo (`heroImage` in
  `src/config.ts`), with the existing scroll parallax. No rotation or timers.
- **No analytics or cookie banner:** measurements from the proposal (card scans via `?src=card`,
  email clicks) can be added at the hosting/DNS layer or with a privacy-friendly tool later.
