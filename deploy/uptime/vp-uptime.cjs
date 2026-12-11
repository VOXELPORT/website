#!/usr/bin/env node
// vp-uptime: probes VoxelPort's public services once (run every minute by vp-uptime.timer) and keeps the history that
// https://voxelport.github.io/uptime shows. Output: /opt/voxelport-web/files/uptime.json (served as https://voxelport.in/dl/uptime.json).
// State (private): /var/lib/voxelport-uptime/state.json. Only public addresses are probed; nothing secret is stored or published.
'use strict';
const fs = require('fs');
const path = require('path');

const STATE_DIR = process.env.STATE_DIR || '/var/lib/voxelport-uptime';
const OUT = process.env.OUT || '/opt/voxelport-web/files/uptime.json';
const KEEP_DAYS = 90;
const KEEP_HOURS = 48;
const KEEP_INCIDENTS = 60;
const TIMEOUT_MS = 8000;
const UA = 'VoxelPortUptime/1.0 (+https://voxelport.in/uptime)';

const relayOnline = (j) => (j && j.online === true ? null : 'the relay says it is not online');
const TARGETS = [
  { key: 'relay-in', label: 'India relay', group: 'Relays', url: 'https://direct.voxelport.in:26499/api/status', json: relayOnline, note: 'direct route' },
  { key: 'relay-in-cf', label: 'India relay, Cloudflare route', group: 'Relays', url: 'https://relay.voxelport.in/api/status', json: relayOnline, note: 'used by older apps' },
  { key: 'relay-eu', label: 'Europe relay', group: 'Relays', url: 'https://eu.voxelport.in/api/status', json: relayOnline },
  { key: 'relay-la', label: 'Los Angeles relay', group: 'Relays', url: 'https://la.voxelport.in/api/status', json: relayOnline },
  { key: 'accounts', label: 'Discord sign-in (accounts)', group: 'Services', url: 'https://accounts.voxelport.in/api/app/config', json: (j) => (j && typeof j === 'object' ? null : 'unexpected reply') },
  { key: 'website', label: 'Website', group: 'Services', url: "https://voxelport.in/", expectText: true },
  { key: 'updates', label: 'App update feed', group: 'Services', url: 'https://voxelport.in/dl/android.json', json: (j) => (j && typeof j === 'object' ? null : 'unexpected reply') },
  { key: 'download', label: 'Windows download', group: 'Services', custom: checkDownload },
];

