// Post-build: writes a real HTML file per route (dist/servers/index.html, …)
// with that page's title, description, canonical URL and social tags, plus a
// plain-text version of the page inside #root for crawlers and link previews
// that don't run JavaScript (React replaces it on load). Also writes
// sitemap.xml and robots.txt.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PAGES, FAQ, SITE, OG_IMAGE, homeJsonLd, faqJsonLd } from '../src/seo.js';
import { DISCORD, DISCORD_PERKS } from '../src/community.js';
import { ABOUT, DEV, LOCALMINER, FRIEND, TEAM_ROLES, TEAM_HOW, TEAM_INTRO } from '../src/about.js';
import { FEATURES, RIVALS, TABLE, STEPS } from '../src/content.js';
import { GUIDES, GUIDES_INDEX, GUIDES_UPDATED, guidePath, guideJsonLd } from '../src/guides.js';
import { BLOG, blogPath, blogJsonLd } from '../src/blog.js';
import { BLOG_INDEX } from '../src/blog-meta.js';
import { SUPPORT } from '../src/support.js';
import { RELEASES, fmtDate, fmtMB, WIN_SMARTSCREEN, WIN_SMART_APP_CONTROL, WIN_VERIFY_HOW } from '../src/release.js';
import { COMPARE } from '../src/content.js';
import { TERMINAL_INSTALL, TERMINAL_STEPS, TERMINAL_KEYS, TERMINAL_NOTES } from '../src/terminal.js';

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

const NAV = [['Home', '/'], ['The new VoxelPort (move in one minute)', '/new-app'], ['Features', '/features'], ['Compare', '/compare'], ['FAQ', '/faq'], ['Download', '/download'], ['Terminal app (Linux and Windows, beta)', '/terminal'], ['Guides', '/guides'], ['Blog', '/blog'], ['Server list', '/servers'], ['Relay status', '/status'], ['Support', '/support'], ['Discord community', '/community'], ['About the developer', '/about'], ['Join the team', '/team'], ['Join the Discord', DISCORD], ['Legal & privacy', '/legal'], ['Windows installer (direct, the new app 2.0)', 'https://github.com/VOXELPORT/VoxelPort-App/releases/latest/download/VoxelPort-Setup.exe'], ['Instagram', 'https://www.instagram.com/voxelport.in/']];

