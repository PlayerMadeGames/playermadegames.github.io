# COOKBOOK.md — recipes for changing this site

Every routine change, as a checklist. Written for Claude Code first, humans
second. Follow a recipe top to bottom; each one ends with its own
verification step. Global rules live in `CLAUDE.md` and always apply.

---

## Recipe 1 — Publish a devlog post

1. Pick a slug: `YYYY-MM-short-slug` (lowercase, hyphens, no spaces).
2. Copy `devlog/_template.html` → `devlog/<slug>.html`.
3. Fill **every** `TODO` marker in the new file (search for "TODO"):
   title, description, canonical + og URLs (use the slug), eyebrow
   (`Devlog NNN · Mon D, YYYY` — NNN is the next number), h1, lede, cover,
   body. Delete the optional-figure comment block if unused.
4. Put the cover image in `assets/devlog/` — 16:9 jpg, ~200–600 KB,
   named `NNN-topic.jpg`. Extra inline images go in `assets/devlog/` too.
5. Add an entry at the **top** of the `PMG_DEVLOG` array in `js/devlog.js`
   (copy the block from the comment header). `slug` must exactly match the
   filename without `.html`.
6. Update the `noscript` fallback link in `devlog/index.html` to point at
   the new post.
7. Verify: `node --check js/devlog.js`; confirm `devlog/<slug>.html` and the
   cover file exist; grep the post for any remaining `TODO`.

The homepage strip and the archive page pick the post up automatically.
Post body voice: plain, grounded, short paragraphs, no em dashes.

## Recipe 2 — Add or modify an open-source repo card

Cards render at page load from `PMG_REPOSITORIES` in `js/repos.js` (via the
renderer in `js/main.js`) — `index.html` holds no card markup, so editing it
does nothing. All card changes happen in `js/repos.js`.

**Add a card:**

1. Open `js/repos.js`, copy the block from the comment header, paste it at
   the end of the `PMG_REPOSITORIES` array, set the `github` URL.
2. Optional: `name`, `description`, `tags` overrides (see file header).

**Modify an existing card:**

1. Find its entry by the `github` URL.
2. Add / change / remove `name`, `description`, or `tags`. An override
   **replaces** what GitHub reports; **deleting** a field reverts that card
   to the live GitHub value. (`stars`, `language`, `license`, and
   last-updated are always live — they have no override.)

Verify either path with: `node --check js/repos.js`.

## Recipe 3 — Add or swap screenshots

1. Name: `aoe-<what-it-shows>.jpg`, kebab-case, into `assets/`.
   Keep 16:9, 1920×1080+, jpg ~50–600 KB. No editor chrome, no stat
   overlays. GIFs are allowed sparingly (≤ ~3 MB).
2. Homepage gallery: edit the `<div class="gallery">` block in `index.html`.
   `<figure class="wide">` spans full width (cropped to 21:9 — check the
   subject survives the crop). Every image needs `alt`, a `figcaption`,
   and `loading="lazy"`.
3. Press page: add a `<figure>` to `.press-shots` in `press/index.html` if
   the shot is press-worthy, then run Recipe 6 to rebuild the zip.
4. Verify: every `src` you wrote exists on disk.

## Recipe 4 — Change the hero image

1. Add the new image per Recipe 3 naming rules.
2. In `index.html`, update the `<img>` inside `.hero__bg`.
3. Update `og:image` in `index.html`'s head to the **absolute** URL of the
   same image (`https://playermadegames.github.io/assets/<file>`).
4. The hero must stay dark enough for bone-colored text — prefer night,
   dusk, or orbit shots.

## Recipe 5 — Swap the playtest CTA from Discord to Steam (at launch)

Run this only when the Steam page is public.

1. In `index.html`, `devlog/_template.html`, and every published post:
   replace CTA `href="https://discord.gg/cvkW4R4UAB"` with the Steam store
   URL, change button text `Join the Playtest` → `Wishlist on Steam`, and
   change `<use href="#icon-discord"/>` → `<use href="#icon-steam"/>`
   (posts/template inline the Discord path — replace the inline `<path>`
   `d` with the one from `assets/icons/steam.svg`).
2. Keep the plain Discord **community** links in nav lists and footers —
   only conversion CTAs change.
3. Update the telemetry strip cell (`Playtest Open · keys in Discord`) and
   the playtest section copy in `index.html` to reflect reality at launch.
4. Update `CLAUDE.md` "Key facts" so future edits know Steam is public.

## Recipe 6 — Update press assets and rebuild the zip

1. Press bundle contents live loose in `assets/` (captures) and the two
   `pmg-logo-*.png` files. `assets/press/FACTSHEET.txt` mirrors the
   factsheet on `press/index.html` — keep them in sync.
2. Rebuild from the repo root:
   ```bash
   cd assets && rm -f press/pmg-press-kit.zip && \
   zip -j press/pmg-press-kit.zip aoe-*.jpg aoe-*.gif \
     pmg-logo-white.png pmg-logo-black.png press/FACTSHEET.txt
   ```
3. Verify: `unzip -l assets/press/pmg-press-kit.zip` lists everything, and
   the `.press-shots` grid on `press/index.html` shows the best captures.

## Recipe 7 — Add a new section or page

1. New homepage section: follow the existing pattern —
   `<section class="name" id="name"> <div class="wrap"> … </div> </section>`,
   with `data-reveal` on animated children, an `eyebrow` + `section-title`
   head, and a nav anchor if it earns one.
2. New page: copy the head/nav/footer from `devlog/index.html`, fix the
   `../` depth, give it real `title`/`description`/`canonical`/`og:*`.
3. Styles: append a clearly-commented block at the **end** of
   `css/style.css`, using only `:root` tokens. Include a mobile breakpoint
   (existing sections break at 800–900px).
4. Update the nav on **all** pages if a nav item is added (index, devlog
   index, template, every post, press).

---

Things that look editable but are not:

- `.nojekyll` — required so GitHub Pages serves files verbatim.
- The `data-devlog` / `data-root` attributes and `id="repo-grid"` — the JS
  renderers key off them.
- The `PMG_REPOSITORIES` / `PMG_DEVLOG` global names.
- `devlog/_template.html`'s TODO markers — they are the fill-in contract.
