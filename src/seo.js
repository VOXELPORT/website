// Per-page SEO data, shared by the app (runtime <title>/meta updates) and by
// scripts/prerender.mjs (static HTML for each route, sitemap). Plain ESM, no JSX.

import { WIN_SMARTSCREEN, WIN_SMART_APP_CONTROL, WIN_VERIFY_HOW } from './release.js';
import { DISCORD } from './community.js';

export const SITE = 'https://voxelport.in';
export const OG_IMAGE = `${SITE}/og-image.png`;

export const PAGES = {
  home: {
    path: '/',
    title: 'VoxelPort — Minecraft Server Manager & Proxy App',
    description: 'Manage Minecraft servers on your own device and connect players through VoxelPort\u2019s relay network without complicated port forwarding.',
    heading: 'Your Minecraft Server. Your Control.',
    summary: [
      'VoxelPort is a free, open-source Minecraft server manager for Windows (and, in the terminal, Linux). It creates or imports a Minecraft: Java Edition server that runs on your own device, installs the right Java for you, and connects it to a VoxelPort relay (a proxy), so friends can join without port forwarding and your home IP stays private. VoxelPort is not a hosting service: the relay carries connections only and provides no compute, storage or RAM.',
      'Friends join with plain Minecraft using a free address like play.voxelport.in:26137; supporters can claim a custom address like yourname.voxelport.in. Bedrock players on phones and consoles can join too, via one-click Geyser + Floodgate.',
    ],
    points: [
      'No port forwarding, works behind CGNAT',
      'Free address, custom names for supporters',
      'Java + Bedrock crossplay with one switch',
      'Vanilla, Paper, Fabric and modpacks',
      'Automatic Java install (Java 25 for Minecraft 26.1+)',
      'Live CPU, RAM and TPS, plus plain-English crash help',
      'Runs on your own Windows PC or Linux machine',
      'Free and MIT-licensed; you join our Discord server once to use the app',
      'A friendly Discord for help, servers and release news',
    ],
  },
  legal: {
    path: '/legal',
    title: 'License, Privacy & Terms — VoxelPort',
    description: 'VoxelPort’s MIT license, privacy notice, terms of use and trademark notes, in plain words: what data the app and relay handle, and what they never collect.',
    heading: 'VoxelPort legal & policies',
    summary: ['The MIT license, privacy notice, terms of use and trademark notes for the VoxelPort app and relay, in plain words.'],
  },
};

