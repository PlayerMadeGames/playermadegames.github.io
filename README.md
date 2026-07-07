# Player Made Games — studio site

Static site, zero build step, zero dependencies. Open `index.html` in a
browser and it works; push it to GitHub Pages and it works there too.
Live at **https://playermadegames.github.io/**.

```
pmg-site/
├── index.html              # homepage: hero, Ashes of Eden, playtest, devlog strip, OSS, about
├── devlog/
│   ├── index.html          # archive — renders itself from js/devlog.js
│   ├── _template.html      # copy this to start a post
│   └── YYYY-MM-slug.html   # one plain HTML file per post
├── press/index.html        # press kit: factsheet, trailer, screenshots, logos
├── css/style.css           # the whole design system
├── js/repos.js             # ← touch this to add a repo card
├── js/devlog.js            # ← touch this to publish a post
├── js/main.js              # nav, reveals, lightbox, repo + devlog renderers
├── assets/                 # captures, logos, devlog covers, press bundle
├── CLAUDE.md               # rules Claude Code loads on every prompt
├── COOKBOOK.md             # step-by-step recipes for every routine change
├── .claude/commands/       # /new-devlog and /add-repo slash commands
└── .nojekyll               # keep — makes Pages serve files verbatim
```

## Updating the site with Claude Code

This repo is built to be edited by Claude Code. `CLAUDE.md` holds the
standing rules (loaded automatically every prompt), `COOKBOOK.md` holds the
recipes, and two slash commands cover the most common jobs:

```
/new-devlog wrote the compass system this month, covers spherical math
/add-repo https://github.com/16Byte/SceneEvents
```

Doing it by hand instead: publishing a post is copy `devlog/_template.html`,
fill the TODOs, add one entry to `js/devlog.js`. The homepage teaser strip
and the archive page populate themselves. Repo cards work the same way
through `js/repos.js` — name, stars, language, and license are pulled live
from the GitHub API (cached in sessionStorage for an hour).

## Playtest funnel

Every "Join the Playtest" CTA points at the permanent Discord invite.
Players who ask get a **free Steam key** that redeems into their library and
stays valid until early access or full launch. The Steam page is private
during pre-release, so don't link the store — when it goes public, run
COOKBOOK.md Recipe 5 to flip the CTAs to Steam (the Steam mark is already
staged at `assets/icons/steam.svg`).

## Press

`press/` follows the standard indie presskit conventions: factsheet,
descriptions, trailer embed, screenshot grid, logo pack, and a one-click
`assets/press/pmg-press-kit.zip`. Rebuild the zip after adding captures
(Recipe 6). Press contact: playermadegames.steamworks@gmail.com.

## Deploying

1. Push this folder as the root of the `playermadegames.github.io` repo.
2. Settings → Pages → Deploy from branch → `main` / root.
3. Done — `og:*` URLs already point at the production domain.

## Fonts

Loaded from Google Fonts: Space Grotesk (display), Inter (body),
JetBrains Mono (telemetry, captions, metadata).
