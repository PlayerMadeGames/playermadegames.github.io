---
description: Add an open-source repository card to the site
---

Add this repository to the open-source section: $ARGUMENTS

Follow COOKBOOK.md Recipe 2:

1. Append an entry to `PMG_REPOSITORIES` in `js/repos.js` with the GitHub
   URL. Only add `name`/`description`/`tags` overrides if the user asked
   for custom copy — otherwise the GitHub API fills everything in.
2. Verify with `node --check js/repos.js`.
3. If the repo is private or doesn't exist yet, add it as a commented-out
   block next to the other benched examples instead, and say so.
