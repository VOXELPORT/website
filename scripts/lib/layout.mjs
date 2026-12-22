// The frame every page shares: <head> with all SEO tags, the header and menu, breadcrumbs and the footer.
import { esc } from './md.mjs';
import { pixel } from './pixel.mjs';
import { SITE, DISCORD, GITHUB_ORG, INSTAGRAM, CONTACT } from '../../src/links.js';

// Vercel's analytics scripts exist only when the site is served by Vercel (VERCEL is set in its builds).
const ON_VERCEL = !!process.env.VERCEL;

export const OG_IMAGE = `${SITE}/og-image.png`;

export const NAV = [
  ['Download', '/download'],
  ['Guides', '/guides'],
  ['Servers', '/servers'],
  ['Status', '/status'],
  ['Support', '/support'],
];

const FOOTER = [
  ['Product', [['Download', '/download'], ['Features', '/features'], ['How it works', '/how-it-works'], ['Compare', '/compare'], ['Changelog', '/changelog']]],
  ['Help', [['Guides', '/guides'], ['Getting started', '/guides/create-your-first-server'], ['Troubleshooting', '/guides#troubleshooting'], ['FAQ', '/faq'], ['Status', '/status'], ['Live stats', '/stats']]],
  ['Community', [['Public servers', '/servers'], ['Discord', DISCORD], ['Support VoxelPort', '/support'], ['About', '/about'], ['Community', '/community']]],
  ['More', [['All VoxelPort sites', '/links'], ['Legal & privacy', '/legal'], ['Code signing policy', '/download#code-signing'], ['GitHub', GITHUB_ORG], ['Instagram', INSTAGRAM], [`Email`, `mailto:${CONTACT}`]]],
];

const isOutside = (href) => /^(https?:|mailto:)/.test(href) && !href.startsWith(SITE);
const link = ([label, href]) => `<a href="${href}"${isOutside(href) ? ' rel="noopener"' : ''}>${esc(label)}</a>`;

export function layout(page, assets) {
  const url = SITE + (page.path === '/' ? '/' : page.path);
  const title = page.path === '/' ? page.title : `${page.title} · VoxelPort`;
  const crumbs = page.crumbs || [];
  const ld = [...(page.jsonLd || [])];
  if (crumbs.length) {
    ld.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [['Home', '/'], ...crumbs].map(([name, href], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + (href === '/' ? '/' : href) })),
    });
  }
  const navItems = NAV.map(([label, href]) => `<a href="${href}"${page.section === href ? ' aria-current="page"' : ''}>${label}</a>`).join('');
  const scripts = (page.scripts || []).map((s) => `<script src="${assets[s]}" defer></script>`).join('');
  return `<!doctype html>
<html lang="${page.lang || 'en'}" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(page.description)}">
${page.path === "/404" ? "" : `<link rel="canonical" href="${url}">`}
${page.noindex ? '<meta name="robots" content="noindex">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
<meta name="theme-color" content="#f3eee2" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#15130f" media="(prefers-color-scheme: dark)">
<meta name="color-scheme" content="light dark">
<meta property="og:type" content="${page.ogType || 'website'}">
<meta property="og:site_name" content="VoxelPort">
<meta property="og:title" content="${esc(page.ogTitle || page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${OG_IMAGE}">
<meta property="og:image:width" content="2400">
<meta property="og:image:height" content="1260">
<meta property="og:image:alt" content="VoxelPort: host a Minecraft server from your own computer, no port forwarding">
<meta property="og:locale" content="${page.locale || 'en_US'}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(page.ogTitle || page.title)}">
<meta name="twitter:description" content="${esc(page.description)}">
<meta name="twitter:image" content="${OG_IMAGE}">
${page.updated ? `<meta property="article:modified_time" content="${page.updated}">` : ''}
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/fonts/fraunces.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/karla.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${assets['site.css']}">
<script src="${assets['theme.js']}"></script>
<script src="${assets['season.js']}" data-scene="${assets['xmas-scene.js']}"></script>
${ld.map((o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`).join('\n')}
</head>
<body class="${page.bodyClass || ''}">
<a class="skip" href="#main">Skip to content</a>
<header class="top">
  <div class="top-in">
    <a class="brand" href="/" aria-label="VoxelPort home">${pixel('logo', { size: 26 })}<span>VoxelPort</span></a>
    <nav class="nav" aria-label="Main">${navItems}</nav>
    <div class="top-actions">
      <button type="button" class="theme-btn" data-theme-toggle aria-label="Switch between light and dark">
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path class="sun" d="M12 4V2m0 20v-2m8-8h2M2 12h2m13.66-5.66 1.41-1.41M4.93 19.07l1.41-1.41m0-11.32L4.93 4.93m14.14 14.14-1.41-1.41M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path class="moon" d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" fill="currentColor"/></svg>
      </button>
      <a class="btn btn-sm btn-ink top-cta" href="/download" data-os-cta>Download</a>
      <button type="button" class="menu-btn" aria-expanded="false" aria-controls="menu" data-menu-toggle><span></span><span></span><span class="sr">Menu</span></button>
    </div>
  </div>
  <div class="menu" id="menu" hidden>
    <nav aria-label="Menu">
      ${NAV.map(link).join('')}
      <a href="/features">Features</a><a href="/how-it-works">How it works</a><a href="/compare">Compare</a><a href="/faq">FAQ</a><a href="/about">About</a><a href="/community">Community</a>
      <a href="${DISCORD}" rel="noopener">Discord ↗</a>
    </nav>
  </div>
</header>
${crumbs.length ? `<nav class="crumbs wrap" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li>${crumbs.map(([name, href], i) => (i === crumbs.length - 1 ? `<li aria-current="page">${esc(name)}</li>` : `<li><a href="${href}">${esc(name)}</a></li>`)).join('')}</ol></nav>` : ''}
<main id="main" tabindex="-1">
${page.body}
</main>
<footer class="foot">
  <div class="wrap foot-in">
    <div class="foot-brand">
      <a class="brand" href="/">${pixel('logo', { size: 26 })}<span>VoxelPort</span></a>
      <p>Free, open-source Minecraft server hosting from your own computer. No port forwarding.</p>
      <p class="hand">made in New Delhi, India ♥</p>
    </div>
    ${FOOTER.map(([h, items]) => `<div class="foot-col"><h2>${h}</h2>${items.map(link).join('')}</div>`).join('')}
  </div>
  <div class="wrap foot-legal">
    <p>© 2026 VoxelPort · MIT-licensed. Not affiliated with Mojang or Microsoft. Minecraft is a trademark of Mojang AB.</p>
  </div>
</footer>
<script src="${assets['site.js']}" defer></script>
${scripts}
${ON_VERCEL ? '<script src="/_vercel/insights/script.js" defer></script>\n<script src="/_vercel/speed-insights/script.js" defer></script>\n' : ''}</body>
</html>
`;
}
