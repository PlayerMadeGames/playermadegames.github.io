/* PMG site — main.js
   Repo cards (GitHub API + graceful fallback), gallery lightbox,
   mobile nav, scroll reveals. No dependencies, no build step. */

(function () {
  "use strict";

  /* ──────────────────────────────────────────────
     Repo cards
     Renders into any grid carrying data-repos="<manifest name>":
     the homepage open-source grid reads PMG_REPOSITORIES
     (js/repos.js), the /education/ grid reads PMG_EDUCATION_TOOLS
     (js/education.js). A grid with no attribute defaults to
     PMG_REPOSITORIES.
  ────────────────────────────────────────────── */

  var LANG_COLORS = {
    "C#": "#178600",
    "C++": "#f34b7d",
    "C": "#555555",
    "ShaderLab": "#222c37",
    "HLSL": "#aace60",
    "GDScript": "#355570",
    "JavaScript": "#f1e05a",
    "TypeScript": "#3178c6",
    "Python": "#3572A5",
    "Rust": "#dea584",
    "Lua": "#000080",
  };

  function parseGithubUrl(url) {
    var m = /github\.com\/([^/]+)\/([^/?#]+)/.exec(url || "");
    if (!m) return null;
    return { owner: m[1], repo: m[2].replace(/\.git$/, "") };
  }

  function prettifySlug(slug) {
    return slug.replace(/[-_]+/g, " ");
  }

  function formatStars(n) {
    if (n >= 1000) return (n / 1000).toFixed(n >= 10000 ? 0 : 1) + "k";
    return String(n);
  }

  function formatUpdated(iso) {
    var d = new Date(iso);
    if (isNaN(d)) return "";
    var months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    return "Updated " + months[d.getMonth()] + " " + d.getFullYear();
  }

  function fetchRepo(owner, repo) {
    var key = "pmg:gh:" + owner + "/" + repo;
    try {
      var cached = sessionStorage.getItem(key);
      if (cached) {
        var parsed = JSON.parse(cached);
        if (Date.now() - parsed.t < 60 * 60 * 1000) {
          return Promise.resolve(parsed.data);
        }
      }
    } catch (e) { /* private mode etc. — fall through */ }

    return fetch("https://api.github.com/repos/" + owner + "/" + repo)
      .then(function (res) {
        if (!res.ok) throw new Error("GitHub API " + res.status);
        return res.json();
      })
      .then(function (data) {
        try {
          sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), data: data }));
        } catch (e) { /* ignore quota errors */ }
        return data;
      });
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function buildCard(entry, api) {
    var parsed = parseGithubUrl(entry.github);
    var card = el("a", "repo-card");
    card.href = (api && api.html_url) || entry.github;
    card.target = "_blank";
    card.rel = "noopener";

    var name =
      entry.name ||
      (api && api.name && prettifySlug(api.name)) ||
      (parsed ? prettifySlug(parsed.repo) : "Repository");

    var top = el("div", "repo-card__top");
    top.appendChild(el("h3", "repo-card__name", name));
    if (api && typeof api.stargazers_count === "number") {
      top.appendChild(el("span", "repo-card__stars", "★ " + formatStars(api.stargazers_count)));
    }
    card.appendChild(top);

    var desc = entry.description || (api && api.description) || "";
    if (desc) card.appendChild(el("p", "repo-card__desc", desc));

    var meta = el("div", "repo-card__meta");
    var lang = api && api.language;
    if (lang) {
      var langSpan = el("span", "repo-card__lang");
      var dot = el("i", "repo-card__dot");
      dot.style.background = LANG_COLORS[lang] || "#8a8a8a";
      langSpan.appendChild(dot);
      langSpan.appendChild(document.createTextNode(lang));
      meta.appendChild(langSpan);
    }
    var license = api && api.license && (api.license.spdx_id || api.license.name);
    if (license && license !== "NOASSERTION") meta.appendChild(el("span", null, license));
    if (api && api.pushed_at) {
      var upd = formatUpdated(api.pushed_at);
      if (upd) meta.appendChild(el("span", null, upd));
    }
    if (!api && parsed) meta.appendChild(el("span", null, parsed.owner + "/" + parsed.repo));
    if (meta.children.length) card.appendChild(meta);

    if (entry.tags && entry.tags.length) {
      var tags = el("div", "repo-card__tags");
      entry.tags.forEach(function (t) { tags.appendChild(el("span", "chip", t)); });
      card.appendChild(tags);
    }

    var cta = el("span", "repo-card__cta", "View on GitHub →");
    card.appendChild(cta);
    return card;
  }

  function buildSkeleton() {
    var s = el("div", "repo-card repo-card--skeleton");
    s.appendChild(el("div", "sk sk--title"));
    s.appendChild(el("div", "sk sk--line"));
    s.appendChild(el("div", "sk sk--line sk--short"));
    return s;
  }

  function manifestNamed(name) {
    /* The manifest files declare their arrays with `const`, which is
       script-scoped rather than a property of window — so a dynamic
       window[name] lookup can't see them. Add a line here when you add a
       manifest file. */
    var known = {};
    if (typeof PMG_REPOSITORIES !== "undefined") known.PMG_REPOSITORIES = PMG_REPOSITORIES;
    if (typeof PMG_EDUCATION_TOOLS !== "undefined") known.PMG_EDUCATION_TOOLS = PMG_EDUCATION_TOOLS;
    return known[name] || null;
  }

  function renderRepoGrid(grid, manifest) {
    var entries = manifest.filter(function (e) { return e && e.github; });
    if (!entries.length) {
      grid.appendChild(el("p", "repo-grid__empty", "Repositories land here soon."));
      return;
    }

    var slots = entries.map(function () {
      var sk = buildSkeleton();
      grid.appendChild(sk);
      return sk;
    });

    entries.forEach(function (entry, i) {
      var parsed = parseGithubUrl(entry.github);
      var swap = function (api) {
        var card = buildCard(entry, api);
        card.setAttribute("data-reveal", "");
        grid.replaceChild(card, slots[i]);
        requestAnimationFrame(function () { card.classList.add("is-in"); });
      };
      if (!parsed) { swap(null); return; }
      fetchRepo(parsed.owner, parsed.repo)
        .then(swap)
        .catch(function () { swap(null); }); // offline / rate-limited → fallback card
    });
  }

  function loadRepos() {
    var grids = document.querySelectorAll("[data-repos], #repo-grid");
    Array.prototype.forEach.call(grids, function (grid) {
      var manifest = manifestNamed(grid.getAttribute("data-repos") || "PMG_REPOSITORIES");
      if (manifest) renderRepoGrid(grid, manifest);
    });
  }

  /* ──────────────────────────────────────────────
     Devlog cards
     Reads PMG_DEVLOG from js/devlog.js. Renders into any element
     with [data-devlog="strip"] (newest 3, homepage) or
     [data-devlog="archive"] (all posts, /devlog/ page).
     The element's data-root attribute is the relative path back to
     the site root ("" on the homepage, "../" inside /devlog/).
  ────────────────────────────────────────────── */

  function formatPostDate(iso) {
    // Manual parse — new Date("YYYY-MM-DD") is UTC and can shift a day locally.
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || "");
    if (!m) return iso || "";
    var months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    return months[parseInt(m[2], 10) - 1] + " " + parseInt(m[3], 10) + ", " + m[1];
  }

  function buildPostCard(post, root) {
    var card = el("a", "post-card");
    card.href = root + "devlog/" + post.slug + ".html";

    if (post.cover) {
      var media = el("div", "post-card__media");
      var img = document.createElement("img");
      img.src = root + post.cover;
      img.alt = "";
      img.loading = "lazy";
      media.appendChild(img);
      card.appendChild(media);
    }

    var body = el("div", "post-card__body");
    body.appendChild(el("span", "post-card__date", formatPostDate(post.date)));
    body.appendChild(el("h3", "post-card__title", post.title));
    if (post.summary) body.appendChild(el("p", "post-card__summary", post.summary));

    if (post.tags && post.tags.length) {
      var tags = el("div", "post-card__tags");
      post.tags.forEach(function (t) { tags.appendChild(el("span", "chip", t)); });
      body.appendChild(tags);
    }

    body.appendChild(el("span", "post-card__cta", "Read the report →"));
    card.appendChild(body);
    return card;
  }

  function loadDevlog() {
    var mounts = document.querySelectorAll("[data-devlog]");
    if (!mounts.length || typeof PMG_DEVLOG === "undefined") return;

    var posts = PMG_DEVLOG
      .filter(function (p) { return p && p.slug && p.title; })
      .slice()
      .sort(function (a, b) { return (b.date || "").localeCompare(a.date || ""); });

    Array.prototype.forEach.call(mounts, function (mount) {
      var mode = mount.getAttribute("data-devlog");
      var root = mount.getAttribute("data-root") || "";
      var list = mode === "strip" ? posts.slice(0, 3) : posts;

      if (!list.length) {
        mount.appendChild(el("p", "repo-grid__empty", "Progress reports land here soon."));
        return;
      }
      list.forEach(function (post) {
        var card = buildPostCard(post, root);
        card.setAttribute("data-reveal", "");
        mount.appendChild(card);
        requestAnimationFrame(function () { card.classList.add("is-in"); });
      });

      // On /devlog/ the count doubles as a tiny archive header.
      var counter = document.getElementById("devlog-count");
      if (counter && mode === "archive") {
        counter.textContent = list.length + (list.length === 1 ? " report" : " reports");
      }
    });
  }

  /* ──────────────────────────────────────────────
     Gallery lightbox
  ────────────────────────────────────────────── */

  // Posts don't ship the lightbox dialog in markup — build it on demand so
  // every post (and any future page with figures) gets zoomable images.
  function buildLightbox() {
    var box = document.createElement("div");
    box.className = "lightbox";
    box.id = "lightbox";
    box.hidden = true;
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "Screenshot viewer");
    box.innerHTML =
      '<button class="lightbox__close" aria-label="Close">✕</button>' +
      '<button class="lightbox__prev" aria-label="Previous screenshot">←</button>' +
      '<img class="lightbox__img" src="" alt="" />' +
      '<p class="lightbox__caption"></p>' +
      '<button class="lightbox__next" aria-label="Next screenshot">→</button>';
    document.body.appendChild(box);
    return box;
  }

  function initLightbox() {
    var figures = Array.prototype.slice.call(
      document.querySelectorAll(".gallery figure, .post figure")
    );
    if (!figures.length) return;
    var box = document.getElementById("lightbox") || buildLightbox();

    var img = box.querySelector(".lightbox__img");
    var cap = box.querySelector(".lightbox__caption");
    var current = 0;

    function show(i) {
      current = (i + figures.length) % figures.length;
      var fig = figures[current];
      var src = fig.querySelector("img");
      img.src = src.currentSrc || src.src;
      img.alt = src.alt || "";
      cap.textContent = (fig.querySelector("figcaption") || {}).textContent || "";
    }
    function open(i) {
      show(i);
      box.hidden = false;
      document.body.style.overflow = "hidden";
      box.querySelector(".lightbox__close").focus();
    }
    function close() {
      box.hidden = true;
      document.body.style.overflow = "";
    }

    figures.forEach(function (fig, i) {
      fig.tabIndex = 0;
      fig.setAttribute("role", "button");
      fig.addEventListener("click", function () { open(i); });
      fig.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(i); }
      });
    });

    var prev = box.querySelector(".lightbox__prev");
    var next = box.querySelector(".lightbox__next");
    if (figures.length < 2) { prev.hidden = true; next.hidden = true; }

    box.querySelector(".lightbox__close").addEventListener("click", close);
    prev.addEventListener("click", function () { show(current - 1); });
    next.addEventListener("click", function () { show(current + 1); });
    box.addEventListener("click", function (e) { if (e.target === box) close(); });
    document.addEventListener("keydown", function (e) {
      if (box.hidden) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(current - 1);
      if (e.key === "ArrowRight") show(current + 1);
    });
  }

  /* ──────────────────────────────────────────────
     Nav: mobile menu + scrolled state
  ────────────────────────────────────────────── */

  function initNav() {
    var nav = document.querySelector(".nav");
    var toggle = document.querySelector(".nav__toggle");
    var links = document.querySelector(".nav__links");
    if (toggle && links) {
      toggle.addEventListener("click", function () {
        var open = nav.classList.toggle("nav--open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
      links.addEventListener("click", function (e) {
        if (e.target.tagName === "A") {
          nav.classList.remove("nav--open");
          toggle.setAttribute("aria-expanded", "false");
        }
      });
    }
    var onScroll = function () {
      nav.classList.toggle("nav--scrolled", window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ──────────────────────────────────────────────
     Scroll reveals (respects reduced motion)
  ────────────────────────────────────────────── */

  function initReveals() {
    var nodes = document.querySelectorAll("[data-reveal]");
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      nodes.forEach(function (n) { n.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    nodes.forEach(function (n) { io.observe(n); });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initNav();
    initReveals();
    initLightbox();
    loadRepos();
    loadDevlog();
    var year = document.getElementById("year");
    if (year) year.textContent = new Date().getFullYear();
  });
})();
