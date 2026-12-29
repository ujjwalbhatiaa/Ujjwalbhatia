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

  function slugOf(project) {
    if (!project || !project.repo) return "";
    const parts = String(project.repo).split("?")[0].replace(/\/+$/, "").split("/");
    return String(parts[parts.length - 1] || "").toLowerCase();
  }

  /* ------------------------------------------------ archive tag + filters */
  const CAT_RULES = {
    python: [/python/i, /numpy/i, /pandas/i, /pytest/i, /scikit/i, /torch/i],
    ml: [
      /machine learning/i, /^ml$/i, /deep learning/i, /neural/i, /nlp/i,
      /information retrieval/i, /llm/i, /data science/i, /tf-idf/i,
      /probability/i, /vector search/i, /backprop/i, /classification/i,
      /forecast/i, /embedding/i, /regression/i,
    ],
    systems: [
      /systems?/i, /databases?/i, /networking/i, /data structures/i,
      /distributed/i, /consensus/i, /concurrency/i, /security/i, /compiler/i,
      /operating/i, /storage/i,
    ],
    web: [
      /javascript/i, /typescript/i, /web/i, /ui\/ux/i, /html/i, /css/i,
      /fastapi/i, /react/i, /frontend/i, /backend/i, /^api$/i,
    ],
    cli: [/^cli$/i, /command line/i, /tools?$/i],
    data: [/^data$/i, /csv/i, /sql/i, /json/i, /etl/i, /pipeline/i],
  };

  function categoriesOf(item) {
    const hay = (item.tags || []).concat(item.language ? [item.language] : []);
    const out = [];
    Object.keys(CAT_RULES).forEach((cat) => {
      if (hay.some((tag) => CAT_RULES[cat].some((re) => re.test(String(tag))))) out.push(cat);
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
        repo: repo.html_url || "https://github.com/" + GH_USER + "/" + repo.name,
        link: repo.homepage || "",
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
      const res = await fetch(API + page, { headers: { Accept: "application/vnd.github+json" } });
      if (!res.ok) throw new Error("GitHub API " + res.status);
      const batch = await res.json();
      if (!Array.isArray(batch) || batch.length === 0) break;
      all.push.apply(all, batch);
      if (batch.length < 100) break;
    }
    return all;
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
      const repoUrl = featured.repoUrl || "https://github.com/" + GH_USER + "/" + featured.repo;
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
        '<a class="proj-link" href="' + esc(repoUrl) + '" target="_blank" rel="noopener">Code ↗</a>' +
        (featured.link
          ? '<a class="proj-link" href="' + esc(featured.link) + '" target="_blank" rel="noopener">Live ↗</a>'
          : "") +
        "</div>";
      grid.appendChild(card);
    });
    reveal(grid);
  }

  function rowFor(item) {
    const href = item.repo || item.link || "";
    const el = document.createElement(href ? "a" : "div");
    el.className = "arc-row";
    if (href) {
      el.href = href;
      el.target = "_blank";
      el.rel = "noopener";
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
    const all = searching ? state.items.slice() : state.items.filter((item) => !featured.has(item.slug));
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

    fetchAllRepos()
      .then((repos) => {
        state.repos = repos;
        state.error = null;
        state.items = mergeRepos(curatedItems(), repos);
        renderArchive();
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
