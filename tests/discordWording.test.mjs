import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.join(import.meta.dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const textFiles = [
  ...fs.readdirSync(path.join(root, 'src')).map((f) => `src/${f}`),
  ...fs.readdirSync(path.join(root, 'content/guides')).filter((f) => /\.(md|html)$/.test(f)).map((f) => `content/guides/${f}`),
  'scripts/lib/pages.mjs',
];

test('no page tells hosts that no account or signup is needed', () => {
  const old = [/No account needed/i, /no accounts and no paid plan/i, /No account, no card/i, /NO SIGNUP/, /Free · no signup/, /No account or login/i, /with no account and/i, /No account\. No hoops/i, /account nahi chahiye/i];
  // "Cracked (no account needed)" is the name of an app template about players, not hosts.
  for (const f of textFiles) for (const pattern of old) assert.ok(!pattern.test(read(f).replace(/Cracked \(no account needed\)/g, "")), `${f} still says ${pattern}`);
});

test('the privacy notice explains the Discord sign-in and what is kept', () => {
  const legal = read('src/legal.js');
  for (const phrase of ['Discord sign-in', 'permanent Discord ID', 'does not receive or keep your email address', 'Players who', 'Discord session']) assert.ok(legal.includes(phrase), phrase);
});

test('the main pages say Discord membership is part of hosting', () => {
  assert.match(read('scripts/lib/pages.mjs'), /join the VoxelPort Discord server/i);
  assert.match(read('content/guides/make-your-server-public.md'), /join the VoxelPort Discord server/i);
});

test('the legal page describes Discord membership, supporter ranks and tip data', () => {
  const legal = read('src/legal.js');
  for (const gone of ['Passwords, emails or accounts of any kind', 'The service is free, so no refunds apply']) assert.ok(!legal.includes(gone), gone);
  for (const phrase of ['Discord membership', 'Supporter ranks', 'UPI transaction ID', 'deleted 60 days', 'Cloudflare', 'voice chat', 'players, connections and bytes per minute']) assert.ok(legal.includes(phrase), phrase);
});

test('the legal anchors the apps link to are still there', () => {
  const legal = read('src/legal.js');
  for (const id of ['mit-license', 'privacy-notice', 'terms-of-use', 'trademarks']) assert.ok(legal.includes(`id: '${id}'`), id);
});
