import { useEffect } from 'react';
import { Nav, Footer } from './ui.jsx';
import { SITE_NAV } from './content.js';
import { EXAMPLE_ADDR } from './data.js';

const SECTIONS = [
  ['mit-license', 'MIT License', 'var(--grass)'],
  ['privacy-notice', 'Privacy', 'var(--red)'],
  ['terms-of-use', 'Terms', 'var(--gold)'],
  ['trademarks', 'Trademarks', 'var(--diamond)'],
];

const UPDATED = 'November 2026';

/** Scroll to a section id without changing the hash route. */
function jump(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function LegalPage({ onBack }) {
  // Deep links look like /legal#privacy-notice.
  useEffect(() => {
    const target = window.location.hash.slice(1);
    if (target) setTimeout(() => jump(target), 50);
    else window.scrollTo(0, 0);
  }, []);

  const back = (e) => { e?.preventDefault(); onBack(e); };

  return (
    <div className="zine hb">
      <Nav links={SITE_NAV} relay={null} onLogo={back} />

      <main lang="en" id="main-content" tabIndex={-1} className="wrap legal" style={{ maxWidth: 860, paddingTop: 60, paddingBottom: 100 }}>
        <span className="kicker">The fine print</span>
        <h1 style={{ fontSize: 'clamp(60px, 10vw, 120px)', fontWeight: 400, lineHeight: .95, marginTop: 10 }}>
          <span className="c-title" data-text="LEGAL &">LEGAL &amp;</span><br />
          <span className="c-title green" data-text="POLICIES">POLICIES</span>
        </h1>
        <p className="lede" style={{ marginTop: 22 }}>
          How VoxelPort works, what data it handles, and what you can do with it — in plain words.
        </p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 26 }}>
          {SECTIONS.map(([id, label, color], i) => (
            <button key={id} className="chip" onClick={() => jump(id)}
              style={{ background: color, cursor: 'pointer', transform: `rotate(${i % 2 ? 1.5 : -1.5}deg)`, color: '#07090c' }}>
              {label.toUpperCase()}
            </button>
          ))}
        </div>

        {/* ── MIT LICENSE ── */}
        <Section id="mit-license" n="01" title="MIT LICENSE" color="var(--grass)">
          <p>Copyright © 2026 trazhub (Garv Verma).</p>
          <p>
            Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated
            documentation files (the “Software”), to deal in the Software without restriction, including without limitation the
            rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit
            persons to whom the Software is furnished to do so, subject to the following conditions:
          </p>
          <p>The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.</p>
          <p className="typewriter" style={{ fontSize: 14, color: 'var(--muted)' }}>
            THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE
            WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
            COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR
            OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
          </p>
          <Callout color="var(--grass)">
            The license files live with the code:{' '}
            <a href="https://github.com/VOXELPORT/voxelport-agent/blob/main/LICENSE" target="_blank" rel="noreferrer">agent</a>,{' '}
            <a href="https://github.com/VOXELPORT/VoxelPort-App/blob/main/LICENSE" target="_blank" rel="noreferrer">apps</a> and{' '}
            <a href="https://github.com/VOXELPORT/relay/blob/main/LICENSE" target="_blank" rel="noreferrer">relay</a>. Study it, fork it, improve it.
          </Callout>
        </Section>

        {/* ── PRIVACY ── */}
        <Section id="privacy-notice" n="02" title="PRIVACY NOTICE" color="var(--red)">
          <p>
            VoxelPort is a desktop app for Windows and macOS, an agent, a web dashboard, a terminal app and relay servers. This notice
            says what data they handle and where it goes; “the app” means the desktop app. The Android app and Fabric mod are closed;
            what is said here about “the app” still applies if you keep using one.
          </p>

          <Sub color="var(--red)">Stored on your computer</Sub>
          <p>
            The agent keeps its keys in its data folder, and the apps keep their device token in their user-data folder (encrypted
            with your operating system’s keychain where available). Nothing is stored on your players’ machines.
          </p>
          <Table rows={[
            ['What', 'Contents', 'Purpose', 'Kept'],
            ['Device token', 'An auto-generated vp_… key', 'Identifies your host to the relay so you keep the same address', 'Until you delete it'],
            ['Discord session', 'A random key from the accounts service', 'Keeps this app signed in with Discord', 'Until you sign out'],
            ['Address backup (optional)', 'Your device token, locked on your device with a passphrase only you know', 'Lets you get the same address back on a new PC or phone', 'Until you delete it'],
            ['Settings', 'Relay URL, ports, your server list (app)', 'Remembers your setup', 'Until you delete it'],
          ]} />

          <Sub color="var(--red)">Discord sign-in</Sub>
          <p>
            To run tunnels with the VoxelPort agent, the terminal app or an older VoxelPort app, or through VoxelPort in PocketMC, you sign in with Discord and must be a member of the VoxelPort Discord server. Sign-in runs on
            Discord’s own page; VoxelPort receives your permanent Discord ID, your display name and whether you are in the server. It
            does not receive or keep your email address, your password or any Discord access token. The accounts service stores that ID, your
            display name, your membership status, a hash of your app session and the 12-character ID of your device token. Players who
            only join a server never sign in. Ask in the Discord server to have this data deleted.
          </p>

          <Sub color="var(--red)">The agent and web dashboard</Sub>
          <p>
            When you approve an agent, the accounts service keeps the name you give it, its operating system, its version and when it
            was last seen. For each tunnel it keeps the name, type, local address and port, region, public address and state, and up to
            200 recent log lines, with web links and IP addresses removed. Deleting a tunnel, or removing an agent, deletes its records.
            A linking code that is not approved expires after 10 minutes.
          </p>

          <Sub color="var(--red)">Address backup</Sub>
          <p>
            Address backup is optional. When you use it, the app locks your device token with a passphrase you choose, on your own device,
            and sends only the locked copy to the accounts service, which keeps one per account. VoxelPort cannot read it and cannot recover a
            forgotten passphrase. You can delete the backup from the app at any time, or ask in the Discord server.
          </p>

          <Sub color="var(--red)">Linked servers, ranks and tips</Sub>
          <p>
            When you link a server to your account, the accounts service keeps its 12-character ID. For linked servers it records the number of
            players, connections and bytes per minute (never player names or IP addresses) and deletes those counts after 30 days, to show you
            your server’s insights. If you tip VoxelPort you pay in your own UPI app, so VoxelPort never sees your bank details or UPI PIN.
            If you send us a UPI transaction ID to get a Supporter rank, we keep that ID, the amount, the dates and the rank you were given, so an
            admin can check the tip by hand. A payment screenshot, if you send one, is private and deleted 60 days after it has been reviewed. Support requests
            and community pages you create are kept with your account until you ask for them to be deleted.
          </p>

          <Sub color="var(--red)">Sent to the relay</Sub>
          <p>
            For the India relay, hosts connect to <Code>wss://direct.voxelport.in:26499</Code> first and fall back to <Code>wss://relay.voxelport.in</Code>
            (routed through Cloudflare) if that fails. For the Europe relay, hosts connect to <Code>wss://eu.voxelport.in</Code>, and for the Los Angeles relay to <Code>wss://la.voxelport.in</Code>. Players connect to{' '}
            <Code>play.voxelport.in:&lt;port&gt;</Code> (India), <Code>play-eu.voxelport.in:&lt;port&gt;</Code> (Europe) or <Code>play-la.voxelport.in:&lt;port&gt;</Code> (Los Angeles).
          </p>
          <Table rows={[
            ['When', 'Data', 'Why'],
            ['You start hosting', 'Your device token', `Registers your host; the relay assigns a public address like ${EXAMPLE_ADDR}`],
            ['A player joins', 'Minecraft game traffic (Java, and Bedrock if you turned it on)', 'The relay passes bytes between the player and your server. It does not read or store packet contents.'],
            ['Someone connects to a custom tunnel (Supporters)', 'That game’s network traffic', 'The relay passes bytes between them and your computer. It does not read or store packet contents.'],
            ['While hosting', 'A periodic ping', 'Keeps the connection alive and measures relay ping'],
            ['You claim a custom address', 'The name you pick, linked to a one-way hash of your device token', 'Publishes yourname.voxelport.in in public DNS. Kept until you remove it, or after 60 days unused.'],
            ['You list your server (opt-in)', 'Server name, description, version, game mode, player count', 'Shown in VoxelPort’s public server list only while your server is public. Never stored.'],
          ]} />

          <Sub color="var(--red)">What the relay logs</Sub>
          <p>
            For abuse prevention and capacity planning the relay writes a short line per hosting session to its server log: the first
            8 characters of your token, the public port, how long the session lasted, how many player connections it had, and how
            many bytes went through. It does <b>not</b> log IP addresses, player names, chat or any game content. On the Europe relay the server log is kept in memory only: it disappears when the server restarts and is never kept longer than 7 days. Until 20 October 2026 the system log of the India relay could also record the IP address of a connection that failed its secure handshake (for example a port scanner); that is no longer logged, and older entries are deleted when the server rotates its logs.
          </p>

          <Sub color="var(--red)">Discord status</Sub>
          <p>
            If the Discord desktop app is running, the VoxelPort app shows a status line on your Discord profile while your server is
            online, like “Hosting a Paper server · 3 players online”. It contains only the server type, the version and the number of
            players online. Your server name, address and player names are never included. The app hands this to your own Discord app on
            your computer; it is not sent to VoxelPort’s relay or website. Discord shows it to people who can see your profile, and its
            own privacy policy applies. The line disappears when your server stops or the app closes.
          </p>

          <Sub color="var(--red)">Never collected</Sub>
          <List items={[
            'Your email address, your password or any Discord access token',
            'Minecraft chat, inventories, worlds or other game data',
            'Location, device fingerprints or hardware IDs',
            'Analytics, telemetry or crash reports from the app',
          ]} />

          <Sub color="var(--red)">IP addresses</Sub>
          <p>
            Any internet connection reveals your IP address to the server you connect to, so the relay sees the IP of hosts and
            players while they are connected. It uses it only to enforce per-IP connection limits and keeps it in memory for the
            length of the connection. On the Cloudflare route, Cloudflare also sees it as the network carrier.
          </p>

          <Sub color="var(--red)">This website</Sub>
          <p>
            The site is hosted by Vercel, which serves each request and so sees your IP address. It uses Vercel Web Analytics and
            Speed Insights to count page views and measure loading speed, without cookies. Fonts are served from this site. Your
            browser fetches the relays’ public status and our uptime figures to show them on the page. Links to Discord, Instagram
            and GitHub leave this site: once you click one, that service’s own privacy policy applies, and VoxelPort does not
            see who clicked.
          </p>

          <Sub color="var(--red)">Ads</Sub>
          <p>
            Some pages may show ads served by Google AdSense, which is how we cover the relay's hosting bill.
            Google sets cookies and may use information about your visits to this and other sites to choose which ad to show
            and to measure how it performed; it may also use identifiers tied to your Google account if you are signed in. This
            happens under Google's own privacy policy and ad settings, not VoxelPort's: see{' '}
            <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer">
              How Google uses information from sites that use its services
            </a>{' '}
            and manage personalization at{' '}
            <a href="https://adssettings.google.com/" target="_blank" rel="noreferrer">adssettings.google.com</a>. VoxelPort
            itself never sells or hands your data to advertisers; Google is the only ad partner, and it collects this directly
            in your browser, not through us.
          </p>

          <Sub color="var(--red)">Where the relay is</Sub>
          <p>
            There are <b>three relays: one in India, one in Europe and one in Los Angeles</b> (rented servers) — VoxelPort is free and self-funded, so that’s what we can run.
            You choose the region for each tunnel in the agent’s dashboard; the apps pick the closer one. Hosts and players near a relay get the best ping (often under 50 ms);
            South America and the US east coast typically see more. The accounts service runs on a rented server in Europe, and accounts.voxelport.in is served through Cloudflare. Custom addresses (a supporter perk) are available on all three relays and stay on the relay where they were claimed. More regions may come if the project grows — support it on{' '}
            <a href="https://github.com/sponsors/VOXELPORT" target="_blank" rel="noreferrer">GitHub Sponsors</a>.
          </p>

          <Sub color="var(--red)">Who is responsible, and your rights</Sub>
          <p>
            VoxelPort is run by Garv Verma, an individual and student in India, who decides why and how the data above is handled
            (the “controller” in privacy law). Reason for handling it: running and protecting a free relay service (legitimate
            interests). The relays are in India, Europe and Los Angeles; a connection goes to the relay the app picked for you, so your IP
            address can be processed in any of those places, in memory only. The Europe relay runs on a rented server at a hosting
            provider in Europe, which only provides the machine; the Los Angeles relay runs on a rented server at a hosting provider in the US, which likewise only provides the machine. On the India relay’s Cloudflare route, Cloudflare is the network carrier.
          </p>
          <p>
            Wherever you live, you can ask us what we hold about you, ask us to delete it, object to how it is handled, or complain to
            your local data-protection authority. Email <Code>traz@voxelport.in</Code> and we will answer. Because the relay keeps
            no IP addresses or player names after a connection ends, there is usually nothing about a player to look up; the only
            stored items are the ones in the tables above (a hashed token for custom addresses, and the public server-list entry if
            you opted in).
          </p>

          <Sub color="var(--red)">Sharing &amp; deleting</Sub>
          <p>
            VoxelPort never sells or hands any of the data above to advertisers or anyone else. The only third party involved
            with ads is Google AdSense on the website, described above, which collects directly in your browser rather than
            through data VoxelPort gives it. For the agent, remove it on web.voxelport.in, run <Code>voxelport-agent uninstall</Code> and delete its data folder.
            For an app, uninstall it and remove its user-data folder; for the Fabric mod, delete <Code>config/voxelport/</Code> from
            your Minecraft folder.
          </p>

          <Callout color="var(--red)">Questions about data? Email <Code>traz@voxelport.in</Code>.</Callout>
          <Updated />
        </Section>

        {/* ── TERMS ── */}
        <Section id="terms-of-use" n="03" title="TERMS OF USE" color="var(--gold)">
          <p>By installing or using the VoxelPort agent, apps or relay, you agree to these terms. If you don’t, please don’t use VoxelPort.</p>

          <Sub color="var(--gold)">1 · What VoxelPort is</Sub>
          <p>
            A free, open-source tool that connects a game server you run to players over the internet through a relay, without port
            forwarding. It is built for Minecraft, is not a server-hosting service and is not affiliated with Mojang or Microsoft.
            VoxelPort Supporters can also forward other games’ multiplayer servers that they run themselves, with the agent or from
            PocketMC. The Android app and Fabric mod are closed and get no more updates or fixes.
          </p>

          <Sub color="var(--gold)">2 · Your responsibilities</Sub>
          <List items={[
            'Run legitimate server software, and follow the Minecraft EULA or the other game’s terms.',
            'Be old enough in your country to agree to these terms (or have a parent or guardian agree).',
            'Keep your device token and agent keys private — they control your relay addresses.',
          ]} />

          <Sub color="var(--gold)">2a · Discord membership</Sub>
          <p>
            To host with the agent, the terminal app or an older VoxelPort app you sign in with Discord and must be a member of the VoxelPort Discord server, where updates,
            giveaways and help are posted. If you leave the server, hosting publicly can stop working until you rejoin. Friends who
            join your server need no account.
          </p>

          <Sub color="var(--gold)">2b · Supporter ranks</Sub>
          <p>
            VoxelPort has no paid plans and no subscriptions. If you want to help keep the relay online you can send a tip by UPI; nothing renews and
            nothing is debited automatically. As a thank-you, an admin switches on a Supporter or Supporter+ rank for your account or linked server by
            hand (in the desktop app, Supporter+ includes automatic voice chat on Paper and Fabric servers). A rank also allows tunnels for other games, described above. A rank is a thank-you, not something you buy, and it can be
            taken back if it is misused. Free use is never affected.
          </p>

          <Sub color="var(--gold)">3 · Don’t use VoxelPort to</Sub>
          <List items={[
            'Host or distribute pirated Minecraft content.',
            'Flood or abuse the relay, or open automated connections.',
            'Tunnel anything other than game multiplayer. Without a Supporter rank, only Minecraft.',
            'Reach or offer remote desktop or shell access, file sharing, mail, databases, proxies or VPNs, websites or login pages, or malware or its control.',
            'Use someone else’s token or impersonate another host.',
            'Send malicious, illegal or harmful content.',
          ]} />

          <Sub color="var(--gold)">4 · Availability &amp; warranty</Sub>
          <p>
            VoxelPort is best-effort and provided “as is”. The relay can go offline for maintenance or unexpected reasons and
            sessions can drop without notice. We are not responsible for lost worlds, progress or connection problems —
            always keep your own backups. Other games are not tested with VoxelPort and some will not work through it.
          </p>

          <Sub color="var(--gold)">5 · Suspension</Sub>
          <p>You are responsible for what runs behind your address. Tokens or accounts used to break these terms can be blocked from the relay, and a tunnel can be closed without notice if it breaks them or harms the service for others. Free use has no payment to refund. If you tipped and your rank was not switched on, ask in the Discord server and it will be checked. Tips are voluntary and are not refundable.</p>

          <Sub color="var(--gold)">5a · Reporting illegal content or abuse</Sub>
          <p>
            The relay passes game traffic between players and hosts without reading or storing it. Servers shown on the public
            server list are checked when reported. To report illegal content, a server that breaks these terms, or an infringement of
            your rights, email <Code>traz@voxelport.in</Code> with the server’s address and what is wrong. We remove listings and
            block tokens that break the law or these terms, and we answer valid requests from authorities at the same address.
          </p>

          <Sub color="var(--gold)">6 · Forks &amp; changes</Sub>
          <p>
            The code is MIT-licensed, so you can fork and modify it. Forks must not pretend to be official VoxelPort software,
            or use the official relay without permission. These terms may change; continuing to use VoxelPort after an update means
            you accept it.
          </p>

          <Callout color="var(--gold)">Questions about these terms? Email <Code>traz@voxelport.in</Code>.</Callout>
          <Updated />
        </Section>

        {/* ── TRADEMARKS ── */}
        <Section id="trademarks" n="04" title="TRADEMARKS" color="var(--diamond)">
          <p>
            VoxelPort is an independent, unofficial project. It is not affiliated with, endorsed or sponsored by any of the trademark
            holders below. All trademarks belong to their owners.
          </p>
          <Table rows={[
            ['Name', 'Owner', 'How VoxelPort uses it'],
            ['Minecraft', 'Mojang AB / Microsoft', 'To describe what VoxelPort is for. VoxelPort ships no Minecraft code or assets.'],
            ['Fabric', 'The Fabric Project', 'A server type the terminal app and older apps can set up for you.'],
            ['Java', 'Oracle', 'The runtime Minecraft servers use.'],
            ['Geyser, Floodgate', 'GeyserMC', 'Installed on request so Bedrock players can join.'],
            ['Modrinth', 'Rinth, Inc.', 'Where Fabric versions of Geyser, Floodgate and Fabric API are downloaded from.'],
            ['GitHub', 'Microsoft', 'Where the source code and downloads are hosted.'],
            ['Discord', 'Discord Inc.', 'Sign-in for people who run tunnels, and where the VoxelPort community chats. Players do not need it.'],
            ['Cloudflare', 'Cloudflare, Inc.', 'Network provider for the website and the fallback relay route.'],
          ]} />
          <p>
            The VoxelPort name, logo and relay infrastructure belong to trazhub (Garv Verma). The code is MIT-licensed, but the name and
            branding may not be used for unofficial forks without permission. You need your own legitimate copy of Minecraft and must
            accept the <a href="https://www.minecraft.net/eula" target="_blank" rel="noreferrer">Minecraft EULA</a> to run a server.
          </p>
          <Callout color="var(--diamond)">Think we’re misusing a trademark you own? Email <Code>traz@voxelport.in</Code> and we’ll fix it.</Callout>
          <Updated />
        </Section>
      </main>

      <Footer />
    </div>
  );
}

