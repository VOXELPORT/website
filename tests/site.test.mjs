import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { render, frontMatter, inline } from '../scripts/lib/md.mjs';

const root = path.join(import.meta.dirname, '..');
const guidesDir = path.join(root, 'content/guides');

test('guide metadata works with Windows line endings', () => {
  const guide = '---\ntitle: My server\n---\nHello';
  assert.deepEqual(frontMatter(guide.replaceAll('\n', '\r\n')), frontMatter(guide));
});

test('every guide has a title, a short label and a description of sensible length', () => {
  for (const f of fs.readdirSync(guidesDir).filter((x) => /\.(md|html)$/.test(x))) {
    const { data } = frontMatter(fs.readFileSync(path.join(guidesDir, f), 'utf8'));
    assert.ok(data.title, `${f}: title`);
    assert.ok(data.short, `${f}: short`);
    assert.ok(data.description && data.description.length >= 70 && data.description.length <= 200, `${f}: description is ${data.description?.length} characters`);
  }
});

test('the Markdown renderer escapes HTML in text and code', () => {
  assert.equal(inline('a <b> & `x<y>`'), 'a &lt;b&gt; &amp; <code>x&lt;y&gt;</code>');
  const { html } = render('```sh\necho "<hi>"\n```');
  assert.match(html, /&lt;hi&gt;/);
  assert.ok(!html.includes('<hi>'));
});

test('headings get ids and land in the table of contents', () => {
  const { html, toc } = render('## Make it public\n\ntext\n\n### Sub');
  assert.match(html, /<h2 id="make-it-public">/);
  assert.deepEqual(toc, [{ id: 'make-it-public', text: 'Make it public' }]);
});

test('numbered lists become steps and callouts get their kind', () => {
  const { html } = render('1. one\n2. two\n\n> **Warning:** careful');
  assert.match(html, /<ol class="steps">/);
  assert.match(html, /callout-warn/);
});

test('outside links get rel=noopener, site links do not', () => {
  assert.match(inline('[x](https://github.com)'), /rel="noopener"/);
  assert.ok(!inline('[x](/download)').includes('rel='));
});
