// The body of every page that is not a guide. Each export returns { path, title, description, body, ... } for layout().
import { esc } from './md.mjs';
import { pixel } from './pixel.mjs';
import { RELEASES, LEGACY, fmtMB, fmtDate, WIN_SMARTSCREEN, WIN_SMART_APP_CONTROL, WIN_VERIFY_COMMAND, MAC_GATEKEEPER } from '../../src/release.js';
import { SITE, DISCORD, GITHUB_ORG, GITHUB_APP, GITHUB_AGENT, GITHUB_RELAY, DASHBOARD_URL, INSTAGRAM, EXAMPLE_ADDR, UPI_ID, UPI_LINK, CONTACT, RELAYS, SUBDOMAINS } from '../../src/links.js';
import { COMPARE, TABLE } from '../../src/compare.js';
import { LEGAL_SECTIONS, LEGAL_UPDATED } from '../../src/legal.js';
import { CHANGELOG } from '../../src/changelog.js';
import { SUPPORTER, GITHUB_SPONSORS } from '../../src/support.js';
import { DEV, ABOUT, ABOUT_NOTE, TEAM_INTRO, TEAM_ROLES, TEAM_HOW, TEAM_NOTE } from '../../src/about.js';
import { DISCORD_LINE, DISCORD_PERKS } from '../../src/community.js';
import { AGENT_INSTALL, CLOSED_APPS } from '../../src/agent.js';
import { TERMINAL_INSTALL } from '../../src/terminal.js';

const W = RELEASES.windows;
const M = RELEASES.macos;
const out = (href) => (/^(https?:|mailto:)/.test(href) && !href.startsWith(SITE) ? ' rel="noopener"' : '');
const a = (href, label, cls = '') => `<a href="${href}"${cls ? ` class="${cls}"` : ''}${out(href)}>${label}</a>`;
const code = (cmd, lang = '') => `<div class="code"><pre${lang ? ` data-lang="${lang}"` : ''}><code>${esc(cmd)}</code></pre><button type="button" class="copy" data-copy="${esc(cmd)}">Copy</button></div>`;
const hero = (kicker, title, lede, extra = '') => `<section class="page-hero wrap"><p class="kicker">${kicker}</p><h1>${title}</h1>${lede ? `<p class="lede">${lede}</p>` : ''}${extra}</section>`;
const idify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const ORG_LD = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'VoxelPort',
  url: SITE,
  logo: `${SITE}/logo.png`,
  email: CONTACT,
  founder: { '@type': 'Person', name: DEV.name, url: DEV.github },
  sameAs: [GITHUB_ORG, INSTAGRAM, DISCORD],
};

export const APP_LD = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'VoxelPort',
  applicationCategory: 'GameApplication',
  applicationSubCategory: 'Minecraft server manager',
  operatingSystem: 'Windows 10, Windows 11, macOS 11 or newer',
  softwareVersion: W.version,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  downloadUrl: `${SITE}/download`,
  license: 'https://opensource.org/licenses/MIT',
  author: { '@type': 'Person', name: DEV.name },
  description: 'Free, open-source Minecraft server manager for Windows and macOS: create, manage, back up and share servers with no port forwarding.',
};

// ─── Icons drawn as small inline SVGs (stroke icons, so they follow the text colour) ─────────────────────────────────
const ICON = {
  windows: '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path fill="currentColor" d="M3 5.5 10 4.5v7H3zm8-1.15L21 3v8.5H11zM3 12.5h7v7l-7-1zm8 0h10V21l-10-1.4z"/></svg>',
  apple: '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path fill="currentColor" d="M16.4 12.6c0-2.5 2-3.7 2.1-3.8a4.6 4.6 0 0 0-3.6-2c-1.5-.2-3 .9-3.8.9s-2-.9-3.3-.8A4.9 4.9 0 0 0 3.7 9.4c-1.8 3.1-.5 7.6 1.3 10.1.8 1.2 1.8 2.6 3.1 2.5 1.2 0 1.7-.8 3.2-.8s1.9.8 3.2.8 2.2-1.2 3-2.5a10 10 0 0 0 1.4-2.8 4.3 4.3 0 0 1-2.5-4.1ZM14 5.2a4.3 4.3 0 0 0 1-3.2 4.4 4.4 0 0 0-2.9 1.5 4.1 4.1 0 0 0-1 3.1 3.7 3.7 0 0 0 2.9-1.4Z"/></svg>',
  linux: '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="M4 6h16v12H4zM7.5 10l2.5 2-2.5 2M12 14h4"/></svg>',
  phone: '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><rect x="6.5" y="2.5" width="11" height="19" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M10.5 18.5h3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  search: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="m20 20-3.5-3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
};

function feature(sprite, title, text) {
  return `<article class="card"><h3><span class="feat-icon">${pixel(sprite, { size: 26 })}</span>${title}</h3><p>${text}</p></article>`;
}

function dlButton(cls = 'btn btn-ink') {
  return `<a class="${cls}" href="/download" data-os-main data-windows="${W.downloadUrl}" data-windows-note="v${W.version} · ${fmtMB(W.sizeBytes)} · Windows 10 and 11" data-macos="${M.downloadUrl}" data-macos-note="v${M.version} · ${fmtMB(M.sizeBytes)} · macOS 11+" data-linux="/download#linux" data-linux-note="Terminal app (beta) &amp; agent · Linux"><span class="btn-lines"><span class="btn-label">Download VoxelPort</span><small>Free · Windows, macOS &amp; Linux</small></span></a>`;
}

function osCards() {
  return `<div class="grid g2">
  <article class="card card-ink os-card" data-os-card="windows" id="windows">
    <span class="os-icon">${ICON.windows}</span>
    <div>
      <h3>Windows</h3>
      <p class="muted">Version ${W.version} · ${fmtMB(W.sizeBytes)} · released ${fmtDate(W.releasedOn)}</p>
      <ul class="specs">${W.requirements.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>
      <div class="btns"><a class="btn btn-ink" href="${W.downloadUrl}">Download for Windows</a>${a('/guides/install-on-windows', 'Install guide', 'link-arrow')}</div>
    </div>
  </article>
  <article class="card card-ink os-card" data-os-card="macos" id="macos">
    <span class="os-icon">${ICON.apple}</span>
    <div>
      <h3>macOS</h3>
      <p class="muted">Version ${M.version} · ${fmtMB(M.sizeBytes)} · released ${fmtDate(M.releasedOn)}</p>
      <ul class="specs">${M.requirements.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>
      <div class="btns"><a class="btn btn-ink" href="${M.downloadUrl}">Download for macOS</a>${a('/guides/install-on-macos', 'Install guide', 'link-arrow')}</div>
    </div>
  </article>
</div>`;
}

const mobileNote = `<aside class="callout callout-note os-mobile-note"><strong>On a phone or tablet?</strong> VoxelPort runs on a Windows PC or a Mac. Phones and tablets can <em>join</em> servers (with Minecraft Bedrock) but not host them. Send this page to your computer, or read ${a('/guides/how-friends-join', 'how friends join')}.</aside>`;

