# Averis Website

Technology. Intelligence. Business Transformation.

Single-page React + Vite site built from the content plan in `Idea-docs/`.
Everything scrolls on one page — About, Services, Industries, Insights and Contact —
with a sticky, scroll-spy navigation bar.

## Run

```bash
npm install
npm run dev      # http://127.0.0.1:5173
```

## Deploy on Vercel

The repo is ready for Vercel — settings live in `vercel.json` (Vite framework, `npm ci`,
`npm run build`, output `dist`, immutable caching for `/assets/*` and security headers).
No environment variables are needed. The site is a single page using hash anchors, so no
SPA rewrite is required.

**Dashboard (recommended)**

1. Go to [vercel.com/new](https://vercel.com/new) → **Import Git Repository** →
   `Pranav-Kumar-Singh-038/averis` (authorise the Vercel GitHub app for the repo if prompted).
2. Project settings are auto-detected from `vercel.json` — leave them as is.
3. Click **Deploy**. Every push to `main` redeploys production; PRs/branches get preview URLs.

**CLI alternative**

```bash
npx vercel login
npx vercel --prod
```

Note: `demo/` (videos/screenshots) and `Idea-docs/` are gitignored, so they are not pushed
and not part of the deployment. Run `npm run demo` locally to regenerate the demo assets.

## Test (Playwright)

```bash
npx playwright install chromium   # first time only
npm test                          # builds + previews on :4173; desktop Chrome + Pixel 5 mobile
```

26 tests cover hero, anchor scrolling + active nav highlighting, all content sections,
Lucide (react-icons) service icons with no emojis, insights accordion, contact details
(no form), footer links, console errors, horizontal overflow and screenshots.
Screenshots are written to `test-results/` (gitignored).

## Demo assets

```bash
npm run demo
```

Builds the site, serves the production build on `:4173`, and regenerates everything in `demo/`
(requires `ffmpeg` for the MP4 transcode):

```
demo/
  averis-demo.mp4                 ~54s scripted tour (H.264, 1440x900, 25fps)
  averis-demo.webm                original Playwright recording
  screenshots/
    desktop/  01-home-hero · 02-what-we-do · 03-about · 04-services · 05-industries
              06-insights · 06b-insights-expanded · 07-contact · 08-footer · 09-full-page
    mobile/   01-home-hero · 02-menu-open · 03-full-page
```

Desktop screenshots are 1440x900 @2x (section captures hide the fixed header so nothing is
covered; the hero and full-page shots keep it). The video is a smooth scripted scroll through
every section, opens the first insight article, hovers CTAs and returns to the top, with a
rendered cursor + click ripple overlay.

## Structure

```
src/
  App.jsx                 page composition
  data/content.js         all copy, services, industries, insights, contact details
  components/
    Header.jsx            sticky nav, mobile menu, scroll spy
    Hero.jsx              headline + animated SVG orbital visual
    WhatWeDo.jsx          4 capability pillars
    About.jsx             company narrative, vision, 3 principles
    Services.jsx          5 service cards (bento grid)
    Industries.jsx        6 target-industry cards
    Insights.jsx          5 expandable articles
    Contact.jsx           contact details (email / phone / location) — no form
    Footer.jsx
  styles.css              design system + responsive layout
scripts/
  demo.mjs                screenshots + demo video generator (npm run demo)
demo/                     generated screenshots and videos
```

## Before launch

Contact details in `src/data/content.js` are placeholders
(`hello@averis.example`, `+91 00000 00000`, `India`). Replace them with the real
email, phone and location, then remove the `.placeholder-note` paragraph in
`src/components/Contact.jsx`.
