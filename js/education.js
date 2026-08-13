/* ════════════════════════════════════════════════════════════════
   PMG EDUCATION — TOOL LIST
   ─────────────────────────────────────────────────────────────────
   Cards on /education/ render from this array, through the same
   renderer as js/repos.js. To add a tool:

     1. Copy the block between ▼▼▼ and ▲▲▲
     2. Paste it at the end of the PMG_EDUCATION_TOOLS array
        (above the closing ];)
     3. Change the `github` URL. Done.

   Name, description, stars, language, license, and last-updated
   are pulled live from the GitHub API when the page loads.

   Optional fields, only if you want to override what GitHub says:
     name:        "Display Name"          // instead of the repo slug
     description: "Custom blurb."         // instead of the repo description
     tags:        ["Assembly", "AVR"]     // extra chips on the card

   ▼▼▼ COPY THIS BLOCK ▼▼▼

  {
    github: "https://github.com/16Byte/YOUR-REPO-NAME",
  },

   ▲▲▲ END OF BLOCK ▲▲▲
   ════════════════════════════════════════════════════════════════ */

const PMG_EDUCATION_TOOLS = [

  {
    github: "https://github.com/16Byte/avr-asm-toolkit",
    name: "AVR ASM Toolkit",
    description:
      "An ATmega328P emulation toolkit built to mirror New Mexico State University's CSCI 2230 / CSCI 4555 assembly language and machine organization course, from the course text and the course labs.",
    tags: ["ATmega328P", "Assembly", "Course-aligned"],
  },

  // ── Paste new tools below this line ───────────────────────────

];