// ─── Home ───────────────────────────────────────────────────────────────────────────────────────────────────────────
export function home(guides) {
  const pick = ['minecraft-server-manager', 'create-your-first-server', 'make-your-server-public', 'minecraft-java-bedrock-crossplay-server', 'host-minecraft-server-jio-airtel', 'play-minecraft-modpack-with-friends-free'];
  const popular = pick.map((s) => guides.find((g) => g.slug === s)).filter(Boolean);
  return {
    path: '/',
    title: 'VoxelPort: Free Minecraft Server Manager (Windows & Mac)',
    ogTitle: 'VoxelPort: free Minecraft server manager for your PC or Mac',
    description: 'Free, open-source Minecraft server manager for Windows and macOS. Create, back up and share Java or Bedrock servers with no port forwarding.',
    section: '/',
    jsonLd: [ORG_LD, APP_LD, { '@context': 'https://schema.org', '@type': 'WebSite', name: 'VoxelPort', url: SITE, potentialAction: { '@type': 'SearchAction', target: `${SITE}/guides?q={query}`, 'query-input': 'required name=query' } }],
    body: `
<section class="hero">
  <div class="wrap hero-in">
    <div class="hero-copy">
      <span class="hello">${pixel('grass', { size: 32 })} Free Minecraft server manager</span>
      <h1>Your world.<br>Your friends.<br><em>One address.<svg viewBox="0 0 420 20" preserveAspectRatio="none" aria-hidden="true"><path d="M4 16 Q148 -2 414 9 Q321 7 259 16" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg></em></h1>
      <p class="lede">A free Minecraft server manager for your own computer. Create, manage and share a server with one address—no port forwarding needed.</p>
      <div class="btns">${dlButton()}<a class="btn" href="/how-it-works">How it works <span aria-hidden="true">↗</span></a></div>
      <div class="hero-meta">${pixel('heart', { size: 16 })} Free and open source <span>·</span> Java + Bedrock</div>
    </div>
    <div class="hero-art">
      <div class="hero-doodles" aria-hidden="true">
        <svg viewBox="0 0 520 600" preserveAspectRatio="none"><path d="M65 173 C-99 246 -42 346 31 317 C76 297 -17 272 -32 372 S20 478 85 479 M435 435 C638 358 566 240 524 250 C484 262 544 302 579 217 Q603 139 480 78" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="6 8" stroke-linecap="round"/></svg>
        ${pixel('diamond', { size: 50, cls: 'hero-gem' })}
        ${pixel('heart', { size: 38, cls: 'hero-heart' })}
      </div>
      <figure class="polaroid">
        <a href="/showcase/app-library.webp" data-full-shot><img src="/showcase/app-library.webp" width="1280" height="1600" alt="My servers in VoxelPort with Paper, NeoForge, Forge and Fabric worlds" fetchpriority="high"></a>
        <figcaption aria-live="polite">all my worlds in one place</figcaption>
      </figure>
      <div class="shot-picker" role="group" aria-label="Explore the Windows app">
        <a href="/showcase/app-library.webp" aria-current="true" data-caption="all my worlds in one place" data-alt="My servers in VoxelPort with Paper, NeoForge, Forge and Fabric worlds">Servers</a>
        <a href="/showcase/app-server-stopped.webp" data-caption="my survival smp :)" data-alt="Survival SMP console with tabs for Settings, Backups, Friends, Plugins and Files">Console</a>
        <a href="/showcase/app-share-address.webp" data-caption="send the invite to friends" data-alt="An online server with a shareable address and Copy invite message button">Share</a>
        <button type="button" class="shot-toggle" hidden aria-label="Pause slideshow">Ⅱ</button>
      </div>
    </div>
    ${mobileNote}
  </div>
</section>

<section class="wrap section-tight" aria-label="Live right now">
  <div class="stats" data-live>
    <div><b data-live-servers>—</b><span><span class="live-dot"></span>servers public now</span></div>
    <div><b data-live-players>—</b><span>players online</span></div>
    <div><b data-live-relays>—</b><span>relays online</span></div>
    <div><b>3</b><span>regions: India · EU · LA</span></div>
  </div>
  <p class="muted" style="margin-top:10px;font-size:14px">Live from the relays. ${a('/stats', 'More numbers')} · ${a('/status', 'Service status')}</p>
</section>

<section class="wrap section" id="how">
  <div class="head reveal"><p class="kicker"><b>01</b> How it works</p><h2>Three buttons, and you are hosting.</h2><p class="lede">No router settings, no command line, no files to edit.</p></div>
  <div class="grid g3 how">
    <article class="card reveal"><h3>Make a server</h3><p class="muted">Press <b>+ Add Server</b>, pick Survival, Creative, Modded or Java + Bedrock, and press <b>Install &amp; start</b>. VoxelPort downloads the server and the right Java.</p></article>
    <article class="card reveal"><h3>Make it public</h3><p class="muted">Press <b>Make public</b>. Your computer connects out to a VoxelPort relay, so nothing on your router changes. You get a free address:</p><div class="address-demo">${pixel('signal', { size: 18 })}<span>${EXAMPLE_ADDR}</span></div></article>
    <article class="card reveal"><h3>Friends join</h3><p class="muted">They paste the address into Minecraft. No app, no account, no mod. Phones and consoles join with Bedrock.</p></article>
  </div>
  <p style="margin-top:28px"><span class="note-hand">your PC must stay on while people play ↑</span></p>
</section>

<section class="wrap section" id="features">
  <div class="head reveal"><p class="kicker"><b>02</b> What it does</p><h2>Everything a small server needs.</h2><p class="lede">One Minecraft server manager for setup, Java, backups, mods, plugins, players and sharing—without editing config files.</p></div>
  <div class="grid g3 feat">
    ${feature('house', 'Templates', 'Survival SMP, Creative Flat, Hardcore, Peaceful, Modded, Java + Bedrock and Cracked. Paper, Fabric and Vanilla, plus Forge and NeoForge on Windows.')}
    ${feature('signal', 'No port forwarding', 'Relays in India, Europe and Los Angeles. Works behind CGNAT, on Jio/Airtel mobile data and on networks where you cannot touch the router.')}
    ${feature('head2', 'Java + Bedrock', 'One switch installs Geyser and Floodgate. Java and Bedrock share the same relay so phone, tablet and console players join the same world.')}
    ${feature('card', 'Backups &amp; auto-sleep', 'Automatic backups while people play with one-click restore, optional copies in your own Google Drive, plus auto-sleep after 20 minutes that wakes when someone joins.')}
    ${feature('bolt', 'Plugins and mods', 'Search Modrinth to install Paper plugins or Fabric, Forge and NeoForge mods, and check for updates with backup-first and rollback.')}
    ${feature('lock', 'Players &amp; friends only', 'Online Players screen with kick, ban, unban, op and deop, whitelist by username, and AuthMe login protection for cracked players.')}
    ${feature('tower', 'Automatic Java &amp; import', 'Installs and verifies the right Eclipse Temurin Java per Minecraft version. Import existing worlds, server folders or Modrinth modpacks (.mrpack).')}
    ${feature('diamond', 'English, Hinglish &amp; more', 'Use the app in English, Hinglish or 13 other languages, copy ready-made invites, and read plain-English crash help when a server stops.')}
    ${feature('heart', 'Open source', 'The app, the agent and the relay are MIT-licensed on GitHub. Read every line, or build it yourself.')}
  </div>
  <p style="margin-top:26px">${a('/features', 'All features', 'link-arrow')} &nbsp;·&nbsp; ${a('/guides/minecraft-server-manager', 'Minecraft server manager guide', 'link-arrow')}</p>
</section>

<section class="wrap section-tight">
  <div class="band reveal">
    <div class="two">
      <div>
        <p class="kicker" style="color:inherit;opacity:.7">Honest notes</p>
        <h2 style="font-size:clamp(30px,4.4vw,48px)">What VoxelPort is not.</h2>
        <p class="muted">It is not cloud hosting: the server runs on your computer, so it is online while your computer is. It is made by one student, so the relays have no uptime guarantee (they are watched on the ${a('/status', 'status page')}). And the apps are not code-signed yet, so Windows and macOS warn the first time.</p>
      </div>
      <ul class="ticks" style="margin:0">
        <li>Your world stays on your disk</li>
        <li>The relay passes bytes and stores nothing</li>
        <li>No ads in the app, no telemetry</li>
        <li>Free, with optional supporter perks</li>
      </ul>
    </div>
  </div>
</section>

<section class="wrap section" id="download">
  <div class="head reveal"><p class="kicker"><b>03</b> Download</p><h2>Get the app.</h2><p class="lede">One small download. Java is installed by the app when a server needs it.</p></div>
  ${osCards()}
  <p class="dl-alt">Linux or a headless server? Use the ${a('/guides/terminal-app', 'terminal app (beta)')} or the ${a('/guides/voxelport-agent', 'agent')}. The Android app is closed (phones join with Bedrock). Checksums and older versions are on the ${a('/download', 'download page')}.</p>
</section>

<section class="wrap section">
  <div class="head reveal"><p class="kicker"><b>04</b> The wiki</p><h2>Stuck? There is a guide for that.</h2><p class="lede">${guides.length} step-by-step guides, from your first server to fixing crashes.</p></div>
  <div class="grid g3">${popular.map((g) => `<a class="guide-card reveal" href="/guides/${g.slug}"><b>${esc(g.short || g.title)}</b><span>${esc(g.blurb || g.description)}</span><small>${esc(g.catTitle)}</small></a>`).join('')}</div>
  <p style="margin-top:26px">${a('/guides', 'Browse every guide', 'link-arrow')}</p>
</section>

<section class="wrap section cta-end">
  <span class="sticker-px" style="position:static;display:inline-block;margin-bottom:14px">${pixel('logo', { size: 56 })}</span>
  <h2 style="font-size:clamp(34px,5vw,56px)">Build something with your friends tonight.</h2>
  <p class="lede" style="margin:0 auto 26px">Free, open source, and made in India by a student who wanted to play with friends.</p>
  <div class="btns">${dlButton()}<a class="btn" href="${DISCORD}" rel="noopener">Join the Discord</a></div>
</section>`,
  };
}