// The Windows download is checked without downloading it. GitHub counts every request that reaches a release file as a
// download, so probing the file itself once a minute added ~1,440 fake downloads a day (until 2026-12-11). Instead:
//  1. every 10 minutes, the latest release's file list from the GitHub API must have VoxelPort-Setup.exe, uploaded and
//     non-trivial in size (6 requests an hour: anonymous API calls, even a 304, count against a 60/hour limit), and
//  2. every minute, the public link must still redirect to that release's file. Only that first redirect is requested,
//     never the file, so it is not counted as a download.
const APP_REPO = 'VOXELPORT/VoxelPort-App';
const INSTALLER = 'VoxelPort-Setup.exe';
const API_EVERY_MS = 10 * 60000;
async function checkDownload(state) {
  const cache = (state.download = state.download || {});
  if (!cache.tag || Date.now() - (cache.checked || 0) >= API_EVERY_MS) await readRelease(cache);
  if (cache.problem) return cache.problem;
  const hop = await fetch(`https://github.com/${APP_REPO}/releases/latest/download/${INSTALLER}`, { method: 'HEAD', redirect: 'manual', headers: { 'user-agent': UA }, signal: AbortSignal.timeout(TIMEOUT_MS) });
  const to = hop.headers.get('location') || '';
  if (hop.status !== 302) return `the download link answered HTTP ${hop.status}`;
  // A newer release than the cached one: read the file list again now rather than in up to 10 minutes.
  if (!to.endsWith(`/releases/download/${cache.tag}/${INSTALLER}`)) {
    await readRelease(cache);
    if (cache.problem) return cache.problem;
    if (!to.endsWith(`/releases/download/${cache.tag}/${INSTALLER}`)) return `the download link does not lead to ${cache.tag}`;
  }
  return null;
}
async function readRelease(cache) {
  const headers = { 'user-agent': UA, accept: 'application/vnd.github+json' };
  if (cache.etag) headers['if-none-match'] = cache.etag;
  const res = await fetch(`https://api.github.com/repos/${APP_REPO}/releases/latest`, { headers, signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (res.status === 200) {
    const rel = await res.json();
    const asset = (rel.assets || []).find((a) => a.name === INSTALLER);
    cache.etag = res.headers.get('etag') || null;
    cache.tag = rel.tag_name || null;
    cache.problem = !asset ? `${INSTALLER} is missing from release ${rel.tag_name}` : asset.state !== 'uploaded' || asset.size < 1048576 ? `${INSTALLER} in ${rel.tag_name} is incomplete` : null;
  } else if (res.status !== 304) {
    // Rate-limited or GitHub trouble: keep the last answer for up to an hour rather than report the download as down.
    if (!cache.tag || Date.now() - (cache.checked || 0) > 3600000) throw Object.assign(new Error(`GitHub API ${res.status}`), { http: true });
  }
  if (res.status === 200 || res.status === 304) cache.checked = Date.now();
}

async function once(t, state) {
  const started = Date.now();
  try {
    if (t.custom) {
      const bad = await t.custom(state);
      return bad ? { ok: false, error: bad } : { ok: true, ms: Date.now() - started };
    }
    const res = await fetch(t.url, { method: t.method || 'GET', redirect: 'follow', signal: AbortSignal.timeout(TIMEOUT_MS), headers: { 'user-agent': 'VoxelPortUptime/1.0 (+https://voxelport.in/uptime)', 'cache-control': 'no-cache' } });
    if (!res.ok) return { ok: false, error: `HTTP ${res.status}` };
    if (t.json) {
      let j; try { j = JSON.parse(await res.text()); } catch { return { ok: false, error: 'unexpected reply' }; }
      const bad = t.json(j);
      if (bad) return { ok: false, error: bad };
    } else {
      await res.arrayBuffer().catch(() => {});
    }
    return { ok: true, ms: Date.now() - started };
  } catch (e) {
    return { ok: false, error: e && e.name === 'TimeoutError' ? 'timed out' : e && e.http ? e.message : 'could not connect' };
  }
}
// One retry after a short pause so a single dropped packet is not counted as an outage.
async function check(t, state) {
  const a = await once(t, state);
  if (a.ok) return a;
  await new Promise((r) => setTimeout(r, 3000));
  const b = await once(t, state);
  return b.ok ? b : { ok: false, error: b.error };
}

const dayKey = (ms) => new Date(ms).toISOString().slice(0, 10);
const hourKey = (ms) => new Date(ms).toISOString().slice(0, 13);

function load() {
  try { return JSON.parse(fs.readFileSync(path.join(STATE_DIR, 'state.json'), 'utf8')); } catch { return { since: Date.now(), targets: {}, incidents: [] }; }
}
function writeAtomic(file, text) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tmp = `${file}.tmp`;
  fs.writeFileSync(tmp, text, { mode: 0o644 });
  fs.renameSync(tmp, file);
}

function pct(buckets, from) {
  let u = 0, t = 0;
  for (const [k, v] of Object.entries(buckets)) if (k >= from) { u += v.u; t += v.t; }
  return t ? Math.round((u / t) * 10000) / 100 : null;
}

(async () => {
  const now = Date.now();
  const state = load();
  state.targets = state.targets || {};
  state.incidents = state.incidents || [];
  const results = await Promise.all(TARGETS.map(async (t) => [t, await check(t, state)]));
  for (const [t, r] of results) {
    const s = (state.targets[t.key] = state.targets[t.key] || { days: {}, hours: {}, up: null, since: now });
    for (const [bucket, key] of [[s.days, dayKey(now)], [s.hours, hourKey(now)]]) {
      const b = (bucket[key] = bucket[key] || { u: 0, t: 0 });
      b.t += 1;
      if (r.ok) b.u += 1;
    }
    if (s.up !== r.ok) {
      if (s.up !== null) {
        if (!r.ok) state.incidents.unshift({ key: t.key, label: t.label, start: now, end: null, error: r.error });
        else { const open = state.incidents.find((i) => i.key === t.key && i.end === null); if (open) open.end = now; }
      }
      s.up = r.ok; s.since = now;
    }
    s.ms = r.ok ? r.ms : null;
    s.error = r.ok ? null : r.error;
    // prune
    const dayLimit = dayKey(now - KEEP_DAYS * 86400000), hourLimit = hourKey(now - KEEP_HOURS * 3600000);
    for (const k of Object.keys(s.days)) if (k < dayLimit) delete s.days[k];
    for (const k of Object.keys(s.hours)) if (k < hourLimit) delete s.hours[k];
  }
  state.incidents = state.incidents.slice(0, KEEP_INCIDENTS);
  state.updated = now;
  writeAtomic(path.join(STATE_DIR, 'state.json'), JSON.stringify(state));

  const d24 = hourKey(now - 24 * 3600000), d7 = dayKey(now - 6 * 86400000), d30 = dayKey(now - 29 * 86400000), d90 = dayKey(now - 89 * 86400000);
  const out = {
    updated: now,
    since: state.since,
    targets: TARGETS.map((t) => {
      const s = state.targets[t.key];
      const days = Object.entries(s.days).sort(([a], [b]) => (a < b ? -1 : 1)).map(([d, v]) => ({ d, u: v.u, t: v.t }));
      return {
        key: t.key, label: t.label, group: t.group, note: t.note || '',
        up: s.up, since: s.since, ms: s.ms, error: s.error,
        pct24: pct(s.hours, d24), pct7: pct(s.days, d7), pct30: pct(s.days, d30), pct90: pct(s.days, d90),
        days,
      };
    }),
    incidents: state.incidents.map((i) => ({ key: i.key, label: i.label, start: i.start, end: i.end, error: i.error })),
  };
  writeAtomic(OUT, JSON.stringify(out));
})().catch((e) => { console.error('vp-uptime failed:', e && e.message); process.exit(1); });