const cell = (c) => c.t;
/** The text of the sections that live on a page of their own, for crawlers that do not run JavaScript. */
const EXTRA = {
  home: () => [
    '<h2>How it works</h2><ol>' + STEPS.map((x) => `<li><b>${esc(x.title)}</b>: ${esc(x.desc)}</li>`).join('') + '</ol>',
    '<p><a href="/features">All features</a> · <a href="/faq">FAQ</a> · <a href="/compare">Compare</a> · <a href="/download">Download</a></p>',
    `<p>Questions? <a href="${DISCORD}">Join the VoxelPort Discord</a>.</p>`,
  ],
  status: () => [
    '<h2>Relays</h2><p>VoxelPort has relays in India (play.voxelport.in), Europe (play-eu.voxelport.in) and Los Angeles (play-la.voxelport.in). The numbers on this page (servers online, players, ping) are measured live in your browser and are not part of this static text. For uptime percentages and history see <a href="/uptime">the uptime report</a>.</p>',
  ],
  features: () => ['<h2>Features</h2>' + FEATURES.map((f) => `<h3>${esc(f.title)}</h3><p>${esc(f.desc)}</p>`).join('')],
  compare: () => [
    `<h2>How we compared</h2><p>Last verified ${fmtDate(COMPARE.verifiedOn)}. ${COMPARE.definitions.map(([t, d]) => esc(t + ': ' + d)).join(' ')}</p><ul>${COMPARE.sources.map(([n, u, d]) => `<li><a href="${u}">${esc(n)}</a>: ${esc(d)}</li>`).join('')}</ul>`,
    RIVALS.map((r) => `<h2>${esc(r.name)}</h2><p>${esc(r.note)}</p>`).join(''),
    '<table><thead><tr><th>Feature</th><th>VoxelPort</th><th>playit.gg</th><th>ngrok</th><th>Port forwarding</th></tr></thead><tbody>' +
      TABLE.map(([feat, ...cells]) => `<tr><td>${esc(feat)}</td>${cells.map((c) => `<td>${esc(cell(c))}</td>`).join('')}</tr>`).join('') + '</tbody></table>',
  ],
  faq: () => FAQ.map((f) => `<h2>${esc(f.q)}</h2><p>${esc(f.a)}</p>`),
  terminal: () => [
    '<h2>Install</h2>' + TERMINAL_INSTALL.map((i) => `<h3>${esc(i.title)}</h3><pre><code>${esc(i.command)}</code></pre>`).join('') + '<p>Then type <code>vp</code>.</p>',
    '<h2>How to use it</h2><ol>' + TERMINAL_STEPS.map(([t, b]) => `<li><b>${esc(t)}</b>: ${esc(b)}</li>`).join('') + '</ol>',
    '<h2>Keys</h2><ul>' + TERMINAL_KEYS.map(([k, d]) => `<li><code>${esc(k)}</code>: ${esc(d)}</li>`).join('') + '</ul>',
    TERMINAL_NOTES.map((n) => `<h2>${esc(n.title)}</h2><p>${esc(n.body)}</p>`).join(''),
  ],
  download: () => [
    `<h2>Release information (checked ${fmtDate(RELEASES.verifiedOn)})</h2><ul><li>Windows app: stable ${RELEASES.windows.version}, released ${fmtDate(RELEASES.windows.releasedOn)}, ${esc(RELEASES.windows.installer)} (${fmtMB(RELEASES.windows.sizeBytes)}), SHA-256 ${RELEASES.windows.sha256}. ${RELEASES.windows.requirements[0]}.</li><li>The VoxelPort Android app and Fabric mod are discontinued. If you already have them they keep working, but they get no more updates or fixes. VoxelPort carries on as the Windows app and as a terminal app for Linux and Windows.</li><li>No beta of the window app is current. Not available for macOS. On Linux there is the <a href="/terminal">terminal app (beta)</a>.</li></ul>`,
    '<h2>Before you run the installer</h2><p>' + esc(WIN_SMARTSCREEN) + '</p><p>' + esc(WIN_SMART_APP_CONTROL) + '</p><p>' + esc(WIN_VERIFY_HOW) + '</p>',
    '<ul>' + [
      ['Windows installer (direct, the new app 2.0)', 'https://github.com/VOXELPORT/VoxelPort-App/releases/latest/download/VoxelPort-Setup.exe'],
    ].map(([l, h]) => `<li><a href="${h}">${esc(l)}</a></li>`).join('') + '</ul>',
  ],
  about: () => [
    ABOUT.map((s) => `<h2>${esc(s.title)}</h2>` + s.paras.map((p) => `<p>${esc(p)}</p>`).join('') +
      (s.stack ? '<ul>' + s.stack.map(([k, v]) => `<li><b>${esc(k)}:</b> ${esc(v)}</li>`).join('') + '</ul>' : '') +
      (s.credits ? '<ul>' + s.credits.map(([k, v]) => `<li><b>${esc(k)}:</b> ${esc(v)}</li>`).join('') + '</ul>' : '')).join(''),
    `<p>Developer: <a href="${DEV.github}">${esc(DEV.name)} on GitHub</a> · <a href="${DEV.linkedin}">LinkedIn</a>. Comes from <a href="${LOCALMINER.github}">Local Miner</a> (<a href="${LOCALMINER.site}">website</a>, developer <a href="${LOCALMINER.devGithub}">${esc(LOCALMINER.dev)}</a>). Server managed by <a href="${FRIEND.site}">${esc(FRIEND.name)}</a> (<a href="${FRIEND.github}">GitHub</a>).</p>`,
  ],
  team: () => [
    `<p>${esc(TEAM_INTRO)}</p>`,
    '<h2>Who we need</h2>' + TEAM_ROLES.map((r) => `<h3>${esc(r.title)}</h3><p>${esc(r.body)} You need: ${esc(r.asks)}</p>`).join(''),
    '<h2>How to apply</h2>' + TEAM_HOW.map((s) => `<h3>${esc(s.title)}</h3><p>${esc(s.body)}</p>`).join(''),
    `<p><a href="${DISCORD}">Join the VoxelPort Discord</a> · <a href="mailto:${DEV.email}">${DEV.email}</a></p>`,
  ],
  newapp: () => [
    '<h2>Move in one minute</h2><ol><li>Update your current VoxelPort to 1.18.0 or newer (Restart &amp; Update).</li><li>Press <b>Update to the new VoxelPort</b> on the banner. It installs the new app, brings over your servers, backups, VoxelPort ID, address and settings, then removes the old app.</li><li>Sign in with Discord once in the new app.</li></ol>',
    '<h2>Other ways</h2><p>No button? Download the new app and it offers to bring your data over. Microsoft Store users: the Store cannot install another app, so download it, bring your data over and remove the Store version. ' + esc(WIN_SMARTSCREEN) + ' ' + esc(WIN_SMART_APP_CONTROL) + '</p>',
    `<p><a href="https://github.com/VOXELPORT/VoxelPort-App/releases/latest/download/VoxelPort-Setup.exe">Download the new app</a> · <a href="${DISCORD}">Ask on Discord</a></p>`,
  ],
  community: () => [
    '<h2>What is inside</h2>' + DISCORD_PERKS.map((f) => `<h3>${esc(f.title)}</h3><p>${esc(f.desc)}</p>`).join(''),
    `<p><a href="${DISCORD}">Join the VoxelPort Discord</a></p>`,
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

// Pages that are the same guide in another language (hreflang). English is the default.
const TRANSLATIONS = {
  'how-to-make-a-minecraft-server': { 'hi-Latn': 'minecraft-server-kaise-banaye' },
  'minecraft-server-without-port-forwarding': { de: 'minecraft-server-ohne-portfreigabe-kostenlos' },
};
function hreflangTags(slug) {
  const en = Object.keys(TRANSLATIONS).find((e) => e === slug || Object.values(TRANSLATIONS[e]).includes(slug));
  if (!en) return '';
  const group = [['en', en], ...Object.entries(TRANSLATIONS[en])];
  const tag = (l, s) => `<link rel="alternate" hreflang="${l}" href="${SITE}/guides/${s}" />`;
  return [...group.map(([l, s]) => tag(l, s)), tag('x-default', en)].join('\n    ');
}

const breadcrumb = (name, p) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'VoxelPort', item: `${SITE}/` },
    { '@type': 'ListItem', position: 2, name, item: SITE + p },
  ],
});
const downloadJsonLd = () => ({
  '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'VoxelPort', url: `${SITE}/download`, image: OG_IMAGE,
  applicationCategory: 'UtilitiesApplication', operatingSystem: 'Windows 10, Windows 11, Linux',
  downloadUrl: ['https://github.com/VOXELPORT/VoxelPort-App/releases/latest'],
  isAccessibleForFree: true, license: 'https://opensource.org/licenses/MIT',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
});