// ─── Download ──────────────────────────────────────────────────────────────────────────────────────────────────────
export function download() {
  return {
    path: '/download',
    title: 'Download VoxelPort for Windows and macOS',
    description: `Download the free VoxelPort app for Windows 10/11 (v${W.version}) and macOS 11+ (v${M.version}), check the SHA-256 checksum, or install the Linux terminal app (beta) and agent.`,
    section: '/download',
    crumbs: [['Download', '/download']],
    jsonLd: [APP_LD],
    body: `
${hero('Download · free', 'Download VoxelPort.', (W.version === M.version ? 'Version ' + W.version + ' for Windows and macOS.' : 'Windows v' + W.version + ' and macOS v' + M.version + '. The Mac build of the newest version will follow after 20 December 2026.') + ' Free and open source. The right download for this computer is marked.')}
<div class="wrap">
  ${mobileNote}
  ${osCards()}

  <section class="section-tight" id="linux">
    <div class="head"><h2>Linux, servers and other setups</h2><p class="lede">No desktop app for Linux, but two other ways to use VoxelPort.</p></div>
    <div class="grid g2">
      <article class="card"><h3>${ICON.linux} Terminal app <span class="pill">beta</span></h3><p class="muted">Makes and runs servers in a terminal. For a Linux VPS, a Raspberry Pi or Windows without a screen.</p>${TERMINAL_INSTALL.map((t) => `<p class="kicker" style="margin:14px 0 4px">${esc(t.title)}</p>${code(t.command, t.title.startsWith('WIN') ? 'powershell' : 'sh')}`).join('')}<p>${a('/guides/terminal-app', 'Terminal app guide', 'link-arrow')}</p></article>
      <article class="card"><h3>${ICON.linux} VoxelPort agent</h3><p class="muted">Gives a server you already run an address, managed from ${a(DASHBOARD_URL, 'the web dashboard')}.</p>${AGENT_INSTALL.map((t) => `<p class="kicker" style="margin:14px 0 4px">${esc(t.title)}</p>${code(t.command, t.title.startsWith('WIN') ? 'powershell' : 'sh')}`).join('')}<p>${a('/guides/voxelport-agent', 'Agent guide', 'link-arrow')}</p></article>
    </div>
  </section>

  <section class="section-tight read" id="verify">
    <h2>Check your download</h2>
    <p>The apps are not code-signed yet. Windows SmartScreen and macOS Gatekeeper warn the first time, and you can check that a file is exactly what we published.</p>
    <h3>Windows</h3>
    <p>${esc(WIN_SMARTSCREEN)}</p>
    ${code(WIN_VERIFY_COMMAND, 'powershell')}
    <p class="hash">SHA-256 of ${W.installer} v${W.version}: ${W.sha256}</p>
    <aside class="callout callout-warn">${esc(WIN_SMART_APP_CONTROL)}</aside>
    <h3>macOS</h3>
    <p>${esc(MAC_GATEKEEPER)}</p>
    ${code('shasum -a 256 ~/Downloads/VoxelPort-macOS.dmg', 'sh')}
    <p class="hash">SHA-256 of ${M.installer} v${M.version}: ${M.sha256}</p>
    <p>Checksum files: ${a(W.checksumsUrl, 'SHA256SUMS.txt')} (Windows) and ${a(M.checksumsUrl, 'SHA256SUMS-mac.txt')} (macOS). Updates inside the app are checked against a public key built into it.</p>
  </section>

  <section class="section-tight read" id="code-signing">
    <h2>Code signing policy</h2>
    <p>Free code signing provided by ${a('https://about.signpath.io/', 'SignPath.io')}, certificate by ${a('https://signpath.org/', 'SignPath Foundation')}. VoxelPort has applied to the SignPath Foundation program; until it is accepted, the Windows installer is not code-signed, so the warnings above still apply.</p>
    <p>Windows installers are built from the app's public source code by ${a(GITHUB_APP + '/blob/main/.github/workflows/build-windows.yml', 'GitHub Actions')}, and each release is approved for signing by hand.</p>
    <ul>
      <li>Committers and reviewers: ${a('https://github.com/orgs/VOXELPORT/people', 'VOXELPORT organization members')}</li>
      <li>Approvers: ${a('https://github.com/orgs/VOXELPORT/people?query=role%3Aowner', 'VOXELPORT owners')}</li>
    </ul>
    <p>Privacy: what the apps send and where is in the ${a('/legal#privacy-notice', 'privacy notice')}. The desktop app talks to VoxelPort's relay and accounts service to host your server, to GitHub to check for updates, to voxelport.in for news, and to Google Drive only if you turn on cloud backups.</p>
  </section>

  <section class="section-tight read" id="older">
    <h2>Older versions and closed apps</h2>
    <p>Every release, with notes, is on ${a(GITHUB_APP + '/releases', 'GitHub')} and in the ${a('/changelog', 'changelog')}. The previous Windows app (${LEGACY.version}, Electron) is no longer updated; its own update button moves you to the new app (${a('/guides/move-from-old-app', 'how')}).</p>
    <p id="closed">${esc(CLOSED_APPS)}</p>
  </section>
</div>`,
  };
}