export const FAQ = [
  {
    q: 'Is VoxelPort a Minecraft hosting service?',
    a: 'No. VoxelPort is a Minecraft server manager and proxy app. Your server runs on your own computer, using your own CPU, RAM, storage and internet connection. VoxelPort manages it (create or import, versions, console, backups, plugins) and connects it to a relay so friends can join without port forwarding. If you need a server that runs while your device is off, you need a separate hosting provider.',
  },
  {
    q: 'What does the VoxelPort relay do?',
    a: 'The relay is a proxy that provides connectivity, not computing. Your server connects out to it, players connect to it, and it passes the traffic between them. It does not run your server, store your world or player data, or provide any CPU or RAM. That is why a free relay can work for everyone, and why your device has to stay on while people play.',
  },
  {
    q: 'Does the previous VoxelPort app have the Los Angeles relay and custom addresses on every relay?',
    a: 'The previous (Electron) app is not updated any more: it keeps the India and Europe relays, and custom addresses only on India. Los Angeles, custom addresses on every relay and Supporter+ voice chat on every relay are in the new app. In your current app press “Update to the new VoxelPort” and your servers, backups, ID and address come across.',
  },
  {
    q: 'Is there a VoxelPort relay in the USA?',
    a: 'Yes. VoxelPort has a relay in Los Angeles, next to the ones in India and Europe, so players in the US and Canada get a nearby relay. The Region setting in the app (Auto by default) measures all relays and uses the fastest, or you can choose Los Angeles by hand. Players join at play-la.voxelport.in with the port the app shows. Hosting is free with no port forwarding.',
  },
  {
    q: 'Is VoxelPort moving to a new app?',
    a: 'Yes. VoxelPort was rebuilt on newer technology: the new app (2.0, Windows) is about 3 MB instead of over 100 MB and does the same things, and new features only come to it. In your current app (1.18.0) press “Update to the new VoxelPort”: it downloads and checks the new app, installs it, brings your servers, backups, VoxelPort ID, address and settings across, then removes the old app. Your server folders and worlds are never touched, and if anything goes wrong the old app and your data stay as they are. You sign in with Discord once in the new app. Microsoft Store users: the Store cannot install another app, so download the new one from the download page, open it and use its banner to bring your data over, then remove the Store version.',
  },
  {
    q: 'Windows shows a warning or Smart App Control blocks the installer. What do I do?',
    a: [WIN_SMARTSCREEN, WIN_SMART_APP_CONTROL, WIN_VERIFY_HOW].join(' '),
  },
  {
    q: 'How do I host a Minecraft server without port forwarding?',
    a: 'Install VoxelPort, create or import a server, press Start and then Make public. VoxelPort connects your server out to its relay, which gives you a public address. Players connect to the relay, so nothing has to be opened on your router.',
  },
  {
    q: 'Is VoxelPort really free?',
    a: 'Yes. The app and the relay are free and open source under the MIT license. There are no ads or player limits, and players need no account. Hosts sign in with Discord and join our Discord server.',
  },
  {
    q: 'Do my friends need to install anything?',
    a: 'No. Java players use normal Minecraft: Java Edition and paste your address into Multiplayer → Add Server. Bedrock players use their normal game too.',
  },
  {
    q: 'Is there a relay in Europe?',
    a: 'Yes. VoxelPort has a relay in India and one in Europe (from app version 1.11). The Region setting is on Auto by default and picks the faster one for you; you can also choose a region by hand. Custom addresses (a supporter perk) work on every relay in the new desktop app; an address stays on the relay where it was claimed.',
  },
  {
    q: 'Does it work behind DS-Lite or CGNAT?',
    a: 'Yes. DS-Lite and CGNAT block incoming IPv4 connections, which breaks port forwarding. VoxelPort needs no incoming connection: your PC connects out to the relay, so it works on those connections too.',
  },
  {
    q: 'Can Bedrock players on phones and consoles join?',
    a: 'Yes. Turn on “Let Bedrock players join” in your server’s settings and VoxelPort installs Geyser and Floodgate for you (Paper and Fabric servers). Bedrock players join on the same address and port.',
  },
  {
    q: 'Can I get my own server address?',
    a: 'Yes, as a supporter. Supporters can claim a custom name so players join with yourname.voxelport.in, with no port number needed in Java Edition. Everyone gets a free address like play.voxelport.in:26137.',
  },
  {
    q: 'Does it work with mods, plugins and modpacks?',
    a: 'Yes. VoxelPort can set up Vanilla, Paper and Fabric servers, import any server folder you already have, or put any server that is already running online.',
  },
  {
    q: 'Does VoxelPort hide my home IP address?',
    a: 'Yes. Players only ever connect to the relay, never to your PC, so your home IP address isn’t exposed to them.',
  },
  {
    q: 'Where can I get help or ask a question?',
    a: `In the VoxelPort Discord (${DISCORD}): ask in #help, suggest features, and hear about every release first. Friends who only play need no Discord at all; hosts sign in with Discord in the app. There are also step-by-step guides on this site.`,
  },
  {
    q: 'How do I keep my address when I get a new PC?',
    a: 'Back it up first. In the app, open Address backup and choose a passphrase of at least 12 characters. The app locks your address key with it on your device and saves only the locked copy to your Discord account, so VoxelPort cannot read it and cannot recover a forgotten passphrase. On the new PC, sign in with Discord, open Address backup and restore it. It needs the latest version of the app.',
  },
  {
    q: 'How is VoxelPort different from playit.gg or ngrok?',
    a: 'VoxelPort is built for Minecraft: it sets up the server and Java for you, adds Bedrock crossplay and a free public address (custom names for supporters), asks hosts to sign in with Discord and join our server instead of making a password account, and is fully open source.',
  },
];

