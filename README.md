# Sala Company — Start Page

**Live: [go.sala.company](https://go.sala.company)**

The start page for all of Sala Company's browser projects: live world news, market heatmaps, games and AI tools. Everything is free and runs in the browser, with no install and, except for Scene to Story's AI, no sign-up. Almost all of it was vibe coded from the start: built by describing it to an AI and refining it together, rather than written line by line.

[![The go.sala.company start page](og-image.png)](https://go.sala.company)

## What's new — November 2026

Keep this list to the last month or so. On the page, the **Just added** row and the **New** badges come from each card's `data-added` date on their own, so there is nothing to update there by hand.

- **Comes back to what you use:** a **Your apps** row (pin any app with its ☆; recently opened apps follow, with "Tried N of 23" and one suggestion of what to try next), a "Back to <app>" button in the hero, **New since your last visit** with what changed (an **Updated** badge and note for apps like Sala Radio's new station finder), and Surprise me picking something you haven't tried. It's all kept in your browser, never sent anywhere, and **Forget** erases it. **🔔 Get updates** offers optional free alerts through ntfy, either when a new app launches or a weekly roundup that skips quiet weeks. Also: `/` jumps to search and Enter opens a single match, an empty search offers a way forward, and the carousel stops after one round.
- **Hover-to-play game previews:** hovering a game card (or tabbing to it) plays a 4-second muted loop of real gameplay over the screenshot: Last Marine Standing, Heli Attack, Sand Digger, Yeti, the Rubik's Cube, Breakout and Galactic Defender. Each loop downloads only on first hover (about 25–190 KB); phones, reduced motion and Save-Data get the still screenshot only.
- **Start page, livelier:** a *Live* strip under the hero shows the top breaking headline from Sala News and BTC, ETH, gold and Brent prices from Heat (its new `pulse.json`), refreshed every 2 minutes. Radio and video are now called Sala Radio and Sala Video, their screenshots and Galactic Defender's and Tetris's are close-ups of the real app, Tetris, How AI Works and AI Tools Collection moved to a smaller **More** row, the About text is shorter, the questions fold open, and phones see the carousel on the first screen.
- **radio.sala.company, updated:** a new Finder-style station picker. Collections → Countries → Genres → Stations, so you reach your favorite among thousands in a few taps, or search all of Radio Browser by name. Favorites became 18 presets, and presets or a whole list can be shared as a link. Now featured first in the carousel.
- **video.sala.company, updated:** the same kind of picker for about 12,000 channels from iptv-org and Free-TV, narrowed by language, country and genre. On iPhone, iPad and Mac Safari the AirPlay button sends a channel to an Apple TV; channels and playlists can also be shared as a link or copied for VLC. Featured second in the carousel (Artograph left it).
- **Flattery:** an app store of free clones of the apps you pay for (reverse-engineered, reimagined, white-room and vibe-coded copies), found on X and Hacker News every 8 hours and rated by the crowd: ❤️ Loved, ⭐ Proven on GitHub, 🔥 Hyped, 😐 Mixed, 🆕 New and ☠️ Don't touch. Each app shows what it clones, how it compares with the original, whether you can install it, and a weekly newsletter; anyone can suggest or object to a listing on X.
- **Sand Digger:** a desert take on the arcade digging classic. A Bedouin kid tunnels through realistic sand layers, slings pebbles at uromastyx lizards (three hits knock one out), dodges cobras that spit venom through the sand, and drops clay pots on them; a golden dallah bonus, the last enemy running for the exit, an original Hijaz-scale tune, and keyboard and touch controls.
- **Yeti:** an arcade climbing game: a penguin climbs icy ledges to rescue a chick from a snowball-throwing yeti. Four stages (sloped ice ledges with rolling snowballs, a frozen fish factory with conveyor belts, ski lifts with bouncing iceballs, and an ice-bolt peak you bring down by pulling 8 bolts), angry seals, a snow shovel power-up, shaded hi-res art, and keyboard, gamepad and touch controls.
- **Heli Attack:** a modern take on the 1981 arcade cave shooters. Six stages with hand-designed set pieces, a gunship boss, checkpoints, power-ups (spread shot, triple bombs, shield), chiptune music, and keyboard, gamepad and touch controls; installable as an app.
- **Last Marine Standing:** a classic 90s first-person shooter in the browser. The Chocolate Doom engine compiled to WebAssembly, playing Freedoom's 4 episodes and 36 levels with full sound and music, with saved games kept in your browser.
- **radio.sala.company:** free internet radio in a 10-band shortwave portable. Stations from Radio Browser, SomaFM and community M3U lists, search across all of them, an in-browser check of which stations are on air, the song or show that's playing, automatic reconnecting, and favorites and the songs you heard kept in your browser.
- **video.sala.company:** free live TV in a 70s wood-panel TV with an 80s cable guide. About 11,000 public channels from iptv-org or your own M3U playlist, signal bars that warn about slow or dead channels before you click, automatic backup sources, and favorites, ratings and recently watched kept in your browser.
- **Artograph:** a Spirograph in the browser. One-tap recipes, rings and wheels with real tooth counts, a pattern preview on every wheel, numbered pen holes, gel-pen colors, drag-to-crank drawing, rosettes, layers you can hide or recolor, gear clicks, PNG and SVG export and share links.
- **Scene to Story:** record, upload or pick a YouTube clip up to a minute long, and the AI (Claude) writes the moment as prose, a poem or a screenplay. The video stays on your device, and the AI is paid for through your own OpenRouter account.
- **Heat ETFs:** 112 of the most traded US stock ETFs, grouped into the US market, the 11 sectors, industries and themes, and countries.
- **Sala News** is out of beta: a new look, about 95 live sources, breaking-news alerts and videos from 29 news channels.
- **Heat Rates:** official government bond yield curves for 14 markets, with real yields and ten years of history.
- **Rizq:** traders and banking, a pickup truck home for your herd, smarter animals and a daily run.
- **New start page design:** projects grouped by what they are, a screenshot on every card, light and dark themes, and the most active projects first.

## Projects

In the order the page shows them, most active first.

### 🔴 Live data

| | Project | What it is | Code |
|---|---|---|---|
| <img src="img/news.jpg" width="160" alt=""> | **[Sala News — The World Now](https://news.sala.company)** | Live world headlines from about 95 news, OSINT and disaster sources, refreshed every few minutes, with breaking-news alerts, videos from 29 news channels and search links under every headline. | [the-world-now](https://github.com/jamalxcode/the-world-now) |
| <img src="img/heat.jpg" width="160" alt=""> | **[Heat — Market Heatmaps](https://heat.sala.company)** <br>[Forex](https://heat.sala.company/forex/) · [Metals](https://heat.sala.company/metals/) · [Energy](https://heat.sala.company/energy/) · [ETFs](https://heat.sala.company/etfs/) · [Rates](https://heat.sala.company/rates/) | The top 100 coins with RSI, trend, point & figure, momentum and suggested stop-losses on every tile, and a daily scorecard that checks the signals against what happened next. Also 48 currencies (ECB rates), precious metals, oil and gas, 112 US stock ETFs by sector, theme and country, and official bond yield curves for 14 markets. Refreshes every 10 minutes. *Beta, not financial advice.* | [heat](https://github.com/jamalxcode/heat) |
| <img src="img/flattery.jpg" width="160" alt=""> | **[Flattery — Clones, Rated](https://flattery.sala.company)** <br>[Free alternatives](https://flattery.sala.company/alternatives/) · [Stats](https://flattery.sala.company/stats/) | An app store of free clones, reverse-engineered and reimagined versions of popular apps, found on X and Hacker News and rated by how people reacted, with GitHub stars and downloads as proof. Each app shows what it clones, how it compares with the original and whether you can install it. Updated every 8 hours. *Beta.* | [flattery](https://github.com/jamalxcode/flattery) |

### 🟠 Games

| | Project | What it is | Code |
|---|---|---|---|
| <img src="img/last.jpg" width="160" alt=""> | **[Last Marine Standing](https://last.sala.company)** | A classic 90s first-person shooter: the Chocolate Doom engine compiled to WebAssembly, playing Freedoom's 4 episodes and 36 levels with full sound and music. Click to play, Space or Enter in the menus, and saved games stay in your browser. | [last](https://github.com/jamalxcode/last) |
| <img src="img/rizq.jpg" width="160" alt=""> | **[Rizq — A Kuwaiti Roguelike](https://rizq.sala.company)** | A Brogue-inspired roguelike set in modern Kuwait. Build a camel herd with dates, trade and bank at diwaniyas, survive the deep desert, reach 100,000 KD and make it home. One life, plus a daily run on the same map for everyone. | [rizq](https://github.com/jamalxcode/rizq) |
| <img src="img/heli.jpg" width="160" alt=""> | **[Heli Attack](https://heliattack.sala.company)** | A retro side-scrolling helicopter shooter: six stages with set pieces like missile batteries, laser gates and a meteor shower, fuel you refill by bombing tanks, mid-stage checkpoints, power-ups and a gunship boss guarding the data core. Synthesized chiptune music, keyboard, gamepad and touch controls with auto-fire. | [heli-attack](https://github.com/jamalxcode/heli-attack) |
| <img src="img/sand.jpg" width="160" alt=""> | **[Sand Digger](https://sand.sala.company)** | A desert digging arcade game inspired by Dig Dug: tunnel through four layers of sand as a Bedouin kid, sling pebbles at uromastyx lizards and Arabian cobras (whose venom flies through sand), and drop clay pots on them for big points. Golden dallah bonus, the last enemy runs for the exit, an original Hijaz-scale walking tune, and keyboard and touch controls. | [sand](https://github.com/jamalxcode/sand) |
| <img src="img/yeti.jpg" width="160" alt=""> | **[Yeti](https://yeti.sala.company)** | An arcade climbing game: a penguin climbs icy ledges past rolling snowballs and angry seals to rescue a chick from the yeti, then pulls the 8 bolts holding up the peak to bring the yeti down. Snow shovel power-up, bonus timer, shaded hi-res art, and keyboard, gamepad and touch controls. | [yeti](https://github.com/jamalxcode/yeti) |
| <img src="img/cube.jpg" width="160" alt=""> | **[3D Rubik's Cube](https://cube.sala.company)** | Scramble, turn and solve a 3D cube, with hints. React and Three.js. | [cube](https://github.com/jamalxcode/cube) |
| <img src="img/breakout.jpg" width="160" alt=""> | **[Vibe Coded Breakout](https://breakout.sala.company)** | Version 2.0: 76 levels across 4 worlds, boss fights, and power-ups like Multi-Ball, rockets, lasers and super bombs. The original 2025 version is still playable side by side. | [breakout-game-html](https://github.com/jamalxcode/breakout-game-html) |
| <img src="img/galactic.jpg" width="160" alt=""> | **[Galactic Defender](https://galacticdefender.sala.company)** | A Galaga-inspired space shooter with keyboard and touch controls. | [galactic_defender](https://github.com/jamalxcode/galactic_defender) |
| <img src="img/tetris.jpg" width="160" alt=""> | **[Vibe Coded Tetris](https://tetris.sala.company)** | The classic puzzle game, vibe coded from the start. | [tetris3](https://github.com/jamalxcode/tetris3) |

### 🟣 AI

| | Project | What it is | Code |
|---|---|---|---|
| <img src="img/story.jpg" width="160" alt=""> | **[Scene to Story](https://story.sala.company)** | Record, upload or pick a YouTube clip up to a minute long. The AI (Claude) reads the text on screen, listens to what people say and writes the moment as prose, a poem, a screenplay, noir, haiku or a fairy tale, in any language (Arabic included, laid out right to left), on a parchment scroll. The video stays on your device; visitors sign in with their own OpenRouter account to pay for the AI (about $0.17 a story). | [storywriter](https://github.com/jamalxcode/storywriter) |
| <img src="img/webai.jpg" width="160" alt=""> | **[WebAI — Private Browser AI Chat](https://webai.sala.company)** | Chat with open models (Llama, Phi, Mistral, Qwen, Gemma, TinyLlama) running on your own device through WebGPU. Nothing leaves the browser. Needs a WebGPU browser such as recent Chrome or Edge. | [webllm-onefile](https://github.com/jamalxcode/webllm-onefile) |
| <img src="img/harmony.jpg" width="160" alt=""> | **[Harmony](https://harmony.sala.company)** | A local AI co-producer for Suno: turns a rough song idea into titles, genre tags, lyric skeletons and exclude lists for Custom Mode. | — |
| <img src="img/understand.jpg" width="160" alt=""> | **[How AI Works](https://understand.sala.company)** | Plain-language explanations of AI, from rule-based systems to neural networks and large language models. Made in [Gamma](https://gamma.app/). | — |
| <img src="img/ai.jpg" width="160" alt=""> | **[AI Tools Collection](https://ai.sala.company)** | A curated directory of AI websites and tools, grouped by what they do and whether they're free. | [ai-sala-company](https://github.com/jamalxcode/ai-sala-company) |

### 🟢 Watch & listen

| | Project | What it is | Code |
|---|---|---|---|
| <img src="img/radio.jpg" width="160" alt=""> | <img src="img/radio-icon.svg" width="20" alt=""> **[Sala Radio](https://radio.sala.company)** | Free internet radio with a Finder-style station picker: Collections → Countries → Genres → Stations, so you reach your favorite among thousands in a few taps, or search all of Radio Browser (about 50,000 stations) by name. Starts with Radio Browser's most-voted stations; add IPRD, SomaFM, curated M3U collections or your own playlist. Stations are checked in the browser before you click, dropped streams reconnect on their own, and backup links take over when one fails. Shows the song or show that's playing (also on the phone lock screen), with a log of songs you heard. 18 presets, share links, a sleep timer and keyboard controls, all kept in your browser. | [radio](https://github.com/jamalxcode/radio) |
| <img src="img/video.jpg" width="160" alt=""> | <img src="img/video-icon.svg" width="20" alt=""> **[Sala Video](https://video.sala.company)** | Free live TV with a Finder-style channel picker: Collections → Languages → Countries → Genres → Channels, so you find a channel among about 12,000 (iptv-org plus Free-TV) in a few taps, or load your own M3U playlist. On iPhone, iPad and Mac Safari the AirPlay button sends the channel to an Apple TV, and any playlist or your presets can be shared as a link, or a channel copied for VLC. Channels are checked in the browser before you click (✓ working, ! slow, × unavailable), GEO and PART-TIME tags flag geo-blocked and part-time channels, and a broken stream switches to a backup source on its own. 18 presets, ratings, recently watched, a sleep timer and keyboard and TV-remote controls, all kept in your browser. | [video](https://github.com/jamalxcode/video) |
| <img src="img/music.jpg" width="160" alt=""> | **[iPod Classic Player](https://music.sala.company)** | A faithful iPod Classic in the browser for your own MP3s. | [retro-tunes-player](https://github.com/jamalxcode/retro-tunes-player) |

### 🩷 Create

| | Project | What it is | Code |
|---|---|---|---|
| <img src="img/artograph.jpg" width="160" alt=""> | **[Artograph](https://art.sala.company)** | A Spirograph in the browser. Start from one of six one-tap recipes, or pick a ring and a wheel (real tooth counts, each wheel previewing its pattern), put the pen in one of the wheel's numbered holes and let it roll, or drag around the paper to crank it by hand. Gel-pen colors, white or black paper, rosettes, layers you can hide, recolor or delete, undo and redo, keyboard shortcuts, optional gear clicks and real-toy wobble, PNG (optionally transparent) and SVG export, copy image, and share links that carry the whole drawing. On phones the paper stays on top with the controls in tabs. | [art](https://github.com/jamalxcode/art) |
| <img src="img/secret.jpg" width="160" alt=""> | **[Secret Emoji Messenger](https://secret.sala.company)** | Hide a secret message inside an emoji with invisible Unicode characters. | [hidetext](https://github.com/jamalxcode/hidetext) |

### Newsletter and store

These sit in the footer cards, not in the app grid.

| | Project | What it is | Code |
|---|---|---|---|
| <img src="img/substack.jpg" width="160" alt=""> | **[Early Wake Up Club](https://mutawa.substack.com)** | A newsletter on technology, business and AI. Recent: [The Trillion Dollar Club](https://mutawa.substack.com/p/the-trillion-dollar-club) (Jan 2026), [From Mining Bitcoin to Powering ChatGPT](https://mutawa.substack.com/p/from-mining-bitcoin-to-powering-chatgpt) (Dec 2025), [The Great AI Chip War](https://mutawa.substack.com/p/the-great-ai-chip-war-how-china-and) (Nov 2025). | — |
| <img src="img/store.jpg" width="160" alt=""> | **[Sala Company Store](https://www.sala.company)** | Ebooks: sci-fi thrillers such as *The Boy Who Defied the Machine*, AI guides, business and children's books. | — |

## How the page works

- **One file, no build step.** Everything is in `index.html`: plain HTML, CSS and JavaScript with no dependencies. GitHub Pages serves it at `go.sala.company` (see `CNAME`), and every push to `main` goes live in about a minute.
- **Top of the page:** a sticky bar (search, **Surprise me**, which opens a random app, and the theme button), then the hero: a headline and a **featured carousel** of 3–5 hand-picked slides. Each slide is a plain link with its own one-line pitch, so the first one shows without JavaScript; the rest advance every 6 seconds, pausing on hover, focus or reduced motion.
- **Just added:** a row of square thumbnails built from every card whose `data-added` date is in the last 45 days, newest first. It hides while searching or filtering.
- **Sections:** Live right now, Games, AI, Watch & listen and Create, each an `<h2>` with its own colour dot; every card title is an `<h3>`. The newsletter, store and About sit in cards below the grid.
- **Search and filters:** the search box matches card titles, text and each item's `data-tags`. The filter buttons (`aria-pressed`) show one section and show how many apps it has. Empty sections hide. Pressing Enter in the search box jumps to the results. A link like [`go.sala.company/?q=heat`](https://go.sala.company/?q=heat) opens with that search applied.
- **Cards:** one size for everything: a 16:10 screenshot, the title, **one line** of text and up to two small tags (`Phone`, `Your AI key`, `Needs WebGPU`…; phones show only the first). The title link covers the whole card, so a click anywhere opens the project. Extra links (Heat's markets) sit above it and stay clickable.
- **Badges:** **New** appears on its own for 30 days after a card's `data-added` date. **Beta** is written by hand while a project is a work in progress.
- **Live headline:** the Sala News card shows the top story from `news.sala.company/breaking.json` (which allows reading from other sites). If it can't load, the card keeps its plain line of text.
- **Counts:** the "22 free apps" pill, the search placeholder and the filter counts are worked out from the cards, so they stay right as apps are added.
- **Theme:** light and dark follow the system. The ◐ button cycles Auto → Light → Dark and remembers the choice in that browser.
- **Font:** Inter (`fonts/inter-latin.woff2`), hosted here so the page makes no calls to Google, as on heat and news.

## Adding or changing a project

1. **Card:** copy an `<li class="item">` in the right section of `index.html` and change the link, title, one line of text, tags, `data-tags`, screenshot and `data-added` (the launch date, `YYYY-MM-DD`). That one date gives it the New badge and a place in Just added.
2. **Screenshot:** save a 640×400 JPEG as `img/<project>.jpg`. Show a close-up of the app's best moment (gameplay, the picker, a result), not the whole screen, whose text is unreadable at card size: render at 2× and crop. Most of the older ones were taken with headless Edge at 1280×800, then cropped and scaled:
   ```
   msedge --headless=new --hide-scrollbars --window-size=1280,800 --virtual-time-budget=10000 --screenshot=shot.png https://example.sala.company
   ```
   **Preview loop (games, optional):** record about 10 seconds of real play (Playwright's `recordVideo` at 960×600 works; Yeti's CPU mode, Breakout's `?demo` and Last Marine Standing's attract-mode demos play themselves), cut a 4-second 16:10 window around the action and encode it without audio:
   ```
   ffmpeg -ss <start> -t 4 -i rec.webm -vf "crop=W:H:X:Y,scale=640:400:flags=lanczos,fps=30,format=yuv420p" -c:v libx264 -profile:v high -preset slow -crf 29 -an -movflags +faststart vid/<game>.mp4
   ffmpeg -i vid/<game>.mp4 -c:v libvpx-vp9 -b:v 0 -crf 36 -row-mt 1 -an vid/<game>.webm
   ```
   Then add `data-preview="vid/<game>.mp4"` to the card's `.shot-wrap`. Keep each file under ~200 KB (raise `-crf` for busy games).
3. **Structured data:** add the project to the `ItemList` in the JSON-LD at the top of `index.html`, in page order, and update `numberOfItems`.
4. **What's new:** add a line to this README. To put it in the carousel, swap one of the hero's `.slide` links for it.
   **Big update to an existing app:** add `data-updated="YYYY-MM-DD"` and `data-update-note="what changed"` to its card. It gets an Updated badge, shows in "New since your last visit", and goes into the Monday alert. A new card sends a "new app" alert by itself when it reaches `main` (`.github/workflows/alerts.yml`).
5. **Dates:** set `dateModified` in the JSON-LD and `lastmod` in `sitemap.xml` to today.
6. **Link preview (optional):** if the top of the page changed, retake `og-image.png` at 1200×630.

## Search engines and link previews

- **Title and description** written for search results, within Google's display limits.
- **Canonical URL** `https://go.sala.company/`, plus Google and Bing site-verification tags.
- **Link previews** (Open Graph and X): `og-image.png`, a 1200×630 screenshot of the page.
- **Icons:** the "S" mark in `favicon.svg`, with `favicon-48.png` and `favicon.ico` for browsers and search results, and `apple-touch-icon.png` (180×180, square; phones round the corners) for home screens.
- **Structured data** (JSON-LD): the `WebSite` with its search (`?q=`, which really works), the `WebPage` (with `dateModified`), the `Organization`, and an `ItemList` of every project in page order, each a free `WebApplication`, `VideoGame` or `WebSite` with its own description and screenshot.
- **Crawlable text:** the cards, the carousel slides and an About / FAQ section give search engines plain text about each project, and are all visible without JavaScript.
- **`robots.txt`** and **`sitemap.xml`**.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole page: markup, styles, script and structured data |
| `img/` | One screenshot per project (and `rates.jpg`, used only in the structured data) |
| `fonts/inter-latin.woff2` | The Inter typeface |
| `favicon.svg`, `favicon-48.png`, `favicon.ico`, `apple-touch-icon.png` | Icons |
| `og-image.png` | The link-preview image |
| `robots.txt`, `sitemap.xml` | For search engines |
| `CNAME` | The custom domain, `go.sala.company` |
