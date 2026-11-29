// The lower half of the one-page site: what used to be separate pages. English only, as those pages were.
import { useEffect, useState } from 'react';
import { DL_WIN, GITHUB_APP, DISCORD, UPI_ID, UPI_LINK } from './data.js';
import { FAQ } from './seo.js';
import { FEATURES, TABLE, COMPARE, NEWAPP_STEPS, NEWAPP_OTHER } from './content.js';
import { SUPPORTER, GITHUB_SPONSORS } from './support.js';
import { RELEASES, fmtDate, fmtMB, WIN_SMARTSCREEN, WIN_SMART_APP_CONTROL, WIN_VERIFY_COMMAND } from './release.js';
import { TERMINAL_SITE, TERMINAL_INSTALL } from './terminal.js';
import { DEV, LOCALMINER, FRIEND, TEAM_INTRO } from './about.js';
import './home/sections.css';

/** A closed block that opens by itself when the address points at it (old links land here). */
function Fold({ id, title, children }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const check = () => { if (window.location.hash === `#${id}`) setOpen(true); };
    check();
    window.addEventListener('hashchange', check);
    window.addEventListener('popstate', check);
    return () => { window.removeEventListener('hashchange', check); window.removeEventListener('popstate', check); };
  }, [id]);
  return (
    <details className="op-fold" open={open} onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary>{title}</summary>
      <div className="op-fold-body">{children}</div>
    </details>
  );
}

function Copy({ value }) {
  const [copied, setCopied] = useState(false);
  const copy = () => navigator.clipboard?.writeText(value).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1600); }, () => {});
  return (
    <div className="op-cmd">
      <code>{value}</code>
      <button type="button" className="h4-btn" onClick={copy}>{copied ? 'Copied' : 'Copy'}</button>
    </div>
  );
}

function Head({ kicker, children }) {
  return <header className="h4-head"><p className="h4-kicker">{kicker}</p><h2>{children}</h2></header>;
}

export function AllFeatures() {
  return (
    <div id="all-features" className="op-anchor" lang="en">
      <Fold id="all-features" title="All features">
        <div className="op-grid">
          {FEATURES.map((f) => <div key={f.title}><h3 className="op-small">{f.title}</h3><p>{f.desc}</p></div>)}
        </div>
      </Fold>
    </div>
  );
}