function Section({ id, n, title, color, children }) {
  return (
    <section id={id} className="panel legal-section" style={{ scrollMarginTop: 90 }}>
      <div className="legal-head" style={{ background: color, color: color === 'var(--red)' ? 'var(--card)' : 'var(--ink)' }}>
        <span className="pixel" style={{ fontSize: 15 }}>#{n}</span>
        <h2 className="h-display" style={{ fontSize: 'clamp(34px, 5vw, 50px)', color: 'inherit' }}>{title}</h2>
      </div>
      <div className="legal-body">{children}</div>
    </section>
  );
}

const Sub = ({ children, color }) => (
  <h3 className="h-display" style={{ fontSize: 28, marginTop: 14, display: 'flex', alignItems: 'center', gap: 10 }}>
    <span style={{ width: 14, height: 14, background: color, border: '2.5px solid var(--ink)', flex: 'none' }} />{children}
  </h3>
);
const Code = ({ children }) => <code className="typewriter" style={{ fontWeight: 700, background: 'var(--paper-2)', border: '2px solid var(--ink)', padding: '0 6px', fontSize: '.92em', overflowWrap: 'anywhere' }}>{children}</code>;
const Callout = ({ children, color }) => <div className="sticker" style={{ background: color, textTransform: 'none', letterSpacing: 0, fontSize: 15, fontFamily: 'var(--body)', fontWeight: 600, lineHeight: 1.6, padding: '14px 18px', transform: 'rotate(-.4deg)', color: color === 'var(--red)' ? 'var(--card)' : 'var(--ink)' }}>{children}</div>;
const List = ({ items }) => <ul className="ticks">{items.map((t) => <li key={t}>{t}</li>)}</ul>;
const Updated = () => <p className="typewriter" style={{ fontSize: 13, color: 'var(--muted)' }}>Last updated: {UPDATED}</p>;

function Table({ rows }) {
  const [head, ...body] = rows;
  return (
    <div className="table-scroll" style={{ overflowX: 'auto' }}>
      <table className="table legal-table">
        <thead><tr>{head.map((h) => <th key={h}>{h.toUpperCase()}</th>)}</tr></thead>
        <tbody>{body.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}
