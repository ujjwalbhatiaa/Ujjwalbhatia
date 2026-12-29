/* ============================================================================
   js/projects.js — the Projects section.
   Two parts: a hand-picked "Featured" grid, then a searchable archive of every
   public repo on the account.
   ----------------------------------------------------------------------------
   ⭐ TO CHANGE WHAT'S FEATURED, EDIT `FEATURED_PROJECTS` BELOW. ⭐

   Each entry is one card:
     repo      GitHub repo name — the card's "Code" link goes to
               https://github.com/ujjwalbhatiaa/<repo>. Also used to keep the
               repo out of the archive below (no duplicates).
     title     the big heading
     sub       one short line under the heading
     kind      small label in the card's corner, e.g. "Systems · Databases"
     blurb     two or three sentences on what it is and why it's good
     metrics   up to 3 [value, label] pairs, e.g. ["212", "pytest tests"]
     tags      tech pills
     highlight small pill in the top-right corner
     link      optional live demo URL (omit or "" for none)

   Add, remove or reorder entries here and the section updates on refresh.
   ----------------------------------------------------------------------------
   The archive below fills itself from the GitHub API
   (https://api.github.com/users/ujjwalbhatiaa/repos) and merges that with the
   hand-written entries in js/data.js, so a new public repo appears on its own.
   If the API fails or rate-limits, the site quietly falls back to the
   hand-written list. `PROJECT_EXCLUDE` is a hard block list checked by name.
   ========================================================================== */

