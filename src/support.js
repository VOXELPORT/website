// One place for everything about supporting VoxelPort. The website renders it, and the build
// also writes it to https://voxelport.in/support.json, which the desktop and Android apps read
// (so hosting links and wording can change without shipping an app update).
//
// The donation target itself (the UPI ID, the GitHub Sponsors page) is NOT read from that file by
// the apps: it is built into them, so a changed website can never redirect anyone's tip.

export const CONTACT = 'traz@voxelport.in';

// International tips (outside India, where UPI doesn't work): GitHub Sponsors. Website-only, like UPI_LINK in
// data.js — not part of the SUPPORT object below, and so never written to support.json or read by the apps,
// for the same reason UPI isn't: a donation target must be built into the app, not fetched from the website,
// so the website can never silently redirect anyone's tip.
export const GITHUB_SPONSORS = 'https://github.com/sponsors/VOXELPORT';

// ─── Supporter perks ──────────────────────────────────────────────────────────────
// Everything free stays free: supporters get recognition and a few conveniences, never more
// capacity than anyone else, and nothing is taken away from free hosts.
export const SUPPORTER = {
  intro:
    'Minecraft tunnels stay free for everyone, with a free address like play.voxelport.in:26137. Tunnels for other games are a supporter perk, and supporters get a few extras as a thank-you.',
  tiers: [
    {
      name: 'Supporter',
      inr: 99,
      perks: [
        'Tunnels for other games, over TCP or UDP (game multiplayer only: no websites, proxies, VPNs or remote access)',
        'Desktop app: a custom address like yourname.voxelport.in, so Java players skip the port number',
      ],
    },
    {
      name: 'Supporter+',
      inr: 299,
      perks: [
        'Everything in Supporter',
        'Desktop app: a short address of 1–2 characters, like vp.voxelport.in',
        'Desktop app: automatic voice chat on Paper and Fabric servers',
      ],
    },
  ],
  how:
    `By UPI: tip any amount (₹99 or more for Supporter, ₹299 or more for Supporter+), then email ${CONTACT} with your UPI reference number and your Discord username. If you use the desktop app, add your server's address and VoxelPort ID. By GitHub Sponsors (outside India): sponsor any amount, then say so in #help on the Discord with the same details. Either way it's switched on by hand, usually within a day or two. Your VoxelPort ID must be linked to your Discord account (sign in to the app with Discord): ranks on IDs that aren't linked are removed.`,
  fine: 'Perks are a thank-you for a donation, not a purchase, and last as long as VoxelPort runs. If one is ever misused, for example to run something other than a game through a tunnel, it can be taken back.',
};

// ─── Paid hosting recommendations ─────────────────────────────────────────────────
// For people who outgrow a PC or phone that has to stay on. Add a host here once you have its
// referral link, then redeploy the site; the apps pick it up within a day. With no entries the
// apps show no hosting section at all.
//
//   { id: 'host-id',                 // lowercase letters, digits, dashes
//     name: 'Host name',
//     blurb: 'One short line on who it suits.',
//     url: 'https://…your referral link…',
//     for: ['desktop', 'android'],    // which app shows it (leave out for both)
//     affiliate: true }               // true if VoxelPort earns a commission
export const HOSTS = {
  intro: {
    desktop: 'Your PC has to stay on for friends to play. If you want a server that is up 24/7, a paid host is the easy way.',
    android: 'A phone sleeps, overheats and runs out of battery. If you want a server that is up 24/7, a paid host is the easy way.',
  },
  disclosure:
    "Some of these are affiliate links: VoxelPort may earn a commission if you sign up, at no extra cost to you. VoxelPort itself stays free either way.",
  items: [],
};

export const SUPPORT = { version: 1, contact: CONTACT, supporter: SUPPORTER, hosts: HOSTS };
