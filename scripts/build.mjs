// Builds the whole site into dist/ as plain HTML pages: npm run build
// Pages come from scripts/lib/pages.mjs, guides from content/guides (*.md, or *.html for the older ones), static files from public/.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { layout } from './lib/layout.mjs';
import { render, frontMatter, esc, text } from './lib/md.mjs';
import * as P from './lib/pages.mjs';
import { SITE, DISCORD, GITHUB_APP, AGENT_URL } from '../src/links.js';
import { RELEASES, fmtMB } from '../src/release.js';
import { SUPPORT } from '../src/support.js';
import { CLOSED_APPS } from '../src/agent.js';
import { CHANGELOG } from '../src/changelog.js';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const preview = !!process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production';
const TODAY = new Date().toISOString().slice(0, 10);

/** The date of the last commit that changed these paths (YYYY-MM-DD), so the sitemap only moves when content really changes. */
function gitDate(...paths) {
  try {
    const d = execFileSync('git', ['log', '-1', '--format=%cs', '--', ...paths], { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(d) ? d : TODAY;
  } catch {
    return TODAY;
  }
}

// ─── The wiki's sections, in reading order ──────────────────────────────────────────────────────────────────────────
export const CATEGORIES = [
  { id: 'getting-started', title: 'Getting started', blurb: 'Install the app, make a server and let friends in.', slugs: ['install-on-windows', 'create-your-first-server', 'make-your-server-public', 'how-friends-join'] },
  { id: 'playing-together', title: 'Playing together', blurb: 'Crossplay, whitelists, voice chat and finding players.', slugs: ['minecraft-java-bedrock-crossplay-server', 'minecraft-bedrock-server-phone-players', 'friends-only-whitelist', 'cracked-players-authme', 'voice-chat', 'public-server-list', 'play-minecraft-with-friends-different-wifi', 'minecraft-server-school-college-friends'] },
  { id: 'managing', title: 'Managing your server', blurb: 'Settings, backups, plugins, mods, versions and performance.', slugs: ['server-settings', 'backups-and-restore', 'plugins-and-mods', 'play-minecraft-modpack-with-friends-free', 'import-an-existing-server', 'edit-server-files', 'auto-sleep', 'change-minecraft-version', 'java', 'performance-and-ram'] },
  { id: 'addresses', title: 'Addresses, relays and supporters', blurb: 'Your free address, the three relays and custom names.', slugs: ['free-minecraft-server-address', 'relays-and-regions', 'supporter-ranks'] },
  { id: 'agent', title: 'The agent', blurb: 'For Linux, headless servers and servers you already run.', slugs: ['voxelport-agent', 'pterodactyl-pelican-egg', 'tunnel-a-server-you-already-run', 'other-games'] },
  { id: 'troubleshooting', title: 'Troubleshooting', blurb: 'Crashes, connection problems and security warnings.', slugs: ['minecraft-server-crash-fixes', 'friends-cant-connect', 'windows-smartscreen-and-smart-app-control', 'error-reports-and-support'] },
  { id: 'the-app', title: 'The app', blurb: 'Updates, moving from the old app, uninstalling and privacy.', slugs: ['updating-voxelport', 'move-from-old-app', 'uninstall-and-your-data', 'privacy-and-your-voxelport-id'] },
  { id: 'explainers', title: 'Explainers and regions', blurb: 'Why port forwarding fails, comparisons, and guides for your country and network.', slugs: ['minecraft-server-manager', 'minecraft-server-without-port-forwarding', 'how-to-make-a-minecraft-server', 'free-minecraft-server-hosting', 'aternos-alternative-no-queue', 'playit-gg-ngrok-hamachi-alternative', 'host-minecraft-server-jio-airtel', 'free-minecraft-hosting-india', 'free-minecraft-server-hosting-europe', 'free-minecraft-server-hosting-usa', 'minecraft-server-starlink-tmobile-5g-cgnat-usa', 'minecraft-server-dslite-cgnat-europe', 'minecraft-server-kaise-banaye', 'minecraft-server-ohne-portfreigabe-kostenlos'] },
];

// Old addresses → new pages. Permanent, so search engines move their ranking over.
export const REDIRECTS = [
  ['/terminal', '/guides/voxelport-agent'],
  ['/guides/terminal-app', '/guides/voxelport-agent'],
  ['/agent', '/guides/voxelport-agent'],
  ['/team', '/community#team'],
  ['/new-app', '/download'],
  ['/uptime', '/status'],
  ['/blog/best-minecraft-server-plugins-2026', '/guides/plugins-and-mods'],
  ['/blog/minecraft-server-lag-fix-guide', '/guides/performance-and-ram'],
  ['/blog/which-minecraft-version-for-new-server', '/guides/change-minecraft-version'],
  ['/guides/voxelport-fabric-mod-install-guide', '/download#closed'],
  ['/motd', '/guides/server-settings'],
  ['/register', '/download'],
  ['/blog', '/guides'],
  ['/blog/:slug*', '/guides'],
  ['/guides/host-minecraft-server-android-phone', '/download#closed'],
  ['/privacy', '/legal#privacy-notice'],
  ['/terms', '/legal#terms-of-use'],
];

// ─── Guides ─────────────────────────────────────────────────────────────────────────────────────────────────────────
function loadGuides() {
  const dir = path.join(root, 'content', 'guides');
  const files = fs.readdirSync(dir).filter((f) => /\.(md|html)$/.test(f));
  const bySlug = new Map();
  for (const f of files) {
    const slug = f.replace(/\.(md|html)$/, '');
    const { data, body } = frontMatter(fs.readFileSync(path.join(dir, f), 'utf8'));
    let html;
    let toc;
    if (f.endsWith('.md')) ({ html, toc } = render(body));
    else {
      html = body;
      toc = [...html.matchAll(/<h2 id="([^"]+)">([\s\S]*?)<\/h2>/g)].map((m) => ({ id: m[1], text: m[2].replace(/<[^>]+>/g, '') }));
    }
    const faqFile = path.join(dir, `${slug}.faq.json`);
    const faq = fs.existsSync(faqFile) ? JSON.parse(fs.readFileSync(faqFile, 'utf8')) : [];
    bySlug.set(slug, { slug, ...data, html, toc, faq, words: text(html).split(' ').length, updated: data.updated || gitDate(`content/guides/${f}`, `content/guides/${slug}.faq.json`) });
  }
  const cats = CATEGORIES.map((c) => ({ ...c, guides: c.slugs.map((s) => {
    const g = bySlug.get(s);
    if (!g) throw new Error(`category ${c.id} lists ${s}, which has no file in content/guides`);
    g.catId = c.id; g.catTitle = c.title;
    return g;
  }) }));
  for (const g of bySlug.values()) if (!g.catId) throw new Error(`guide ${g.slug} is in no category`);
  return { cats, guides: cats.flatMap((c) => c.guides) };
}

function guidePage(g, cats, order) {
  const i = order.indexOf(g);
  const prev = order[i - 1];
  const next = order[i + 1];
  const cat = cats.find((c) => c.id === g.catId);
  const related = cat.guides.filter((x) => x !== g).slice(0, 4);
  const side = `<aside class="doc-side" aria-label="All guides"><details open><summary>All guides</summary><div>${cats.map((c) => `<h2>${c.title}</h2>${c.guides.map((x) => `<a href="/guides/${x.slug}"${x === g ? ' aria-current="page"' : ''}>${esc(x.short || x.title)}</a>`).join('')}`).join('')}</div></details></aside>`;
  const toc = g.toc.length > 1 ? `<nav class="doc-toc" aria-label="On this page"><h2>On this page</h2>${g.toc.map((t) => `<a href="#${t.id}">${esc(t.text)}</a>`).join('')}${g.faq.length ? '<a href="#faq">Questions</a>' : ''}</nav>` : '<div></div>';
  const faqHtml = g.faq.length ? `<h2 id="faq">Questions</h2><div class="faq">${g.faq.map((f) => `<details><summary>${esc(f.q)}</summary><div><p>${esc(f.a)}</p></div></details>`).join('')}</div>` : '';
  const minutes = g.time || `${Math.max(1, Math.round(g.words / 220))} min`;
  const ld = [{
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: g.title,
    description: g.description,
    inLanguage: g.lang || 'en',
    dateModified: g.updated,
    author: { '@type': 'Person', name: 'Garv Verma' },
    publisher: { '@type': 'Organization', name: 'VoxelPort', logo: { '@type': 'ImageObject', url: `${SITE}/logo.png` } },
    mainEntityOfPage: `${SITE}/guides/${g.slug}`,
    image: `${SITE}/og-image.png`,
  }];
  const steps = [...g.html.matchAll(/<ol class="steps">([\s\S]*?)<\/ol>/g)][0];
  if (steps && g.slug !== 'how-friends-join') {
    const items = [...steps[1].matchAll(/<li>([\s\S]*?)<\/li>/g)].map((m) => text(m[1]));
    if (items.length >= 2) ld.push({ '@context': 'https://schema.org', '@type': 'HowTo', name: g.title, description: g.description, step: items.map((t, n) => ({ '@type': 'HowToStep', position: n + 1, text: t })) });
  }
  if (g.faq.length) ld.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: g.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });
  if (g.slug === 'minecraft-server-manager') ld.push(P.APP_LD);
  return {
    path: `/guides/${g.slug}`,
    title: g.title,
    description: g.description,
    lang: g.lang,
    ogType: 'article',
    updated: g.updated,
    section: '/guides',
    crumbs: [['Guides', '/guides'], [cat.title, `/guides#${cat.id}`], [g.short || g.title, `/guides/${g.slug}`]],
    jsonLd: ld,
    body: `<div class="wrap doc">${side}<article class="doc-main">
<p class="kicker">${esc(g.kicker || cat.title)}</p>
<h1>${esc(g.title)}</h1>
<div class="doc-meta"><span class="pill">${minutes} read</span><span class="pill">Updated ${new Date(`${g.updated}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })}</span></div>
<div class="prose">${g.html}${faqHtml}</div>
<div class="doc-foot">
${related.length ? `<div><p class="kicker">More in ${cat.title}</p><div class="grid g2">${related.map((r) => `<a class="guide-card" href="/guides/${r.slug}"><b>${esc(r.short || r.title)}</b><span>${esc(r.blurb || r.description)}</span></a>`).join('')}</div></div>` : ''}
<aside class="callout callout-tip">Still stuck? Ask in the <a href="${DISCORD}" rel="noopener">Discord</a> (open a ticket and attach your log), or read <a href="/guides/error-reports-and-support">what to send</a>. Something wrong on this page? <a href="https://github.com/VOXELPORT/website/edit/main/content/guides/${g.slug}.${g.html && fs.existsSync(path.join(root, 'content/guides', `${g.slug}.md`)) ? 'md' : 'html'}" rel="noopener">Edit it on GitHub</a>.</aside>
<nav class="pager" aria-label="Previous and next guide">${prev ? `<a href="/guides/${prev.slug}"><small>← Previous</small><b>${esc(prev.short || prev.title)}</b></a>` : ''}${next ? `<a class="next" href="/guides/${next.slug}"><small>Next →</small><b>${esc(next.short || next.title)}</b></a>` : ''}</nav>
</div></article>${toc}</div>`,
  };
}

// ─── Files ──────────────────────────────────────────────────────────────────────────────────────────────────────────
function copyDir(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const e of fs.readdirSync(from, { withFileTypes: true })) {
    const s = path.join(from, e.name);
    const d = path.join(to, e.name);
    if (e.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}
function write(rel, content) {
  const f = path.join(dist, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, content);
}
function fileForPath(p) {
  if (p === '/') return 'index.html';
  if (p === '/404') return '404.html';
  return `${p.slice(1)}.html`; // cleanUrls: /download → download.html
}
function minifyCss(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{};:,>])\s*/g, '$1').replace(/;}/g, '}').trim();
}

function build() {
  fs.rmSync(dist, { recursive: true, force: true });
  copyDir(path.join(root, 'public'), dist);

  // Fingerprinted assets: a changed file gets a new name, so it can be cached forever.
  const assets = {};
  for (const f of fs.readdirSync(path.join(root, 'assets'))) {
    let body = fs.readFileSync(path.join(root, 'assets', f), 'utf8');
    if (f.endsWith('.css')) body = minifyCss(body);
    const hash = crypto.createHash('sha256').update(body).digest('hex').slice(0, 10);
    const name = f.replace(/\.(\w+)$/, `.${hash}.$1`);
    write(`assets/${name}`, body);
    assets[f] = `/assets/${name}`;
  }

  const { cats, guides } = loadGuides();
  const pages = [
    P.home(guides), P.download(), P.features(), P.howItWorks(), P.compare(), P.faq(), P.status(), P.stats(), P.servers(),
    P.support(), P.about(), P.community(), P.legal(), P.changelog(), P.links(REDIRECTS.filter(([f]) => !f.includes(':'))),
    P.guidesIndex(cats, guides), ...guides.map((g) => guidePage(g, cats, guides)), P.notFound(),
  ];
  const seen = new Set();
  for (const page of pages) {
    if (seen.has(page.path)) throw new Error(`two pages want ${page.path}`);
    seen.add(page.path);
    if (preview) page.noindex = true;
    write(fileForPath(page.path), layout(page, assets));
  }

  // Search engines and AI crawlers
  const indexable = pages.filter((p) => p.path !== '/404');
  const pagesDate = gitDate('scripts/lib/pages.mjs', 'src');
  const priority = (p) => (p === '/' ? '1.0' : ['/download', '/guides'].includes(p) ? '0.9' : p.startsWith('/guides/') ? '0.7' : '0.6');
  write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexable.map((p) => `  <url><loc>${SITE}${p.path === '/' ? '/' : p.path}</loc><lastmod>${p.updated || pagesDate}</lastmod><priority>${priority(p.path)}</priority></url>`).join('\n')}\n</urlset>\n`);
  // What the app's "What's new" banner reads (see VoxelPort-App crates/voxelport-core/src/news.rs): the newest release, short.
  const latest = CHANGELOG[0];
  const news = {
    version: 1,
    items: [
      {
        id: `v${latest.version}`,
        date: latest.date,
        title: `VoxelPort ${latest.version} is out`,
        body: latest.items.filter(([kind]) => kind === 'New').slice(0, 2).map(([, t]) => t.split('. ')[0].replace(/\.$/, '')).join('. ').slice(0, 230) + '.',
        url: `${SITE}/changelog`,
      },
    ],
  };
  // A greeting in the app's "What's new" banner, in builds made from 10 December to 6 January. It goes second, so a new release
  // is still told first.
  const now = new Date();
  if ((now.getMonth() === 11 && now.getDate() >= 10) || (now.getMonth() === 0 && now.getDate() <= 6)) {
    const year = now.getFullYear() - (now.getMonth() === 0 ? 1 : 0);
    news.items.push({ id: `xmas-${year}`, date: `${year}-12-23`, title: 'Merry Christmas from VoxelPort', body: 'Happy holidays, and have fun on your servers. Thank you for hosting with us this year.', url: '' });
  }
  write('news.json', JSON.stringify(news, null, 2) + '\n');
  write('robots.txt', preview ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
  const W = RELEASES.windows;
  write('llms.txt', `# VoxelPort

> Free, open-source desktop app for Windows that makes a Minecraft server on your own computer and gives it a public address through a relay, with no port forwarding. Players join with plain Minecraft (Java, and Bedrock through Geyser). Hosts sign in with Discord and join the VoxelPort Discord server once. The server runs on the host's computer: it is not cloud hosting.

- Windows app ${W.version} (${fmtMB(W.sizeBytes)}): ${W.downloadUrl}
- No Mac app for now; the Mac app 2.0.3 that was released gets no more updates.
- Agent for servers you already run: ${AGENT_URL}
- Source code: ${GITHUB_APP}
- ${CLOSED_APPS}

## Pages
${indexable.filter((p) => !p.path.startsWith('/guides/')).map((p) => `- [${p.title}](${SITE}${p.path === '/' ? '/' : p.path}): ${p.description}`).join('\n')}

## Guides
${cats.map((c) => `### ${c.title}\n${c.guides.map((g) => `- [${g.title}](${SITE}/guides/${g.slug}): ${g.description}`).join('\n')}`).join('\n\n')}
`);
  write('support.json', `${JSON.stringify(SUPPORT, null, 2)}\n`);
  write('site.webmanifest', JSON.stringify({ name: 'VoxelPort', short_name: 'VoxelPort', start_url: '/', display: 'browser', background_color: '#f3eee2', theme_color: '#f3eee2', icons: [{ src: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }, { src: '/logo.png', sizes: '512x512', type: 'image/png' }] }));

  console.log(`build: ${pages.length} pages (${guides.length} guides) in dist/${preview ? ' [preview: noindex]' : ''}`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) build();
