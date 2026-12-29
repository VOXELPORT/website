// The legal page (/legal): license, privacy notice, terms and trademarks. The anchors (#mit-license, #privacy-notice,
// #terms-of-use, #trademarks) are linked from the apps, so they must never change.
import { EXAMPLE_ADDR, CONTACT } from './links.js';

export const LEGAL_UPDATED = 'December 2026';

const c = (s) => `<code>${s}</code>`;
const table = (rows) => {
  const [head, ...body] = rows;
  return `<div class="table-wrap"><table><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${body.map((r) => `<tr>${r.map((v, i) => (i ? `<td>${v}</td>` : `<th scope="row">${v}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`;
};
const list = (items) => `<ul class="ticks">${items.map((t) => `<li>${t}</li>`).join('')}</ul>`;
const note = (html) => `<p class="note">${html}</p>`;
const ext = (href, label) => `<a href="${href}" rel="noopener">${label}</a>`;

export const LEGAL_SECTIONS = [
  {
    id: 'mit-license',
    title: 'MIT License',
    html: `
<p>Copyright © 2026 trazhub (Garv Verma).</p>
<p>Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the “Software”), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:</p>
<p>The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.</p>
<p class="mono-block">THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.</p>
${note(`The license files live with the code: ${ext('https://github.com/VOXELPORT/voxelport-agent/blob/main/LICENSE', 'agent')}, ${ext('https://github.com/VOXELPORT/VoxelPort-App/blob/main/LICENSE', 'apps')} and ${ext('https://github.com/VOXELPORT/relay/blob/main/LICENSE', 'relay')}. Study it, fork it, improve it.`)}`,
  },
  {
    id: 'privacy-notice',
    title: 'Privacy notice',
    html: `
<p>VoxelPort is a desktop app for Windows (an earlier Mac version is no longer updated), an agent, a web dashboard and relay servers. This notice says what data they handle and where it goes; “the app” means the desktop app. The terminal app, Android app and Fabric mod are closed; what is said here about “the app” still applies if you keep using one.</p>
<h3>Stored on your computer</h3>
<p>The agent keeps its keys in its data folder, and the apps keep their device token in their user-data folder (encrypted with your operating system’s keychain where available). Nothing is stored on your players’ machines.</p>
${table([
  ['What', 'Contents', 'Purpose', 'Kept'],
  ['Device token', 'An auto-generated vp_… key', 'Identifies your host to the relay so you keep the same address', 'Until you delete it'],
  ['Discord session', 'A random key from the accounts service', 'Keeps this app signed in with Discord', 'Until you sign out'],
  ['Address backup (optional)', 'Your device token, locked on your device with a passphrase only you know', 'Lets you get the same address back on a new PC or phone', 'Until you delete it'],
  ['Google Drive sign-in (optional, desktop app)', 'A Google refresh token, kept only if your operating system can encrypt it (otherwise only until the app closes)', 'Lets the app copy your world backups into your own Google Drive', 'Until you disconnect'],
  ['Settings', 'Relay URL, ports, your server list (app)', 'Remembers your setup', 'Until you delete it'],
])}
<h3>Discord sign-in</h3>
<p>To run tunnels with the desktop app, the VoxelPort agent or an older VoxelPort app (including the closed terminal app), or through VoxelPort in PocketMC, you sign in with Discord and must be a member of the VoxelPort Discord server. Sign-in runs on Discord’s own page; VoxelPort receives your permanent Discord ID, your display name and whether you are in the server. It does not receive or keep your email address, your password or any Discord access token. The accounts service stores that ID, your display name, your membership status, a hash of your app session and the 12-character ID of your device token. Players who only join a server never sign in. Ask in the Discord server to have this data deleted.</p>
<h3>The agent and web dashboard</h3>
<p>When you approve an agent, the accounts service keeps the name you give it, its operating system, its version and when it was last seen. For each tunnel it keeps the name, type, local address and port, region, public address and state, and up to 200 recent log lines, with web links and IP addresses removed. So that your dashboard can show them, agent 3 also sends how many players are connected (a number, not who they are), the delay to the relay, whether your server answers on its port, the last connection or update problem, and the ports of Minecraft servers it finds running on that computer; only the latest values are kept. Agent 3 also asks cli.voxelport.in for new versions every few hours. Deleting a tunnel, or removing an agent, deletes its records. A linking code that is not approved expires after 10 minutes.</p>
<p>If you add a Minecraft server to the agent (${c('voxelport-agent server add')}), agent 3.1 also sends what you need to control it on the dashboard: its name, type and port, whether it runs and since when, the names of the players on it, and its last problem. While you have its console open there, the last 100 lines are sent too, with web links, IP addresses and passwords the agent recognises removed. A console can show chat. The accounts service holds only the latest state, in memory, and shows it only to you; it is gone when the service restarts or you remove the computer. Commands you type and your PIN go through the service to your agent and are not saved there; the agent keeps the PIN only as a salted hash on your computer. So that you can spot something you did not do, the service keeps for 30 days what was asked of your servers and when: start, stop, restart, a kick with the player’s name, and the first word of a typed command.</p>
<h3>Address backup</h3>
<p>Address backup is optional. When you use it, the app locks your device token with a passphrase you choose, on your own device, and sends only the locked copy to the accounts service, which keeps one per account. VoxelPort cannot read it and cannot recover a forgotten passphrase. You can delete the backup from the app at any time, or ask in the Discord server.</p>
<h3>Cloud backups in Google Drive</h3>
<p>Cloud backups are optional. If you connect Google Drive in the desktop app, the app signs in to Google directly and asks only for the ${c('drive.file')} permission, which lets it see and change only the files it creates, never the rest of your Drive. It uploads your server’s backup files (your world, server.jar and player lists) straight from your computer into a “VoxelPort Backups” folder in your own Drive, and downloads them again when you restore. These files never pass through VoxelPort’s servers, and VoxelPort has no access to your Drive or your Google account. The app does not use your Google data for anything else, does not share it, and does not use it for ads or to train AI. Disconnecting in the app deletes the sign-in from your computer and revokes the app’s access at Google; the backups stay in your Drive until you delete them. VoxelPort’s use of information received from Google APIs follows the ${ext('https://developers.google.com/terms/api-services-user-data-policy', 'Google API Services User Data Policy')}, including its Limited Use requirements.</p>
<h3>Linked servers, ranks and tips</h3>
<p>When you link a server to your account, the accounts service keeps its 12-character ID. For linked servers it records the number of players, connections and bytes per minute (never player names or IP addresses) and deletes those counts after 30 days, to show you your server’s insights. If you tip VoxelPort you pay in your own UPI app, so VoxelPort never sees your bank details or UPI PIN. If you send us a UPI transaction ID to get a Supporter rank, we keep that ID, the amount, the dates and the rank you were given, so an admin can check the tip by hand. A payment screenshot, if you send one, is private and deleted 60 days after it has been reviewed. Support requests and community pages you create are kept with your account until you ask for them to be deleted.</p>
<h3>Sent to the relay</h3>
<p>For the India relay, hosts connect to ${c('wss://direct.voxelport.in:26499')} first and fall back to ${c('wss://relay.voxelport.in')} (routed through Cloudflare) if that fails. For the Europe relay, hosts connect to ${c('wss://eu.voxelport.in')}, and for the Los Angeles relay to ${c('wss://la.voxelport.in')}. Players connect to ${c('play.voxelport.in:&lt;port&gt;')} (India), ${c('play-eu.voxelport.in:&lt;port&gt;')} (Europe) or ${c('play-la.voxelport.in:&lt;port&gt;')} (Los Angeles).</p>
${table([
  ['When', 'Data', 'Why'],
  ['You start hosting', 'Your device token', `Registers your host; the relay assigns a public address like ${EXAMPLE_ADDR}`],
  ['A player joins', 'Minecraft game traffic (Java, and Bedrock if you turned it on)', 'The relay checks the first packet of the connection (the Minecraft handshake) and fixed packet headers to make sure it is a game, then passes bytes between the player and your server. It does not store packet contents.'],
  ['Someone connects to a custom tunnel (Supporters)', 'That game’s network traffic', 'The relay checks the first packet of the connection so it can refuse non-game services such as websites, proxies or remote access, then passes bytes between them and your computer. It does not store packet contents.'],
  ['While hosting', 'A periodic ping', 'Keeps the connection alive and measures relay ping'],
  ['You claim a custom address', 'The name you pick, linked to a one-way hash of your device token', 'Publishes yourname.voxelport.in in public DNS. Kept until you remove it, or after 60 days unused.'],
  ['You list your server (opt-in)', 'Server name, description, version, game mode, player count', 'Shown in VoxelPort’s public server list only while your server is public. Never stored.'],
])}
<h3>What the relay logs</h3>
<p>For abuse prevention and capacity planning the relay writes a short line per hosting session to its server log: the first 8 characters of your token, the public port, how long the session lasted, how many player connections it had, and how many bytes went through. It does <b>not</b> log IP addresses, player names, chat or any game content. While a tunnel is online the relay also counts, in memory, how many connections and packets it refused for that tunnel because they were not a game (numbers only, gone when the tunnel closes). On the Europe relay the server log is kept in memory only: it disappears when the server restarts and is never kept longer than 7 days. Until 20 October 2026 the system log of the India relay could also record the IP address of a connection that failed its secure handshake (for example a port scanner); that is no longer logged, and older entries are deleted when the server rotates its logs.</p>
<h3>Discord status</h3>
<p>If the Discord desktop app is running, the VoxelPort app shows a status line on your Discord profile while your server is online, like “Hosting a Paper server · 3 players online”. It contains only the server type, the version and the number of players online. Your server name, address and player names are never included. The app hands this to your own Discord app on your computer; it is not sent to VoxelPort’s relay or website. Discord shows it to people who can see your profile, and its own privacy policy applies. The line disappears when your server stops or the app closes.</p>
<h3>Never collected</h3>
${list([
  'Your email address, your password or any Discord access token',
  'Minecraft chat, inventories, worlds or other game data (the one exception is the console of a server you control from the dashboard, while you have it open)',
  'Location, device fingerprints or hardware IDs',
  'Usage analytics or crash reports from the app (the one notice we post is described under “Discord activity”)',
])}
<h3>Discord activity</h3>
<p>To run the service and catch misuse, the accounts service posts a message in a private channel that only VoxelPort’s operator can read when you open the app while signed in, when a tunnel comes online and when it stops. It shows your Discord name, picture and ID, your account number and rank, your country (worked out by Cloudflare from your connection) and the app or agent version. A tunnel message also shows the region and public address, for agent tunnels their name and the local address and port they forward to, and when it stops how long it ran, how many players and connections it had and how much data it carried. No message contains your IP address or a player’s name or IP address. The accounts service keeps the country and app last seen for each account; the messages stay in Discord until deleted.</p>
<h3>IP addresses</h3>
<p>Any internet connection reveals your IP address to the server you connect to, so the relay sees the IP of hosts and players while they are connected. It uses it only to enforce connection and rate limits, holds it in memory and does not write it to its logs. A player’s IP is dropped when they disconnect. A host’s IP can be held longer: a couple of minutes for the limit on connection attempts, and up to 24 hours after claiming a custom address, for the daily claim limit. On the Cloudflare route, Cloudflare also sees it as the network carrier.</p>
<p>VoxelPort allows one new account per internet connection. To check this and to find duplicate accounts, the accounts service keeps a keyed hash (a scrambled form) of the IP addresses your account signs in or runs an agent or app from, never the address itself. Each hash is deleted about 30 days after it was last seen. If a new account is refused, the Discord ID that was refused and the number of the account already using that connection are kept in the service’s admin record.</p>
<h3>This website</h3>
<p>The site runs on a rented server and is served through Cloudflare, so both handle each request, including your IP address. It uses no analytics or tracking scripts. Fonts are served from this site. Your browser fetches the relays’ public status, the public server list and our uptime figures to show them on the page, and the status page also times a request to each VoxelPort service from your browser. Links to Discord, Instagram and GitHub leave this site: once you click one, that service’s own privacy policy applies, and VoxelPort does not see who clicked.</p>
<h3>Ads</h3>
<p>Some pages may show ads served by Google AdSense, which is how we cover the relay's hosting bill. Google sets cookies and may use information about your visits to this and other sites to choose which ad to show and to measure how it performed; it may also use identifiers tied to your Google account if you are signed in. This happens under Google's own privacy policy and ad settings, not VoxelPort's: see ${ext('https://policies.google.com/technologies/partner-sites', 'How Google uses information from sites that use its services')} and manage personalization at ${ext('https://adssettings.google.com/', 'adssettings.google.com')}. VoxelPort itself never sells or hands your data to advertisers; Google is the only ad partner, and it collects this directly in your browser, not through us.</p>
<h3>Where the relay is</h3>
<p>There are <b>three relays: one in India, one in Europe and one in Los Angeles</b> (rented servers) — VoxelPort is free and self-funded, so that’s what we can run. You choose the region for each tunnel in the agent’s dashboard; the apps pick the closer one. Hosts and players near a relay get the best ping (often under 50 ms); South America and the US east coast typically see more. The accounts service runs on a rented server in Europe, and accounts.voxelport.in is served through Cloudflare. Custom addresses (a supporter perk) are available on all three relays and stay on the relay where they were claimed. More regions may come if the project grows — support it on ${ext('https://github.com/sponsors/VOXELPORT', 'GitHub Sponsors')}.</p>
<h3>Who is responsible, and your rights</h3>
<p>VoxelPort is run by Garv Verma, an individual and student in India, who decides why and how the data above is handled (the “controller” in privacy law). Reason for handling it: running and protecting a free relay service (legitimate interests). The relays are in India, Europe and Los Angeles; a connection goes to the relay the app picked for you, so your IP address can be processed in any of those places, in memory only. The Europe relay runs on a rented server at a hosting provider in Europe, which only provides the machine; the Los Angeles relay runs on a rented server at a hosting provider in the US, which likewise only provides the machine. On the India relay’s Cloudflare route, Cloudflare is the network carrier.</p>
<p>Wherever you live, you can ask us what we hold about you, ask us to delete it, object to how it is handled, or complain to your local data-protection authority. Email ${c(CONTACT)} and we will answer. Because the relay keeps no player IP addresses or player names after a connection ends, there is usually nothing about a player to look up; the only stored items are the ones in the tables above (a hashed token for custom addresses, and the public server-list entry if you opted in).</p>
<h3>Sharing &amp; deleting</h3>
<p>VoxelPort never sells or hands any of the data above to advertisers or anyone else. The only third party involved with ads is Google AdSense on the website, described above, which collects directly in your browser rather than through data VoxelPort gives it. For the agent, remove it on web.voxelport.in, run ${c('voxelport-agent uninstall')} and delete its data folder. For an app, uninstall it and remove its user-data folder; for the Fabric mod, delete ${c('config/voxelport/')} from your Minecraft folder.</p>
${note(`Questions about data? Email ${c(CONTACT)}.`)}`,
  },
  {
    id: 'terms-of-use',
    title: 'Terms of use',
    html: `
<p>By installing or using the VoxelPort agent, apps or relay, you agree to these terms. If you don’t, please don’t use VoxelPort.</p>
<h3>1 · What VoxelPort is</h3>
<p>A free, open-source tool that connects a game server you run to players over the internet through a relay, without port forwarding. It is built for Minecraft, is not a server-hosting service and is not affiliated with Mojang or Microsoft. VoxelPort Supporters can also forward other games’ multiplayer servers that they run themselves, with the agent or from PocketMC. The Android app and Fabric mod are closed and get no more updates or fixes.</p>
<h3>2 · Your responsibilities</h3>
${list([
  'Run legitimate server software, and follow the Minecraft EULA or the other game’s terms.',
  'Be old enough in your country to agree to these terms (or have a parent or guardian agree).',
  'Keep your device token and agent keys private — they control your relay addresses.',
])}
<h3>2a · Discord membership</h3>
<p>To host with the desktop app, the agent or an older VoxelPort app you sign in with Discord and must be a member of the VoxelPort Discord server, where updates, giveaways and help are posted. If you leave the server, hosting publicly can stop working until you rejoin. Friends who join your server need no account.</p>
<h3>2b · Supporter ranks</h3>
<p>VoxelPort has no paid plans and no subscriptions. If you want to help keep the relay online you can send a tip by UPI; nothing renews and nothing is debited automatically. As a thank-you, an admin switches on a Supporter or Supporter+ rank for your account or linked server by hand (in the desktop app, Supporter+ includes automatic voice chat on Paper and Fabric servers). A rank also allows tunnels for other games, described above. A rank is a thank-you, not something you buy, and it can be taken back if it is misused. Free use is never affected.</p>
<h3>3 · Don’t use VoxelPort to</h3>
${list([
  'Host or distribute pirated Minecraft content.',
  'Flood or abuse the relay, or open automated connections.',
  'Tunnel anything other than game multiplayer. Without a Supporter rank, only Minecraft.',
  'Reach or offer remote desktop or shell access, file sharing, mail, databases, proxies or VPNs, websites or login pages, or malware or its control.',
  'Use someone else’s token or impersonate another host.',
  'Send malicious, illegal or harmful content.',
])}
<h3>4 · Availability &amp; warranty</h3>
<p>VoxelPort is best-effort and provided “as is”. The relay can go offline for maintenance or unexpected reasons and sessions can drop without notice. We are not responsible for lost worlds, progress or connection problems — always keep your own backups. Other games are not tested with VoxelPort and some will not work through it.</p>
<h3>5 · Suspension</h3>
<p>You are responsible for what runs behind your address. The relays enforce the game-only rule automatically: traffic that is not a game the tunnel may carry is refused. Tokens or accounts used to break these terms can be blocked from the relay, and a tunnel can be closed without notice if it breaks them or harms the service for others. Free use has no payment to refund. If you tipped and your rank was not switched on, ask in the Discord server and it will be checked. Tips are voluntary and are not refundable.</p>
<h3>5a · Reporting illegal content or abuse</h3>
<p>The relay passes game traffic between players and hosts without reading or storing it. Servers shown on the public server list are checked when reported. To report illegal content, a server that breaks these terms, or an infringement of your rights, email ${c(CONTACT)} with the server’s address and what is wrong. We remove listings and block tokens that break the law or these terms, and we answer valid requests from authorities at the same address.</p>
<h3>6 · Forks &amp; changes</h3>
<p>The code is MIT-licensed, so you can fork and modify it. Forks must not pretend to be official VoxelPort software, or use the official relay without permission. These terms may change; continuing to use VoxelPort after an update means you accept it.</p>
${note(`Questions about these terms? Email ${c(CONTACT)}.`)}`,
  },
  {
    id: 'trademarks',
    title: 'Trademarks',
    html: `
<p>VoxelPort is an independent, unofficial project. It is not affiliated with, endorsed or sponsored by any of the trademark holders below. All trademarks belong to their owners.</p>
${table([
  ['Name', 'Owner', 'How VoxelPort uses it'],
  ['Minecraft', 'Mojang AB / Microsoft', 'To describe what VoxelPort is for. VoxelPort ships no Minecraft code or assets.'],
  ['Fabric', 'The Fabric Project', 'A server type the desktop app can set up for you.'],
  ['Java', 'Oracle', 'The runtime Minecraft servers use.'],
  ['Geyser, Floodgate', 'GeyserMC', 'Installed on request so Bedrock players can join.'],
  ['Modrinth', 'Rinth, Inc.', 'Where plugins, mods and the Fabric versions of Geyser, Floodgate and Fabric API are downloaded from.'],
  ['GitHub', 'Microsoft', 'Where the source code and downloads are hosted.'],
  ['Discord', 'Discord Inc.', 'Sign-in for people who host servers or run tunnels, and where the VoxelPort community chats. Players do not need it.'],
  ['Cloudflare', 'Cloudflare, Inc.', 'Network provider for the website and the fallback relay route.'],
])}
<p>The VoxelPort name, logo and relay infrastructure belong to trazhub (Garv Verma). The code is MIT-licensed, but the name and branding may not be used for unofficial forks without permission. You need your own legitimate copy of Minecraft and must accept the ${ext('https://www.minecraft.net/eula', 'Minecraft EULA')} to run a server.</p>
${note(`Think we’re misusing a trademark you own? Email ${c(CONTACT)} and we’ll fix it.`)}`,
  },
];
