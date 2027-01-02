/* ============================================================================
   PORTFOLIO CONTENT CONFIG  —  EDIT THIS FILE TO UPDATE YOUR SITE
   ----------------------------------------------------------------------------
   Everything on the website is generated from the object below.
   You almost never need to touch the HTML/CSS/JS. Just edit values here,
   save, and refresh the page.

   HOW TO ADD THINGS LATER (quick guide):
   • New skill            -> add to DATA.skills[category].items
   • New job / internship -> add an object to DATA.experience (top = most recent)
   • New project          -> add an object to DATA.projects
   • New achievement       -> add an object to DATA.achievements
   • New social link       -> add an object to DATA.socials
   • LeetCode / stats      -> edit DATA.stats (set show:true to display a card)
   • The AI chatbot answers -> add Q&A pairs to DATA.assistantKnowledge
   ========================================================================== */

const DATA = {
  /* ---------------------------------------------------------------- PROFILE */
  profile: {
    name: "Ujjwal Bhatia",
    // The rotating words in the hero headline ("I build ___")
    roles: [
      "AI & Machine Learning",
      "Computing Science",
      "intelligent systems",
      "clean, fast software",
      "things that think",
    ],
    tagline:
      "BSc Honours Computing Science (AI Specialization) student at the University of Alberta — building intelligent systems, teaching code, and shipping software that solves real problems.",
    location: "Edmonton, Alberta, Canada",
    email: "ujjwalbhatia2819@gmail.com",
    phone: "+1 (780) 709-3479",
    // Short status line shown near your name
    status: "Open to Summer 2027 internships & co-ops (AI / software engineering) · Eligible to work in Canada",
    // Optional: path to a profile photo. Leave "" to show an animated monogram instead.
    photo: "",
    // Optional: path to your resume PDF (drop the file in this folder to enable the button)
    resumeUrl: "Ujjwal_Bhatia_Resume.pdf",
  },

  /* ----------------------------------------------------------- QUICK STATS  */
  // Set show:true to render a stat card. Great for LeetCode, GPA, projects, etc.
  stats: [
    { show: true, value: "50+", label: "Students mentored as TA", icon: "users" },
    { show: true, value: "2024", label: "Started BSc Honours CS-AI", icon: "school" },
    { show: true, value: "3+", label: "Years operating a business", icon: "briefcase" },
    // Example LeetCode card — flip show to true and update the number when ready:
    { show: false, value: "150+", label: "LeetCode problems solved", icon: "code" },
  ],

  /* ------------------------------------------------------------------ ABOUT */
  about: [
    "I'm a Computing Science Honours student at the University of Alberta specializing in Artificial Intelligence. I care about the full path from idea to working system — designing the model, writing the code, and making it usable for real people.",
    "As a Teaching Assistant I help 50+ students per term master Python and core computing concepts, debugging unfamiliar errors live and turning confusion into understanding. Before university I founded and ran a business for three years, which taught me ownership, operations, and how to keep customers happy under pressure.",
    "Outside the classroom I balance six concurrent roles at once — TA-ing two courses, grading Statistics coursework, proctoring Nursing exams, coordinating resident leasing and occupancy for a co-living operator, and serving as Events Coordinator for the UAlberta Bollywood Club, where I plan and run large-scale student events. That mix of technical depth and constant people-facing coordination is a big part of how I work.",
    "I move fast on new tools, write clearly, and I'm looking for AI / software engineering roles where I can learn from strong engineers and contribute from day one.",
  ],

  /* ----------------------------------------------------------------- SKILLS */
  // Add or remove categories and items freely. `level` (0-100) drives the bar.
  skills: {
    "Languages & AI": {
      icon: "brain",
      items: [
        { name: "Python", level: 88 },
        { name: "PyTorch", level: 72 },
        { name: "pandas / NumPy / scikit-learn", level: 80 },
        { name: "Machine Learning", level: 72 },
        { name: "Data Structures & Algorithms", level: 78 },
        { name: "HTML / CSS", level: 85 },
        { name: "JavaScript", level: 70 },
      ],
    },
    "Tools & Platforms": {
      icon: "tools",
      items: [
        { name: "Git / GitHub", level: 80 },
        { name: "Testing (pytest)", level: 78 },
        { name: "Google Workspace", level: 90 },
        { name: "MS Office (Excel/Word/PPT)", level: 90 },
        { name: "SEO Management", level: 72 },
      ],
    },
    "Strengths": {
      icon: "spark",
      items: [
        { name: "Teaching & Mentoring", level: 92 },
        { name: "Problem Solving", level: 88 },
        { name: "Communication", level: 90 },
        { name: "Leadership", level: 85 },
        { name: "Event Coordination", level: 87 },
      ],
    },
    "Languages": {
      icon: "globe",
      items: [
        { name: "English (fluent)", level: 100 },
        { name: "Hindi (fluent)", level: 100 },
        { name: "Punjabi (fluent)", level: 100 },
        { name: "French (beginner)", level: 30 },
      ],
    },
  },

  /* ------------------------------------------------------------- EXPERIENCE */
  // Most recent first. Add internships / jobs here as you get them.
  experience: [
      {
      role: "Teaching Assistant — Introductory Computing Science (CMPUT 174)",
      org: "University of Alberta",
      location: "Edmonton, AB",
      start: "Jan 2025",
      end: "Present",
      current: true,
      bullets: [
        "Support 50+ students per term in introductory Computing Science and Python, explaining technical concepts in plain language.",
        "Debug unfamiliar errors in real time during weekly lab sessions and guide students through code optimization and algorithm design.",
        "Grade assignments with detailed, constructive feedback and coordinate with instructors to align on course objectives.",
        "Run weekly office hours and lead two weekly lab sections in addition to grading and instruction duties.",
      ],
      tags: ["Python", "Teaching", "Debugging", "Algorithms"],
    },
     {
      role: "Undergraduate Teaching Assistant — STAT 252",
      org: "University of Alberta",
      location: "Edmonton, AB",
      start: "Sep 2026",
      end: "Present",
      current: true,
      bullets: [
        "Grade coursework and exams for STAT 252, coordinating with the course instructor to apply consistent rubrics and provide constructive feedback to students.",
      ],
      tags: ["Statistics", "Teaching", "Grading"],
    },
     {
      role: "Undergraduate Exam Proctor",
      org: "Faculty of Nursing, University of Alberta",
      location: "Edmonton, AB",
      start: "Sep 2026",
      end: "Present",
      current: true,
      bullets: [
        "Proctor in-person examinations for undergraduate Nursing students across multiple scheduled sessions per term, upholding academic integrity and smooth exam-day logistics.",
      ],
      tags: ["Proctoring", "Exam Administration", "Reliability"],
    },
    {
      role: "Parking & Event Services Attendant",
      org: "USOF CS Parking Services, University of Alberta",
      location: "Edmonton, AB",
      start: "Sep 2026",
      end: "Present",
      current: true,
      bullets: [
        "Support parking and traffic operations for large-scale university and community events, completing mandatory workplace safety and harassment-prevention training.",
      ],
      tags: ["Customer Service", "Event Operations", "Safety Training"],
    },
     {
      role: "Assistant Regional Coordinator",
      org: "Edge Living (formerly Harrington Housing)",
      location: "Edmonton, AB · Remote/Hybrid",
      start: "Apr 2025",
      end: "Present",
      current: true,
      bullets: [
        "Primary point of contact for residents, resolving 20+ inquiries per week across email, phone, and in person.",
        "Coordinate leasing, onboarding, and unit setup for co-living properties while maintaining occupancy goals.",
        "Booked 50+ rooms in a single day and coordinate move-ins/move-outs from start to finish, helping maintain high occupancy.",
        "Document interactions and resolutions in internal systems to ensure accurate records and compliance.",
      ],
      tags: ["Operations", "Coordination", "CRM"],
    },
     {
      role: "Events Coordinator",
      org: "UAlberta UAlberta Bollywood Club",
      location: "Edmonton, AB",
      start: "2025",
      end: "Present",
      current: true,
      bullets: [
        "Plan and run large-scale events for two of the University of Alberta's most active student organizations, handling logistics, vendor/venue coordination, and day-of execution.",
        "Stay in regular contact with a wide cross-section of the student population — a direct pipeline into the broader UAlberta student community.",
      ],
      tags: ["Event Planning", "Leadership", "Community"],
    },
    {
      role: "Undergraduate Tutor",
      org: "University of Alberta Students' Union (UASU)",
      location: "Edmonton, AB",
      start: "Jul 2025",
      end: "Present",
      current: true,
      bullets: [
        "Tutor fellow undergraduate students in courses I have completed, breaking down technical concepts and guiding them through problem-solving one-on-one.",
      ],
      tags: ["Tutoring", "Teaching", "Mentoring"],
    },
    {
      role: "Founder, Owner & Operator",
      org: "Quick-Service Restaurant",
      location: "Punjab, India",
      start: "Aug 2021",
      end: "Jul 2024",
      current: false,
      bullets: [
        "Built and ran a business for 3 years — online sales platforms, purchase orders, menu development, and daily operations.",
        "Grew repeat-customer loyalty through consistent service quality and a calm, solution-focused approach.",
        "Trained and supervised staff on customer service standards.",
      ],
      tags: ["Entrepreneurship", "Operations", "Leadership"],
    },
    {
      role: "Volunteer / Events Crew",
      org: "University of Alberta Students' Union (UASU)",
      location: "Edmonton, AB",
      start: "Sep 2024",
      end: "Nov 2024",
      current: false,
      bullets: [
        "Supported high-traffic campus events, helping students and visitors with directions, questions, and registration.",
        "Practiced fast, friendly communication in busy environments with diverse audiences.",
      ],
      tags: ["Events", "Communication"],
    },
  ],

  /* --------------------------------------------------------------- PROJECTS */
  // Showcase technical work here. Add new projects as you build them.
  // `link` and `repo` are optional — leave "" to hide the button.
  projects: [
    {
      title: "hnsw-ann — HNSW Vector Index from Scratch",
      blurb:
        "A hierarchical navigable small-world index for approximate nearest-neighbour search, written from scratch in pure Python with no dependencies. Multi-layer graph with geometric level assignment, greedy descent on upper layers and ef-bounded beam search at layer 0, and Algorithm 4 neighbour selection (a candidate is kept only if it is closer to the query than to every neighbour already chosen) so long-range links survive and recall holds up. Bidirectional links with per-layer degree caps and shrink-on-overflow, pluggable distance (L2 or cosine), tombstones for deletion, deterministic seeding. Ships a recall/latency harness against brute force: 0.984 recall@10 at ef=40 and 0.999 at ef=80 on 2,000 vectors, with the full table in the README. 16 tests.",
      tags: ["Python", "Vector Search", "Algorithms", "ANN"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/hnsw-ann",
      highlight: "0.984 recall@10, 16 tests",
    },
    {
      title: "walstore — Crash-Safe Store on a Write-Ahead Log",
      blurb:
        "A key-value store whose centre of gravity is what happens when the process dies mid-write. Every record is length-prefixed and CRC32-checksummed, with a delete flag instead of in-place mutation. Recovery replays from the start and stops at the first short, malformed or checksum-failing record, then truncates the file there, so a power loss costs the last append and nothing else. Compaction rewrites the live set and swaps it in with an atomic os.replace, leaving the old log intact if it crashes. Two durability modes (fsync every write, or leave it to the OS) and a lock that keeps concurrent readers from ever seeing a half-applied record. 18 tests cover torn tails, CRC corruption, tombstone durability, compaction, unicode keys and concurrent access.",
      tags: ["Python", "Systems", "Databases", "Durability"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/walstore",
      highlight: "torn-write recovery, 18 tests",
    },
    {
      title: "tinysql — SQL Engine over CSV, From Scratch",
      blurb:
        "A SQL engine written from scratch in Python (standard library only): a tokenizer with position-tracked errors, a recursive-descent parser with correct operator precedence, INNER/LEFT joins, hash aggregation with GROUP BY/HAVING, multi-key ORDER BY, and full NULL semantics (three-valued comparisons, COUNT(col) skipping nulls). Executes against CSV files, with a CLI and a library API. Backed by a 44-test pytest suite covering the tokenizer, parser, predicates, joins, aggregates, sorting, NULL handling and the CLI.",
      tags: ["Python", "Databases", "Parsers", "SQL"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/tinysql",
      highlight: "44 tests, zero dependencies",
    },
    {
      title: "microhttp — HTTP/1.1 Server on Raw Sockets",
      blurb:
        "An HTTP/1.1 server built directly on sockets: hand-written request parsing with Content-Length and chunked framing, keep-alive with pipelined request buffering, HEAD and 204 handling, a router with typed path converters, and static file serving with ETag revalidation (304) and byte ranges (206/416). Returns 405 with an Allow header and refuses to buffer past its header/body limits (431/413) instead of growing without bound. 38 tests drive real sockets against a real server.",
      tags: ["Python", "Networking", "HTTP", "Systems"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/microhttp",
      highlight: "keep-alive, ETags, ranges",
    },
    {
      title: "tiny-redis — RESP-Protocol Redis Clone",
      blurb:
        "A Redis clone in pure Python (standard library only) that the real `redis-cli` can talk to: strings, lists, sets, and hashes with key expiry, glob `KEYS`, cursor-based `SCAN` iteration with `MATCH`/`COUNT`, set algebra (`SINTER`/`SUNION`/`SDIFF`), numeric commands, and RDB-style snapshots with save/load. Thread-safe keyspace behind a re-entrant lock, with an incremental RESP protocol parser. Benchmarked at ~36k ops/sec over loopback; backed by a 212-test pytest suite that spins up a real server and speaks RESP over a socket. Also shipped 40 dependency-free Python CLI tools, one per day (Nov 7–Dec 16, 2026), each with its own test suite.",
      tags: ["Python", "Networking", "Databases", "Systems"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/tiny-redis",
      highlight: "redis-cli compatible",
    },
    {
      title: "kv-store — Log-Structured Key-Value Store",
      blurb:
        "A key-value store built from scratch with the same core design as production systems like Bitcask/LevelDB: an append-only log for durable writes, an in-memory hash index for O(1) reads, tombstone-based deletes that survive restarts, and crash recovery that replays the log and safely truncates a corrupted tail left by a mid-write crash. Benchmarked the durability/throughput tradeoff: 1,543 writes/sec vs 784,239 reads/sec with fsync on every write, and 99.7% size reduction from compaction. Backed by a 19-test suite including a hand-crafted crash-recovery test.",
      tags: ["Python", "Systems", "Data Structures", "Databases"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/kv-store",
      highlight: "Crash-safe + benchmarked",
    },
    {
      title: "rag-from-scratch — RAG Pipeline from Scratch",
      blurb:
        "A complete retrieval-augmented generation pipeline built from scratch in pure Python — no LangChain, no frameworks. Recursive overlapping chunking, hand-rolled Okapi BM25 retrieval, reranking that fuses BM25 with query–chunk bigram overlap (or MMR for diversity), and grounded generation that enforces [1], [2] citations and answers \"I don't know\" when the context is missing. Ships with a CLI (ingest / ask / eval) and an eval harness reporting recall@k, MRR, and citation coverage, with an honest extractive fallback when no API key is set. Backed by a pytest suite covering chunking, retrieval, both rerankers, generation, and eval.",
      tags: ["Python", "NLP", "Information Retrieval", "LLMs"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/rag-from-scratch",
      highlight: "From-scratch RAG",
    },
    {
      title: "N-gram Language Model",
      blurb:
        "A dependency-free statistical language model (unigram-4-gram) built from scratch: add-k smoothing with recursive linear interpolation, weights tuned by grid search against a held-out validation set, and rigorous perplexity evaluation. Diagnosed a real methodology pitfall — out-of-domain perplexity looked artificially good because <unk>-bucketing was masking a 2x higher OOV rate rather than genuinely generalizing — and proved it by splitting perplexity into known-word vs. <unk> positions. Backed by a 19-test suite.",
      tags: ["Python", "NLP", "Probability", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/ngram-language-model",
      highlight: "Validation-tuned smoothing",
    },
    {
      title: "Fashion-MNIST Image Classifier — CNN (PyTorch)",
      blurb:
        "A convolutional neural network built with PyTorch that classifies clothing images into 10 categories — proving real deep-learning-framework fluency beyond from-scratch NumPy or scikit-learn work. Proper 54k/6k/10k train/validation/test split (test set never touched until final evaluation), label-preserving data augmentation, and a resumable checkpointed training loop. Reaches 90.4% test accuracy, backed by a full evaluation suite (training curves, confusion matrix, per-class precision/recall/F1, misclassified-examples analysis) and a 12-test suite.",
      tags: ["Python", "PyTorch", "Deep Learning", "CNN"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/image-classifier-cnn",
      highlight: "90.4% test accuracy",
    },
    {
      title: "Bike-Demand Forecast — End-to-End ML on Real Data",
      blurb:
        "Forecasts hourly bike-share demand for Washington DC's Capital Bikeshare system from weather and calendar signals, using the industry stack (pandas, scikit-learn, matplotlib) on a real 17,379-row dataset. Evaluated honestly with a chronological train/test split (no leakage) across a model ladder — mean baseline, ridge, random forest, gradient boosting — plus a full EDA with plain-English findings on commute patterns, weather effects, and rider segments. Gradient boosting cuts RMSE 71% vs the baseline (R²=0.91). Backed by an 11-test pytest suite.",
      tags: ["Python", "pandas", "scikit-learn", "Machine Learning", "Data Science"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/bike-demand-forecast",
      highlight: "R² = 0.91 on real data",
    },
    {
      title: "StudyCircle — Study-Group Matcher",
      blurb:
        "A web app that matches students with compatible study partners using an explainable weighted algorithm — 40% availability overlap on a 7-day time grid, 30% topic Jaccard similarity, plus study-style and goal affinity — then auto-forms cohesive groups with a greedy max-min strategy. Vanilla JS, no frameworks, no backend; engine covered by 18 unit tests plus a 14-assertion jsdom UI test.",
      tags: ["JavaScript", "Algorithms", "UI/UX", "Testing"],
      link: "https://ujjwalbhatiaa.github.io/study-group-matcher/",
      repo: "https://github.com/ujjwalbhatiaa/study-group-matcher",
      highlight: "Live demo",
    },
    {
      title: "Neural Network from Scratch (NumPy)",
      blurb:
        "Built a small neural-network library from scratch with NumPy — no PyTorch/TensorFlow/autograd. Hand-wrote every layer, the softmax-cross-entropy loss, and the full backpropagation pass, plus SGD with momentum & weight decay. Correctness is proven by a numerical gradient check. Hits 97% on a non-linear 3-class spiral (vs 58% for a linear model) and 97.4% on real Iris data.",
      tags: ["Python", "NumPy", "Deep Learning", "Backpropagation"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/neural-net-from-scratch",
      highlight: "Backprop + gradient check",
    },
    {
      title: "Resume ↔ Job-Description Matcher",
      blurb:
        "A dependency-free Python tool that scores how well a resume matches a job description: alias-aware skill detection (JS↔JavaScript, k8s↔Kubernetes), a from-scratch TF-IDF + cosine-similarity engine, a skill-gap breakdown, and tailored suggestions. Backed by a 19-test suite.",
      tags: ["Python", "NLP", "TF-IDF", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/resume-jd-matcher",
      highlight: "From-scratch TF-IDF",
    },
    {
      title: "ML Classifiers from Scratch — KNN & Naive Bayes",
      blurb:
        "Implemented K-Nearest-Neighbors and Gaussian Naive Bayes from scratch in pure Python (no numpy/scikit-learn) with a hand-rolled train/test split and confusion-matrix evaluation. Reached 97.4% test accuracy on the Iris dataset, backed by a 9-test suite.",
      tags: ["Python", "Machine Learning", "Algorithms"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/ml-classifiers-from-scratch",
      highlight: "97.4% accuracy",
    },
    {
      title: "csv-insights — CSV Data Profiler",
      blurb:
        "A dependency-free Python CLI that profiles any CSV: infers column types, reports missing/unique counts, computes numeric statistics, surfaces top text values, and emits machine-readable JSON.",
      tags: ["Python", "CLI", "Data"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/csv-insights",
      highlight: "Pure stdlib",
    },
    {
      title: "budget-tracker — Full-Stack Personal Budget Tracker",
      blurb:
        "A full-stack personal budget tracker: a FastAPI + SQLite backend with a vanilla-JS frontend. Add transactions, browse history, and see monthly summaries with per-category spending breakdowns, through a REST API (transactions, summary, categories) with Pydantic validation.",
      tags: ["Python", "FastAPI", "SQLite", "JavaScript"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/budget-tracker",
      highlight: "Full-stack",
    },
    {
      title: "units — CLI Unit Converter",
      blurb:
        "Convert units from the command line — length, mass, temperature, volume, area, data, speed, and time, with both a convert subcommand and a natural form like units 5 km to mi, plus unit aliases and a category listing. No dependencies, pure Python standard library. Backed by a 58-test pytest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/units",
      highlight: "Conversion",
    },
    {
      title: "portscan — CLI TCP Port Scanner",
      blurb:
        "Scan hosts for open TCP ports from the command line — single ports, ranges, lists, or a common-ports preset, with configurable timeout and concurrency, service-name lookup, and table or JSON output. No dependencies, pure Python standard library. Backed by a 21-test pytest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/portscan",
      highlight: "Networking",
    },
    {
      title: "jsondiff — CLI JSON Diff",
      blurb:
        "Structurally diff two JSON files from the command line — added, removed, and changed paths with JSON-Pointer-ish paths, type-change reporting, --ignore, --json, and --brief, plus CI-friendly exit codes (0 identical / 1 differences / 2 error). No dependencies, pure Python standard library. Backed by a 32-test pytest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/jsondiff",
      highlight: "Diffing",
    },
    {
      title: "mdtoc — Markdown Table-of-Contents Generator",
      blurb:
        "A dependency-free Python CLI that generates a table of contents for a Markdown file — GitHub-style anchor slugs, fenced-code-aware heading extraction, idempotent --insert between <!-- toc --> markers, and a --check mode for CI. 27-test pytest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/mdtoc",
      highlight: "Markdown",
    },
    {
      title: "pydeps — Python Dependency Lister",
      blurb:
        "Lists the third-party dependencies of a Python project by scanning its imports — AST-based parsing, stdlib/local/third-party classification, JSON and requirements.txt output modes, with excluded-directory handling. 20-test pytest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/pydeps",
      highlight: "Import scanner",
    },
    {
      title: "benchit — Command Benchmarking CLI",
      blurb:
        "Run a command N times and report timing statistics (min, max, mean, median, stdev, p90, p95, p99) — warmup runs, timeouts, JSON output. Pure Python, zero dependencies. 26-test unittest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/benchit",
      highlight: "Benchmarking",
    },
    {
      title: "httpstat — HTTP Status & Redirect Checker",
      blurb:
        "Dependency-free Python CLI that checks HTTP(S) URLs and reports status code, redirect chain, final URL, content-type, content-length and response time, with JSON output and parallel checks. 35-test unittest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/httpstat",
      highlight: "HTTP checker",
    },
    {
      title: "dircmp — Directory Tree Differ",
      blurb:
        "Dependency-free Python CLI that compares two directory trees and reports added, removed, and modified files by SHA-256 content hash, with --ignore globs, --json output, a --no-hash fast mode, and CI-friendly exit codes (0 identical / 1 differences / 2 error). 24-test unittest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/dircmp",
      highlight: "Diffing",
    },
    {
      title: "gitstat — Git Repository Activity Stats",
      blurb:
        "Dependency-free Python CLI that turns a git repo's history into a readable activity report: who commits, when they commit, what changes most, and how long the streaks run — contributor stats, weekday/hour patterns, most-changed files, and commit streaks. Pure Python standard library, no network — it just reads `git log`. Backed by a 9-test pytest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/gitstat",
      highlight: "Repo activity",
    },
    {
      title: "csvmerge — Merge CSVs into One",
      blurb:
        "Dependency-free Python CLI that merges several CSV files into one with the union of their columns — files that share only some columns still merge cleanly, with empty values (or --fill) for missing cells. Dedup with --on and --keep first|last, --sort-by, --columns subset/ordering, custom --delimiter, --add-source (_source column), and stdin via -. Pure Python standard library. Backed by an 18-test pytest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/csvmerge",
      highlight: "CSV merging",
    },
    {
      title: "csvstat — CSV Column Profiler",
      blurb:
        "Profile the columns of a CSV file — per-column value/empty/distinct counts, inferred type (int/float/bool/date/string), and type-appropriate stats (min/max/mean/median for numbers, earliest/latest for dates, most-common values + lengths for text). Features --columns subset/ordering, --top N, --delimiter, --json output, and stdin via -. Pure Python standard library, no dependencies. Backed by a 31-test pytest suite.",
      tags: ["Python", "CLI", "Data"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/csvstat",
      highlight: "Column profiling",
    },
    {
      title: "imginfo — Image Format & Dimensions",
      blurb:
        "Report an image file's format and dimensions — PNG, JPEG, GIF, BMP, and WebP — by reading header bytes, no decoding. Multiple files, --json output, --recursive directory scan, and per-format extras (PNG bit depth/colour type/interlace, JPEG precision/components/progressive, GIF version/animated, BMP bit depth, WebP VP8/VP8L/VP8X encoding). Pure Python standard library, no dependencies. Backed by a 34-test pytest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/imginfo",
      highlight: "Image headers",
    },
    {
      title: "textstat — Text File Statistics",
      blurb:
        "Word, line, character, sentence and paragraph counts for text files — plus a reading-time estimate and the most frequent words. Multiple files with a TOTAL row, --json output, --recursive directory scan, --top N, --all-words (include stopwords), and --wpm N reading speed. Pure Python standard library, no dependencies. Backed by a 33-test pytest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/textstat",
      highlight: "Text statistics",
    },
    {
      title: "md2html — Markdown to HTML Converter",
      blurb:
        "Convert Markdown to a standalone HTML document — headings, paragraphs, bold/italic/strikethrough, inline code, fenced code blocks, links, images, lists (one level of nesting), blockquotes, horizontal rules, and tables with alignment. --title, --fragment (body only), and --no-css options; reads from a file or stdin. Pure Python standard library, no dependencies. Backed by a 33-test pytest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/md2html",
      highlight: "Markdown to HTML",
    },
    {
      title: "csvjoin — CSV Join Tool",
      blurb:
        "Join two CSV files on a shared key column — inner, left, right, and outer joins, with custom suffixes for colliding columns and stdin support. Duplicate keys produce cartesian matches; exit codes distinguish success from usage/data and file errors. Pure Python standard library, no dependencies. Backed by a 34-test pytest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/csvjoin",
      highlight: "CSV joins",
    },
    {
      title: "feedread — RSS/Atom Feed Reader",
      blurb:
        "Subscribe to RSS/Atom feeds and read the latest entries from the command line — feed name, title, link, and date, newest first. Subscribe with `feedread add NAME URL`; --feed, --keyword, --limit, --unread, --sort newest|oldest, --json, and --show-summary filters; mark-read and mark-all-read persist read state. Unreachable feeds and malformed XML are reported as warnings and skipped. Pure Python standard library, no dependencies. Backed by a 29-test pytest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/feedread",
      highlight: "RSS/Atom feeds",
    },
    {
      title: "todotxt — Plain-Text Todo Manager",
      blurb:
        "Manage todos from the command line in the plain-text todo.txt format — add, list, complete, delete, prioritize, and archive tasks with projects, contexts, and due dates. Overdue and due-soon tasks are flagged; --json output, --db override, and per-priority/project stats included. Hand-edited lines that don't parse are kept as plain text rather than dropped. Pure Python standard library, no dependencies. Backed by a 29-test pytest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/todotxt",
      highlight: "Todo.txt tasks",
    },
    {
      title: "focuslog — Pomodoro Focus Timer",
      blurb:
        "Run Pomodoro focus sessions from the command line — 25-minute focus blocks with short breaks and a long break at the end, every interval logged automatically so you can see focused time per task and per day, with daily stats and streaks. Pure Python standard library, no dependencies. Backed by a 23-test pytest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/focuslog",
      highlight: "Pomodoro sessions",
    },
    {
      title: "treeview — Directory-Tree Visualizer",
      blurb:
        "Visualize a directory tree with size rollups from the command line — every directory shows the total size of everything inside it, so you can spot at a glance where the space went. Pure Python standard library, no dependencies. Backed by a 26-test pytest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/treeview",
      highlight: "Size rollups",
    },
    {
      title: "changelog — CHANGELOG.md Generator",
      blurb:
        "Generate a clean CHANGELOG.md from git history — reads git log, groups commits by conventional-commit type (feat, fix, docs, …) with a dedicated Breaking Changes section, and splits them into version sections by git tags, with everything newer than the latest tag under Unreleased. Pure Python standard library, no dependencies. Backed by a 16-test unittest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/changelog",
      highlight: "Git history → changelog",
    },
    {
      title: "icsq — iCalendar (.ics) Query CLI",
      blurb:
        "Query iCalendar (.ics) files from the command line — list events with date-range and text filters (table, CSV, or JSON output), see what's coming up in the next N days, find scheduling conflicts between overlapping events, and summarize busy hours and your busiest day. Handles TZID, UTC, all-day events, and durations. Pure Python standard library, no dependencies. Backed by a 25-test unittest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/icsq",
      highlight: "Calendar conflicts",
    },
    {
      title: "harq — HAR Analyzer CLI",
      blurb:
        "Analyze HAR (HTTP Archive) files from browser devtools — request counts by status, method, and host, total transfer size, slowest requests, cache-hit hints, and a waterfall timing summary by phase, with JSON output. Pure Python standard library, no dependencies. Backed by an 18-test unittest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/harq",
      highlight: "Web performance",
    },
    {
      title: "vcfq — vCard Inspector & Converter CLI",
      blurb:
        "Inspect and convert vCard contact files from the command line — summary counts, duplicate detection by email or phone, CSV/JSON export, and search. Zero dependencies, pure Python standard library. Backed by a 13-test unittest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/vcfq",
      highlight: "Contact cleanup",
    },
    {
      title: "robotsq — robots.txt Checker CLI",
      blurb:
        "Parse robots.txt and test whether paths and URLs are allowed for a user-agent — longest-match rule with * and $ wildcards, plus sitemap listing and crawl-delay, with JSON output. Zero dependencies, pure Python standard library. Backed by a 21-test unittest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/robotsq",
      highlight: "Crawler rules",
    },
    {
      title: "sitemapq — Sitemap Analyzer CLI",
      blurb:
        "Analyze sitemap.xml and sitemap index files (gzip auto-detected) — counts by host, extension, lastmod year/month, priority and changefreq, duplicate URL detection, with JSON output. Zero dependencies, pure Python standard library. Backed by a 19-test unittest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/sitemapq",
      highlight: "SEO sitemaps",
    },
    {
      title: "envq — .env File Checker CLI",
      blurb:
        "Inspect, lint, and diff .env files with values masked by default — flags duplicates, empty or placeholder values, and key differences between environments, with JSON output and CI-friendly exit codes. Zero dependencies, pure Python standard library. Backed by a 27-test unittest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/envq",
      highlight: "Config linting",
    },
    {
      title: "ipq — CIDR Calculator CLI",
      blurb:
        "IPv4 and IPv6 CIDR calculator — network, broadcast, and usable-host info, contains and overlap checks, subnet splitting, and address-range summarisation, with JSON output. Zero dependencies, pure Python standard library. Backed by a 31-test unittest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/ipq",
      highlight: "Networking math",
    },
    {
      title: "zipq — ZIP Archive Inspector CLI",
      blurb:
        "Inspect ZIP archives without extracting them — sizes, compression, duplicates, encrypted and symlink entries, and zip-slip unsafe-path detection, with CRC verification, JSON output, and CI-friendly check exit codes. Zero dependencies, pure Python standard library. Backed by a 22-test unittest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/zipq",
      highlight: "Zip-slip detection",
    },
    {
      title: "uuidq — UUID Inspector & Generator CLI",
      blurb:
        "Inspect, validate, and generate UUIDs — decodes version, variant, and the timestamp and node id embedded in v1 UUIDs, validates batches with CI-friendly exit codes, and generates v1/v3/v4/v5 including deterministic name-based IDs. Zero dependencies, pure Python standard library. Backed by a 25-test unittest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/uuidq",
      highlight: "UUID decoding",
    },
    {
      title: "hashq — File Hash Compute & Verify CLI",
      blurb:
        "Compute and verify file hashes — md5, sha1, sha2, and blake2, stdin and string modes, sha256sum-style manifests with --check verification (OK/MISMATCH/MISSING, algorithm inferred from digest length), JSON output, and CI-friendly exit codes. Zero dependencies, pure Python standard library. Backed by a 16-test unittest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/hashq",
      highlight: "Checksum verification",
    },
    {
      title: "iniq — INI Config Query & Validate CLI",
      blurb:
        "Query and validate INI config files — get one value, list sections and keys, find a key across sections, --require checks for CI, key-level --diff between two configs, and JSON output. Zero dependencies, pure Python standard library. Backed by a 16-test unittest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/iniq",
      highlight: "Config validation",
    },
    {
      title: "confq — TOML Config Query & Validate CLI",
      blurb:
        "Query, validate, and diff TOML config files — dotted-key get, key listing, required-key checks, and key-by-key diff, with JSON output and stdin support. Zero dependencies, pure Python standard library. Backed by a 20-test unittest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/confq",
      highlight: "Config validation",
    },
    {
      title: "jsonlq — JSON Lines Filter & Summarise CLI",
      blurb:
        "Filter and summarise JSON Lines files — validate with line numbers, count, filter by field value or existence, extract a field, and numeric stats, with JSON output and stdin support. Zero dependencies, pure Python standard library. Backed by a 21-test unittest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/jsonlq",
      highlight: "JSON Lines filtering",
    },
    {
      title: "pathq — PATH Inspector & Cleaner CLI",
      blurb:
        "Inspect, clean, and query PATH-style variables — flag duplicate, empty, relative, and missing entries, print a deduped value to paste back into shell config, show every match for a command with shadowing, and diff two values. Zero dependencies, pure Python standard library. Backed by a 15-test unittest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/pathq",
      highlight: "PATH diagnostics",
    },
    {
      title: "sshconfigq — OpenSSH Config Resolve & Lint CLI",
      blurb:
        "Parse, list, resolve, and lint an OpenSSH client config — effective options per host using first-value-wins semantics, glob and negated Host patterns, accumulating options, and lint warnings for duplicate blocks, ignored repeats, missing identity files, and risky settings. Reads config only, never key material. Zero dependencies, pure Python standard library. Backed by a 12-test unittest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/sshconfigq",
      highlight: "SSH config linting",
    },
    {
      title: "semverq — Semantic Versioning CLI",
      blurb:
        "Parse, compare, sort, bump, and range-check Semantic Versions (SemVer 2.0.0) from the command line — precedence follows semver.org exactly, and range checks follow npm semantics: caret, tilde, wildcards, hyphen ranges, and OR groups, including the prerelease-exclusion rule. Pure Python standard library, no dependencies. Backed by a 31-test unittest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/semverq",
      highlight: "npm-style ranges",
    },
    {
      title: "urlq — URL & Query-String CLI",
      blurb:
        "Inspect URLs and do query-string surgery from the command line — parse components (embedded passwords masked), get/set/remove parameters preserving order and duplicates, strip tracking parameters (utm_*, fbclid, gclid, …), normalize equivalent URLs to one canonical form, and check for bad ports, broken percent-encoding, and missing hosts. Pure Python standard library, no dependencies. Backed by a 38-test unittest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/urlq",
      highlight: "Tracking-param cleaner",
    },
    {
      title: "jwtq — JSON Web Token CLI",
      blurb:
        "Decode, check, verify, and sign JSON Web Tokens from the command line, so tokens never need to be pasted into a website — expiry and not-before checks with clock-skew leeway, alg:none and unsigned-token flagging, HS256/384/512 signature verification with constant-time comparison, and test-token minting. Pure Python standard library, no dependencies. Backed by a 28-test unittest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/jwtq",
      highlight: "No token pasting",
    },
    {
      title: "tomlq — TOML Query & Validator CLI",
      blurb:
        "Query, validate, and convert TOML configuration files from the command line — pull a value out of a nested config by dotted path (tables and array indexes, quoted keys supported), check a file parses before deploying it, flatten a whole config to see every setting, and convert to JSON. Zero dependencies, built on Python's standard-library tomllib. Backed by a 9-test unittest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/tomlq",
      highlight: "jq for TOML",
    },
    {
      title: "gpxq — GPX Track Analyser CLI",
      blurb:
        "Analyse GPX tracks from the command line — distance, elevation gain/loss with GPS-noise filtering, elapsed vs. moving time, average pace, and per-kilometre splits with interpolated boundary times. Works with Strava, Garmin, and Apple Watch exports. Zero dependencies, pure Python standard library. Backed by a 15-test unittest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/gpxq",
      highlight: "GPS track stats",
    },
    {
      title: "srtq — Subtitle Inspector & Converter CLI",
      blurb:
        "Inspect, shift, and convert SubRip subtitle files from the command line. Zero dependencies, pure Python standard library. Backed by a 12-test unittest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/srtq",
      highlight: "Subtitle tools",
    },
    {
      title: "loglineq — Access-Log Summariser CLI",
      blurb:
        "Summarize web server access logs from the command line — status breakdown, top paths and clients, and latency percentiles. Zero dependencies, pure Python standard library.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/loglineq",
      highlight: "Log analytics",
    },
    {
      title: "bibq — BibTeX Linter CLI",
      blurb:
        "Lint, deduplicate, and summarise BibTeX files from the command line — catch duplicate keys, DOIs, and titles, flag entries missing required fields per entry type, emit a cleaned bibliography, and get counts by type/year plus top venues as JSON. Zero dependencies, pure Python standard library. Backed by a 10-test unittest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/bibq",
      highlight: "BibTeX linting",
    },
    {
      title: "cronq — Cron Expression Parser & Scheduler CLI",
      blurb:
        "Parse, explain, and validate 5-field cron expressions from the command line — plain-English explanations, per-field validation, and next-run computation from any datetime. Zero dependencies, pure Python standard library. Backed by a 34-test unittest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/cronq",
      highlight: "Cron explained",
    },
    {
      title: "diffq — Unified-Diff Summariser CLI",
      blurb:
        "Summarise a unified diff — git diff, git log -p, or diff -u output — into the numbers you want before reviewing: files changed, insertions, deletions, hunks, renames, new/deleted and binary files, plus the largest changes. Zero dependencies, pure Python standard library. Backed by a 21-test pytest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/diffq",
      highlight: "Diff stats",
    },
    {
      title: "colorq — Colour Converter & WCAG Contrast Checker",
      blurb:
        "Answer the colour questions that come up while building interfaces from the command line — convert between hex, RGB, and HSL, check whether a text colour passes WCAG AA contrast on a background, and blend two colours. Zero dependencies, pure Python standard library. Backed by a 30-test pytest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/colorq",
      highlight: "WCAG contrast",
    },
    {
      title: "epoch — CLI Timestamp Converter",
      blurb:
        "Convert timestamps from the command line — Unix seconds (or milliseconds) ↔ ISO 8601 dates across IANA timezones, with now/to/from/diff/add and human durations like 2d3h30m. No dependencies, pure Python standard library. Backed by a 31-test pytest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/epoch",
      highlight: "Timezones",
    },
    {
      title: "habit — CLI Habit Streak Tracker",
      blurb:
        "Build daily habits from the command line — add a habit, check it off each day, and watch current and best streaks grow, with per-habit streak views and overall stats, stored in a plain JSON file. No dependencies, pure Python standard library. Backed by a 30-test pytest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/habit",
      highlight: "Streak tracking",
    },
    {
      title: "flash — CLI Flashcard Quizzer",
      blurb:
        "Quiz yourself from the command line with spaced repetition — add cards to decks, quiz the ones that are due, and let the review interval grow as you get them right (1/3/7/14/30/60/120 days); cards you struggle with come back soonest. No dependencies, pure Python standard library. Backed by a 29-test pytest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/flash",
      highlight: "Spaced repetition",
    },
    {
      title: "timelog — CLI Time Tracker",
      blurb:
        "Track where your hours go from the command line — start/stop/status/list/report with --at backdating and per-task totals for today, week, and all time, stored in a plain JSON file. No dependencies, pure Python standard library. Backed by a 25-test pytest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/timelog",
      highlight: "Per-task totals",
    },
    {
      title: "dusage — Disk Usage Analyzer",
      blurb:
        "Summarize disk usage of a directory tree from the command line — no dependencies, pure Python standard library. Total size, file and directory counts, the largest files and subdirectories, and a breakdown by file extension, with --top, --depth, --min-size, --json, and --exclude options. Backed by a 25-test pytest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/dusage",
      highlight: "Largest files & extensions",
    },
    {
      title: "envdiff — .env File Differ",
      blurb:
        "Compare two .env files and report exactly what changed — added, removed, and changed keys — with secret values masked by default. Understands .env format (unlike raw diff), with JSON output, --ignore-keys, and exit codes for scripting. Backed by a 31-test pytest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/envdiff",
      highlight: "Secrets masked",
    },
    {
      title: "passgen — Secure Password & Passphrase Generator",
      blurb:
        "Generate secure passwords and passphrases from the command line — no dependencies, pure Python standard library, with randomness from the secrets module. Custom length and alphabets, wordlist passphrases, strength checking, and JSON output. Backed by a 36-test pytest suite.",
      tags: ["Python", "CLI", "Security"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/passgen",
      highlight: "Cryptographically secure",
    },
    {
      title: "logq — Web Access Log Query Tool",
      blurb:
        "Query and analyse web server access logs from the command line — no dependencies, pure Python standard library. Parses Apache/Nginx Common and Combined Log Format, filters by status, method, path, IP, and time, and answers the questions you actually ask: top IPs, 404s, error rate, and traffic spikes. Backed by a 69-test pytest suite.",
      tags: ["Python", "CLI", "Data"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/logq",
      highlight: "Apache/Nginx log analysis",
    },
    {
      title: "jsonq — JSON Query CLI",
      blurb:
        "Query JSON from the command line — no dependencies, pure Python standard library. Reads JSON from a file or stdin and extracts values with a small path language: dotted keys, array indices, wildcards, and filters — the tool you reach for when grep is not enough and jq is not installed. Backed by a 61-test pytest suite.",
      tags: ["Python", "CLI", "Data"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/jsonq",
      highlight: "jq-style queries, no jq needed",
    },
    {
      title: "ipcalc — Subnet / CIDR Calculator",
      blurb:
        "A subnet / CIDR calculator for IPv4. Pure Python, standard library only. Parse an address in CIDR notation, with a dotted netmask, or a bare prefix, and get network and broadcast addresses, usable host range, host counts, wildcard mask, IP class, and private/public status — plus membership and overlap tests, subnet splitting, and CIDR summarization. Backed by a 59-test pytest suite.",
      tags: ["Python", "CLI", "Networking"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/ipcalc",
      highlight: "CIDR / subnet calculator",
    },
    {
      title: "croncalc — Cron Expression Explainer",
      blurb:
        "Explain a cron expression in plain English and list its next run times. Pure Python standard library, zero dependencies. Supports 5-field expressions and shortcuts (@hourly, @daily, @weekly…), with a configurable reference time and run count. Backed by a 65-test pytest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/croncalc",
      highlight: "Cron in plain English",
    },
    {
      title: "csvq — SQL Queries over CSV",
      blurb:
        "Run SQL-like queries against CSV files — no database, no dependencies, just Python. SELECT / WHERE / ORDER BY / LIMIT over any CSV, with --count, --json, and --table output modes. Backed by a 42-test pytest suite.",
      tags: ["Python", "CLI", "SQL", "Data"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/csvq",
      highlight: "SQL over CSV",
    },
    {
      title: "mdlinkcheck — Markdown Dead-Link Checker",
      blurb:
        "A dead-link checker for Markdown files. Point it at a file or a directory and it finds every link and tells you which ones are broken — HTTP(S) links via HEAD (falling back to GET), plus local #anchors and relative file paths. Pure Python, standard library only. Backed by a 31-test pytest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/mdlinkcheck",
      highlight: "Dead-link checker",
    },
    {
      title: "dupfind — Duplicate File Finder",
      blurb:
        "Find duplicate files by content — fast, because it only hashes files that actually might be duplicates. Groups files by size, SHA-256-hashes only the size buckets with more than one entry, and reports true duplicates (same size and hash), with JSON output and an interactive --delete mode. Backed by a 24-test pytest suite.",
      tags: ["Python", "CLI"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/dupfind",
      highlight: "Content-hash dedup",
    },
    {
      title: "MagnoC — Smart Toy Concept",
      blurb:
        "Founded MagnoC and developed a toy with an inbuilt vacuum cleaner to encourage toddler physical activity. Led the concept from idea to working prototype.",
      tags: ["Product", "Hardware", "Innovation"],
      link: "",
      repo: "",
      highlight: "Founder / CEO",
    },
    {
      title: "Snapchat AR Filter — Top 10 Globally",
      blurb:
        "Designed an International Women's Day AR filter recognized by Snapchat as a top-10 filter worldwide — combining creative design with technical execution.",
      tags: ["AR", "Design", "Creative Tech"],
      link: "",
      repo: "",
      highlight: "Top 10 worldwide",
    },
    {
      title: "Award-Winning Science Exhibition Projects",
      blurb:
        "Built innovative projects earning regional 1st prize and a national consolation prize in CBSE science exhibitions — recognized for original engineering thinking.",
      tags: ["Engineering", "Research"],
      link: "",
      repo: "",
      highlight: "Regional 1st prize",
    },
    // TEMPLATE — copy this block for each new project (e.g. an ML model, a web app):
    // {
    //   title: "Project name",
    //   blurb: "One or two sentences on what it does and what you built.",
    //   tags: ["Python", "PyTorch"],
    //   link: "https://live-demo-url",   // or ""
    //   repo: "https://github.com/you/repo", // or ""
    //   highlight: "Featured",
    // },
    {
      title: "raft-log — Raft Consensus, From Scratch",
      blurb:
        "A dependency-free implementation of the Raft consensus protocol in Python: leader election with one vote per term and the up-to-date-log rule, AppendEntries replication with prev_log_index/prev_log_term consistency checks and conflicting-suffix truncation, commit-index advancement only on a majority in the leader's own term, and immediate demotion on any higher term. The protocol lives in one readable ~230-line file with the transport passed in as a function, so a three-node cluster runs an election and a log write in microseconds with no sockets and no sleeps. Snapshots, dynamic membership and persistence are deliberately out of scope.",
      tags: ["Python", "Distributed Systems", "Consensus", "Testing"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/raft-log",
      highlight: "Deterministic 3-node cluster",
    },
    {
      title: "lsh-ann — Locality-Sensitive Hashing ANN Index",
      blurb:
        "An approximate nearest-neighbour index for cosine similarity in pure Python with no dependencies: random-hyperplane LSH across multiple tables, bit-signature buckets, and exact rescoring of the candidate set, so a returned score is never an approximation - only the candidate set is. Ships a recall harness that measures the index against exact search instead of asking you to trust it, and the test suite pins both directions of the rows/tables trade-off: more tables raise recall at a memory cost, more rows per table sharpen each bucket and cut the chance of a collision.",
      tags: ["Python", "Information Retrieval", "Algorithms", "Vector Search"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/lsh-ann",
      highlight: "Measured recall, not claimed",
    },
    {
      title: "HeadwayLens",
      blurb:
        "Estimate passenger wait times and quantify the cost of uneven transit schedules from a CSV. Python, no dependencies.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/HeadwayLens",
    },
    {
      title: "JoinTally",
      blurb:
        "Predict CSV join sizes, rank row expansion by key and enforce a left-join row budget. Python standard library only.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/JoinTally",
    },
    {
      title: "Liveclip",
      blurb:
        "A local control panel and a YouTube trim box that runs on your own computer, with the original liveclip.py unchanged and MIT licensed.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/Liveclip",
    },
    {
      title: "Ujjwalbhatia",
      blurb:
        "My Portfolio",
      tags: ["JavaScript"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/Ujjwalbhatia",
    },
    {
      title: "batchdag",
      blurb:
        "Plan parallel batches from a JSON dependency graph.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/batchdag",
    },
    {
      title: "bloomkit",
      blurb:
        "Small dependency-free Bloom filter and counting Bloom filter in Python, with tests.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/bloomkit",
    },
    {
      title: "bloomset",
      blurb:
        "Deterministic Bloom filter in pure Python: approximate membership, sizing, merge, portable snapshots, CLI and tests.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/bloomset",
    },
    {
      title: "calibins",
      blurb:
        "Summarize binary forecast calibration with reliability bins, Brier score, and expected calibration error.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/calibins",
    },
    {
      title: "clearpath",
      blurb:
        "AI copilot for international students in Canada -- classifies job postings for sponsorship likelihood and IRCC work-eligibility signals, grounded in cited canada.ca rules.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/clearpath",
    },
    {
      title: "cronnext",
      blurb:
        "Dependency-free Python module that computes next run times for 5-field cron expressions",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/cronnext",
    },
    {
      title: "csv-join-audit",
      blurb:
        "Audit CSV join cardinality and detect duplicate keys before joining. Python standard library only.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/csv-join-audit",
    },
    {
      title: "csv-snapshot-delta",
      blurb:
        "A tested Python CLI for comparing CSV snapshots by stable keys. AI-assisted portfolio demo.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/csv-snapshot-delta",
    },
    {
      title: "csvfold",
      blurb:
        "A dependency-free Python tool for grouping CSV rows and computing counts and decimal totals.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/csvfold",
    },
    {
      title: "dagplan",
      blurb:
        "Dependency-aware task planning in Python: topological order, parallel levels, critical path and cycle detection.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/dagplan",
    },
    {
      title: "dagrunner",
      blurb:
        "DAG workflow execution engine from scratch in Python: parallel scheduling, retries with backoff, timeouts, persistent resume",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/dagrunner",
    },
    {
      title: "deporder",
      blurb:
        "Deterministic dependency build order with cycle reporting. Standard library only, 21 tests.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/deporder",
    },
    {
      title: "diffpatch",
      blurb:
        "Dependency-free unified-diff generator and applier in pure Python, with CLI and strict error checking",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/diffpatch",
    },
    {
      title: "dsukit",
      blurb:
        "Disjoint-set union (union-find) in pure Python with a small CLI: path compression, union by size, edge-list components, round-trip tests.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/dsukit",
    },
    {
      title: "editdist",
      blurb:
        "Dependency-free Python string alignment and typo suggestions: Levenshtein, restricted Damerau, deterministic traceback, and exhaustive-oracle tests.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/editdist",
    },
    {
      title: "eventsession",
      blurb:
        "A Python CLI that groups timestamped events into sessions using an inactivity threshold.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/eventsession",
    },
    {
      title: "expense-analyzer",
      blurb:
        "A tiny, dependency-free personal expense analyzer in pure Python: point it at a CSV of bank or credit-card transactions and get monthly summaries and spending by category.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/expense-analyzer",
    },
    {
      title: "fenwicktree",
      blurb:
        "Dependency-free Fenwick tree (binary indexed tree) in Python with prefix/range sums and lower_bound.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/fenwicktree",
    },
    {
      title: "fold-gap-planner",
      blurb:
        "Plan chronological validation folds with an explicit gap and grouped timestamps.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/fold-gap-planner",
    },
    {
      title: "gapminutes",
      blurb:
        "Find free windows in a same-day schedule with a dependency-free Python CLI",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/gapminutes",
    },
    {
      title: "globmatch",
      blurb:
        "Git-style glob matcher with ** and {a,b} support, dotfile rule, and a CLI. Standard library only, 18 tests.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/globmatch",
    },
    {
      title: "gradecalc",
      blurb:
        "Python CLI that computes a weighted course grade from a CSV and what you need on the final.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/gradecalc",
    },
    {
      title: "hashring",
      blurb:
        "Consistent hash ring in pure Python: virtual nodes, weights, replica lookup, small CLI. Standard library only.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/hashring",
    },
    {
      title: "headinglint",
      blurb:
        "Check Markdown headings for skipped levels and duplicate anchors",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/headinglint",
    },
    {
      title: "huffpack",
      blurb:
        "Huffman coding in pure Python with a small CLI: deterministic code tables, exact bit-length framing, round-trip tests.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/huffpack",
    },
    {
      title: "india-trip-hotels",
      blurb:
        "Hotel options for a couple's India pilgrimage trip, Nov 30 to Dec 9, 2026 (Bhubaneswar, Puri, Kashi, Ayodhya)",
      tags: [],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/india-trip-hotels",
    },
    {
      title: "intervalfold",
      blurb:
        "Merge overlapping or touching intervals from CSV with exact decimal comparisons.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/intervalfold",
    },
    {
      title: "intervalpick",
      blurb:
        "Python CLI for maximum-weight scheduling of nonoverlapping intervals",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/intervalpick",
    },
    {
      title: "inventorydiff",
      blurb:
        "A Python CLI for comparing two inventory snapshots and reporting signed SKU changes.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/inventorydiff",
    },
    {
      title: "job-dedup",
      blurb:
        "Find duplicate job postings across CSV exports (Python, stdlib only)",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/job-dedup",
    },
    {
      title: "jsonl-shape",
      blurb:
        "Profile JSONL field types and compare the observed shape of two exports.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/jsonl-shape",
    },
    {
      title: "junit-flake-ledger",
      blurb:
        "Compare independent JUnit XML reports to find tests with mixed results.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/junit-flake-ledger",
    },
    {
      title: "label-agreement",
      blurb:
        "Compare two sets of categorical labels with a confusion matrix and Cohen's kappa. Python standard library only.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/label-agreement",
    },
    {
      title: "ledgercheck",
      blurb:
        "Dependency-free validator for double-entry plain-text journals: balance checks per commodity and per-account totals.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/ledgercheck",
    },
    {
      title: "lrukit",
      blurb:
        "LRU cache with optional per-entry TTL, hit stats and a memoize decorator, in pure Python with unit tests.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/lrukit",
    },
    {
      title: "lsh-ann",
      blurb:
        "Approximate nearest-neighbour search for cosine similarity with random-hyperplane LSH, in pure Python, with a measured recall harness.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/lsh-ann",
    },
    {
      title: "lsm-kv",
      blurb:
        "Log-structured merge-tree key-value store from scratch in Python: WAL crash recovery, SSTables, bloom filters, size-tiered compaction",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/lsm-kv",
    },
    {
      title: "paretoq",
      blurb:
        "Find non-dominated choices across numeric CSV objectives. Exact decimal comparisons, configurable directions, and stable output order.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/paretoq",
    },
    {
      title: "portstats",
      blurb:
        "Portfolio statistics from plain CSV prices: returns, volatility, Sharpe, max drawdown, beta and correlation. Pure Python, stdlib only, with tests.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/portstats",
    },
    {
      title: "queue-flow-sim",
      blurb:
        "Simulate a first-come, first-served queue and compare wait times for different server counts. Python standard library only.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/queue-flow-sim",
    },
    {
      title: "raft-log",
      blurb:
        "A small, dependency-free Raft consensus implementation in Python with a deterministic in-process cluster test suite.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/raft-log",
    },
    {
      title: "ratelimitkit",
      blurb:
        "Rate limiters in Python with an injectable clock: token bucket, fixed window and exact sliding window log, plus a CLI and tests. Stdlib only.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/ratelimitkit",
    },
    {
      title: "reservoir-rows",
      blurb:
        "Sample CSV rows uniformly in one pass with bounded memory.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/reservoir-rows",
    },
    {
      title: "retrykit",
      blurb:
        "Small Python retry decorator with exponential backoff and jitter",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/retrykit",
    },
    {
      title: "roomfit-assignment",
      blurb:
        "Match simultaneous events to compatible rooms with a maximum-cardinality assignment.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/roomfit-assignment",
    },
    {
      title: "roundalloc",
      blurb:
        "Split integer budgets into weighted whole-number shares with exact totals.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/roundalloc",
    },
    {
      title: "rubriclint",
      blurb:
        "Validate scoring totals and criteria in JSON rubrics with a dependency-free Python CLI.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/rubriclint",
    },
    {
      title: "schema-drift-cli",
      blurb:
        "Detect observed structural changes between two newline-delimited JSON snapshots, for example before and after an ETL deployment. No packages, network calls or credentials needed; requires Node.js 18+.",
      tags: ["JavaScript"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/schema-drift-cli",
    },
    {
      title: "semverkit",
      blurb:
        "Parse, compare, sort, bump and range-check Semantic Versions 2.0.0 in Python: library and CLI, stdlib only, with tests.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/semverkit",
    },
    {
      title: "skiplistkit",
      blurb:
        "Dependency-free sorted map in Python backed by a skip list, with range, floor and ceiling queries.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/skiplistkit",
    },
    {
      title: "spanfold",
      blurb:
        "Dependency-free JSONL trace analyzer that reports elapsed and overlap-aware self time per span.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/spanfold",
    },
    {
      title: "splitwindow",
      blurb:
        "Plan expanding and rolling walk-forward validation with gap-aware index ranges.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/splitwindow",
    },
    {
      title: "stream-water-levels",
      blurb:
        "Summarize irregular water-level readings with time weighting and explicit missing coverage.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/stream-water-levels",
    },
    {
      title: "sudoku-solver",
      blurb:
        "Solve, validate, and generate Sudoku puzzles in pure Python with no dependencies.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/sudoku-solver",
    },
    {
      title: "textmilestones",
      blurb:
        "Locate word-count milestones in plain-text files with Python",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/textmilestones",
    },
    {
      title: "tiledroute",
      blurb:
        "Find a low-cost route through a weighted text grid with obstacles.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/tiledroute",
    },
    {
      title: "tinydiff",
      blurb:
        "A small line-based diff tool in pure Python using longest common subsequence, with tests.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/tinydiff",
    },
    {
      title: "todoscan",
      blurb:
        "Find TODO / FIXME / HACK / XXX markers hiding in a source tree. Zero dependencies, one file.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/todoscan",
    },
    {
      title: "treediff",
      blurb:
        "Compare two directory trees by SHA-256 content and report added, removed and modified files, with ignore globs and CI-friendly exit codes.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/treediff",
    },
    {
      title: "triecomplete",
      blurb:
        "Dependency-free trie autocomplete with frequency-ranked suggestions and a CLI (Python, stdlib only)",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/triecomplete",
    },
    {
      title: "ttlru",
      blurb:
        "Bounded LRU cache with per-entry TTL, monotonic time, statistics and deterministic tests. Pure Python, no dependencies.",
      tags: ["Python"],
      link: "",
      repo: "https://github.com/ujjwalbhatiaa/ttlru",
    },
  ],

  /* ----------------------------------------------------------- ACHIEVEMENTS */
  achievements: [
    { title: "UAlberta Regional Excellence Scholarship", detail: "University of Alberta award recognizing academic excellence.", year: "2024", icon: "trophy" },
    { title: "International Admission Scholarship", detail: "University of Alberta scholarship for international students.", year: "2024", icon: "star" },
    { title: "Elected Head Boy & Deputy Head Boy", detail: "Student government leadership, chosen by consensus vote.", year: "2022–2024", icon: "crown" },
    { title: "Interschool Entrepreneurship Competition", detail: "2nd prize and ₹11,000 cash award for a viable business idea.", year: "2023", icon: "trophy" },
    { title: "Snapchat Filter — Top 10 Globally", detail: "International Women's Day AR filter recognized worldwide.", year: "2022", icon: "star" },
    { title: "CBSE Science Exhibitions", detail: "Regional 1st prize and national consolation prize.", year: "2022–2023", icon: "flask" },
    { title: "State-Level Badminton Player", detail: "Competed at the state level.", year: "—", icon: "medal" },
    { title: "CPR / First Aid / AED Certified", detail: "Current certification.", year: "—", icon: "shield" },
  ],

  /* ---------------------------------------------------------------- EDUCATION */
  education: [
    {
      school: "University of Alberta",
      degree: "BSc Honours, Computing Science — AI Specialization",
      location: "Edmonton, AB",
      period: "2024 – Present",
      note: "Honours program specializing in Artificial Intelligence. Expected graduation: April 30, 2028.",
    },
    {
      school: "DAV Public School",
      degree: "Class XII — Science Stream (Distinction)",
      location: "Punjab, India",
      period: "2023 – 2024",
      note: "Distinction in science; strong analytical and academic record.",
    },
  ],

  /* ----------------------------------------------------------------- SOCIALS */
  // Add/replace your real links. Set url to "" to hide a button.
  socials: [
    { name: "Email", url: "mailto:ujjwalbhatia2819@gmail.com", icon: "mail" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/ujjwal-bhatia2819", icon: "linkedin" },
    { name: "GitHub", url: "https://github.com/ujjwalbhatiaa", icon: "github" },
    { name: "LeetCode", url: "", icon: "code" },         // <- paste your LeetCode profile URL here
    { name: "Indeed", url: "", icon: "briefcase" },      // <- optional: paste your Indeed profile URL here
  ],

  /* ------------------------------------------------- AI ASSISTANT KNOWLEDGE */
  // The "Ask my resume" chatbot matches a visitor's question against these
  // keywords and replies with the answer. Add more pairs anytime.
  assistantKnowledge: [
    {
      keywords: ["ai", "machine learning", "ml", "artificial intelligence", "specialization"],
      answer:
        "Ujjwal is pursuing a BSc Honours in Computing Science with an AI specialization at the University of Alberta. He's focused on machine learning, intelligent systems, and the full path from model to working software.",
    },
    {
      keywords: ["experience", "work", "job", "background"],
      answer:
        "He currently balances six concurrent roles: Teaching Assistant for CMPUT 174 and STAT 252 at the University of Alberta, Undergraduate Exam Proctor for the Faculty of Nursing, a Parking & Event Services Attendant role, Assistant Regional Coordinator at Edge Living (formerly Harrington Housing) handling resident leasing and occupancy, an Undergraduate Tutor with UASU, and Events Coordinator for the UAlberta Bollywood Club. He previously founded and ran a quick-service restaurant for 3 years.",
    },
    {
      keywords: ["bollywood", "club", "events coordinator", "event"],
      answer:
        "Ujjwal is Events Coordinator for the UAlberta Bollywood Club — two of the university's most active student organizations — planning and running large-scale events and staying in regular contact with a wide cross-section of the student population.",
    },
    {
      keywords: ["leasing", "property", "housing", "edge living", "harrington", "resident"],
      answer:
        "As Assistant Regional Coordinator at Edge Living (formerly Harrington Housing), Ujjwal is the primary point of contact for residents, resolving 20+ inquiries per week, booking 50+ rooms in a single day, and coordinating move-ins/move-outs and unit setup from start to finish.",
    },
    {
      keywords: ["teaching", "ta", "teach", "assistant", "mentor"],
      answer:
        "As a TA he supports 50+ students per term, debugs unfamiliar Python errors live in labs, gives one-on-one help, and grades with detailed feedback. Teaching is one of his strongest skills.",
    },
    {
      keywords: ["skills", "languages", "programming", "tech stack", "python"],
      answer:
        "Core skills: Python (strongest), PyTorch, pandas/NumPy/scikit-learn, machine learning, data structures & algorithms, testing with pytest, JavaScript, HTML/CSS, and Git/GitHub. He also speaks English, Hindi, and Punjabi fluently, with beginner French.",
    },
    {
      keywords: ["project", "projects", "built", "magnoc", "snapchat", "portfolio", "software", "redis", "rag", "github"],
      answer:
        "His strongest software projects: tiny-redis — a RESP-protocol Redis clone in pure Python (strings/lists/sets/hashes, key expiry, persistence, ~36k ops/sec); rag-from-scratch — a complete RAG pipeline with chunking, BM25 retrieval, bigram reranking and grounded cited generation; a log-structured kv-store with crash-safe recovery; a PyTorch CNN reaching 90.4% on Fashion-MNIST; and an end-to-end ML bike-demand forecast (R²=0.91 on real data). All on his GitHub at github.com/ujjwalbhatiaa. He also founded MagnoC (smart toy concept) and shipped a Snapchat AR filter ranked top-10 globally.",
    },
    {
      keywords: ["education", "university", "school", "degree", "study", "alberta"],
      answer:
        "He's at the University of Alberta (2024–present) in the BSc Honours Computing Science AI program, after graduating Class XII with distinction in the science stream from DAV Public School.",
    },
    {
      keywords: ["scholarship", "scholarships", "funding", "award money"],
      answer:
        "He holds two University of Alberta scholarships from 2024: the UAlberta Regional Excellence Scholarship and the International Admission Scholarship.",
    },
    {
      keywords: ["leadership", "head boy", "award", "achievement", "prize", "recognition"],
      answer:
        "Leadership & recognition: elected Head Boy and Deputy Head Boy, 2nd prize in an interschool entrepreneurship competition (₹11,000 award), a top-10 global Snapchat filter, and regional/national CBSE science prizes.",
    },
    {
      keywords: ["summer 2027", "internship availability", "when available", "start date", "hiring", "internship for", "looking for internship"],
      answer:
        "Ujjwal is actively seeking a paid Summer 2027 internship or co-op (starting ~May 2027) in software engineering, ML/AI, or data. He's eligible to work in Canada (study permit, no sponsorship needed), enrolled in UAlberta's co-op program, and open to Edmonton, remote, or relocation.",
    },
    {
      keywords: ["contact", "email", "reach", "hire", "available", "internship"],
      answer:
        "Ujjwal is open to Summer 2027 internships and co-ops in AI and software engineering. Reach him at ujjwalbhatia2819@gmail.com or +1 (780) 709-3479. He's based in Edmonton and open to remote work.",
    },
    {
      keywords: ["work authorization", "authorized", "authorization", "visa", "sponsorship", "sponsor", "work permit", "permit", "eligible to work", "immigration"],
      answer:
        "Ujjwal is legally authorized to work in Canada on his study permit — no employer sponsorship needed. Summer 2027 is a scheduled academic break, so he can work full-time then. He's based in Edmonton and open to remote, hybrid, or on-site roles (relocation included).",
    },
    {
      keywords: ["location", "where", "based", "edmonton", "remote"],
      answer:
        "He's based in Edmonton, Alberta, Canada, eligible to work in Canada, and open to remote and on-site roles.",
    },
    {
      keywords: ["language", "languages", "bilingual", "french", "hindi", "punjabi"],
      answer:
        "Languages: English (fluent), Hindi (fluent), Punjabi (fluent), and beginner French.",
    },
  ],

  // Fallback when the assistant can't match a question
  assistantFallback:
    "Great question! I don't have that exact detail on hand — but you can reach Ujjwal directly at ujjwalbhatia2819@gmail.com. Try asking about his AI studies, skills, experience, projects, or achievements.",
};

// Make available to the rest of the site
// Newest projects (added 2026-12-31): prepend so they lead the list.
DATA.projects.unshift(
  {
    title: "hnsw-ann — HNSW Vector Index from Scratch",
    blurb: "Hierarchical navigable small-world index for approximate nearest-neighbour search, from scratch in pure Python: layered graph, greedy descent then ef-bounded beam search, Algorithm 4 neighbour selection, degree caps, L2 or cosine, tombstones. Recall harness against brute force: 0.984 recall@10 at ef=40, 0.999 at ef=80. 16 tests.",
    tags: ["Python", "Vector Search", "Algorithms"],
    link: "",
    repo: "https://github.com/ujjwalbhatiaa/hnsw-ann",
    highlight: "0.984 recall@10, 16 tests",
  },
  {
    title: "walstore — Crash-Safe Store on a Write-Ahead Log",
    blurb: "Key-value store built around what happens when the process dies mid-write: length-prefixed CRC32 records, tombstones, recovery that stops at the first bad record and truncates the torn tail, and compaction that swaps in a fresh log with an atomic rename. Two durability modes. 18 tests.",
    tags: ["Python", "Systems", "Databases"],
    link: "",
    repo: "https://github.com/ujjwalbhatiaa/walstore",
    highlight: "torn-write recovery, 18 tests",
  }
);

DATA.projects.unshift(
  {
    title: "regexvm",
    description: "A regular-expression engine built from scratch: recursive-descent parser, Thompson NFA and a Pike VM with capture groups, so matching stays linear where backtracking explodes.",
    tags: ["Python", "Compilers", "Algorithms"],
    link: "",
    repo: "https://github.com/ujjwalbhatiaa/regexvm",
    highlight: "Thompson NFA to Pike VM, 11 tests",
  }
);

DATA.projects.unshift(
  {
    title: "minigit",
    description: "Git's object database from scratch in pure Python: loose objects, tree and commit encoding, checkout and history walk, byte-identical to the git binary.",
    tags: ["Python", "Systems", "Git internals"],
    link: "",
    repo: "https://github.com/ujjwalbhatiaa/minigit",
    highlight: "hashes match real git, 11 round-trip tests",
  }
);

// Newest project (added 2027-01-02): prepend so it leads the list.
DATA.projects.unshift(
  {
    title: "vector-sql \u2014 SQL Engine with a Query Planner (JavaScript)",
    blurb:
      "A SQL query engine written from scratch in JavaScript with no dependencies: a hand-written lexer, a recursive-descent parser with explicit operator precedence, a logical planner with four optimisation rules (constant folding, predicate pushdown, projection pruning, greedy join reordering), and a batch executor over columnar tables with index-mask filters, hash joins and a hash aggregate. explain(sql) prints the plan, so the pushdowns and pruned column sets are visible rather than claimed. Nine node:test tests, one of which runs the optimised path row-for-row against a deliberately naive nested-loop implementation, plus a benchmark at ~25 ms for filter + sort + limit over 179,600 rows scanned.",
    tags: ["JavaScript", "Databases", "SQL", "Query Optimisation"],
    link: "",
    repo: "https://github.com/ujjwalbhatiaa/vector-sql",
    highlight: "Planner + columnar executor, 9 tests",
  }
);

window.DATA = DATA;
