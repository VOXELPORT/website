// Per-page SEO data, shared by the app (runtime <title>/meta updates) and by
// scripts/prerender.mjs (static HTML for each route, sitemap). Plain ESM, no JSX.

import { CLOSED_APPS } from './agent.js';
import { RELEASES } from './release.js';
import { DISCORD } from './community.js';

export const SITE = 'https://voxelport.in';
export const OG_IMAGE = `${SITE}/og-image.png`;

export const PAGES = {
  home: {
    path: '/',
    title: 'VoxelPort: Public Address for Your Game Server, No Port Forwarding',
    description: 'Host a Minecraft server from your own computer with no port forwarding. Free desktop app for Windows and macOS, or the VoxelPort agent for a server you already run.',
    heading: 'Your world. Your hardware.',
    summary: [
      'VoxelPort is a free, open-source tunnel for game servers. The VoxelPort desktop app for Windows and macOS creates, runs and shares a Minecraft server for you; the VoxelPort agent (Windows or Linux) gives a server you already run a public address. Either way your computer connects to a VoxelPort relay, so friends can join without port forwarding and your home IP stays private. VoxelPort does not host or run your server: the relay only passes traffic between your computer and your players.',
      'You create and watch tunnels on web.voxelport.in. Minecraft Java and Bedrock tunnels are free; supporters can forward other games over TCP or UDP. You sign in with Discord and join our Discord server.',
    ],
    points: [
      'No port forwarding, works behind CGNAT',
      'Relays in India, Europe and Los Angeles',
      'Minecraft Java and Bedrock tunnels',
      'Other games over TCP or UDP for supporters',
      'Point your own domain at a tunnel',
      'Desktop app for Windows and macOS',
      'MIT-licensed app, agent and relay',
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
    q: 'What is VoxelPort?',
    a: 'A tunnel for game servers. The VoxelPort agent runs on your computer and connects your server to a VoxelPort relay, which gives it a public address. You do not have to open a port on your router.',
  },
  {
    q: 'Is VoxelPort a Minecraft hosting service?',
    a: 'No. Your server runs on your own computer, with your own CPU, RAM, storage and internet connection. The relay only passes traffic between your server and your players, so your computer has to stay on while people play.',
  },
  {
    q: 'Is there a desktop app?',
    a: 'Yes. The VoxelPort desktop app for Windows (10 and 11) and macOS (11 or newer, Apple silicon and Intel) creates, runs and shares a Minecraft server for you: Vanilla, Paper or Fabric, with Java installed automatically. Download it from the download section above. If you already run a server yourself, the agent gives it a public address instead. ' + CLOSED_APPS,
  },
  {
    q: 'How do I host a Minecraft server without port forwarding?',
    a: 'Start your Minecraft server. Install the VoxelPort agent, run it and approve it with Discord, then create a Minecraft tunnel on web.voxelport.in for your server’s port. Give your friends the address it shows.',
  },
  {
    q: 'Is VoxelPort really free?',
    a: 'Minecraft Java and Bedrock tunnels are free. Tunnels for other games need a Supporter rank. The agent and relay are open source under the MIT license.',
  },
  {
    q: 'How many tunnels can I have?',
    a: 'Up to 4 tunnels, run by up to 5 linked agents, on one account.',
  },
  {
    q: 'Do my friends need to install anything?',
    a: 'No. Players use their normal game and paste your address. They need no account.',
  },
  {
    q: 'Which regions are there?',
    a: 'India, Europe and Los Angeles. You pick the region when you create a tunnel.',
  },
  {
    q: 'Can I use my own domain?',
    a: 'Yes. web.voxelport.in shows the DNS record to add for a domain you own.',
  },
  {
    q: 'Does it work behind DS-Lite or CGNAT?',
    a: 'Yes. VoxelPort needs no incoming connection: your computer connects out to the relay.',
  },
  {
    q: 'Does VoxelPort hide my home IP address?',
    a: 'Yes. Players only connect to the relay, never directly to your computer.',
  },
  {
    q: 'Where can I get help?',
    a: `In the VoxelPort Discord (${DISCORD}). Friends who only play need no Discord; people who run tunnels sign in with Discord and join our Discord server.`,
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
      applicationSubCategory: 'Game server tunnel',
      operatingSystem: 'Windows, macOS, Linux',
      softwareVersion: RELEASES.windows.version,
      downloadUrl: [RELEASES.windows.downloadUrl, RELEASES.macos.downloadUrl, 'https://cli.voxelport.in/agent/'],
      featureList: PAGES.home.points,
      keywords: 'minecraft server without port forwarding, game server tunnel, playit alternative, minecraft proxy, minecraft server india, cgnat',
      isAccessibleForFree: true,
      license: 'https://opensource.org/licenses/MIT',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@type': 'Organization', name: 'VoxelPort', url: `${SITE}/`, logo: `${SITE}/logo.png`, sameAs: ['https://www.instagram.com/voxelport.in/', DISCORD] },
      sameAs: ['https://github.com/VOXELPORT/VoxelPort-App', 'https://github.com/VOXELPORT/voxelport-agent', 'https://www.instagram.com/voxelport.in/', DISCORD],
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