// ─── Features ─────────────────────────────────────────────────────────────────────────────────────────────────────
export function features() {
  const groups = [
    ['Making servers', 'house', [
      ['Templates', 'Survival SMP, Java + Bedrock, Cracked, Creative Flat, Hardcore, Peaceful Chill and Modded.', '/guides/create-your-first-server'],
      ['Paper, Fabric and Vanilla', 'Windows also supports Forge, NeoForge and Bedrock Dedicated Server.', '/guides/create-your-first-server'],
      ['Java installed for you', 'The right Eclipse Temurin build, checked and kept separate from your system.', '/guides/java'],
      ['Import', 'Bring an existing world or server folder, or import Fabric, Forge and NeoForge Modrinth modpacks (.mrpack).', '/guides/import-an-existing-server'],
    ]],
    ['Going public', 'signal', [
      ['No port forwarding', 'Your computer connects out to a relay. Works behind CGNAT and on mobile data.', '/guides/minecraft-server-without-port-forwarding'],
      ['Three regions', 'India, Europe and Los Angeles, or Auto to pick the fastest.', '/guides/relays-and-regions'],
      ['Same address every time', 'Your address belongs to your VoxelPort ID and stays the same.', '/guides/make-your-server-public'],
      ['Invite message &amp; QR codes', 'Copy a ready-made invite in English or Hinglish, or generate local QR codes on your PC for Java and Bedrock addresses.', '/guides/make-your-server-public'],
      ['Public server list', 'Opt in to appear on voxelport.in/servers.', '/guides/public-server-list'],
      ['Account &amp; linked PCs', 'Check your plan, unlink PCs and manage custom addresses inside the app.', '/guides/supporter-ranks'],
    ]],
    ['Running it', 'tower', [
      ['Console and logs', 'Type commands, copy the log, see why it stopped.', '/guides/minecraft-server-crash-fixes'],
      ['Settings', 'Game mode, difficulty, PvP, view distance, seed and more, without editing files.', '/guides/server-settings'],
      ['Backups', 'Automatic and manual, with a safety copy on every restore, and optional cloud copies in your own Google Drive.', '/guides/backups-and-restore'],
      ['Auto-sleep', 'Sleeps when empty, wakes when someone joins.', '/guides/auto-sleep'],
      ['Performance', 'CPU and memory, with a warning when the server falls behind.', '/guides/performance-and-ram'],
      ['Files', 'Edit configs in the app.', '/guides/edit-server-files'],
      ['English, Hinglish &amp; more', 'Switch the app UI between English, Hinglish and 13 other languages, in light or dark theme.', '/guides/create-your-first-server'],
    ]],
    ['Players', 'head1', [
      ['Java + Bedrock', 'Geyser and Floodgate installed with one switch; Java TCP and Bedrock UDP share the same relay.', '/guides/minecraft-java-bedrock-crossplay-server'],
      ['Friends only', 'Whitelist, admins and bans.', '/guides/friends-only-whitelist'],
      ['Players screen', 'See who is online and kick, ban, unban, op or deop on Java servers.', '/guides/minecraft-server-manager'],
      ['Cracked players', 'Optional, with AuthMe login protection.', '/guides/cracked-players-authme'],
      ['Plugins and mods', 'Search Modrinth to install Paper plugins or Fabric, Forge and NeoForge mods, and check for updates with backup-first and rollback.', '/guides/plugins-and-mods'],
    ]],
    ['Supporter perks', 'heart', [
      ['Custom address', 'yourname.voxelport.in, no port to type.', '/guides/supporter-ranks'],
      ['Voice chat', 'Simple Voice Chat set up automatically (Supporter+).', '/guides/voice-chat'],
      ['Other games', 'Tunnels for other games’ servers with the agent.', '/guides/other-games'],
    ]],
  ];
  return {
    path: '/features',
    title: 'Features',
    description: 'Everything VoxelPort does: Minecraft server templates, Java installed for you, no port forwarding, Java + Bedrock crossplay, backups, plugins, auto-sleep and more.',
    section: '/features',
    crumbs: [['Features', '/features']],
    jsonLd: [APP_LD],
    body: `${hero('Features', 'Everything in the box.', 'VoxelPort is a free Minecraft server manager that makes, runs and shares a server from your computer. Every feature links to its guide, or read the ' + a('/guides/minecraft-server-manager', 'server manager overview') + '.')}
<div class="wrap">${groups.map(([title, sprite, items]) => `<section class="section-tight"><div class="cat-head"><h2>${pixel(sprite, { size: 30 })} ${title}</h2></div><div class="grid g3">${items.map(([t, d, href]) => `<a class="guide-card" href="${href}"><b>${t}</b><span>${d}</span><small>Read the guide →</small></a>`).join('')}</div></section>`).join('')}</div>`,
  };
}

// ─── How it works ─────────────────────────────────────────────────────────────────────────────────────────────────
export function howItWorks() {
  const diagram = `<figure class="card" style="padding:clamp(14px,3vw,30px)"><svg viewBox="0 0 760 260" role="img" aria-labelledby="dg-t" style="width:100%;height:auto">
<title id="dg-t">Your computer connects out to the relay; players connect to the relay; the relay passes traffic between them.</title>
<defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 10 5 0 10z" fill="currentColor"/></marker></defs>
<g fill="none" stroke="currentColor" stroke-width="2.2">
<rect x="20" y="80" width="180" height="100" rx="14"/><rect x="290" y="70" width="180" height="120" rx="14" stroke-dasharray="6 5"/><rect x="560" y="30" width="180" height="70" rx="14"/><rect x="560" y="160" width="180" height="70" rx="14"/>
<path d="M200 130h86" marker-end="url(#ar)"/><path d="M556 65l-82 40" marker-end="url(#ar)"/><path d="M556 195l-82-40" marker-end="url(#ar)"/>
</g>
<g font-family="Karla, sans-serif" font-size="17" fill="currentColor" text-anchor="middle">
<text x="110" y="122" font-weight="700">Your computer</text><text x="110" y="146" font-size="14">server + VoxelPort</text>
<text x="380" y="118" font-weight="700">VoxelPort relay</text><text x="380" y="142" font-size="14">India · Europe · LA</text><text x="380" y="164" font-size="13" font-family="DM Mono, monospace">${EXAMPLE_ADDR}</text>
<text x="650" y="70" font-weight="700">Java player</text><text x="650" y="200" font-weight="700">Bedrock player</text>
</g>
<g font-family="Caveat, cursive" font-size="21" fill="#2f4bb8"><text x="205" y="112">connects out</text><text x="478" y="236">players connect here</text></g>
</svg></figure>`;
  return {
    path: '/how-it-works',
    title: 'How VoxelPort works (relays, no port forwarding)',
    description: 'How VoxelPort puts a Minecraft server on your computer online without port forwarding: an outgoing connection to a relay, what the relay sees, and why it works on CGNAT.',
    section: '/how-it-works',
    crumbs: [['How it works', '/how-it-works']],
    body: `${hero('How it works', 'No port forwarding, explained.', 'Your computer calls the relay, instead of the internet calling your computer.')}
<div class="wrap">
${diagram}
<div class="prose read" style="margin-top:40px">
<h2 id="problem">The problem with port forwarding</h2>
<p>Normally, hosting a server means opening a port on your router so players can reach your computer. Many connections cannot do that at all: Jio, Airtel and most mobile networks, Starlink, T-Mobile and other 5G home internet, DS-Lite in Europe, and every school, hostel or office network. They share one public IP address between many customers (CGNAT), so there is nothing to forward.</p>
<h2 id="relay">What VoxelPort does instead</h2>
<ol class="steps">
<li><strong>Your computer connects out.</strong> When you press Make public, VoxelPort opens an encrypted connection from your computer to a relay. Outgoing connections work on every network.</li>
<li><strong>The relay gives you a port.</strong> It assigns a public address like <code>${EXAMPLE_ADDR}</code> that belongs to your VoxelPort ID.</li>
<li><strong>Players connect to the relay.</strong> Their Minecraft talks to the relay, and the relay passes the bytes down your connection to your server and back.</li>
</ol>
<p>Nothing on your router changes, and players never see your home IP address.</p>
<h2 id="relays">The relays</h2>
<div class="table-wrap"><table><thead><tr><th scope="col">Region</th><th scope="col">Players type</th><th scope="col">Where</th></tr></thead><tbody>${RELAYS.map((r) => `<tr><th scope="row">${r.label}</th><td><code>${r.play}:port</code></td><td>${r.where}</td></tr>`).join('')}</tbody></table></div>
<p>The India relay has a direct route and a fallback through Cloudflare. Live state of each relay is on the ${a('/status', 'status page')}.</p>
<h2 id="privacy">What the relay sees</h2>
<p>It passes game traffic without reading or storing it. It logs one short line per session (part of your token, the port, duration, connection count and bytes) and no IP addresses or player names. See the ${a('/legal#privacy-notice', 'privacy notice')}.</p>
<h2 id="ping">Ping</h2>
<p>Each player's ping is their distance to the relay plus the relay's distance to you. With host and players near the same relay it is often under 50 ms; across continents it is more. Pick the region closest to most players (${a('/guides/relays-and-regions', 'guide')}).</p>
<h2 id="open">Open source</h2>
<p>The ${a(GITHUB_APP, 'desktop app')}, the ${a(GITHUB_AGENT, 'agent')} and the ${a(GITHUB_RELAY, 'relay')} are MIT-licensed. You can read how all of this works line by line.</p>
</div></div>`,
  };
}

