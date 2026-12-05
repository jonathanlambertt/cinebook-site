# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

The website for Cinebook, a social movie logging app (the app is in the separate `cinebook` repo). It
belongs to **Augment Software, LLC** and is served at **cinebook.app** (cinebookapp.com redirects to it)
on Vercel. Three static pages: a "coming soon" home page with an iPhone showing an app screenshot,
`/privacy` and `/terms`.

## Commands

The package manager is **pnpm**. There is no test runner.

```bash
pnpm dev          # dev server on http://localhost:3000 (/privacy and /terms work without .html)
pnpm build        # static site in dist/
pnpm serve        # preview the build
pnpm typecheck    # tsc --noEmit
pnpm check        # Biome lint + format (tabs, double quotes); `pnpm exec biome check --write .` fixes
```

Run `pnpm typecheck` and `pnpm check` before declaring a task done.

## Architecture

- Vite + React 19 + Tailwind v4 + strict TypeScript + Biome. **No JavaScript is shipped**: each page
  is a React component in `src/pages/` that `vite.config.ts` renders to plain HTML (`prerender` plugin)
  into the matching `index.html`, `privacy.html` or `terms.html` at the repo root. Add a page by adding
  its component, its HTML file, an entry in `pages` and one in `build.rollupOptions.input`. Keep the
  pages free of state and effects, since nothing hydrates them.
- Imports of local `.tsx` files carry the extension, because Vite loads its config natively.
- `vercel.json` turns on `cleanUrls`, so `/privacy` serves `privacy.html`.
- The look comes from the app's `constants/theme.ts`: the Tailwind zinc ramp, Figtree (self-hosted with
  `@fontsource-variable/figtree`, so visitors never contact Google), and the landing screen's vignette
  (`.vignette` in `src/styles.css`). The site is dark only (`color-scheme: dark`, no `dark:` variants). The app
  has no accent color yet, so the site has none.
- `PhoneFrame` draws the iPhone in CSS, sized in `cqw` (container width) so it scales. The screenshot is
  `public/screenshot.webp` (800 px wide, from a 1290×2796 capture); keep its aspect ratio in step with the
  `aspect-[1290/2796]` class if you replace it. Two movie screens (`public/movie-detail-{1,2}.webp`, same size)
  can be stacked over it to crossfade in a CSS loop (`.phone-slide` in `src/styles.css`), switched by
  `CYCLE_SCREENS` in `PhoneFrame` (currently off, so only Search shows); the Search screenshot is the bottom
  layer and never fades, so the phone always starts on it. From `md` up the phone's width is capped by the
  viewport height (the `2.107` is the frame's height/width ratio, `13rem` the footer plus page padding) so the
  home page and its footer fit one laptop screen without scrolling; change the cap if either of those changes. `public/og.png` is the 1200×630 share image.

## Rules

- **Never add the Vadelma font** (a commercial font) to this repo. The wordmark is the SVG outline in
  `src/components/Wordmark.tsx`, copied from the app. `.gitignore` blocks font files.
- The privacy policy and terms must stay true to the app. When the app starts collecting something new,
  or a provider changes, update `src/pages/Privacy.tsx` and its "Last updated" date. They're drafts that a
  lawyer should review.
- TMDB's terms require its notice and its logo (both in `Footer`; the logo is `public/tmdb.svg`, and must
  stay less prominent than Cinebook's own branding), and don't permit commercial use without a separate
  agreement with TMDB.
- The site sets no cookies and runs no analytics. Don't add either without updating the privacy policy.
