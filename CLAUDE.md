# CLAUDE.md

This file guides Claude Code when working in this repository.

## Overview

The Sala Company start page, live at https://go.sala.company. It is the portal that links every `*.sala.company` project (news, heat, flattery, games, AI tools, radio, video, etc.) as cards grouped into sections. It is a single static `index.html` with inline CSS and vanilla JavaScript. There are no dependencies, no build step, no package.json and no tests.

## Commands

There are no build, test or lint scripts. To preview locally, serve the directory with any static server, for example:

```
python3 -m http.server 8000
```

## Architecture

- `index.html`: the whole page: meta/SEO tags, JSON-LD structured data, styles, markup and script.
  - Cards are `<li class="item" data-added="YYYY-MM-DD" data-tags="...">` inside per-section lists (Live, Games, AI, Watch & listen, Create). Newsletter, store and About sit in footer cards outside the grid.
  - `data-added` drives behavior automatically: the **New** badge (30 days after the date) and the **Just added** row (cards added or updated in the last 45 days). **Beta** badges are written by hand.
  - `data-updated="YYYY-MM-DD"` + `data-update-note="what changed"` mark a big update: an **Updated** badge for 21 days, a place in "New since your last visit", and a line in the weekly alert. Set both when an app gains something worth coming back for; don't use them for small fixes.
  - Personal state, only in the visitor's browser (`localStorage` key `sala-go`: `opens` per app URL, `pins`, `lastVisit`, `prevVisit`): the **Your apps** row (pins first, then recently opened, "Tried N of M", one "Next to try" suggestion), the hero's "Back to <app>" button, "New since your last visit" (vs "Just added" on a first visit), and Surprise me picking apps not tried yet. A visit starts after an hour away. **Forget** clears it; nothing is sent anywhere. No streaks or anything that punishes staying away.
  - Any link to an app counts as opening it (cards, carousel, shelves, live strip, Heat's market links), via one capturing click listener that maps links to cards by origin + path.
  - The carousel auto-advances one full cycle, then rests on the first slide. Search: `/` focuses it, Enter opens the only match, empty results offer Clear search, other apps and Get updates.
  - **Get updates** (🔔, `.follow-open` links and `#follow-dialog`): two ntfy.sh topics, `sala-company-new-apps` (launches only) and `sala-company-weekly` (Monday roundup). The links open ntfy directly without JavaScript.
  - Search matches card titles, text and `data-tags`; `?q=<term>` in the URL pre-applies a search (also declared as the `WebSite` SearchAction in JSON-LD).
  - Counts (the "N free apps" pill, search placeholder, filter counts) are computed from the cards at runtime, so don't hard-code them.
  - Live strip (`#pulse`, under the hero): the top headline from `https://news.sala.company/breaking.json` and prices from `https://heat.sala.company/pulse.json` (BTC, ETH, gold, Brent; under 1 KB, written by heat's `scripts/pulse.mjs` every 10 minutes). Refreshed every 2 minutes while the tab is visible. Its static text and links stay if either feed fails, so it works without JavaScript. The same headline fills the Sala News card.
  - **More** row (`#more`): older or simpler pieces in smaller horizontal cards. Each card there carries its own `data-cat` so the category filters and counts still include it; the script reads `item.dataset.cat || section's data-cat`.
  - Featured hero carousel: `.slide` links that work without JS; JS auto-advances every 6s for one full cycle, pausing on hover/focus/reduced motion.
  - Theme: follows the system; the theme button cycles Auto/Light/Dark and stores the choice in `localStorage` key `theme` (read early in `<head>` to avoid flashes).
- `img/<project>.jpg`: 640x400 card screenshots (`rates.jpg` is used only in structured data). Prefer a close-up of the app's best moment (gameplay, the picker, a result) over a whole-screen shot, which turns to unreadable text at card size: render at 2x and crop. `img/radio-icon.svg` and `img/video-icon.svg` are small inline title icons.
- `vid/<game>.mp4` + `vid/<game>.webm`: 4-second muted hover-to-play loops (640x400, no audio; H.264 MP4 first, VP9 WebM as a fallback for browsers without H.264; under ~200 KB each). A card opts in with `data-preview="vid/<game>.mp4"` on its `.shot-wrap`; the script adds the video on first hover or keyboard focus, only on devices with a real hover, and never with reduced motion or Save-Data, so phones never download them.
- `fonts/inter-latin.woff2`: self-hosted Inter (no Google Fonts calls).
- `favicon.svg`, `favicon-48.png`, `favicon.ico`, `apple-touch-icon.png`, `og-image.png` (1200x630 link preview).
- `robots.txt`, `sitemap.xml`.

## Adding or changing a project

The README's "Adding or changing a project" section is the checklist. In short:

1. Copy an existing `<li class="item">` into the right section; update link, title, one-line text, tags (max two visible), `data-tags`, screenshot and `data-added`.
2. Add `img/<project>.jpg` (640x400 JPEG).
3. Add the project to the JSON-LD `ItemList` in page order and update `numberOfItems`.
4. Update `dateModified` in the JSON-LD and `<lastmod>` in `sitemap.xml` to today.
5. Add a line to the README's "What's new" list (and the Projects table) if relevant.

## Deployment

- GitHub Pages serves the `main` branch directly (no build workflow). Pushing to `main` deploys live (about a minute).
- `.github/workflows/alerts.yml` runs `tools/alerts.mjs` (Node, no dependencies): on a push that changes `index.html` it posts one alert to `sala-company-new-apps` for each card that wasn't there before (launched within 14 days); Mondays 06:17 UTC it posts a roundup of cards added or updated in the last 7 days to `sala-company-weekly`, and nothing in a quiet week. Manual runs default to a dry run. Test locally with `DRY_RUN=1 node tools/alerts.mjs weekly` or `... new <old index.html>`. ntfy topics are public: anyone who knows the name could post to them.
- Custom domain `go.sala.company` via `CNAME`. There is no `.nojekyll` file.

## Conventions and gotchas

- Keep it a single file with no dependencies and no build step.
- The GoatCounter snippet at the end of `<body>` (endpoint `https://salacompany.goatcounter.com/count`, skipped on localhost, paths prefixed with `location.host` so all `*.sala.company` sites share one dashboard) must stay intact.
- Cards must stay crawlable and visible without JavaScript (carousel slides, card text, About/FAQ).
- One card size for everything: 16:10 screenshot, title, one line of text. The title link covers the whole card; extra links (e.g. Heat's market links) sit above it.
- Page is English (`lang="en"`), with light and dark themes; check both and narrow phone widths when changing styles.
