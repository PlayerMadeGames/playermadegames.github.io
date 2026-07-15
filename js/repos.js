/* ════════════════════════════════════════════════════════════════
   PMG OPEN SOURCE — REPOSITORY LIST
   ─────────────────────────────────────────────────────────────────
   To add a repository to the site:

     1. Copy the block between ▼▼▼ and ▲▲▲
     2. Paste it at the end of the PMG_REPOSITORIES array
        (above the closing ];)
     3. Change the `github` URL. Done.

   Name, description, stars, language, license, and last-updated
   are pulled live from the GitHub API when the page loads.

   Optional fields, only if you want to override what GitHub says:
     name:        "Display Name"     // instead of the repo slug
     description: "Custom blurb."    // instead of the repo description
     tags:        ["UPM", "MIT"]     // extra chips on the card

   ▼▼▼ COPY THIS BLOCK ▼▼▼

  {
    github: "https://github.com/16Byte/YOUR-REPO-NAME",
  },

   ▲▲▲ END OF BLOCK ▲▲▲
   ════════════════════════════════════════════════════════════════ */

const PMG_REPOSITORIES = [

  {
    github: "https://github.com/16Byte/Unity-Object-Pooling",
    name: "PMG Pooling",
    tags: ["Unity", "UPM", "MIT"],
  },

  // ── Paste new repositories below this line ────────────────────

  {
    github: "https://github.com/16Byte/ManagersT",
    tags: ["Unity", "Singleton", "MIT"],
  },

  {
    github: "https://github.com/16Byte/Unity-Utilities",
    description:
      "QOL scripting improvements for Unity. Ships with SceneEvents: a cleaner activeSceneChanged that hands you the scene name.",
    tags: ["Unity", "MIT"],
  },

  //
  // Examples waiting on the bench (uncomment when the repos go public):
  //
  // {
  //   github: "https://github.com/16Byte/SceneEvents",
  // },

];