const FEATURED_PROJECTS = [
  {
    repo: "tiny-redis",
    title: "tiny-redis",
    sub: "A Redis clone the real redis-cli can talk to",
    kind: "Systems",
    blurb:
      "A pure-Python RESP server with strings, lists, sets and hashes, key expiry, cursor-based SCAN, set algebra and RDB-style snapshots. Thread-safe keyspace, incremental protocol parser, and a suite that spins up a real server and speaks RESP over a socket.",
    metrics: [["~36k", "ops/sec on loopback"], ["212", "pytest tests"]],
    tags: ["Python", "Networking", "Databases", "Systems"],
    highlight: "redis-cli compatible",
    link: "",
  },
  {
    repo: "lsm-kv",
    title: "lsm-kv",
    sub: "LSM-tree key-value store with crash recovery",
    kind: "Storage",
    blurb: "Write-ahead log with CRC-checked recovery, memtable flush to SSTables, sparse indexes and bloom filters, tombstones, range scans, and compaction — a real storage engine, tested end to end.",
    metrics: [["28/28", "tests passing"], ["WAL+CRC", "crash recovery"]],
    tags: ["Python", "Systems", "Databases", "Storage"],
    highlight: "Newest",
    link: "",
  },
  {
    repo: "dagrunner",
    title: "dagrunner",
    sub: "DAG workflow engine with parallel execution",
    kind: "Systems",
    blurb: "Cycle detection, a bounded parallel worker pool, retry with backoff, per-task timeouts, failure skip-propagation, and persistent resume so an interrupted run picks up where it stopped.",
    metrics: [["24/24", "tests passing"], ["parallel", "bounded pool"]],
    tags: ["Python", "Systems", "Concurrency", "Testing"],
    highlight: "Newest",
    link: "",
  },
  {
    repo: "raft-log",
    title: "raft-log",
    sub: "Raft consensus, from scratch",
    kind: "Distributed",
    blurb:
      "Leader election with one vote per term and the up-to-date-log rule, AppendEntries replication with consistency checks and conflicting-suffix truncation, and commit only on a majority in the leader's own term. The transport is injected, so a three-node cluster runs an election and a log write in microseconds.",
    metrics: [["~230", "lines for the protocol"], ["0", "sockets or sleeps in tests"]],
    tags: ["Python", "Distributed Systems", "Consensus", "Testing"],
    highlight: "3-node cluster",
    link: "",
  },
  {
    repo: "lsh-ann",
    title: "lsh-ann",
    sub: "Approximate nearest-neighbour search",
    kind: "Retrieval",
    blurb:
      "Random-hyperplane LSH across multiple tables, bit-signature buckets, and exact rescoring of the candidate set — so a returned score is never an approximation, only the candidate set is. Ships a recall harness that measures the index against exact search instead of asking you to trust it.",
    metrics: [["measured", "recall vs exact search"], ["0", "dependencies"]],
    tags: ["Python", "Information Retrieval", "Vector Search", "Algorithms"],
    highlight: "Measured recall",
    link: "",
  },
  {
    repo: "neural-net-from-scratch",
    title: "neural-net-from-scratch",
    sub: "A neural network in NumPy, no frameworks",
    kind: "Deep learning",
    blurb:
      "Every layer, the softmax-cross-entropy loss and the full backward pass hand-written with no PyTorch, TensorFlow or autograd, plus SGD with momentum and weight decay. A numerical gradient check proves the backprop is correct.",
    metrics: [["97%", "3-class spiral"], ["97.4%", "Iris"]],
    tags: ["Python", "NumPy", "Deep Learning", "Backpropagation"],
    highlight: "Gradient check",
    link: "",
  },
  {
    repo: "bike-demand-forecast",
    title: "bike-demand-forecast",
    sub: "End-to-end ML on real data",
    kind: "ML pipeline",
    blurb:
      "Forecasts hourly Capital Bikeshare demand from weather and calendar signals with pandas and scikit-learn: a model ladder from mean baseline to gradient boosting, a chronological split with no leakage, and EDA written up in plain English.",
    metrics: [["R² 0.91", "gradient boosting"], ["−71%", "RMSE vs baseline"]],
    tags: ["Python", "pandas", "scikit-learn", "Machine Learning"],
    highlight: "No leakage",
    link: "",
  },
  {
    repo: "study-group-matcher",
    title: "StudyCircle",
    sub: "Study-group matcher with an explainable score",
    kind: "Web",
    blurb:
      "Matches students on availability overlap, topic similarity, study style and goals with a weighted score you can explain, then forms groups with a greedy max-min strategy. Vanilla JS, no frameworks, no backend, and the engine is unit-tested.",
    metrics: [["18", "unit tests"], ["live", "demo"]],
    tags: ["JavaScript", "Algorithms", "UI/UX"],
    highlight: "Live demo",
    link: "https://ujjwalbhatiaa.github.io/study-group-matcher/",
  },
  {
    repo: "rag-from-scratch",
    title: "rag-from-scratch",
    sub: "Retrieval-augmented generation, no frameworks",
    kind: "NLP",
    blurb:
      "Recursive chunking, hand-rolled Okapi BM25, reranking that fuses BM25 with bigram overlap or MMR, and grounded generation that cites [1], [2] and answers \"I don't know\" when the context is missing. An eval harness reports recall@k, MRR and citation coverage.",
    metrics: [["[1] [2]", "inline citations"], ["0", "frameworks"]],
    tags: ["Python", "NLP", "Information Retrieval", "LLMs"],
    highlight: "Cited answers",
    link: "",
  },
];

/* Repos that must never render on the site. Checked by name, case-insensitive. */
const PROJECT_EXCLUDE = [
  "remote-job-asap", // private job-hunt repo — never publish, never touch
  "ujjwalbhatiaa", // profile README repo, not a project
];

/* Archive filter chips. `id` is matched by categoriesOf() below. */
const PROJECT_FILTERS = [
  { id: "all", label: "All" },
  { id: "python", label: "Python" },
  { id: "ml", label: "ML" },
  { id: "systems", label: "Systems" },
  { id: "web", label: "Web" },
  { id: "cli", label: "CLI & tools" },
  { id: "data", label: "Data" },
];

/* ==========================================================================
   Below this line is machinery — you shouldn't need to edit it.
   ========================================================================== */