/** JSON-LD for the home page. */
export function homeJsonLd() {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'VoxelPort',
      url: `${SITE}/`,
      image: OG_IMAGE,
      description: PAGES.home.description,
      applicationCategory: 'UtilitiesApplication',
      applicationSubCategory: 'Minecraft server manager and proxy',
      operatingSystem: 'Windows 10, Windows 11, Linux',
      softwareVersion: '2.0.0',
      downloadUrl: ['https://github.com/VOXELPORT/VoxelPort-App/releases/latest'],
      featureList: [
        'Create and manage a Minecraft server that runs on your own Windows PC or Linux machine',
        'Connect it through a relay so friends join without port forwarding',
        'Works behind CGNAT (Jio, Airtel, mobile data)',
        'Runs on your own hardware: no start queue and no cloud resource limits',
        'Free address, custom names for supporters',
        'Java + Bedrock crossplay (Geyser + Floodgate)',
        'Vanilla, Paper, Fabric and modpacks',
        'Automatic Java install',
        'Live CPU, RAM and TPS, plain-English crash help',
      ],
      keywords: 'minecraft server manager, minecraft proxy, minecraft server without port forwarding, aternos alternative, minecraft server india, java bedrock crossplay',
      isAccessibleForFree: true,
      license: 'https://opensource.org/licenses/MIT',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@type': 'Organization', name: 'VoxelPort', url: `${SITE}/`, logo: `${SITE}/logo.png`, sameAs: ['https://www.instagram.com/voxelport.in/', DISCORD] },
      sameAs: ['https://github.com/VOXELPORT/VoxelPort-App', 'https://www.instagram.com/voxelport.in/', DISCORD],
    },
    { '@context': 'https://schema.org', '@type': 'WebSite', name: 'VoxelPort', url: `${SITE}/` },
  ];
}

/** JSON-LD for the questions shown on the page. */
export function faqJsonLd() {
  return [{
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  }];
}

// ─── Runtime helpers (browser only) ─────────────────────────────────────────

function setMeta(selector, attr, value) {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

/** Title, description and path for a route key ('home', 'legal' or 'notfound'). */
export function pageMeta(page) {
  if (page === 'notfound') {
    return {
      path: typeof window !== 'undefined' ? window.location.pathname : '/404',
      title: 'Page Not Found — VoxelPort',
      description: PAGES.home.description,
    };
  }
  return PAGES[page] || PAGES.home;
}

/** Updates <title> and the page-specific meta tags after a client-side route change. */
export function applyPageMeta(page) {
  const p = pageMeta(page);
  const url = SITE + p.path;
  document.title = p.title;
  // The page follows the visitor's chosen site language
  // (recorded by language.js; pages whose body is English-only mark their <main lang="en">).
  document.documentElement.lang = document.documentElement.dataset.siteLang || 'en';
  setMeta('meta[name="description"]', 'content', p.description);
  setMeta('link[rel="canonical"]', 'href', url);
  setMeta('meta[property="og:url"]', 'content', url);
  setMeta('meta[property="og:title"]', 'content', p.title);
  setMeta('meta[property="og:description"]', 'content', p.description);
  setMeta('meta[name="twitter:title"]', 'content', p.title);
  setMeta('meta[name="twitter:description"]', 'content', p.description);
}

/** True when a click uses modifier keys or a non-primary mouse button (new tab/window). */
export function isModifiedClick(e) {
  return !!(e && (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || (e.button !== undefined && e.button !== 0)));
}

/** Client-side navigation to a site path (e.g. "/servers" or "/#features"). */
export function navigate(href) {
  if (href === window.location.pathname + window.location.hash) return;
  window.history.pushState(null, '', href);
  window.dispatchEvent(new PopStateEvent('popstate'));
}
