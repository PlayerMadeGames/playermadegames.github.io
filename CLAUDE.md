# CLAUDE.md — Player Made Games site

Static studio site for Player Made Games (PMG). Deployed on GitHub Pages at
**https://playermadegames.github.io/** (repo `playermadegames.github.io`,
served from the repo root on `main`).

## Golden rules — never break these

1. **Zero build step.** No bundlers, no frameworks, no npm, no Jekyll
   (`.nojekyll` exists on purpose — never delete it). Opening `index.html`
   in a browser must always work.
2. **Vanilla only.** Plain HTML, one CSS file (`css/style.css`), plain JS in
   `js/`. Never add React, jQuery, Tailwind, or any external script except
   the existing Google Fonts links and YouTube embeds.
3. **Design tokens only.** Every color, font, and spacing value comes from
   the CSS custom properties in `:root` at the top of `css/style.css`
   (`--void`, `--ash`, `--bone`, `--ember`, etc.). Never hardcode new hex
   values; never use inline styles.
4. **Relative paths inside the site.** Pages in subdirectories (`devlog/`,
   `press/`) reference shared files with `../`. The only absolute URLs are
   `og:*`/`canonical` metadata, which must start with
   `https://playermadegames.github.io/`.
5. **Data lives in manifests, not markup.** Open-source repo cards render
   from `js/repos.js` (`PMG_REPOSITORIES`); education tool cards from
   `js/education.js` (`PMG_EDUCATION_TOOLS`); devlog cards from
   `js/devlog.js` (`PMG_DEVLOG`). Never rename these globals, and never
   hand-write cards into containers marked with a "renders from" comment.
   A repo grid picks its manifest with `data-repos="<global name>"`; the
   name is resolved in `manifestNamed()` in `js/main.js`, so a new
   manifest file needs one line added there.
6. **Keep the quality floor.** Preserve `noscript` fallbacks, `alt` text,
   `loading="lazy"` on below-the-fold images, and the
   `prefers-reduced-motion` handling in `js/main.js`.
7. **Verify before finishing.** `node --check js/*.js` after JS edits, and
   confirm every path you referenced actually exists on disk.
8. **Ship optimized image exports; never commit raw sources.** Web images
   are flat, kebab-case files placed directly in `assets/` — `*.jpg` for
   photos/screenshots (resize to ~1600px wide, ~200–600 KB), `*.png` for
   crisp dev captures. The untouched multi-MB originals handed to you live
   in per-post subfolders under `assets/devlog/` (or any `_raw/` folder);
   these are gitignored source material. Process them into exports and
   commit only the exports — never the originals, and never a `.png` of a
   photograph (export those as `.jpg`).

## File map

```
index.html                  homepage — hero, flagship, playtest, devlog strip, OSS, education strip, about, careers
education/index.html        PMG Education branch (tool cards render from js/education.js)
devlog/index.html           archive page (cards render from js/devlog.js)
devlog/_template.html       copy this to start a post — fill every TODO marker
devlog/YYYY-MM-slug.html    one file per published post
press/index.html            press kit (factsheet, trailer, screenshots, logos)
css/style.css               the entire design system — append new blocks at the end
js/repos.js                 open-source repo manifest        ← touch to add a repo
js/education.js             education tool manifest          ← touch to add a teaching tool
js/devlog.js                devlog post manifest             ← touch to publish a post
js/main.js                  nav, reveals, lightbox, repo + devlog card renderers
assets/                     images: aoe-*.jpg site captures, kebab-case names
assets/devlog/              per-post web exports, flat files (16:9 jpg covers ~200–600 KB, png dev captures)
assets/devlog/<subfolder>/  raw image drops — gitignored source material, never committed (see rule 8)
assets/press/pmg-press-kit.zip  downloadable press bundle — rebuild when assets change
assets/icons/               discord.svg / steam.svg source marks (simple-icons)
.gitignore                  ignores raw image sources (_raw/, assets/devlog/*/ subfolders)
COOKBOOK.md                 step-by-step recipes for every routine change
```

## Common tasks

Recipes live in **COOKBOOK.md**. Read the matching recipe before editing:

- Publish a devlog post → recipe 1 (or run the `/new-devlog` command)
- Add an open-source or education tool card → recipe 2 (or `/add-repo`)
- Add or swap screenshots → recipe 3
- Change the hero image → recipe 4
- Swap the playtest CTA from Discord to Steam at launch → recipe 5
- Update press kit assets and rebuild the zip → recipe 6
- Add a brand-new section or page → recipe 7

## Key facts baked into the copy

- Playtest: free **Steam key**, redeems into the player's Steam library,
  valid until early access or full launch (whichever comes first).
- Discord invite (permanent, no expiry): `https://discord.gg/cvkW4R4UAB`
- The Steam page is **private** during pre-release — never link
  `store.steampowered.com` until recipe 5 is executed.
- Press contact: `playermadegames.steamworks@gmail.com`
- GitHub org for repos: `https://github.com/16Byte`
- **PMG Education** (`education/`) is the teaching side of the studio:
  open-source tools that lower the barrier to entry in computer science,
  each scoped to the skill set one course is built around, and still
  useful after the semester ends. First tool: `avr-asm-toolkit` (an
  ATmega328P toolkit mirroring NMSU's CSCI 2230 / 4555; its default
  branch is `arduino-cli`).

## Voice

- Site chrome: confident, spare, a little dry. Mono-font microcopy in
  UPPERCASE eyebrows/captions.
- Devlog posts are written in the founder's voice: plain and grounded, short
  paragraphs, no em dashes in post body copy, no marketing fluff. State
  things directly.
- Never invent claims about the game. Facts come from the person, existing
  copy, or the concept doc — when unsure, leave a `<!-- TODO: confirm -->`
  comment instead of guessing.