export default function Sections() {
  const win = RELEASES.windows;
  return (
    <div lang="en">
      <section className="h4-sec" id="download">
        <div className="h4-wrap">
          <Head kicker="Free · join our Discord">Get VoxelPort.</Head>
          <div className="op-grid">
            <div className="op-card">
              <h3>Windows app {win.version}</h3>
              <p>Creates, imports or tunnels your server, and installs the Java it needs. {win.requirements[0]}. {fmtMB(win.sizeBytes)}, released {fmtDate(win.releasedOn)}.</p>
              <div className="h4-actions">
                <a href={DL_WIN} className="h4-btn h4-btn-primary">Download for Windows</a>
                <a href={GITHUB_APP} className="h4-btn" target="_blank" rel="noreferrer">Source</a>
              </div>
            </div>
            <div className="op-card" id="terminal">
              <h3>Terminal app (beta)</h3>
              <p>For Linux, a VPS or a Raspberry Pi, and Windows. Run the command, then type <code>vp</code>.</p>
              {TERMINAL_INSTALL.map((i) => <div key={i.title}><span className="op-label">{i.title}</span><Copy value={i.command} /></div>)}
              <p><a href={TERMINAL_SITE} target="_blank" rel="noreferrer">Install script and checksums</a></p>
            </div>
            <div className="op-card">
              <h3>Just the tunnel</h3>
              <p>The VoxelPort agent gives a server you already run a public address. It does not install or manage Minecraft servers.</p>
              <div className="h4-actions"><a href="https://cli.voxelport.in/agent/" className="h4-btn">Install the agent</a></div>
            </div>
          </div>

          <Fold id="verify" title="Check the download before you run it">
            <p>The installer is not code-signed yet, so Windows shows an unknown publisher. Open PowerShell in the download folder, run <code>{WIN_VERIFY_COMMAND}</code> and compare the result with <a href={win.checksumsUrl} target="_blank" rel="noreferrer">SHA256SUMS.txt</a>.</p>
            <p>SHA-256 of {win.version}: <code className="op-hash">{win.sha256}</code></p>
            <p>No beta of the window app is current: {win.version} is a stable release. <a href={win.releaseUrl} target="_blank" rel="noreferrer">Release notes</a></p>
            <p>{WIN_SMARTSCREEN}</p>
            <p>{WIN_SMART_APP_CONTROL}</p>
          </Fold>
          <div id="new-app" className="op-anchor">
            <Fold id="new-app" title="Already use VoxelPort 1.x? Move to the new app">
              {[...NEWAPP_STEPS, ...NEWAPP_OTHER].map((n) => <div key={n.title}><h3 className="op-small">{n.title}</h3><p>{n.body}</p></div>)}
            </Fold>
          </div>
          <p className="op-note">The VoxelPort Android app and Fabric mod are discontinued. If you already have them they keep working, but they get no more updates or fixes.</p>
        </div>
      </section>

      <section className="h4-sec" id="compare">
        <div className="h4-wrap">
          <Head kicker={`Checked ${fmtDate(COMPARE.verifiedOn)}`}>How it compares.</Head>
          <div className="op-scroll">
            <table className="op-table">
              <thead><tr><th scope="col">Feature</th><th scope="col">VoxelPort</th><th scope="col">playit.gg</th><th scope="col">ngrok</th><th scope="col">Port forwarding</th></tr></thead>
              <tbody>
                {TABLE.map(([feature, ...cells]) => <tr key={feature}><th scope="row">{feature}</th>{cells.map((c, i) => <td key={i} className={c.k}>{c.t}</td>)}</tr>)}
              </tbody>
            </table>
          </div>
          <p className="op-note">Sources: {COMPARE.sources.map(([name, url], i) => <span key={url}>{i > 0 && ', '}<a href={url} target="_blank" rel="noreferrer">{name}</a></span>)}. “Not checked” means we did not verify it.</p>
        </div>
      </section>

      <section className="h4-sec" id="faq">
        <div className="h4-wrap">
          <Head kicker="Your questions">FAQ.</Head>
          {FAQ.map((f) => <details key={f.q} className="op-fold"><summary>{f.q}</summary><div className="op-fold-body"><p>{f.a}</p></div></details>)}
        </div>
      </section>

      <section className="h4-sec" id="support">
        <div className="h4-wrap">
          <Head kicker="Keep it free">Support VoxelPort.</Head>
          <div className="op-grid">
            <div className="op-card op-qr">
              <h3>India: UPI</h3>
              <img src="/upi-qr.svg" width="180" height="180" loading="lazy" alt={`UPI QR code for ${UPI_ID}`} />
              <Copy value={UPI_ID} />
              <div className="h4-actions"><a href={UPI_LINK} className="h4-btn">Pay with UPI</a></div>
            </div>
            <div className="op-card">
              <h3>Outside India</h3>
              <p>Use GitHub Sponsors: card or PayPal, one-time or monthly.</p>
              <div className="h4-actions"><a href={GITHUB_SPONSORS} className="h4-btn" target="_blank" rel="noreferrer">GitHub Sponsors</a></div>
              <p>No money? Tell a friend who hosts Minecraft, star the project on GitHub, or report bugs in the Discord.</p>
            </div>
          </div>
          <div id="supporters" className="op-anchor">
            <p className="op-lead">{SUPPORTER.intro}</p>
            <div className="op-grid">
              {SUPPORTER.tiers.map((t) => <div key={t.name} className="op-card"><h3>{t.name} · ₹{t.inr}+</h3><ul>{t.perks.map((p) => <li key={p}>{p}</li>)}</ul></div>)}
            </div>
            <p><b>How:</b> {SUPPORTER.how}</p>
            <p className="op-note">{SUPPORTER.fine}</p>
          </div>
        </div>
      </section>

      <section className="h4-sec" id="community">
        <div className="h4-wrap">
          <Head kicker="Our home base">Community and team.</Head>
          <div className="op-grid">
            <div className="op-card">
              <h3>Discord</h3>
              <p>Where people ask for help, show their servers and hear about releases first. You never need to give anyone your Minecraft or Microsoft password: if someone asks, it is a scam.</p>
              <div className="h4-actions"><a href={DISCORD} className="h4-btn h4-btn-discord" target="_blank" rel="noopener noreferrer">Join the Discord</a></div>
            </div>
            <div className="op-card" id="about">
              <h3>Who makes it</h3>
              <p>VoxelPort is made by <a href={DEV.github} target="_blank" rel="noreferrer">{DEV.name}</a> in India, with <a href={FRIEND.github} target="_blank" rel="noreferrer">{FRIEND.name}</a> on the servers. It grew out of <a href={LOCALMINER.github} target="_blank" rel="noreferrer">Local Miner</a>.</p>
              <p>Contact: <a href={`mailto:${DEV.email}`}>{DEV.email}</a></p>
            </div>
            <div className="op-card" id="team">
              <h3>Join the team</h3>
              <p>{TEAM_INTRO}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
