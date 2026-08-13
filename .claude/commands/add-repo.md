---
description: Add or modify an open-source repository card on the site
---

Add or change a repository card: $ARGUMENTS

Two grids use the same card renderer, so pick the manifest first:

- Unity / game-side tools → `PMG_REPOSITORIES` in `js/repos.js`
  (homepage open-source section)
- Education tools → `PMG_EDUCATION_TOOLS` in `js/education.js`
  (`education/index.html`)

Cards render dynamically through `js/main.js` — the pages hold no card
markup, so never edit them for this.

Follow COOKBOOK.md Recipe 2.

**Adding a repo:**

1. Append an entry to the right manifest array with the GitHub URL. Only
   add `name`/`description`/`tags` overrides if the user asked for custom
   copy — otherwise the GitHub API fills everything in.
2. If the repo is private or doesn't exist yet, add it as a commented-out
   block next to the other benched examples instead, and say so.

**Modifying an existing card:**

1. Find the entry by its `github` URL in the manifest that holds it.
2. Add, change, or remove `name` / `description` / `tags` fields. An
   override **replaces** the live GitHub value; **removing** a field reverts
   that card to the live GitHub data. (`stars`, `language`, `license`, and
   last-updated always come from GitHub — there are no overrides for them.)

Then verify with `node --check js/repos.js` (or `node --check js/education.js`).
