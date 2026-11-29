// Post-build: writes a real HTML file for the home and legal pages, with title, description, canonical URL and social
// tags, plus a plain-text version of the page inside #root for crawlers and link previews
// that don't run JavaScript (React replaces it on load). Also writes
// sitemap.xml and robots.txt.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PAGES, FAQ, SITE, OG_IMAGE, homeJsonLd, faqJsonLd } from '../src/seo.js';
import { DISCORD, DISCORD_PERKS } from '../src/community.js';
import { DEV, LOCALMINER, FRIEND, TEAM_INTRO } from '../src/about.js';
import { FEATURES, TABLE, STEPS, NEWAPP_STEPS, NEWAPP_OTHER } from '../src/content.js';
import { SUPPORT } from '../src/support.js';
import { RELEASES, fmtDate, fmtMB, WIN_SMARTSCREEN, WIN_SMART_APP_CONTROL, WIN_VERIFY_HOW } from '../src/release.js';
import { TERMINAL_INSTALL } from '../src/terminal.js';

const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

// Only the production deployment may be indexed. Vercel sets VERCEL_ENV to 'production', 'preview' or 'development'; a build
// outside Vercel (VERCEL_ENV unset) counts as production, so a local build can be checked as it will really ship.
// Preview URLs (*.vercel.app) therefore get noindex pages and a robots.txt that blocks everything. Canonical URLs always
// point at https://voxelport.in either way, so a leaked preview link never competes with the real page.
const INDEXABLE = !process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production';
const ROBOTS_META = /<meta name="robots" content="[^"]*" \/>/;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function replaceOnce(html, re, value) {
  if (!re.test(html)) throw new Error(`prerender: pattern not found: ${re}`);
  return html.replace(re, () => value);
}

const NAV = [['Home', '/'], ['Download', '/#download'], ['Compare', '/#compare'], ['FAQ', '/#faq'], ['Support', '/#support'], ['Legal', '/legal'], ['Discord', DISCORD]];

/** The text of the page's sections, for crawlers that do not run JavaScript. */
const items = (list) => list.map(([a, b]) => `<li><b>${esc(a)}</b>: ${esc(b)}</li>`).join('');
const EXTRA = {
  home: () => [
    '<h2>How it works</h2><ol>' + items(STEPS.map((x) => [x.title, x.desc])) + '</ol>',
    '<h2>VoxelPort agent</h2><p>Give a server you already run a public address and manage its tunnels on web.voxelport.in: <a href="https://cli.voxelport.in/agent/">install the agent</a>. Minecraft is free; supporters can forward other games over TCP or UDP.</p>',
    '<h2>Features</h2>' + FEATURES.map((f) => `<h3>${esc(f.title)}</h3><p>${esc(f.desc)}</p>`).join(''),
    `<h2>Download</h2><p>Windows app: stable ${RELEASES.windows.version}, released ${fmtDate(RELEASES.windows.releasedOn)}, ${fmtMB(RELEASES.windows.sizeBytes)}. <a href="https://github.com/VOXELPORT/VoxelPort-App/releases/latest/download/VoxelPort-Setup.exe">Download for Windows</a>. SHA-256 ${RELEASES.windows.sha256}. No beta of the window app is current.</p>`,
    `<p>${esc(WIN_SMARTSCREEN)}</p><p>${esc(WIN_SMART_APP_CONTROL)}</p><p>${esc(WIN_VERIFY_HOW)}</p>`,
    '<h3>Terminal app</h3>' + TERMINAL_INSTALL.map((i) => `<p>${esc(i.title)}: <code>${esc(i.command)}</code></p>`).join(''),
    '<h3>Moving from VoxelPort 1.x</h3><ul>' + items([...NEWAPP_STEPS, ...NEWAPP_OTHER].map((n) => [n.title, n.body])) + '</ul>',
    '<h2>How it compares</h2><table><thead><tr><th>Feature</th><th>VoxelPort</th><th>playit.gg</th><th>ngrok</th><th>Port forwarding</th></tr></thead><tbody>' +
      TABLE.map(([feat, ...cells]) => `<tr><td>${esc(feat)}</td>${cells.map((c) => `<td>${esc(c.t)}</td>`).join('')}</tr>`).join('') + '</tbody></table>',
    '<h2>FAQ</h2>' + FAQ.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join(''),
    `<h2>Community and team</h2>` + DISCORD_PERKS.map((f) => `<h3>${esc(f.title)}</h3><p>${esc(f.desc)}</p>`).join('') +
      `<p>Made by <a href="${DEV.github}">${esc(DEV.name)}</a> with ${esc(FRIEND.name)}; grew out of <a href="${LOCALMINER.github}">Local Miner</a>. ${esc(TEAM_INTRO)} <a href="${DISCORD}">Join the Discord</a>.</p>`,
  ],
};