// ─── Compare ──────────────────────────────────────────────────────────────────────────────────────────────────────
export function compare() {
  const cols = ['VoxelPort', 'playit.gg', 'ngrok', 'Port forwarding'];
  return {
    path: '/compare',
    title: 'VoxelPort vs playit.gg, ngrok and port forwarding',
    description: 'A sourced comparison of VoxelPort, playit.gg, ngrok and port forwarding for hosting a Minecraft server from home: features, cost, open source and what each one does.',
    section: '/compare',
    crumbs: [['Compare', '/compare']],
    body: `${hero('Compare', 'How VoxelPort compares.', 'Only what each tool’s own pages say, checked on ' + fmtDate(COMPARE.verifiedOn) + '. “Not checked” means we did not verify it.')}
<div class="wrap">
<div class="table-wrap cmp"><table><thead><tr><th scope="col">Feature</th>${cols.map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>
${TABLE.map(([f, ...cells]) => `<tr><th scope="row">${esc(f)}</th>${cells.map((c) => `<td class="${c.k}">${esc(c.t)}</td>`).join('')}</tr>`).join('')}
</tbody></table></div>
<div class="grid g3" style="margin-top:36px">${COMPARE.definitions.map(([t, d]) => `<article class="card"><h3>${t}</h3><p class="muted">${d}</p></article>`).join('')}</div>
<section class="section-tight read"><h2>VoxelPort vs server panels</h2><p>Comparing a desktop server manager with web-based server panels like Pterodactyl, AMP or Crafty? See the ${a('/guides/minecraft-server-manager#vs-panels', 'server manager comparison')}.</p><h2>Sources</h2><ul class="prose">${COMPARE.sources.map(([n, u, w]) => `<li>${a(u, n)}: ${esc(w)}</li>`).join('')}</ul>
<p class="muted">Spotted a mistake? Email ${CONTACT} and we will fix it.</p></section>
</div>`,
  };
}

// ─── FAQ ──────────────────────────────────────────────────────────────────────────────────────────────────────────
export const FAQ = [
  ['Is VoxelPort really free?', 'Yes. The app, Minecraft tunnels and a free address cost nothing, and there are no ads in the app. Supporters who tip get a custom address, voice chat and tunnels for other games, but nothing free is ever taken away.'],
  ['Does my computer have to stay on?', 'Yes. The server runs on your computer, so friends can play while it is on and VoxelPort is running. VoxelPort is not cloud hosting. An empty server can sleep and wake up when someone joins.'],
  ['Do I need to port forward?', 'No. Your computer connects out to a VoxelPort relay and players connect to the relay. It works on Jio, Airtel, Starlink, 5G home internet, CGNAT and networks where you cannot change the router.'],
  ['Do my friends need VoxelPort or an account?', 'No. They join with plain Minecraft by typing your address. Only the host signs in with Discord, once.'],
  ['Why do I have to join the Discord server?', 'To make a server public, hosts sign in with Discord and join the VoxelPort Discord server. It keeps abuse of the free relays down and is where updates and help are. VoxelPort never gets your email or password.'],
  ['Can Bedrock players join?', 'Yes. Turn on “Let Bedrock players join” and VoxelPort installs Geyser and Floodgate. Bedrock players use the same address and port.'],
  ['Is there a Mac version?', 'Yes. VoxelPort runs on macOS 11 or newer, on Apple silicon and Intel, as one universal app. It is not notarized yet, so macOS asks you to allow it once. The Mac app is a little behind the Windows one; the newest Mac build will follow after 20 December 2026.'],
  ['Is there a Linux or Android version?', 'There is no Linux desktop app, but the terminal app and the agent run on Linux. The Android app is closed and gets no more updates; phones can still join servers with Minecraft Bedrock.'],
  ['Why does Windows say “Windows protected your PC”?', 'The installer is not code-signed yet, because signing certificates cost money a free project does not have. Check the SHA-256 checksum against the release, then press More info and Run anyway.'],
  ['How much RAM do I need?', 'The computer needs about 8 GB in total. Give the server 2 to 3 GB for a few friends, 4 to 6 GB for more players or a modpack.'],
  ['Will it lag?', 'Ping is each player’s distance to the relay plus the relay’s distance to you. Players near the same relay often see under 50 ms. Server lag depends on your computer; Paper helps a lot.'],
  ['Is it safe? What does the relay see?', 'The relay passes game traffic without reading or storing it, logs no IP addresses or player names, and players never see your home IP. The code is open source.'],
  ['Can I get a custom address?', 'Yes, as a supporter perk: yourname.voxelport.in, with no port for Java players to type. Short 1–2 character names come with Supporter+.'],
  ['Can I host other games?', 'Supporters can tunnel other games’ multiplayer servers that they run themselves, using the agent. Minecraft is free for everyone.'],
  ['Who makes VoxelPort?', 'Garv Verma (Trazverse), a Game Design student in India, with help from friends and the community. It is open source and self-funded.'],
];
export function faq() {
  return {
    path: '/faq',
    title: 'Frequently asked questions',
    description: 'Answers about VoxelPort: is it free, does the PC stay on, port forwarding, Bedrock, Mac and Linux, Windows warnings, RAM, lag, safety and custom addresses.',
    section: '/faq',
    crumbs: [['FAQ', '/faq']],
    jsonLd: [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(([q, ans]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: ans } })) }],
    body: `${hero('FAQ', 'Questions, answered.', 'The short answers. Each topic has a full guide in the ' + a('/guides', 'wiki') + '.')}
<div class="wrap read faq">${FAQ.map(([q, ans], i) => `<details id="${idify(q)}"${i < 2 ? ' open' : ''}><summary>${esc(q)}</summary><div><p>${esc(ans)}</p></div></details>`).join('')}
<p style="margin-top:34px">Not here? Ask in the ${a(DISCORD, 'Discord')} or email ${CONTACT}.</p></div>`,
  };
}

// ─── Status ───────────────────────────────────────────────────────────────────────────────────────────────────────
const SERVICES = [
  { id: 'relay-in', kind: 'relay', name: 'India relay', what: 'Cloudflare route · play.voxelport.in', url: 'https://relay.voxelport.in/api/status' },
  { id: 'relay-in-direct', kind: 'relay', name: 'India relay, direct', what: 'The faster route hosts try first', url: 'https://direct.voxelport.in:26499/api/status' },
  { id: 'relay-eu', kind: 'relay', name: 'Europe relay', what: 'play-eu.voxelport.in', url: 'https://eu.voxelport.in/api/status' },
  { id: 'relay-la', kind: 'relay', name: 'Los Angeles relay', what: 'play-la.voxelport.in', url: 'https://la.voxelport.in/api/status' },
  { id: 'accounts', kind: 'reach', name: 'Accounts', what: 'Discord sign-in, ranks, custom addresses', url: 'https://accounts.voxelport.in/api/plans' },
  { id: 'web', kind: 'reach', name: 'Web dashboard', what: 'web.voxelport.in · agent tunnels', url: 'https://web.voxelport.in/' },
  { id: 'cli', kind: 'reach', name: 'Install scripts', what: 'cli.voxelport.in · terminal app and agent', url: 'https://cli.voxelport.in/' },
  { id: 'releases', kind: 'json', show: 'release', name: 'Downloads and updates', what: 'GitHub releases: installers and the update feed', url: 'https://api.github.com/repos/VOXELPORT/VoxelPort-App/releases/latest' },
  { id: 'website', kind: 'json', name: 'Website', what: 'voxelport.in and support.json', url: '/support.json' },
];
export const STATUS_HOSTS = SERVICES.map((s) => (s.url.startsWith('/') ? null : new URL(s.url).origin)).filter(Boolean);

