// A small Markdown renderer for the guides (content/guides/*.md). It understands what the guides use and nothing more:
//   front matter between --- lines (key: value)
//   ## and ### headings (they get ids for the table of contents)
//   paragraphs, - lists, 1. lists (shown as numbered steps)
//   > callouts; "> **Tip:** ...", "> **Note:** ...", "> **Warning:** ..." pick the colour
//   ```fenced code``` (shown with a copy button), `inline code`, **bold**, *italic*, [links](url), ![images](src "caption")
//   | tables |, and raw HTML lines (starting with <) passed through untouched
export function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export function slugify(s) {
  return s.toLowerCase().replace(/<[^>]+>/g, '').replace(/[`*_]/g, '').replace(/&[a-z]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function frontMatter(src) {
  src = src.replace(/\r\n/g, '\n');
  const m = /^---\n([\s\S]*?)\n---\n?/.exec(src);
  if (!m) return { data: {}, body: src };
  const data = {};
  for (const line of m[1].split('\n')) {
    const i = line.indexOf(':');
    if (i > 0) data[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^"(.*)"$/, '$1');
  }
  return { data, body: src.slice(m[0].length) };
}

export function inline(s) {
  const codes = [];
  let out = s.replace(/`([^`]+)`/g, (_, c) => `\u0000${codes.push(c) - 1}\u0000`);
  out = esc(out)
    .replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (_, alt, src) => `<img src="${src}" alt="${alt}" loading="lazy" decoding="async">`)
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, text, href) => {
      const outside = /^https?:\/\//.test(href) && !href.startsWith('https://voxelport.in');
      return `<a href="${href}"${outside ? ' rel="noopener"' : ''}>${text}</a>`;
    })
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[\s(])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>')
    .replace(/&lt;kbd&gt;(.+?)&lt;\/kbd&gt;/g, '<kbd>$1</kbd>');
  // eslint-disable-next-line no-control-regex
  return out.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${esc(codes[Number(i)])}</code>`);
}

const KINDS = { tip: 'tip', note: 'note', warning: 'warn', important: 'warn', 'good to know': 'note' };

export function render(md) {
  const lines = md.replace(/\r/g, '').split('\n');
  const html = [];
  const toc = [];
  let i = 0;
  const para = [];
  const flush = () => {
    if (para.length) html.push(`<p>${inline(para.join(' '))}</p>`);
    para.length = 0;
  };
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { flush(); i += 1; continue; }
    if (line.startsWith('```')) {
      flush();
      const lang = line.slice(3).trim();
      const code = [];
      i += 1;
      while (i < lines.length && !lines[i].startsWith('```')) { code.push(lines[i]); i += 1; }
      i += 1;
      const text = code.join('\n');
      html.push(`<div class="code"><pre${lang ? ` data-lang="${esc(lang)}"` : ''}><code>${esc(text)}</code></pre><button type="button" class="copy" data-copy="${esc(text)}">Copy</button></div>`);
      continue;
    }
    const h = /^(#{2,3})\s+(.*)$/.exec(line);
    if (h) {
      flush();
      const level = h[1].length;
      const text = inline(h[2]);
      const id = slugify(h[2]);
      if (level === 2) toc.push({ id, text: text.replace(/<[^>]+>/g, '') });
      html.push(`<h${level} id="${id}"><a class="anchor" href="#${id}" aria-hidden="true" tabindex="-1">#</a>${text}</h${level}>`);
      i += 1;
      continue;
    }
    if (line.startsWith('>')) {
      flush();
      const body = [];
      while (i < lines.length && lines[i].startsWith('>')) { body.push(lines[i].replace(/^>\s?/, '')); i += 1; }
      let text = body.join(' ');
      let kind = 'note';
      const k = /^\*\*([^*:]+):\*\*\s*/.exec(text);
      if (k && KINDS[k[1].toLowerCase()]) { kind = KINDS[k[1].toLowerCase()]; }
      html.push(`<aside class="callout callout-${kind}">${inline(text)}</aside>`);
      continue;
    }
    if (/^\|.*\|\s*$/.test(line)) {
      flush();
      const rows = [];
      while (i < lines.length && /^\|.*\|\s*$/.test(lines[i])) { rows.push(lines[i]); i += 1; }
      const cells = (r) => r.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
      const [head, , ...body] = rows;
      html.push(`<div class="table-wrap"><table><thead><tr>${cells(head).map((c) => `<th scope="col">${inline(c)}</th>`).join('')}</tr></thead><tbody>${body.map((r) => `<tr>${cells(r).map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
      continue;
    }
    if (/^(-|\d+\.)\s+/.test(line)) {
      flush();
      const ordered = /^\d+\./.test(line);
      const items = [];
      while (i < lines.length && (/^(-|\d+\.)\s+/.test(lines[i]) || (/^\s{2,}\S/.test(lines[i]) && items.length))) {
        if (/^\s{2,}\S/.test(lines[i])) items[items.length - 1] += ' ' + lines[i].trim();
        else items.push(lines[i].replace(/^(-|\d+\.)\s+/, ''));
        i += 1;
      }
      const tag = ordered ? 'ol' : 'ul';
      html.push(`<${tag}${ordered ? ' class="steps"' : ''}>${items.map((t) => `<li>${inline(t)}</li>`).join('')}</${tag}>`);
      continue;
    }
    if (/^!\[[^\]]*\]\([^)]+\)\s*$/.test(line)) {
      flush();
      const m = /^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/.exec(line);
      html.push(`<figure class="shot"><img src="${m[2]}" alt="${esc(m[1])}" loading="lazy" decoding="async">${m[3] ? `<figcaption>${inline(m[3])}</figcaption>` : ''}</figure>`);
      i += 1;
      continue;
    }
    if (line.startsWith('<')) {
      flush();
      const raw = [];
      while (i < lines.length && lines[i].trim()) { raw.push(lines[i]); i += 1; }
      html.push(raw.join('\n'));
      continue;
    }
    para.push(line.trim());
    i += 1;
  }
  flush();
  return { html: html.join('\n'), toc };
}

/** Plain text of rendered HTML, for descriptions, search and word counts. */
export function text(html) {
  return html.replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ').replace(/\s+/g, ' ').trim();
}