function render(key) {
  const page = PAGES[key];
  const ld = key === 'home' ? homeJsonLd() : [
    ...(key === 'faq' ? faqJsonLd() : []),
    ...(key === 'download' ? [downloadJsonLd()] : []),
    breadcrumb(page.heading, page.path),
  ];
  return renderPage(page, ld, fallback(key, page));
}

function renderPage(page, jsonLd, body) {
  const url = SITE + page.path;
  let html = template;
  if (page.lang) html = replaceOnce(html, /<html lang="en">/, `<html lang="${page.lang}">`);
  html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${esc(page.title)}</title>`);
  html = replaceOnce(html, /<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(page.description)}" />`);
  html = replaceOnce(html, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`);
  html = replaceOnce(html, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`);
  html = replaceOnce(html, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${esc(page.title)}" />`);
  html = replaceOnce(html, /<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${esc(page.description)}" />`);
  html = replaceOnce(html, /<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${esc(page.title)}" />`);
  html = replaceOnce(html, /<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${esc(page.description)}" />`);
  const alt = page.path.startsWith('/guides/') ? hreflangTags(page.path.slice(8)) : '';
  if (alt) html = replaceOnce(html, /<\/head>/, `    ${alt}\n  </head>`);
  if (jsonLd) {
    const ld = jsonLd.map((o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`).join('\n    ');
    html = replaceOnce(html, /<\/head>/, `    ${ld}\n  </head>`);
  }
  html = replaceOnce(html, /<div id="root"><\/div>/, `<div id="root">${body}</div>`);
  return html;
}

const navHtml = () => `<nav>${NAV.map(([l, h]) => `<a href="${h}">${esc(l)}</a>`).join(' · ')}</nav>`;

function guideBody(g) {
  const faq = g.faq?.length ? '<h2>Questions</h2>' + g.faq.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('') : '';
  return `<main class="prerender"><p><a href="/">Home</a> / <a href="/guides">Guides</a> / ${esc(g.short)}</p><h1>${esc(g.title)}</h1><p>${esc(g.description)}</p>${g.html}${faq}<h2>More guides</h2><ul>${GUIDES.filter((x) => x !== g).map((x) => `<li><a href="${guidePath(x)}">${esc(x.title)}</a></li>`).join('')}</ul>${navHtml()}</main>`;
}

function guidesIndexBody() {
  return `<main class="prerender"><h1>Minecraft server guides</h1><p>${esc(GUIDES_INDEX.description)}</p><ul>${GUIDES.map((g) => `<li><a href="${guidePath(g)}">${esc(g.title)}</a> — ${esc(g.blurb)}</li>`).join('')}</ul>${navHtml()}</main>`;
}

function postBody(p) {
  return `<main class="prerender"><p><a href="/">Home</a> / <a href="/blog">Blog</a> / ${esc(p.short)}</p><h1>${esc(p.title)}</h1><p>${esc(p.date)}</p><p>${esc(p.description)}</p>${p.html}<h2>More posts</h2><ul>${BLOG.filter((x) => x !== p).map((x) => `<li><a href="${blogPath(x)}">${esc(x.title)}</a></li>`).join('')}</ul>${navHtml()}</main>`;
}

function blogIndexBody() {
  const sorted = [...BLOG].sort((a, b) => b.date.localeCompare(a.date));
  return `<main class="prerender"><h1>VoxelPort blog</h1><p>${esc(BLOG_INDEX.description)}</p><ul>${sorted.map((p) => `<li><a href="${blogPath(p)}">${esc(p.title)}</a> (${esc(p.date)}) — ${esc(p.blurb)}</li>`).join('')}</ul>${navHtml()}</main>`;
}

function write(p, html) {
  if (!INDEXABLE) html = replaceOnce(html, ROBOTS_META, '<meta name="robots" content="noindex, nofollow" />');
  const out = p === '/' ? path.join(dist, 'index.html') : path.join(dist, ...p.slice(1).split('/'), 'index.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
}

for (const key of Object.keys(PAGES)) write(PAGES[key].path, render(key));
const indexLd = [{
  '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Minecraft server guides', url: SITE + GUIDES_INDEX.path,
  hasPart: GUIDES.map((g) => ({ '@type': 'Article', headline: g.title, url: SITE + guidePath(g) })),
}];
write(GUIDES_INDEX.path, renderPage(GUIDES_INDEX, indexLd, guidesIndexBody()));
for (const g of GUIDES) {
  write(guidePath(g), renderPage({ path: guidePath(g), title: g.title, description: g.description, lang: g.lang },guideJsonLd(g, SITE), guideBody(g)));
}

const blogIndexLd = [{
  '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'VoxelPort blog', url: SITE + BLOG_INDEX.path,
  hasPart: BLOG.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: SITE + blogPath(p), datePublished: p.date })),
}];
write(BLOG_INDEX.path, renderPage(BLOG_INDEX, blogIndexLd, blogIndexBody()));
for (const p of BLOG) {
  write(blogPath(p), renderPage({ path: blogPath(p), title: p.title, description: p.description }, blogJsonLd(p, SITE), postBody(p)));
}

const today = new Date().toISOString().slice(0, 10);
const priority = { home: '1.0', newapp: '0.9', features: '0.8', download: '0.8', servers: '0.8', faq: '0.7', compare: '0.7', community: '0.6', about: '0.6', team: '0.5', support: '0.5', status: '0.5', uptime: '0.5', legal: '0.3' };
const freq = { home: 'weekly', newapp: 'weekly', features: 'monthly', download: 'weekly', servers: 'hourly', faq: 'monthly', compare: 'monthly', community: 'monthly', about: 'monthly', team: 'monthly', support: 'monthly', status: 'daily', uptime: 'daily', legal: 'monthly' };
fs.writeFileSync(path.join(dist, 'sitemap.xml'), [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...Object.entries(PAGES).map(([k, p]) => `  <url><loc>${SITE}${p.path}</loc><lastmod>${today}</lastmod><changefreq>${freq[k] || 'monthly'}</changefreq><priority>${priority[k] || '0.5'}</priority></url>`),
  `  <url><loc>${SITE}${GUIDES_INDEX.path}</loc><lastmod>${GUIDES_UPDATED}</lastmod><changefreq>weekly</changefreq><priority>0.7</priority></url>`,
  ...GUIDES.map((g) => `  <url><loc>${SITE}${guidePath(g)}</loc><lastmod>${GUIDES_UPDATED}</lastmod><changefreq>monthly</changefreq><priority>0.7</priority></url>`),
  `  <url><loc>${SITE}${BLOG_INDEX.path}</loc><lastmod>${today}</lastmod><changefreq>daily</changefreq><priority>0.7</priority></url>`,
  ...BLOG.map((p) => `  <url><loc>${SITE}${blogPath(p)}</loc><lastmod>${p.date}</lastmod><changefreq>monthly</changefreq><priority>0.6</priority></url>`),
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
  '- Download: the Windows installer, the new app (https://github.com/VOXELPORT/VoxelPort-App/releases/latest/download/VoxelPort-Setup.exe). Terminal app for Linux and Windows: https://voxelport.in/terminal. Tunnel-only agent for Windows and Linux, managed on web.voxelport.in: https://cli.voxelport.in/agent/ (Minecraft free; other games over TCP or UDP for supporters). The Android app and the Fabric mod are discontinued.',
  '',
  '## Guides',
  '',
  ...GUIDES.map((g) => `- [${g.title}](${SITE}${guidePath(g)}): ${g.description}`),
  '',
  '## Blog',
  '',
  ...[...BLOG].sort((a, b) => b.date.localeCompare(a.date)).map((p) => `- [${p.title}](${SITE}${blogPath(p)}) (${p.date}): ${p.description}`),
  '',
  '## FAQ',
  '',
  ...FAQ.flatMap(({ q, a }) => [`### ${q}`, '', a, '']),
  '## Other pages',
  '',
  `- [Features](${SITE}/features): everything the app does, and direct routing.`,
  `- [Compare](${SITE}/compare): VoxelPort next to playit.gg, ngrok and port forwarding.`,
  `- [FAQ](${SITE}/faq)`,
  `- [Download](${SITE}/download): Windows installer.`,
  `- [Support](${SITE}/support): tip jar and supporter perks.`,
  `- [Community](${SITE}/community): the VoxelPort Discord (${DISCORD}), for help, showing servers and release news.`,
  `- [About](${SITE}/about): who made VoxelPort (a student developer in India), how it started and is built, the Local Miner project and developer it comes from, and Akshat Mehta, who manages the server.`,
  `- [Join the team](${SITE}/team): volunteer roles: Discord moderators, developers, testers, translators and guide writers.`,
  `- [Public server list](${SITE}/servers): Minecraft servers that their owners run with VoxelPort and that are online now.`,
  `- [Relay status](${SITE}/status): live status and ping of the relays.`,
  `- [Uptime report](${SITE}/uptime): uptime percentages and history for every relay and service.`,
  `- [License, privacy and terms](${SITE}/legal)`,
  '- [Source code](https://github.com/VOXELPORT)',
  '',
].join('\n'));

console.log(`prerendered ${Object.keys(PAGES).length} pages + ${GUIDES.length + 1} guide pages + ${BLOG.length + 1} blog pages, sitemap.xml, robots.txt, llms.txt, support.json`);
