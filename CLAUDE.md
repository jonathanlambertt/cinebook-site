# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

The website for Cinebook, a social movie logging app (the app is in the separate `cinebook` repo). It
belongs to **Augment Software, LLC** and is served at **cinebook.app** (cinebookapp.com redirects to it)
on Vercel. Static pages: a home page with an iPhone showing an app screenshot and the App Store
badge, `/privacy`, `/terms` and `/support` (the App Store's Support URL: contact, reporting, blocking,
deleting an account), plus profile links (`/@username`, below). The app is on the App Store, in the
United States only, as `APP_STORE_ID` in `src/links.ts`; `/beta`, the TestFlight page from before
launch, redirects to the home page (`vercel.json`).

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
  into the matching HTML file at the repo root (`index`, `privacy`, `terms`, `support`,
  `profile-template`). Add a page by adding its component, its HTML file, an entry in `pages` (and in
  `CLEAN_URLS` for the dev server) and one in `build.rollupOptions.input`. Keep the
  pages free of state and effects, since nothing hydrates them.
- Imports of local `.tsx` files carry the extension, because Vite loads its config natively.
- `vercel.json` turns on `cleanUrls`, so `/privacy` serves `privacy.html`.
- **Profile links.** The app shares `https://cinebook.app/@username`. With the app installed, iOS opens
  it there: `public/.well-known/apple-app-site-association` (served as `application/json` by a
  `headers` rule in `vercel.json`; it must stay a 200 with no redirect) claims `/@*` for
  `TQJ85WW2P4.app.cinebook`, and the app lists `applinks:cinebook.app`. Otherwise a `vercel.json`
  rewrite sends it to the one serverless function, `api/profile.ts`. That looks the username up
  with Supabase's `profile_preview` database function (the only thing the publishable key can read
  signed out: the display name and username), then fills them, HTML-escaped, into
  `profile-template.html`, the `Profile` page prerendered with placeholders (`PROFILE_PLACEHOLDERS`).
  An unknown username gets the home page with a 404. The function fetches both pages from its own
  deployment, since the stylesheet's file name has a hash. `pnpm dev` doesn't run the function: try
  it on a preview deployment.
- **The App Store**: `AppStoreBadge` shows Apple's "Download on the App Store" badge
  (`public/app-store-badge.svg`, unmodified, from Apple's marketing tools at
  toolbox.marketingtools.apple.com), linking to `APP_STORE_URL`. The home and profile pages also
  carry Safari's Smart App Banner (an `apple-itunes-app` meta tag, whose app ID repeats
  `APP_STORE_ID`); on a profile page its Open button hands the app the profile link.
- **Environment variables** (Vercel, or `.env.local`): `SUPABASE_URL` and
  `SUPABASE_PUBLISHABLE_KEY`, the app's production Supabase project, read by the function at
  runtime.
- The look comes from the app's `constants/theme.ts`: the Tailwind zinc ramp, Figtree (self-hosted with
  `@fontsource-variable/figtree`, so visitors never contact Google), and the app's splash screen
  vignette (`.vignette` in `src/styles.css`). The site is dark only (`color-scheme: dark`, no `dark:` variants). The app
  has no accent color yet, so the site has none.
- `PhoneFrame` draws the iPhone in CSS, sized in `cqw` (container width) so it scales. The screenshot is
  `public/screenshot.webp` (800 px wide, from a 1206×2622 capture); keep its aspect ratio in step with the
  `aspect-[1206/2622]` class if you replace it. Two movie screens (`public/movie-detail-{1,2}.webp`, from 1290×2796 captures, cropped to fit)
  can be stacked over it to crossfade in a CSS loop (`.phone-slide` in `src/styles.css`), switched by
  `CYCLE_SCREENS` in `PhoneFrame` (currently off, so only Search shows); the Search screenshot is the bottom
  layer and never fades, so the phone always starts on it. From `md` up the phone's width is capped by the
  viewport height (the `2.113` is the frame's height/width ratio, `13rem` the footer plus page padding) so the
  home page and its footer fit one laptop screen without scrolling; change the cap if either of those changes. `public/og.png` is the 1200×630 share image: the app icon and wordmark (`Logo`), the tagline, the App Store badge and the phone. To change it, render a temporary page built from the same components at 1200×630 in headless Chromium, and don't commit the page. Then bump the `?v=` on its `og:image` URL in every HTML file: link previews (Messages, Slack, X) cache the image by URL, so an unchanged URL keeps showing the old picture.

## Rules

- **Never add the Vadelma font** (a commercial font) to this repo. The wordmark is the SVG outline in
  `src/components/Wordmark.tsx`, copied from the app. `.gitignore` blocks font files. `Logo` puts it
  beside the app icon (`public/favicon.png`, the app's `icon.png` at 192 px). The browser tab uses
  `public/favicon-rounded.png`, the same image cut to `Logo`'s icon shape; `apple-touch-icon` stays
  square, since iOS rounds it itself. Regenerate the rounded one if the icon changes.
- The privacy policy, terms and support page must stay true to the app. The terms' zero-tolerance
  clause and the in-app reporting and blocking they describe are what the App Store requires of apps
  with user content (Guideline 1.2): keep them. When the app starts collecting something new,
  or a provider changes, update `src/pages/Privacy.tsx` and its "Last updated" date. They're drafts that a
  lawyer should review.
- TMDB's terms require its notice and its logo (both in `Footer`; the logo is `public/tmdb.svg`, and must
  stay less prominent than Cinebook's own branding), and don't permit commercial use without a separate
  agreement with TMDB.
- Profile pages are `noindex`: people chose a username for friends, not search engines.
- The site sets no cookies and runs no analytics. Don't add either without updating the privacy policy.
