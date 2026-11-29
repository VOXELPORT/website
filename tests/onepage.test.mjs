// The website is one page (plus the legal page). Every address that used to be a page must forward somewhere real,
// because installed apps, search results and old posts still point at them.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.join(import.meta.dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');

const OLD = ['/features', '/compare', '/faq', '/download', '/terminal', '/support', '/community', '/about', '/team',
  '/new-app', '/status', '/uptime', '/servers', '/guides', '/blog', '/guides/:slug*', '/blog/:slug*'];

test('every removed address forwards to the home page or one of its sections', () => {
  const { redirects } = JSON.parse(read('vercel.json'));
  const page = read('src/Landing.jsx') + read('src/Sections.jsx');
  for (const source of OLD) {
    const rule = redirects.find((r) => r.source === source);
    assert.ok(rule, `${source} has no redirect`);
    assert.match(rule.destination, /^\/(#[\w-]+)?$/, `${source} -> ${rule.destination}`);
    assert.equal(rule.permanent, false, `${source}: temporary, so it can be undone`);
    const anchor = rule.destination.slice(2);
    if (anchor) assert.ok(page.includes(`id="${anchor}"`), `${source} points at #${anchor}, which is not on the page`);
  }
});

test('every in-page link has a section to land on', () => {
  const page = read('src/Landing.jsx') + read('src/Sections.jsx');
  const all = page + read('src/V2Shell.jsx') + read('src/content.js');
  for (const [, anchor] of all.matchAll(/['"]\/?#([a-z][\w-]*)['"]/g)) {
    if (anchor === 'main-content' || /^[0-9a-f]{6}$/.test(anchor)) continue; // a colour, not a link
    assert.ok(page.includes(`id="${anchor}"`), `a link points at #${anchor}, which is not on the page`);
  }
});

test('no source file still links to a removed page', () => {
  const src = path.join(root, 'src');
  const files = fs.readdirSync(src).filter((f) => /\.(js|jsx)$/.test(f) && f !== 'App.jsx');
  const gone = /(?:href=|href: |, )['"](\/(?:features|compare|faq|download|terminal|support|community|about|team|new-app|status|uptime|servers|guides|blog))(?:['"#/])/;
  for (const f of files) assert.doesNotMatch(read(`src/${f}`), gone, f);
});