(function () {
  "use strict";

  const GH_USER = "ujjwalbhatiaa";
  const API = "https://api.github.com/users/" + GH_USER + "/repos?per_page=100&page=";
  const excluded = new Set(PROJECT_EXCLUDE.map((s) => String(s).toLowerCase()));

  const state = { filter: "all", query: "", repos: null, error: null, items: [], limit: 24 };

  /* ------------------------------------------------------------- helpers */
  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    }[c]));
  }

  // Only http(s) URLs may become links. This rejects javascript:/data:/
  // vbscript: URLs that could otherwise arrive via a repo homepage field.
  function safeUrl(value) {
    const raw = String(value || "").trim();
    if (!raw) return "";
    try {
      const url = new URL(raw, window.location.href);
      return (url.protocol === "https:" || url.protocol === "http:") ? url.href : "";
    } catch (e) { return ""; }
  }

  function slugOf(project) {
    if (!project || !project.repo) return "";
    const parts = String(project.repo).split("?")[0].replace(/\/+$/, "").split("/");
    return String(parts[parts.length - 1] || "").toLowerCase();
  }

  /* ------------------------------------------------ archive tag + filters */
  // Filters look at the tags, the repo name, the language and the description,
  // so a repo tagged only "Python" still lands under Systems / ML / Web when it is one.
  const CAT_RULES = {
    python: [/\bpython\b/i, /\bnumpy\b/i, /\bpandas\b/i, /\bpytest\b/i, /\bscikit\b/i, /\bpytorch\b/i, /\bunittest\b/i],
    ml: [
      /\bmachine learning\b/i, /\bml\b/i, /\bdeep learning\b/i, /\bneural\b/i, /\bnlp\b/i,
      /\blanguage model\b/i, /\bn-gram\b/i, /\bembedding/i, /\bretrieval\b/i, /\bbm25\b/i,
      /\btf-idf\b/i, /\bclassif/i, /\bregression\b/i, /\bcalibrat/i, /\bforecast/i,
      /\bpredict/i, /\btraining\b/i, /\bgradient\b/i, /\bbackprop/i, /\blsh\b/i,
      /nearest.neighbou?r/i, /\bcosine\b/i, /\bperplexity\b/i, /\bcluster/i, /\bbayes/i,
      /\bstatistic/i, /\bprobabilit/i, /\bsgd\b/i,
    ],
    systems: [
      /\bdistributed\b/i, /\bconsensus\b/i, /\braft\b/i, /\bredis\b/i, /\bkey-value\b/i,
      /\bkv-store\b/i, /\blog-structured\b/i, /\bcrash/i, /\bbloom\b/i, /\bhash ring\b/i,
      /consistent hash/i, /\blru\b/i, /\bcache/i, /\bttl\b/i, /\btrie\b/i, /skip.?list/i,
      /\bfenwick\b/i, /union.?find/i, /\bdisjoint\b/i, /\bheap\b/i, /\bdag\b/i,
      /schedul/i, /\bconcurren/i, /\bthread/i, /\bsocket/i, /\bprotocol\b/i, /\bstorage\b/i,
      /\bdatabase/i, /\bindex(es|ing)?\b/i, /\bcompress/i, /\bhuffman\b/i, /\bpars(e|er|ing)\b/i,
      /compiler|interpreter/i, /\bmemory\b/i, /file ?system/i, /encrypt|jwt|crypto|password/i,
    ],
    web: [
      /\bjavascript\b/i, /\btypescript\b/i, /\bhtml\b/i, /\bcss\b/i, /\bweb\b/i,
      /\breact\b/i, /\bfastapi\b/i, /\bhttp server\b/i, /\bui\b/i, /\bfrontend|backend\b/i,
      /\bbrowser\b/i, /\bdom\b/i,
    ],
    cli: [/\bcli\b/i, /command.line/i],
    data: [
      /\bcsv\b/i, /\bjson/i, /\bsql/i, /\btoml\b/i, /\byaml\b/i, /\bxml\b/i, /\bini\b/i,
      /\bdata\b/i, /\betl\b/i, /\bpipeline\b/i, /\bparquet\b/i, /\bdataset\b/i,
    ],
  };

  function categoriesOf(item) {
    const hay = item._hay || (item._hay = [
      item.title, item.name, item.slug, (item.tags || []).join(" "), item.language || "", item.blurb || "",
    ].join(" ").toLowerCase());
    const out = [];
    Object.keys(CAT_RULES).forEach((cat) => {
      if (CAT_RULES[cat].some((re) => re.test(hay))) out.push(cat);
    });
    return out;
  }

  const DESC_TAGS = [
    [/redis|protocol|socket|http/i, "Networking"],
    [/csv|spreadsheet/i, "CSV"],
    [/json/i, "JSON"],
    [/markdown/i, "Markdown"],
    [/test/i, "Testing"],
    [/cli|command line/i, "CLI"],
    [/machine learning|predict|forecast/i, "Machine Learning"],
    [/dag|graph|topolog/i, "Graphs"],
    [/cache/i, "Caching"],
    [/compress|huffman/i, "Compression"],
    [/url/i, "HTTP"],
    [/cron|schedul/i, "Scheduling"],
    [/diff|patch/i, "Diffing"],
    [/git/i, "Git"],
    [/sql|database/i, "SQL"],
    [/pars(e|ing)|regex|glob/i, "Parsing"],
    [/neural|backprop|gradient/i, "Deep Learning"],
    [/retrieval|nearest|embedding/i, "Information Retrieval"],
    [/simulat|queue/i, "Simulation"],
    [/statistic|probabil|bayes|calibrat/i, "Statistics"],
  ];

  function tagsFromRepo(repo) {
    const tags = [];
    if (repo.language) tags.push(repo.language);
    const desc = String(repo.description || "");
    DESC_TAGS.forEach((pair) => {
      if (tags.length >= 3) return;
      if (pair[0].test(desc) && tags.indexOf(pair[1]) === -1) tags.push(pair[1]);
    });
    return tags.slice(0, 3);
  }

  /* ------------------------------------------------------- list assembly */
  function curatedItems() {
    const projects = (window.DATA && window.DATA.projects) || [];
    const out = [];
    const seen = new Set();
    projects.forEach((project) => {
      const slug = slugOf(project);
      if (slug && excluded.has(slug)) return;
      if (slug) {
        if (seen.has(slug)) return; // the same repo listed twice
        seen.add(slug);
      }
      out.push({
        slug: slug || "curated-" + out.length,
        name: slug || project.title,
        title: project.title,
        blurb: project.blurb || "",
        tags: project.tags || [],
        repo: project.repo || "",
        link: project.link || "",
        highlight: project.highlight || "",
        source: "curated",
      });
    });
    return out;
  }

  function mergeRepos(items, repos) {
    const bySlug = new Map(items.map((item) => [item.slug, item]));
    const fresh = [];
    repos.forEach((repo) => {
      const slug = String(repo.name || "").toLowerCase();
      if (!slug || excluded.has(slug) || repo.fork) return;
      const existing = bySlug.get(slug);
      if (existing) {
        if (!existing.blurb && repo.description) existing.blurb = repo.description;
        if (!existing.language && repo.language) existing.language = repo.language;
        return;
      }
      fresh.push({
        slug,
        name: repo.name,
        title: repo.name,
        blurb: repo.description || "",
        tags: tagsFromRepo(repo),
        repo: safeUrl(repo.html_url) || "https://github.com/" + GH_USER + "/" + encodeURIComponent(repo.name),
        link: safeUrl(repo.homepage),
        highlight: "",
        language: repo.language || "",
        updated: repo.updated_at || "",
        source: "github",
      });
    });
    // Hand-written entries keep their order (roughly strongest first);
    // repos discovered from the API follow, newest first.
    fresh.sort((a, b) => String(b.updated).localeCompare(String(a.updated)));
    return items.concat(fresh);
  }

  async function fetchAllRepos() {
    const all = [];
    for (let page = 1; page <= 5; page += 1) {
      const res = await fetch(API + page, { headers: { Accept: "application/vnd.github+json" }, credentials: "omit", referrerPolicy: "no-referrer" });
      if (!res.ok) throw new Error("GitHub API " + res.status);
      const batch = await res.json();
      if (!Array.isArray(batch) || batch.length === 0) break;
      all.push.apply(all, batch);
      if (batch.length < 100) break;
    }
    return all;
  }

  /* -------------------------------------------------- live repo strip */
  // One GitHub fetch feeds the whole page: the archive below and this strip.
  // Other scripts can reuse window.GH_REPOS_PROMISE instead of fetching again.
  function renderGhStrip(repos) {
    const el = document.getElementById("gh-strip");
    if (!el) return;
    const stars = repos.reduce((total, repo) => total + (Number.isFinite(+repo.stargazers_count) ? +repo.stargazers_count : 0), 0);
    const langs = {};
    repos.forEach((repo) => {
      if (repo.language) langs[repo.language] = (langs[repo.language] || 0) + 1;
    });
    const top = Object.keys(langs).sort((a, b) => langs[b] - langs[a]).slice(0, 3)
      .map((lang) => lang + " ×" + langs[lang]).join(" · ");
    el.innerHTML = '<span class="gh-dot"></span><span>Live from GitHub: <b>' + repos.length +
      "</b> public repos · <b>" + stars + "</b> stars" + (top ? " · " + esc(top) : "") + "</span>";
  }

  /* ----------------------------------------------------------- rendering */
  function reveal(root) {
    if (typeof window.observeReveals === "function") window.observeReveals(root);
  }

  function renderFeatured() {
    const grid = document.getElementById("featured-grid");
    if (!grid) return;
    grid.innerHTML = "";
    FEATURED_PROJECTS.forEach((featured) => {
      const slug = String(featured.repo || "").toLowerCase();
      if (excluded.has(slug)) return;
      const repoUrl = safeUrl(featured.repoUrl) || "https://github.com/" + GH_USER + "/" + encodeURIComponent(featured.repo);
      const liveUrl = safeUrl(featured.link);
      const metrics = (featured.metrics || []).slice(0, 3)
        .map((m) => '<div class="feat-metric"><b>' + esc(m[0]) + "</b><span>" + esc(m[1]) + "</span></div>")
        .join("");
      const tags = (featured.tags || []).map((t) => '<span class="tag">' + esc(t) + "</span>").join("");
      const card = document.createElement("article");
      card.className = "feat-card";
      card.setAttribute("data-reveal", "");
      card.innerHTML =
        '<div class="feat-top"><span class="feat-kind">' + esc(featured.kind || "Project") + "</span>" +
        (featured.highlight ? '<span class="proj-highlight">' + esc(featured.highlight) + "</span>" : "") +
        "</div>" +
        "<h3>" + esc(featured.title || featured.repo) + "</h3>" +
        (featured.sub ? '<p class="feat-sub">' + esc(featured.sub) + "</p>" : "") +
        '<p class="feat-blurb">' + esc(featured.blurb || "") + "</p>" +
        (metrics ? '<div class="feat-metrics">' + metrics + "</div>" : "") +
        '<div class="tag-row">' + tags + "</div>" +
        '<div class="feat-links">' +
        '<a class="proj-link" href="' + esc(repoUrl) + '" target="_blank" rel="noopener noreferrer">Code ↗</a>' +
        (liveUrl
          ? '<a class="proj-link" href="' + esc(liveUrl) + '" target="_blank" rel="noopener noreferrer">Live ↗</a>'
          : "") +
        "</div>";
      grid.appendChild(card);
    });
    reveal(grid);
  }

  function rowFor(item) {
    const href = safeUrl(item.repo) || safeUrl(item.link);
    const el = document.createElement(href ? "a" : "div");
    el.className = "arc-row";
    if (href) {
      el.href = href;
      el.target = "_blank";
      el.rel = "noopener noreferrer";
    }
    const tags = item.tags.slice(0, 2).map((t) => "<span>" + esc(t) + "</span>").join("");
    el.innerHTML =
      '<span class="arc-main"><span class="arc-name">' + esc(item.name || item.title) + "</span>" +
      '<span class="arc-desc">' + esc(item.blurb || "No description yet.") + "</span></span>" +
      '<span class="arc-tags">' + tags + "</span>" +
      '<span class="arc-arrow">' + (href ? "↗" : "") + "</span>";
    return el;
  }

  function renderArchive() {
    const grid = document.getElementById("archive-grid");
    if (!grid) return;
    const featured = new Set(FEATURED_PROJECTS.map((f) => String(f.repo || "").toLowerCase()));
    const searching = state.query.trim() !== "" || state.filter !== "all";
    // Featured cards live above; the archive counts only "everything else" so the
    // "N of M" line stays consistent whether or not a search or filter is active.
    const all = state.items.filter((item) => !featured.has(item.slug));
    const query = state.query.trim().toLowerCase();
    const shown = all.filter((item) => {
      if (state.filter !== "all" && categoriesOf(item).indexOf(state.filter) === -1) return false;
      if (!query) return true;
      const hay = [item.title, item.name, item.blurb, item.tags.join(" "), item.slug].join(" ").toLowerCase();
      return hay.indexOf(query) !== -1;
    });

    const visible = searching ? shown : shown.slice(0, state.limit);
    const frag = document.createDocumentFragment();
    visible.forEach((item) => frag.appendChild(rowFor(item)));
    if (!searching && shown.length > visible.length) {
      const more = document.createElement("button");
      more.type = "button"; more.className = "chip archive-more";
      more.textContent = "Show all " + shown.length + " projects ↓";
      more.addEventListener("click", () => { state.limit = shown.length; renderArchive(); });
      frag.appendChild(more);
    }
    grid.innerHTML = "";
    grid.appendChild(frag);

    const count = document.getElementById("archive-count");
    if (count) count.textContent = (searching ? shown.length : Math.min(state.limit, shown.length)) + " of " + all.length + " projects";

    const empty = document.getElementById("archive-empty");
    if (empty) empty.hidden = shown.length > 0;

    const note = document.getElementById("archive-note");
    if (note) {
      note.hidden = !state.error;
      note.textContent = state.error
        ? "Live repo sync unavailable (" + state.error + ") — showing the saved list."
        : "";
    }

    window.PORTFOLIO_PROJECTS_STATUS = {
      source: state.repos ? "github+baked" : "baked",
      apiRepos: state.repos ? state.repos.length : 0,
      archive: all.length,
      shown: shown.length,
      filter: state.filter,
      query: state.query,
      error: state.error,
    };
  }

  function renderChips() {
    const box = document.getElementById("project-filters");
    if (!box) return;
    box.innerHTML = "";
    PROJECT_FILTERS.forEach((filter) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "chip";
      chip.textContent = filter.label;
      chip.setAttribute("aria-pressed", String(state.filter === filter.id));
      chip.addEventListener("click", () => {
        state.filter = filter.id;
        Array.prototype.forEach.call(box.children, (child) => child.setAttribute("aria-pressed", "false"));
        chip.setAttribute("aria-pressed", "true");
        renderArchive();
      });
      box.appendChild(chip);
    });
  }

  /* --------------------------------------------------------------- boot */
  function init() {
    if (!document.getElementById("featured-grid")) return;
    renderFeatured();
    renderChips();
    state.items = curatedItems();
    renderArchive();

    const search = document.getElementById("project-search");
    if (search) {
      let timer = null;
      search.addEventListener("input", () => {
        clearTimeout(timer);
        timer = setTimeout(() => {
          state.query = search.value;
          renderArchive();
        }, 80);
      });
    }

    // One GitHub fetch for the whole page; other scripts reuse this promise.
    const reposPromise = fetchAllRepos();
    window.GH_REPOS_PROMISE = reposPromise;
    reposPromise
      .then((repos) => {
        state.repos = repos;
        state.error = null;
        state.items = mergeRepos(curatedItems(), repos);
        renderArchive();
        renderGhStrip(repos);
      })
      .catch((err) => {
        state.error = (err && err.message) || "request failed";
        renderArchive();
      });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