export function status() {
  const card = (s) => `<article class="svc" id="svc-${s.id}" data-kind="${s.kind}" data-state="wait">
  <div class="svc-top"><h3>${s.name}</h3><span class="svc-state" data-s="wait"><span class="dot"></span><span>Checking</span></span></div>
  <p class="what">${s.what}</p>
  <p class="msg">Checking…</p>
  <div class="svc-foot"><span>${esc(s.url.replace(/^https:\/\//, ''))}</span><span data-ms>—</span></div>
</article>`;
  return {
    path: '/status',
    title: 'Service status',
    description: 'Live status of VoxelPort’s relays (India, Europe, Los Angeles), accounts, web dashboard, downloads and website, checked from your browser, with 90-day uptime history.',
    section: '/status',
    crumbs: [['Status', '/status']],
    scripts: ['status.js'],
    body: `${hero('Status', 'Is VoxelPort working?', 'Every service is checked live from your browser, so this page also tells you whether <em>your</em> network can reach it.')}
<div class="wrap">
  <div class="status-banner" id="status-banner" data-state="wait" aria-live="polite">
    <div><b><span class="dot"></span><span data-banner-text>Checking every service…</span></b><small data-checked>Checks run when the page opens and every minute.</small></div>
    <button type="button" class="btn btn-sm" id="status-refresh">Refresh</button>
  </div>
  <script type="application/json" id="svc-data">${JSON.stringify(SERVICES)}</script>
  <section class="section-tight"><div class="panel-h"><h2>Services</h2><span class="muted mono" style="font-size:13px">latency = round trip from your browser</span></div><div class="svc-grid" id="svc-grid">${SERVICES.map(card).join('')}</div></section>
  <section class="section-tight"><div class="panel-h"><h2>Uptime history</h2><span class="muted" id="uptime-since" style="font-size:14px"></span></div><div class="card" style="padding:0" id="uptime"><p class="uptime-row muted">Loading the history…</p></div>
  <p class="muted" style="font-size:14px;margin-top:10px">A monitor checks every service once a minute from outside. Green: fully up that day. Yellow: down for a while. Red: down for more than an hour. Grey: not measured yet.</p></section>
  <section class="section-tight"><div class="panel-h"><h2>Services we depend on</h2></div><div class="upstream">
    ${[['Vercel', 'https://www.vercel-status.com', 'Hosts this website'], ['Cloudflare', 'https://www.cloudflarestatus.com', 'India fallback route, DNS'], ['GitHub', 'https://www.githubstatus.com', 'Downloads and updates'], ['Discord', 'https://discordstatus.com', 'Sign-in and community'], ['Modrinth', 'https://status.modrinth.com', 'Plugins, mods, modpacks']].map(([n, u, d]) => `<a href="${u}" rel="noopener"><b>${n} ↗</b><span>${d}</span></a>`).join('')}
  </div></section>
  <section class="section-tight read"><h2>If something is down</h2><ul class="prose"><li>A relay down? Switch <strong>Region</strong> in the app to another relay and your server keeps working (${a('/guides/relays-and-regions', 'how')}).</li><li>Everything red? It is probably your network: try mobile data, or check the services above.</li><li>Announcements and help are in the ${a(DISCORD, 'Discord')}; type <code>/status</code> there for the bot's view.</li></ul></section>
</div>`,
  };
}

// ─── Stats ────────────────────────────────────────────────────────────────────────────────────────────────────────
export function stats() {
  return {
    path: '/stats',
    title: 'Live stats',
    description: 'Live VoxelPort numbers: Minecraft servers public right now, players online, connections relayed, data passed, server versions and app downloads for Windows and macOS.',
    section: '/stats',
    crumbs: [['Stats', '/stats']],
    scripts: ['stats.js'],
    body: `${hero('Live stats', 'VoxelPort, right now.', 'Live numbers from the relays, updated every few seconds, plus GitHub download counts. The app sends no telemetry, so there are no install counts or user locations here, only what is already public.')}
<div class="wrap" id="stats">
  <script type="application/json" id="stats-relays">${JSON.stringify(RELAYS.map(({ id, label, base }) => ({ id, label, base })))}</script>
  <div class="kpis">
    <div class="kpi hero-kpi"><span><span class="live-dot"></span>Servers public now</span><b data-k="servers">—</b><small data-k="updated">Loading…</small></div>
    <div class="kpi"><span>Players online</span><b data-k="players">—</b><small>across all relays</small></div>
    <div class="kpi"><span>Relays online</span><b data-k="relays">—</b><small>India · Europe · Los Angeles</small></div>
    <div class="kpi"><span>Relay uptime, 30 days</span><b data-k="uptime">—</b><small>${a('/status', 'status page')}</small></div>
  </div>
  <section class="section-tight"><div class="panel-h"><h2>Regions</h2></div><div class="grid g3">${RELAYS.map((r) => `<article class="card region-card" id="region-${r.id}"><h3><span class="dot"></span>${r.label}</h3><p class="muted mono" style="margin:0;font-size:13px">${r.play} · <span data-r="state">Checking</span></p><dl><div><dt>Servers</dt><dd data-r="servers">—</dd></div><div><dt>Players</dt><dd data-r="players">—</dd></div></dl></article>`).join('')}</div></section>
  <section class="section-tight"><div class="kpis">
    <div class="kpi"><span>Player connections</span><b data-k="conns">—</b><small>by servers online right now</small></div>
    <div class="kpi"><span>Data relayed</span><b data-k="data">—</b><small>by servers online right now</small></div>
    <div class="kpi"><span>App downloads</span><b data-k="downloads">—</b><small>since 11 Dec 2026, from GitHub</small></div>
    <div class="kpi"><span>Windows · macOS</span><b><span data-k="dl-win">—</span> · <span data-k="dl-mac">—</span></b><small>installer downloads since 11 Dec 2026</small></div>
  </div></section>
  <section class="section-tight grid g2">
    <article class="card"><div class="panel-h"><h2>Downloads by version</h2><span class="muted mono" style="font-size:13px">since 11 Dec 2026</span></div><div id="dl-versions"><p class="muted">Loading…</p></div></article>
    <article class="card"><div class="panel-h"><h2>Listed servers by version</h2><span class="muted mono" style="font-size:13px"><span data-k="listed">—</span> listed · <span data-k="bedrock">—</span> crossplay</span></div><div id="versions"><p class="muted">Loading…</p></div></article>
    <article class="card"><div class="panel-h"><h2>Listed servers by game mode</h2></div><div id="modes"><p class="muted">Loading…</p></div></article>
    <article class="card"><h2 style="font-size:22px">Where these numbers come from</h2><ul class="prose" style="font-size:15.5px"><li>Servers, players, connections and data: each relay's public <code>/api/status</code>. Connections and data are totals for the servers that are public right now, since each went public, so they drop when a long-running server goes offline. A connection counts once a player sends data, so uptime checks and port scans are left out.</li><li>Versions and game modes: servers whose owners chose to appear on the ${a('/servers', 'server list')}.</li><li>Downloads: GitHub's public download counts for the release files, counted from 11 December 2026. Before that, our own uptime check fetched the Windows installer once a minute and GitHub counted each check as a download, so the earlier totals are mostly that check and are not shown.</li><li>Uptime: the monitor behind the ${a('/status', 'status page')}.</li></ul></article>
  </section>
</div>`,
  };
}

