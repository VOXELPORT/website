<div align="center">

<img src="https://voxelport.in/logo.png" width="100" alt="VoxelPort" />

# VoxelPort Website

**The source of voxelport.in: the site, guides, downloads and changelog.**

[![Website](https://img.shields.io/badge/Website-voxelport.in-5FAE3B?style=flat-square)](https://voxelport.in)
[![Discord](https://img.shields.io/badge/Discord-Join-5865F2?style=flat-square)](https://discord.gg/JAUfmey2fP)
[![License: MIT](https://img.shields.io/badge/License-MIT-5FAE3B?style=flat-square)](https://github.com/VOXELPORT/website/blob/main/LICENSE)

<a href="https://voxelport.in">voxelport.in</a> · <a href="https://voxelport.in/guides">Guides</a> · <a href="https://voxelport.in/download">Download</a> · <a href="https://discord.gg/JAUfmey2fP">Discord</a>

</div>

A static site built with plain Node scripts (no framework): pages, guides, the sitemap, `robots.txt`, `llms.txt` and structured data are generated from the files in this repo and written to `dist/`. It is hosted on Vercel.

## Develop

```bash
npm install
npm run dev       # build, then serve the result locally (http://localhost:5175)
npm test          # unit tests
npm run build     # write dist/
npm run verify    # check the built site
npm run lint
```

Node 20.19 or newer.

## Layout

| Path | What it holds |
|---|---|
| `scripts/` | the build (`build.mjs`), page templates (`lib/pages.mjs`), the dev server and the build checks |
| `src/` | data and page code: `release.js` (current downloads and checksums), `changelog.js`, links and the other pages |
| `content/guides/` | one file per guide (`.md` or `.html`, with an optional `.faq.json` for the FAQ) |
| `assets/` and `public/` | styles, scripts, images and static files |
| `tests/` | the unit tests |
| `deploy/` | server-side scripts and units |

## Releasing a new app version

1. Update `src/release.js` with the new version, size and SHA-256 from the app release's `SHA256SUMS.txt`.
2. Add an entry to the top of `src/changelog.js`.
3. Run `npm test`, `npm run build`, `npm run verify` and `npm run lint`, then push to `main`. The site is deployed from this repo on Vercel.

More: [VERCEL_DEPLOYMENT.md](VERCEL_DEPLOYMENT.md).

Related: [VoxelPort-App](https://github.com/VOXELPORT/VoxelPort-App) · [relay](https://github.com/VOXELPORT/relay)

---

<div align="center">
<sub>Not affiliated with Mojang or Microsoft. Minecraft is a trademark of Mojang AB.<br />Made by <a href="https://github.com/trazhub">trazhub</a> · <a href="https://voxelport.in">voxelport.in</a></sub>
</div>
