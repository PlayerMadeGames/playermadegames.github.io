---
description: Scaffold and publish a new devlog post from the template
---

Publish a new devlog post about: $ARGUMENTS

Follow COOKBOOK.md Recipe 1 exactly. In order:

1. Read `js/devlog.js` to find the next post number (NNN) and check the
   slug isn't taken. Slug format: `YYYY-MM-short-slug` using today's date.
2. Copy `devlog/_template.html` to `devlog/<slug>.html`.
3. Fill every TODO marker. Write the body in the founder's voice: plain,
   grounded, short paragraphs, no em dashes, no marketing fluff. Only state
   facts given in the prompt or already in the repo — leave
   `<!-- TODO: confirm -->` comments for anything uncertain.
4. Ask which image to use as the cover if none was provided, then place it
   at `assets/devlog/NNN-topic.jpg` (16:9 jpg).
5. Add the manifest entry at the TOP of `PMG_DEVLOG` in `js/devlog.js`.
6. Update the noscript fallback link in `devlog/index.html`.
7. Verify: `node --check js/devlog.js`, grep the post for leftover "TODO",
   confirm all referenced files exist.
8. Report back with the post URL path and a one-line summary suitable for
   pasting into Discord.
