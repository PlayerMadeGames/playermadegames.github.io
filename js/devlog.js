/* ════════════════════════════════════════════════════════════════
   PMG DEVLOG — POST MANIFEST
   ─────────────────────────────────────────────────────────────────
   Every devlog post is one plain HTML file in /devlog/ plus one
   entry in this array. The homepage teaser strip and the archive
   page at /devlog/ both render themselves from this list.

   To publish a post:

     1. Copy devlog/_template.html → devlog/YYYY-MM-slug.html
     2. Write the post (fill every TODO marker in the template)
     3. Copy the block between ▼▼▼ and ▲▲▲, paste it at the TOP
        of the PMG_DEVLOG array (newest first), fill it in. Done.

   Fields:
     slug     filename without ".html" (must match the file in /devlog/)
     title    shown on cards and should match the post's <h1>
     date     ISO "YYYY-MM-DD" — used for sorting and display
     summary  one or two sentences for the card
     cover    16:9 image path relative to the site root
              (put covers in assets/devlog/, ~200–600 KB jpg)
     tags     optional chips, e.g. ["Worldgen", "Playtest"]

   ▼▼▼ COPY THIS BLOCK ▼▼▼

  {
    slug: "YYYY-MM-your-post-slug",
    title: "Post Title",
    date: "YYYY-MM-DD",
    summary: "One or two sentences that sell the post.",
    cover: "assets/devlog/YYYY-MM-cover.jpg",
    tags: [],
  },

   ▲▲▲ END OF BLOCK ▲▲▲
   ════════════════════════════════════════════════════════════════ */

const PMG_DEVLOG = [

  {
    slug: "2026-07-first-look-at-toybox",
    title: "Devlog 004 — First Look at Toybox",
    date: "2026-07-28",
    summary:
      "Toybox is our runtime level editor, a full editor shell that lives inside the running game. We built it in a vacuum, then dropped it into the planetary RPG engine, and it just worked.",
    cover: "assets/devlog/004-toybox-first-look.jpg",
    tags: ["Engineering", "Tools", "Toybox"],
  },

  {
    slug: "2026-07-two-years-to-a-character",
    title: "Devlog 003 — Two Years to a Character",
    date: "2026-07-11",
    summary:
      "The player character finally moves, aims, and reloads the way it should. Two years of scrapped controllers, one adapter script, and a camera that fought us the whole way.",
    cover: "assets/devlog/003-character-controller.jpg",
    tags: ["Engineering", "Animation", "Character"],
  },

  {
    slug: "2026-07-not-a-morality-meter",
    title: "Devlog 002 — Not a Morality Meter",
    date: "2026-07-07",
    summary:
      "A design session about spreading a planet-scale war across dozens of quests ended up clarifying what karma in these games is actually for, and why it's a rule shared across both games we're building.",
    cover: "assets/devlog/002-not-a-morality-meter.jpg",
    tags: ["Design", "Narrative"],
  },

  {
    slug: "2026-07-settlements-take-shape",
    title: "Devlog 001 — Settlements Take Shape",
    date: "2026-07-06",
    summary:
      "Teaching the planet where not to grow: exclusion zones keep the wilderness out of the settlements. Plus, the playtest is open.",
    cover: "assets/devlog/001-settlements.jpg",
    tags: ["Worldgen", "Settlements", "Playtest"],
  },

  // ── Paste new posts ABOVE this line, below the first bracket ──

];
