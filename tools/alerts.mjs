// Alerts for "🔔 Get updates" on go.sala.company, published to two public ntfy.sh topics (no sign-up for followers).
// Run by .github/workflows/alerts.yml; reads the cards in index.html, so there's nothing else to keep up to date.
//
//   node tools/alerts.mjs new [previous-index.html]   after a push: one alert per app that wasn't on the page before
//   node tools/alerts.mjs weekly                       Mondays: apps added or updated in the last 7 days; quiet weeks send nothing
//
// DRY_RUN=1 prints the alerts instead of sending them. TODAY=YYYY-MM-DD overrides the date (for testing).
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export const TOPICS = { new: 'sala-company-new-apps', weekly: 'sala-company-weekly' };
const SITE = 'https://go.sala.company/';
const DAY = 864e5;

const unescape = t => t.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#39;|&rsquo;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();

// Every card: { url, name, line, added, updated, note }
export function cards(html) {
  const out = [];
  for (const m of html.matchAll(/<li class="item"([^>]*)>([\s\S]*?)<\/li>\s*(?=<li class="item"|<\/ul>)/g)) {
    const attr = n => (m[1].match(new RegExp(`data-${n}="([^"]*)"`)) || [])[1] || '';
    const a = m[2].match(/<h3><a href="([^"]+)">([\s\S]*?)<\/a><\/h3>/);
    const p = m[2].match(/<div class="card-body">[\s\S]*?<p>([\s\S]*?)<\/p>/);
    if (!a) continue;
    out.push({ url: a[1], name: unescape(a[2]).split(' — ')[0], line: p ? unescape(p[1]) : '', added: attr('added'), updated: attr('updated'), note: unescape(attr('update-note')) });
  }
  return out;
}

const daysBetween = (a, b) => (Date.parse(b) - Date.parse(a)) / DAY;

// After a push: apps on the page now that weren't before, launched in the last 14 days (so re-adding an old card stays quiet)
export function newApps(now, before, today) {
  const had = new Set(before.map(c => c.url));
  return now.filter(c => !had.has(c.url) && c.added && daysBetween(c.added, today) <= 14 && daysBetween(c.added, today) >= -1)
    .map(c => ({ topic: TOPICS.new, title: `New on Sala Company: ${c.name}`, message: c.line || c.name, click: c.url, tags: ['sparkles'] }));
}

// Mondays: everything added or updated in the 7 days before today, or nothing at all
export function weekly(list, today) {
  const recent = d => d && daysBetween(d, today) > 0 && daysBetween(d, today) <= 7;
  const added = list.filter(c => recent(c.added));
  const updated = list.filter(c => recent(c.updated) && !recent(c.added));
  if (!added.length && !updated.length) return [];
  const lines = [
    ...added.map(c => `New: ${c.name} · ${c.line}`),
    ...updated.map(c => `Updated: ${c.name}${c.note ? ' · ' + c.note : ''}`),
  ];
  const n = added.length + updated.length;
  return [{ topic: TOPICS.weekly, title: `This week on Sala Company: ${n} ${added.length ? 'new and updated apps' : 'updated app' + (n > 1 ? 's' : '')}`, message: lines.join('\n').slice(0, 1500), click: SITE, tags: ['newspaper'] }];
}

async function send(alerts) {
  let failed = 0;
  for (const a of alerts) {
    if (process.env.DRY_RUN) { console.log('[dry run]', JSON.stringify(a)); continue; }
    try {
      const res = await fetch('https://ntfy.sh/', { method: 'POST', body: JSON.stringify(a), signal: AbortSignal.timeout(15000) });
      console.log(`${a.topic}: ${a.title} -> ${res.status}`);
      if (!res.ok) failed++;
    } catch (e) { console.log(`${a.topic}: ${e.message}`); failed++; }
  }
  return failed;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const [mode, prevFile] = process.argv.slice(2);
  const today = process.env.TODAY || new Date().toISOString().slice(0, 10);
  const here = cards(readFileSync(new URL('../index.html', import.meta.url), 'utf8'));
  if (!here.length) { console.error('alerts: no cards found in index.html'); process.exit(1); }
  let alerts;
  if (mode === 'new') {
    if (!prevFile || !existsSync(prevFile)) { console.log('alerts: no previous index.html to compare with, nothing sent'); process.exit(0); }
    alerts = newApps(here, cards(readFileSync(prevFile, 'utf8')), today);
  } else if (mode === 'weekly') {
    alerts = weekly(here, today);
  } else { console.error('usage: node tools/alerts.mjs new <previous index.html> | weekly'); process.exit(2); }
  console.log(`alerts (${mode}, ${today}): ${alerts.length} to send from ${here.length} cards`);
  process.exit((await send(alerts)) ? 1 : 0);
}