// ─── Servers ──────────────────────────────────────────────────────────────────────────────────────────────────────
export function servers() {
  return {
    path: '/servers',
    title: 'Public Minecraft servers hosted with VoxelPort',
    description: 'Find a Minecraft server to join: live list of public Java and Bedrock servers hosted by the VoxelPort community, with player counts and addresses to copy.',
    section: '/servers',
    crumbs: [['Servers', '/servers']],
    scripts: ['servers.js'],
    body: `${hero('Server list', 'Find a server to join.', 'Servers run by VoxelPort hosts who chose to list them. Live from the relays; copy an address and paste it into Minecraft.')}
<div class="wrap">
  <script type="application/json" id="srv-relays">${JSON.stringify(RELAYS.map(({ id, label, base }) => ({ id, label, base })))}</script>
  <div class="toolbar">
    <label class="sr" for="srv-q">Search servers</label><input id="srv-q" type="search" placeholder="Search: survival, 1.21, hindi…" autocomplete="off">
    <label class="sr" for="srv-region">Region</label><select id="srv-region"><option value="">All regions</option>${RELAYS.map((r) => `<option value="${r.id}">${r.label}</option>`).join('')}</select>
    <span class="pill" id="srv-count" aria-live="polite">Loading…</span>
  </div>
  <div class="grid g3" id="srv-list"><p class="muted">Loading servers…</p></div>
  <template id="srv-empty"><div class="empty" style="grid-column:1/-1">${pixel('house', { size: 54 })}<h2>No servers listed right now.</h2><p class="muted">Hosts appear here while their server is public and listed. Be the first: turn on <strong>Show on voxelport.in/servers</strong> in the app.</p><p>${a('/guides/public-server-list', 'How to list your server', 'link-arrow')}</p></div></template>
  <noscript><p>The list needs JavaScript, because it is read live from the relays.</p></noscript>
  <section class="section-tight read"><h2>Joining a server</h2><p>Java: Multiplayer › Add Server › paste the address. Bedrock: Servers › Add Server › the address goes in Server Address and the number after the colon in Port. ${a('/guides/how-friends-join', 'Full steps')}.</p><p class="muted">Servers are run by their owners, not by VoxelPort. Report a listing that breaks the ${a('/legal#terms-of-use', 'terms')} to ${CONTACT}.</p></section>
</div>`,
  };
}

// ─── Support ──────────────────────────────────────────────────────────────────────────────────────────────────────
export function support() {
  return {
    path: '/support',
    title: 'Support VoxelPort',
    description: 'VoxelPort is free and self-funded by a student. Tip by UPI or GitHub Sponsors to keep the relays online, and get a Supporter rank with a custom address and voice chat.',
    section: '/support',
    crumbs: [['Support', '/support']],
    body: `${hero('Support', 'Keep the relays running.', 'VoxelPort is free and paid for by one student. ' + esc(SUPPORTER.intro))}
<div class="wrap">
  <section id="supporters" class="grid g2">${SUPPORTER.tiers.map((t, i) => `<article class="card card-ink tier ${i ? 'tilt-r' : 'tilt-l'} tape"><h2 style="font-size:28px">${t.name}</h2><p class="price">₹${t.inr}<small> or more, once</small></p><ul class="ticks">${t.perks.map((p) => `<li>${esc(p)}</li>`).join('')}</ul></article>`).join('')}</section>
  <section class="section-tight two">
    <div class="prose">
      <h2 id="how">How to tip</h2>
      <p>${esc(SUPPORTER.how)}</p>
      <div class="btns"><a class="btn btn-ink" href="${UPI_LINK}">Pay by UPI</a><a class="btn" href="${GITHUB_SPONSORS}" rel="noopener">GitHub Sponsors</a></div>
      <p class="muted" style="margin-top:14px">UPI ID: <code>${UPI_ID}</code></p>
      <p class="muted">${esc(SUPPORTER.fine)} Step by step: ${a('/guides/supporter-ranks', 'claiming your rank')}.</p>
    </div>
    <figure style="margin:0;text-align:center"><img class="qr" src="/upi-qr.svg" width="200" height="200" alt="UPI QR code for ${UPI_ID}"><figcaption class="hand" style="margin-top:8px">scan with any UPI app</figcaption></figure>
  </section>
  <section class="section-tight"><div class="head"><h2>Other ways to help</h2></div><div class="grid g3">
    <article class="card"><h3>Tell a friend</h3><p class="muted">Most people find VoxelPort because a friend sent them the address.</p></article>
    <article class="card"><h3>Star it on GitHub</h3><p class="muted">Stars help other people trust the project. ${a(GITHUB_ORG, 'github.com/VOXELPORT')}</p></article>
    <article class="card"><h3>Report bugs</h3><p class="muted">A clear report with the log saves hours. ${a('/guides/error-reports-and-support', 'What to send')}</p></article>
  </div></section>
</div>`,
  };
}

