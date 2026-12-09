// The lower half of the one-page site: download, comparison, questions, support and community. English only.
import { useState } from 'react';
import { AGENT_URL, DASHBOARD_URL, GITHUB_AGENT, DISCORD, UPI_ID, UPI_LINK } from './data.js';
import { FAQ } from './seo.js';
import { TABLE, COMPARE } from './content.js';
import { SUPPORTER, GITHUB_SPONSORS } from './support.js';
import { fmtDate, fmtMB, RELEASES, WIN_SMARTSCREEN, MAC_GATEKEEPER } from './release.js';
import { TERMINAL_SITE, TERMINAL_INSTALL } from './terminal.js';
import { AGENT_INSTALL, CLOSED_APPS } from './agent.js';
import { DEV, LOCALMINER, FRIEND, TEAM_INTRO } from './about.js';
import './home/sections.css';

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

export default function Sections() {
  return (
    <div lang="en">
      <section className="h4-sec" id="download">
        <div className="h4-wrap">
          <Head kicker="Free for Minecraft · join our Discord">Get VoxelPort.</Head>
          <div className="op-card" id="desktop">
            <h3>Desktop app · Windows and macOS</h3>
            <p>The easiest way: create a Vanilla, Paper or Fabric server (or import yours), press <b>Start</b>, then <b>Make public</b>. Friends paste the address into Minecraft. Version {RELEASES.windows.version}.</p>
            <div className="h4-actions">
              <a href={RELEASES.windows.downloadUrl} className="h4-btn h4-btn-primary">Download for Windows · {fmtMB(RELEASES.windows.sizeBytes)}</a>
              <a href={RELEASES.macos.downloadUrl} className="h4-btn h4-btn-primary">Download for macOS · {fmtMB(RELEASES.macos.sizeBytes)}</a>
              <a href={RELEASES.windows.releaseUrl} className="h4-btn" target="_blank" rel="noreferrer">Release notes and checksums</a>
            </div>
            <p className="op-note">{RELEASES.windows.requirements[0]}. {RELEASES.macos.requirements[0]}.</p>
            <details className="op-fold"><summary>Windows warns about the installer</summary><div className="op-fold-body"><p>{WIN_SMARTSCREEN}</p></div></details>
            <details className="op-fold"><summary>macOS blocks the first launch</summary><div className="op-fold-body"><p>{MAC_GATEKEEPER}</p></div></details>
          </div>
          <div className="op-grid">
            <div className="op-card">
              <h3>Already running a server? The agent</h3>
              <p>Gives a server you already run a public address. Run the command, then run <code>voxelport-agent</code> and open the link it shows. The program is not code-signed, so Windows may warn you.</p>
              {AGENT_INSTALL.map((i) => <div key={i.title}><span className="op-label">{i.title}</span><Copy value={i.command} /></div>)}
              <div className="h4-actions">
                <a href={AGENT_URL} className="h4-btn h4-btn-primary">Downloads and help</a>
                <a href={DASHBOARD_URL} className="h4-btn">My tunnels</a>
                <a href={GITHUB_AGENT} className="h4-btn" target="_blank" rel="noreferrer">Source</a>
              </div>
            </div>
            <div className="op-card" id="terminal">
              <h3>Terminal app (beta)</h3>
              <p>Also want the server set up for you? The terminal app creates, runs and shares a Minecraft server on Linux and Windows. Run the command, then type <code>vp</code>.</p>
              {TERMINAL_INSTALL.map((i) => <div key={i.title}><span className="op-label">{i.title}</span><Copy value={i.command} /></div>)}
              <p><a href={TERMINAL_SITE} target="_blank" rel="noreferrer">Install script and checksums</a></p>
            </div>
          </div>
          <p className="op-note" id="new-app">{CLOSED_APPS}</p>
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