function fallback(key, page) {
  const parts = [`<main class="prerender">`, `<h1>${esc(page.heading)}</h1>`];
  for (const p of page.summary) parts.push(`<p>${esc(p)}</p>`);
  if (page.points) parts.push(`<ul>${page.points.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`);
  if (EXTRA[key]) parts.push(...EXTRA[key]());
  parts.push(`<nav>${NAV.map(([l, h]) => `<a href="${h}">${esc(l)}</a>`).join(' · ')}</nav>`, '</main>');
  return parts.join('');
}

const breadcrumb = (name, p) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'VoxelPort', item: `${SITE}/` },
    { '@type': 'ListItem', position: 2, name, item: SITE + p },
  ],
});
function render(key) {
  const page = PAGES[key];
  const ld = key === 'home' ? [...homeJsonLd(), ...faqJsonLd()] : [breadcrumb(page.heading, page.path)];
  return renderPage(page, ld, fallback(key, page));
}

function renderPage(page, jsonLd, body) {
  const url = SITE + page.path;
  let html = template;
  html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${esc(page.title)}</title>`);
  html = replaceOnce(html, /<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(page.description)}" />`);
  html = replaceOnce(html, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`);
  html = replaceOnce(html, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`);
  html = replaceOnce(html, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${esc(page.title)}" />`);
  html = replaceOnce(html, /<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${esc(page.description)}" />`);
  html = replaceOnce(html, /<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${esc(page.title)}" />`);
  html = replaceOnce(html, /<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${esc(page.description)}" />`);
  if (jsonLd) {
    const ld = jsonLd.map((o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`).join('\n    ');
    html = replaceOnce(html, /<\/head>/, `    ${ld}\n  </head>`);
  }
  html = replaceOnce(html, /<div id="root"><\/div>/, `<div id="root">${body}</div>`);
  return html;
}

const navHtml = () => `<nav>${NAV.map(([l, h]) => `<a href="${h}">${esc(l)}</a>`).join(' · ')}</nav>`;

function write(p, html) {
  if (!INDEXABLE) html = replaceOnce(html, ROBOTS_META, '<meta name="robots" content="noindex, nofollow" />');
  const out = p === '/' ? path.join(dist, 'index.html') : path.join(dist, ...p.slice(1).split('/'), 'index.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
}

for (const key of Object.keys(PAGES)) write(PAGES[key].path, render(key));
const today = new Date().toISOString().slice(0, 10);
const priority = { home: '1.0' };
const freq = { home: 'weekly' };
fs.writeFileSync(path.join(dist, 'sitemap.xml'), [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...Object.entries(PAGES).map(([k, p]) => `  <url><loc>${SITE}${p.path}</loc><lastmod>${today}</lastmod><changefreq>${freq[k] || 'monthly'}</changefreq><priority>${priority[k] || '0.5'}</priority></url>`),
  '</urlset>', '',
].join('\n'));
// support.json: what the desktop and Android apps read for the Support screen (supporter perks, hosting links).
fs.writeFileSync(path.join(dist, 'support.json'), JSON.stringify(SUPPORT, null, 2) + '\n');
fs.writeFileSync(path.join(dist, 'robots.txt'), INDEXABLE
  ? `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`
  : 'User-agent: *\nDisallow: /\n');

// 404.html: Vercel serves this file, with a real 404 status, for any address that is not a page or a file. It is the app
// shell (so the "page not found" screen with its links shows), but never indexable and with no canonical address.
{
  let html = template;
  html = replaceOnce(html, /<title>[^<]*<\/title>/, '<title>Page not found | VoxelPort</title>');
  html = replaceOnce(html, /<meta name="description" content="[^"]*" \/>/, '<meta name="description" content="This address does not lead anywhere on VoxelPort. Go back to the home page, the downloads or the guides." />');
  html = replaceOnce(html, ROBOTS_META, '<meta name="robots" content="noindex, nofollow" />');
  html = replaceOnce(html, /\s*<link rel="canonical" href="[^"]*" \/>/, '');
  html = replaceOnce(html, /\s*<meta property="og:url" content="[^"]*" \/>/, '');
  const body = '<main class="prerender"><h1>Page not found</h1><p>That address does not lead anywhere on VoxelPort.</p>' + navHtml() + '</main>';
  html = replaceOnce(html, /<div id="root"><\/div>/, `<div id="root">${body}</div>`);
  fs.writeFileSync(path.join(dist, '404.html'), html);
}

// llms.txt (llmstxt.org): a plain-Markdown summary for AI assistants and
// answer engines, built from the same data as the pages.
fs.writeFileSync(path.join(dist, 'llms.txt'), [
  '# VoxelPort',
  '',
  `> ${PAGES.home.description}`,
  '',
  'VoxelPort is a free, open-source (MIT) Minecraft server manager and proxy app for Windows and Linux. It is not a hosting service: the server runs on your own device, and the VoxelPort relay only provides connectivity (it carries traffic and provides no CPU, RAM or storage). The Windows app creates or imports a Minecraft: Java Edition server on your own PC and puts it online through a VoxelPort relay, so friends can join without port forwarding, even behind CGNAT (common on Jio, Airtel and mobile data). There is no account, no ads and no paid tier.',
  '',
  'Key facts:',
  '- Players join with plain Minecraft at a free address like play.voxelport.in:26137. Supporters can claim a custom address like yourname.voxelport.in (no port).',
  '- Players join at play.voxelport.in (India), play-eu.voxelport.in (Europe) or play-la.voxelport.in (Los Angeles); VoxelPort has a relay in each region.',
  '- Unlike hosting services (Aternos, Minehut, Falix), VoxelPort does not run your server: it runs on your own hardware, so there is no start queue or sleep timer and it can use as much RAM as your device can spare. Trade-off: your device must stay on while people play.',
  '- Java + Bedrock crossplay with one switch (Geyser + Floodgate). Vanilla, Paper, Fabric and modpacks. Installs the right Java automatically.',
  '- Download: the Windows installer, the new app (https://github.com/VOXELPORT/VoxelPort-App/releases/latest/download/VoxelPort-Setup.exe). Terminal app for Linux and Windows: https://voxelport.in/#terminal. Tunnel-only agent for Windows and Linux, managed on web.voxelport.in: https://cli.voxelport.in/agent/ (Minecraft free; other games over TCP or UDP for supporters). The Android app and the Fabric mod are discontinued.',
  '',
  '## FAQ',
  '',
  ...FAQ.flatMap(({ q, a }) => [`### ${q}`, '', a, '']),
  '## Pages',
  '',
  `- [Home](${SITE}/): download, how it works, comparison, FAQ, support and community.`,
  `- [License, privacy and terms](${SITE}/legal)`,
  '- [Source code](https://github.com/VOXELPORT)',
  '',
].join('\n'));

console.log(`prerendered ${Object.keys(PAGES).length} pages, sitemap.xml, robots.txt, llms.txt, support.json`);