// ─── About ────────────────────────────────────────────────────────────────────────────────────────────────────────
export function about() {
  return {
    path: '/about',
    title: 'About VoxelPort',
    description: 'Who makes VoxelPort, how it started with Local Miner, how it is built (and that it is built with an AI coding assistant), and the open-source projects it stands on.',
    section: '/about',
    crumbs: [['About', '/about']],
    jsonLd: [ORG_LD],
    body: `${hero('About', 'Made by a student who wanted to play with friends.', '')}
<div class="wrap read prose">
${ABOUT.map((s) => `<section id="${s.id}" style="margin-bottom:46px"><p class="kicker">${esc(s.kicker)}</p><h2 style="margin-top:0">${esc(s.title.charAt(0) + s.title.slice(1).toLowerCase().replace(/\.$/, ''))}</h2>${s.paras.map((p) => `<p>${esc(p)}</p>`).join('')}
${s.stack ? `<div class="table-wrap"><table><tbody>${s.stack.map(([k, v]) => `<tr><th scope="row">${k}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table></div>` : ''}
${s.credits ? `<ul>${s.credits.map(([k, v]) => `<li><strong>${esc(k)}</strong>: ${esc(v)}</li>`).join('')}</ul>` : ''}
${s.links ? `<div class="btns">${s.links.map(([l, h, p]) => `<a class="btn btn-sm${p ? ' btn-ink' : ''}" href="${h}" rel="noopener">${esc(l.charAt(0) + l.slice(1).toLowerCase())}</a>`).join('')}</div>` : ''}</section>`).join('')}
<div class="card team-card"><span class="avatar">${pixel('head1', { size: 34 })}</span><div><b>${DEV.name}</b> · ${DEV.handle}<br><span class="muted">${a(DEV.github, 'GitHub')} · ${a(DEV.linkedin, 'LinkedIn')} · ${DEV.email}</span></div></div>
<p class="muted" style="margin-top:24px">${esc(ABOUT_NOTE)}</p>
</div>`,
  };
}

// ─── Community ────────────────────────────────────────────────────────────────────────────────────────────────────
export function community() {
  return {
    path: '/community',
    title: 'Community and Discord',
    description: 'Join the VoxelPort Discord for help, releases and other players, and help build VoxelPort as a moderator, developer, tester, translator or guide writer.',
    section: '/community',
    crumbs: [['Community', '/community']],
    body: `${hero('Community', 'Come say hi.', esc(DISCORD_LINE), `<div class="btns" style="margin-top:22px"><a class="btn btn-ink" href="${DISCORD}" rel="noopener">Join the Discord</a><a class="btn" href="${INSTAGRAM}" rel="noopener">Instagram</a></div>`)}
<div class="wrap">
  <section class="grid g3">${DISCORD_PERKS.map((p) => feature(p.sprite, esc(p.title.charAt(0) + p.title.slice(1).toLowerCase()), esc(p.desc))).join('')}</section>
  <section class="section" id="team"><div class="head"><p class="kicker">Help build it</p><h2>We need people.</h2><p class="lede">${esc(TEAM_INTRO)}</p></div>
  <div class="grid g3">${TEAM_ROLES.map((r) => `<article class="card"><h3><span class="feat-icon">${pixel(r.sprite, { size: 24 })}</span> ${esc(r.title.charAt(0) + r.title.slice(1).toLowerCase())}</h3><p class="muted">${esc(r.body)}</p><p style="font-size:15px"><strong>You need:</strong> ${esc(r.asks)}</p></article>`).join('')}</div>
  <div class="grid g3" style="margin-top:30px">${TEAM_HOW.map((s) => `<article class="card"><h3>${esc(s.title)}</h3><p class="muted">${esc(s.body)}</p></article>`).join('')}</div>
  <aside class="callout callout-warn" style="margin-top:30px">${esc(TEAM_NOTE)}</aside></section>
</div>`,
  };
}

// ─── Legal ────────────────────────────────────────────────────────────────────────────────────────────────────────
export function legal() {
  return {
    path: '/legal',
    title: 'Legal: privacy notice, terms, license and trademarks',
    description: 'VoxelPort’s privacy notice (what the apps, relays and website handle), terms of use, MIT license and trademark notes, in plain words.',
    section: '/legal',
    crumbs: [['Legal', '/legal']],
    body: `${hero('The fine print', 'Legal and privacy.', 'How VoxelPort works, what data it handles, and what you can do with it, in plain words. Last updated ' + LEGAL_UPDATED + '.', `<div class="chips">${LEGAL_SECTIONS.map((s) => `<a class="chip" href="#${s.id}">${s.title}</a>`).join('')}</div>`)}
<div class="wrap read prose">${LEGAL_SECTIONS.map((s) => `<section id="${s.id}" style="scroll-margin-top:90px"><h2>${s.title}</h2>${s.html}<p class="muted mono" style="font-size:13px">Last updated: ${LEGAL_UPDATED}</p></section><hr>`).join('')}</div>`,
  };
}

// ─── Changelog ────────────────────────────────────────────────────────────────────────────────────────────────────
export function changelog() {
  return {
    path: '/changelog',
    title: 'Changelog',
    description: 'What changed in each VoxelPort desktop app release: macOS support, auto-sleep, the Los Angeles relay, the 2.0 rebuild and fixes.',
    section: '/changelog',
    crumbs: [['Changelog', '/changelog']],
    body: `${hero('Changelog', 'What’s new.', 'Every release of the desktop app. Full notes and files are on ' + a(GITHUB_APP + '/releases', 'GitHub') + '.')}
<div class="wrap read"><ol class="timeline">${CHANGELOG.map((r) => `<li id="v${r.version}"><h2>${r.version}${r.pre ? ' <span class="pill">beta</span>' : ''}${r.legacy ? ' <span class="pill">old app</span>' : ''}</h2><p class="muted mono" style="font-size:13px">${fmtDate(r.date)}${r.note ? ' · ' + esc(r.note) : ''} · ${a(`${GITHUB_APP}/releases/tag/${r.tag}`, 'release')}</p><ul class="prose" style="font-size:16.5px">${r.items.map(([k, t]) => `<li><strong>${k}:</strong> ${esc(t)}</li>`).join('')}</ul></li>`).join('')}</ol></div>`,
  };
}

// ─── Links: every VoxelPort address ───────────────────────────────────────────────────────────────────────────────
export function links(redirects) {
  const groups = [['site', 'Websites'], ['service', 'Services'], ['relay', 'Relays'], ['game', 'Game addresses (not web pages)'], ['sibling', 'Related projects']];
  return {
    path: '/links',
    title: 'All VoxelPort sites and addresses',
    description: 'Every VoxelPort web address and subdomain, what each one is for (cli, web, accounts, relays, play addresses), and where old voxelport.in links now go.',
    section: '/links',
    crumbs: [['All sites', '/links']],
    body: `${hero('Directory', 'Every VoxelPort address.', 'VoxelPort lives on a few subdomains. If a link or an address looks like VoxelPort but is not on this page, it is not ours.')}
<div class="wrap">
${groups.map(([k, title]) => `<section class="section-tight"><div class="cat-head"><h2>${title}</h2></div><div class="grid g2">${SUBDOMAINS.filter((s) => s.kind === k).map((s) => (s.url ? `<a class="guide-card" href="${s.url}" rel="noopener"><b>${s.host} ↗</b><span>${esc(s.what)}</span></a>` : `<div class="guide-card"><b class="mono" style="font-family:var(--mono);font-size:17px">${s.host}</b><span>${esc(s.what)}</span></div>`)).join('')}</div></section>`).join('')}
<section class="section-tight read"><h2>Old links on this site</h2><p>The old one-page site sent many addresses to the home page. They now go to their own pages:</p>
<div class="table-wrap"><table><thead><tr><th scope="col">Old address</th><th scope="col">Now</th></tr></thead><tbody>${redirects.map(([from, to]) => `<tr><td><code>${esc(from)}</code></td><td><a href="${to}">${esc(to)}</a></td></tr>`).join('')}</tbody></table></div>
<p class="muted">GitHub: ${a(GITHUB_ORG, 'github.com/VOXELPORT')}. Contact: ${CONTACT}.</p></section>
</div>`,
  };
}

// ─── Wiki index ───────────────────────────────────────────────────────────────────────────────────────────────────
export function guidesIndex(cats, guides) {
  return {
    path: '/guides',
    title: 'Guides and tutorials (VoxelPort wiki)',
    description: `${guides.length} step-by-step VoxelPort guides: install on Windows and Mac, make and share a Minecraft server, Bedrock crossplay, backups, plugins, mods and fixing problems.`,
    section: '/guides',
    crumbs: [['Guides', '/guides']],
    jsonLd: [{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'VoxelPort guides', url: `${SITE}/guides`, hasPart: guides.map((g) => ({ '@type': 'TechArticle', headline: g.title, url: `${SITE}/guides/${g.slug}` })) }],
    body: `${hero('The wiki', 'Guides and tutorials.', 'Everything about hosting with VoxelPort, step by step. Start at the top if you are new.', `<div class="search" style="margin-top:26px"><label class="sr" for="guide-search">Search the guides</label>${ICON.search}<input id="guide-search" type="search" placeholder="Search: bedrock, backup, crash, mac…" autocomplete="off"></div><div class="chips">${cats.map((c) => `<a class="chip" href="#${c.id}">${c.title}</a>`).join('')}</div>`)}
<div class="wrap">
${cats.map((c) => `<section class="cat" id="${c.id}"><div class="cat-head"><h2>${c.title}</h2><span>${c.guides.length} guides</span></div><p class="muted" style="margin-top:-6px">${c.blurb}</p><div class="grid g3">${c.guides.map((g) => `<a class="guide-card" href="/guides/${g.slug}" data-guide="${esc((g.title + ' ' + g.short + ' ' + (g.blurb || '') + ' ' + g.description + ' ' + c.title).toLowerCase())}"><b>${esc(g.short || g.title)}</b><span>${esc(g.blurb || g.description)}</span>${g.time ? `<small>${g.time} read</small>` : `<small>${g.lang === 'hi-Latn' ? 'Hinglish' : g.lang === 'de' ? 'Deutsch' : 'Explainer'}</small>`}</a>`).join('')}</div></section>`).join('')}
<div class="empty-search"><p>No guide matches that. Try fewer words, or ask in the ${a(DISCORD, 'Discord')}.</p></div>
</div>`,
  };
}

export function notFound() {
  return {
    path: '/404',
    title: 'Page not found',
    description: 'This page does not exist on voxelport.in.',
    noindex: true,
    body: `<section class="wrap section cta-end">${pixel('grass', { size: 80 })}<h1 style="font-size:clamp(44px,8vw,90px);margin-top:20px">Nothing here.</h1><p class="lede" style="margin:0 auto 26px">This page does not exist, or it moved. Try the guides, or search them.</p>
<form action="/guides" method="get" class="search" style="margin:0 auto 26px">${ICON.search}<label class="sr" for="q404">Search the guides</label><input id="q404" name="q" type="search" placeholder="Search the guides"></form>
<div class="btns"><a class="btn btn-ink" href="/">Home</a><a class="btn" href="/guides">Guides</a><a class="btn" href="/download">Download</a></div></section>`,
  };
}
