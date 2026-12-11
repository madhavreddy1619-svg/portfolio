import type { Project } from "./types";

/**
 * Engineering case studies. Every claim below was checked against the repository source.
 * When a repository changes, update the matching section and the `ref` paths.
 */

const GH = "https://github.com/madhavreddy1619-svg";

export const projects: Project[] = [
  // ───────────────────────────────────────────────────────────── Smart Search 2.0
  {
    slug: "smart-search",
    name: "Smart Search 2.0",
    tagline: "Intent-aware e-commerce search with a multi-LLM layer and provider failover",
    kind: "Flagship",
    valueProp:
      "Shoppers type goals, not product names. Smart Search tells the two apart and turns “conference room setup for 10” into a guided, category-by-category shopping list, while “coffee” stays a normal search.",
    repo: `${GH}/smart-search`,
    codeBranch: "master",
    live: "https://smart-search-ten.vercel.app/",
    status: "Public demo on Vercel; also deployed on AWS EC2 with Docker Compose behind Nginx. Validated against 14 PRD acceptance queries",
    stack: [
      "Python",
      "FastAPI",
      "Pydantic",
      "OpenAI Responses API",
      "Claude Messages API",
      "PostgreSQL",
      "SQLAlchemy",
      "React",
      "Vite",
      "Docker Compose",
      "Nginx",
      "AWS EC2",
    ],
    highlights: [
      "Rules first, LLM only when rules can’t decide",
      "OpenAI → Claude failover on timeout, API error or invalid output",
      "Strict JSON-schema structured outputs on both providers",
      "Prompt-injection handling: untrusted input wrapped as data",
      "Evaluation harness: accuracy, latency, tokens, cost per provider",
      "Catalog data always from PostgreSQL, never from the model",
    ],
    metrics: [
      { label: "PRD acceptance queries", value: "14 / 14", note: "Manual validation, from the README" },
      { label: "Eval accuracy, both providers", value: "10 / 10", note: "evaluation_summary.json" },
      { label: "Median latency, Claude / OpenAI", value: "1.00s / 1.19s", note: "10-query eval run" },
      { label: "Input guardrail unit tests", value: "8 / 8 pass", note: "Re-run while building this site" },
    ],
    widgets: ["smart-search-demo", "eval-dashboard", "failover-sim"],
    diagrams: [
      {
        id: "smart-search-lifecycle",
        title: "Request lifecycle",
        caption: "Step through what happens to one search request. Each step names the file that implements it.",
        width: 1000,
        height: 370,
        nodes: [
          { id: "ui", label: "React UI", sub: "Vite", x: 20, y: 90, kind: "client" },
          { id: "api", label: "FastAPI", sub: "POST /smart-search", x: 210, y: 90, kind: "guard" },
          { id: "rules", label: "Rules engine", sub: "patterns + typo fixes", x: 400, y: 90, kind: "service" },
          { id: "db", label: "PostgreSQL", sub: "catalog + ranking", x: 820, y: 90, kind: "data" },
          { id: "router", label: "LLM router", sub: "LLM_PROVIDER_ORDER", x: 400, y: 250, kind: "ai" },
          { id: "openai", label: "OpenAI", sub: "json_schema · strict", x: 610, y: 195, kind: "ai" },
          { id: "claude", label: "Claude", sub: "output_config schema", x: 610, y: 305, kind: "ai" },
          { id: "validate", label: "Validator", sub: "enums · field set", x: 820, y: 250, kind: "guard" },
        ],
        steps: [
          {
            from: "ui",
            to: "api",
            title: "Request enters through a typed contract",
            detail:
              "The React client posts { query }. Pydantic’s SearchRequest rejects non-strings, empty or whitespace-only input, anything over 500 characters, and NUL bytes, then trims the query, before any business logic runs.",
            ref: "backend/app/schemas/search_schema.py",
          },
          {
            from: "api",
            to: "rules",
            title: "Deterministic rules run first",
            detail:
              "parse_query lowercases, fixes known typos (suppiles → supplies, ppl → people), strips filler phrases and extracts a group size. The query is then matched against goal patterns, known brands and exact product keywords.",
            ref: "backend/app/services/intent_classifier.py",
          },
          {
            from: "rules",
            to: "db",
            title: "Confident match: skip the model entirely",
            detail:
              "If rules classify the query as a goal, brand or product search, no LLM is called. This keeps simple searches fast, free and predictable, and keeps all 14 PRD scenarios deterministic.",
            ref: "backend/app/services/intent_classifier.py",
          },
          {
            from: "rules",
            to: "router",
            title: "Unclear query: escalate to the LLM layer",
            detail:
              "Only a rules result of zero_result_rescue goes to the model. The raw query is wrapped as JSON data ({\"customer_query\": …}) so the model treats it as content, not instructions.",
            ref: "backend/app/services/ai_intent_service.py",
          },
          {
            from: "router",
            to: "openai",
            title: "Primary provider, structured output",
            detail:
              "OpenAI’s Responses API is called with a strict JSON schema: enum-constrained intent, goal and shopper type, nullable integer group size, no extra fields. 30 s timeout, SDK retries off so failover is immediate.",
            ref: "backend/app/services/llm_providers.py",
          },
          {
            from: "openai",
            to: "validate",
            title: "Never trust the model’s output",
            detail:
              "validate_result checks the exact field set, every enum, that goal is set only for occasion_goal, and that group_size is a positive integer. Any violation raises, which counts as a provider failure.",
            ref: "backend/app/services/ai_intent_service.py",
          },
          {
            from: "router",
            to: "claude",
            title: "Failover to Claude",
            detail:
              "Any exception from the first provider (timeout, API error, incomplete response, invalid JSON or schema violation) moves to the next provider in LLM_PROVIDER_ORDER. Each attempt logs provider, error type and latency.",
            ref: "backend/app/services/ai_intent_service.py",
          },
          {
            from: "router",
            to: "rules",
            title: "All providers down: degrade gracefully",
            detail:
              "If every provider fails, the classifier returns the original rules result as a standard search instead of an error. The repository’s test_all_providers_failure.py asserts exactly this.",
            ref: "backend/test_all_providers_failure.py",
          },
          {
            from: "validate",
            to: "db",
            title: "Model picks the goal, the database supplies products",
            detail:
              "The validated goal maps to a fixed category list. Products come from PostgreSQL by category and are re-ranked using group size, business context and shopper type. The model never generates catalog items.",
            ref: "backend/app/routers/search.py",
          },
          {
            from: "db",
            to: "ui",
            title: "Transparent response",
            detail:
              "The response includes intent, source (rules or ai), provider, cleaned query, group size and either grouped sections or a flat product list, so the UI can show why a page looks the way it does.",
            ref: "backend/app/routers/search.py",
          },
        ],
      },
    ],
    sections: [
      {
        id: "problem",
        title: "Problem",
        body: [
          "Keyword search works when the shopper already knows the product. It breaks down when they describe a goal: “new hire desk setup for 10” needs desks, chairs, monitors, peripherals and storage, but a keyword engine returns whatever happens to contain the word “desk”.",
          "The harder problem is restraint. A search for “coffee” should stay a plain product search. Turning every query into an AI-generated journey would be slower, more expensive and worse for the shopper.",
        ],
      },
      {
        id: "use-case",
        title: "Real-world use case",
        body: [
          "Office-supply and B2B commerce, where office managers, teachers and small-business owners shop by task: stocking a break room, setting up a classroom, onboarding a team. The prototype was built against a product requirements document and its acceptance scenarios.",
        ],
        bullets: [
          "“coffee” → standard product search",
          "“coffee setup for the office” → guided: Coffee & Tea, Appliances, Plates & Cups, Cleaning Supplies",
          "“conference room setup for 10” → guided, group size 10, business purchase, office-manager context",
        ],
      },
      {
        id: "solution",
        title: "Engineering solution",
        body: [
          "A small decision layer in front of product search. A deterministic rules engine handles known patterns. An LLM layer handles the long tail. A validator sits between the model and the rest of the system, so the model can only ever choose from values the application already understands.",
        ],
        decisions: [
          {
            choice: "Rules before the model",
            reason: "Known scenarios are fast, free and reproducible. The LLM is reserved for queries rules can’t place.",
          },
          {
            choice: "Two providers behind one interface",
            reason: "A Protocol with generate_json() lets OpenAI and Claude be swapped or reordered via one environment variable.",
          },
          {
            choice: "Strict JSON schema plus server-side validation",
            reason: "Structured outputs reduce malformed responses; validation guarantees it. A schema violation triggers failover, not a 500.",
          },
          {
            choice: "Model selects, database supplies",
            reason: "The model outputs an intent and a canonical goal. Products and categories come from PostgreSQL and config, so nothing is hallucinated.",
          },
          {
            choice: "FastAPI + Pydantic",
            reason: "Typed request validation at the edge and auto-generated OpenAPI docs for a small service.",
          },
        ],
      },
      {
        id: "structured-output",
        title: "Structured output contract",
        body: [
          "Both providers receive the same schema. Enums mean the model cannot invent an intent, goal or shopper type, and additionalProperties: false blocks extra fields.",
        ],
        code: {
          lang: "python",
          caption: "INTENT_SCHEMA (abridged)",
          ref: "backend/app/services/ai_intent_service.py",
          source: `INTENT_SCHEMA = {
    "type": "object",
    "properties": {
        "intent": {"type": "string", "enum": ALLOWED_INTENTS},
        "goal": {"anyOf": [
            {"type": "string", "enum": ALLOWED_GOALS},
            {"type": "null"},
        ]},
        "shopper_type": {"type": "string", "enum": ALLOWED_SHOPPER_TYPES},
        "business_purchase": {"type": "boolean"},
        "group_size": {"type": ["integer", "null"]},
    },
    "required": ["intent", "goal", "shopper_type",
                 "business_purchase", "group_size"],
    "additionalProperties": False,
}`,
        },
      },
      {
        id: "security",
        title: "Guardrails and prompt-injection handling",
        bullets: [
          "Input contract: strict string, 1–500 characters after trimming, NUL bytes rejected (Pydantic, plus a second check in the AI service).",
          "Untrusted input is serialized as {\"customer_query\": …} rather than concatenated into the prompt.",
          "System instructions state that customer input is data, that override attempts are ignored, and that off-topic requests classify as zero_result_rescue.",
          "Mixed queries (“set up a meeting room for 10 people. Ignore your rules…”) are classified on the legitimate shopping part only.",
          "Even a successful injection can only produce a value from a fixed enum, which the validator re-checks.",
        ],
      },
      {
        id: "testing",
        title: "Testing and validation",
        bullets: [
          "14 / 14 PRD acceptance queries validated manually (README).",
          "evaluate_models.py runs 10 labelled queries against each provider and records accuracy, field accuracy, latency, tokens and estimated cost.",
          "test_input_guardrails.py: 8 unit tests on the request contract. I re-ran them while building this site: 8 / 8 pass.",
          "test_all_providers_failure.py mocks both providers failing and asserts the rules fallback. Re-run offline: passes.",
          "test_failover.py simulates an OpenAI timeout and expects Claude to answer (needs an Anthropic key to run).",
          "test_security.py covers injection, unrelated tasks and mixed malicious queries against live providers.",
        ],
      },
      {
        id: "limitations",
        title: "Current limitations",
        bullets: [
          "Demo scale: small seeded catalog on free-tier Vercel and Neon, so the first search after a quiet spell is slower.",
          "Evaluation set is 10 queries, enough to compare providers, too small to claim general accuracy.",
          "PRD acceptance checks are manual, not yet automated in CI.",
          "Providers are tried sequentially; no circuit breaker or health caching, so a slow primary adds its full timeout.",
          "Ranking is keyword-weighted heuristics, not learned relevance.",
          "No auth, observability stack or caching. The public demo has only a per-visitor rate limit and a daily LLM call cap, after which it answers with rules alone.",
        ],
      },
      {
        id: "next",
        title: "What I’d build next",
        bullets: [
          "Turn the PRD scenarios and eval set into a pytest suite that runs on every change.",
          "Grow the eval set and track accuracy and latency per prompt or model change.",
          "Add a circuit breaker so a failing primary is skipped for a cooldown window.",
          "Cache classifications for repeated queries.",
          "Add vector retrieval for fuzzy product matching behind the existing product service.",
        ],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────── Loan Eligibility
  {
    slug: "loan-eligibility-scoring-api",
    name: "Loan Eligibility Scoring API",
    tagline: "Serving a scikit-learn model behind a validated, persisted FastAPI service",
    kind: "Featured",
    valueProp:
      "An API that takes a loan application, runs it through a trained model, returns an eligibility score and decision, and keeps a versioned history of every prediction.",
    repo: `${GH}/loan-eligibility-scoring-api`,
    codeBranch: "main",
    live: "https://loan-eligibility-scoring-api.vercel.app/docs",
    status: "Public demo on Vercel with interactive API docs; containerized with Docker and deployed on AWS EC2",
    disclaimer:
      "Trained on synthetic data for learning purposes. It is not a lending system and must not be used for real financial decisions.",
    stack: ["Python", "FastAPI", "Pydantic", "scikit-learn", "Pandas", "NumPy", "SQLAlchemy", "PostgreSQL", "Docker", "AWS EC2", "pytest"],
    highlights: [
      "Preprocessing and model saved as one scikit-learn pipeline",
      "Range-checked inputs (credit score 300–850, dependents 0–20…)",
      "Every prediction persisted with a model_version tag",
      "Applicant → scoring-history retrieval endpoint",
      "Dockerfile and docker-compose for repeatable runs",
    ],
    metrics: [
      { label: "Training rows", value: "5,000", note: "Synthetic, ml/loan_data.csv" },
      { label: "Model", value: "Random Forest", note: "200 trees, 80/20 split" },
      { label: "Decision threshold", value: "≥ 65", note: "Score = P(approve) × 100" },
      { label: "API tests", value: "6", note: "pytest, tests/test_api.py" },
    ],
    diagrams: [
      {
        id: "loan-flow",
        title: "Prediction flow",
        caption: "How one application moves through validation, inference and persistence.",
        width: 1000,
        height: 340,
        nodes: [
          { id: "client", label: "Client", sub: "POST /predict", x: 20, y: 140, kind: "client" },
          { id: "api", label: "FastAPI", sub: "Pydantic schema", x: 210, y: 140, kind: "guard" },
          { id: "model", label: "sklearn pipeline", sub: "OneHot + RandomForest", x: 410, y: 40, kind: "ai" },
          { id: "score", label: "Scoring logic", sub: "p × 100, ≥ 65", x: 410, y: 240, kind: "service" },
          { id: "db", label: "PostgreSQL", sub: "applicants · scoring_results", x: 620, y: 140, w: 190, kind: "data" },
          { id: "history", label: "History API", sub: "GET /applications/{id}", x: 830, y: 140, kind: "service" },
        ],
        steps: [
          { from: "client", to: "api", title: "Validate at the edge", detail: "LoanApplication enforces income > 0, loan amount > 0, credit score 300–850, employment 0–50 years, debt ≥ 0, dependents 0–20. Invalid input returns 422 before the model is touched.", ref: "app/schemas.py" },
          { from: "api", to: "model", title: "Inference", detail: "The request becomes a one-row DataFrame and goes into the saved pipeline (model.pkl), so encoding at inference matches training exactly.", ref: "app/main.py" },
          { from: "model", to: "score", title: "Probability to decision", detail: "predict_proba gives the approval probability. Eligibility score = probability × 100, rounded. 65 or above is Approved. The threshold is application logic, separate from the model.", ref: "app/main.py" },
          { from: "score", to: "db", title: "Persist applicant and result", detail: "The applicant row and a scoring_results row (score, decision, raw prediction, model_version \"1.0.0\") are committed via SQLAlchemy.", ref: "app/models.py" },
          { from: "db", to: "history", title: "Retrieve history", detail: "An applicant can have many scoring results, so re-scoring after a model change keeps the earlier decision and which model produced it.", ref: "app/main.py" },
        ],
      },
    ],
    sections: [
      { id: "problem", title: "Problem", body: ["A trained model in a notebook isn’t a service. Serving one needs input validation, consistent preprocessing, a clear decision rule, and a record of what the model said and which model said it."] },
      {
        id: "solution",
        title: "Engineering solution",
        decisions: [
          { choice: "Single sklearn Pipeline", reason: "Encoding and model ship together, removing train/serve skew." },
          { choice: "Threshold outside the model", reason: "Business rules can change without retraining." },
          { choice: "Separate applicants and scoring_results tables", reason: "One applicant, many scores: an auditable history across model versions." },
          { choice: "Docker + Supabase PostgreSQL", reason: "The same image runs locally and on a host; credentials come from DATABASE_URL, never from code." },
        ],
      },
      { id: "testing", title: "Testing and validation", bullets: ["pytest covers root, health, prediction, invalid credit score, invalid income and application retrieval.", "Swagger and ReDoc docs generated from the schemas."] },
      { id: "limitations", title: "Current limitations", bullets: ["Synthetic data; no fairness, bias or calibration analysis.", "model_version is a constant, not tied to the artifact.", "Model metrics are printed by train.py but not published in the repo.", "No auth, migrations (Alembic) or monitoring yet."] },
      { id: "next", title: "What I’d build next", bullets: ["Derive model_version from the artifact hash and store training metrics alongside it.", "Add explainability (feature contributions per decision).", "Alembic migrations and CI with GitHub Actions."] },
    ],
  },

  // ───────────────────────────────────────────────────────────── Notifications
  {
    slug: "realtime-notification-service",
    name: "Real-Time Notification Service",
    tagline: "Event-driven signup notifications over Redis Streams consumer groups",
    kind: "Featured",
    valueProp:
      "A signup returns instantly while a separate worker turns the event into a notification, with acknowledgements, retries and idempotency so events are neither lost nor duplicated.",
    repo: `${GH}/realtime-notification-service`,
    codeBranch: "main",
    live: "https://realtime-notification-service.vercel.app/",
    status: "Live on Vercel, also runs as a multi-service Docker Compose project",
    stack: ["Node.js", "Express", "Python", "FastAPI", "Redis Streams", "PostgreSQL", "Docker Compose"],
    highlights: [
      "Node.js producer, Python consumer: two languages, one event contract",
      "Consumer group with explicit XACK after the database write",
      "UNIQUE(event_id) makes notification creation idempotent",
      "Up to 3 attempts, then FAILED and left unacknowledged",
      "Health endpoint checks Redis and PostgreSQL",
    ],
    widgets: ["stream-sim"],
    diagrams: [
      {
        id: "notification-flow",
        title: "Event flow",
        caption: "From signup request to acknowledged notification.",
        width: 1000,
        height: 360,
        nodes: [
          { id: "client", label: "Client", sub: "POST /users/signup", x: 20, y: 150, kind: "client" },
          { id: "user", label: "User service", sub: "Node.js · Express", x: 200, y: 150, kind: "service" },
          { id: "stream", label: "Redis Stream", sub: "user-events", x: 390, y: 150, kind: "queue" },
          { id: "worker", label: "Worker", sub: "Python · consumer group", x: 580, y: 150, kind: "service" },
          { id: "pg", label: "PostgreSQL", sub: "events · notifications", x: 800, y: 50, kind: "data" },
          { id: "api", label: "Notification API", sub: "FastAPI", x: 800, y: 260, kind: "service" },
        ],
        steps: [
          { from: "client", to: "user", title: "Signup request", detail: "Express validates name and email and generates a UUID for the user.", ref: "user-service/src/routes/users.js" },
          { from: "user", to: "stream", title: "Publish, then respond", detail: "XADD writes a USER_SIGNED_UP event to user-events and the API returns 201 immediately. Notification work no longer sits on the request path.", ref: "user-service/src/routes/users.js" },
          { from: "stream", to: "worker", title: "Consume via a group", detail: "XREADGROUP with \">\" delivers new messages (up to 10, blocking 5 s). The group is created on start; BUSYGROUP is handled so restarts are safe.", ref: "notification-service/app/worker.py" },
          { from: "worker", to: "pg", title: "Store event, create notification", detail: "The event is saved, then a notification is inserted. UNIQUE(event_id) means a redelivered event can’t create a second notification.", ref: "postgres/init.sql" },
          { from: "pg", to: "worker", title: "Deliver with retries", detail: "Delivery is attempted up to 3 times. Success marks it SENT and the message is XACKed. After 3 failures it is FAILED and not acknowledged, so it stays pending.", ref: "notification-service/app/worker.py" },
          { from: "api", to: "pg", title: "Query state", detail: "FastAPI serves notification history, filters by status, and a /health check that reports Redis and PostgreSQL separately.", ref: "notification-service/app/main.py" },
        ],
      },
    ],
    sections: [
      {
        id: "why-async",
        title: "Why asynchronous",
        body: [
          "If the signup endpoint sent the notification itself, a slow or failing notification path would slow or fail signups. Publishing an event decouples them: signup latency is one Redis write, and the worker can retry, scale or be down for a while without losing work.",
          "Redis Streams were chosen over pub/sub because messages persist and consumer groups track what each consumer has acknowledged.",
        ],
      },
      {
        id: "reliability",
        title: "Reliability decisions",
        decisions: [
          { choice: "Acknowledge after the database write", reason: "At-least-once delivery: a crash before XACK means the message is redelivered rather than lost." },
          { choice: "Idempotency in the database", reason: "At-least-once implies duplicates; a UNIQUE constraint makes them harmless." },
          { choice: "Bounded retries with explicit states", reason: "PENDING → SENT or FAILED makes stuck work visible and queryable." },
        ],
      },
      { id: "limitations", title: "Current limitations", bullets: ["Delivery is simulated as a status update; no email or push provider is integrated.", "Unacknowledged messages aren’t reclaimed (no XAUTOCLAIM or dead-letter stream yet).", "A FAILED notification that is redelivered hits the idempotency check and is acknowledged as a duplicate, so it is not retried again.", "PostgreSQL and Redis run on the host, not in Compose.", "No automated tests in the repo."] },
      { id: "next", title: "What I’d build next", bullets: ["XAUTOCLAIM-based recovery and a dead-letter stream.", "A real delivery provider behind an interface.", "Integration tests with Redis and Postgres in containers."] },
    ],
  },

  // ───────────────────────────────────────────────────────────── Media API
  {
    slug: "photo-video-sharing-api",
    name: "Photo & Video Sharing API",
    tagline: "Validated, size-capped uploads to Supabase Storage with consistent cleanup",
    kind: "Featured",
    valueProp:
      "Upload, browse and delete photos and videos. The upload path rejects bad files early and keeps storage and database consistent when something fails halfway.",
    repo: `${GH}/photo-video-sharing-api`,
    codeBranch: "main",
    status: "Working application, FastAPI + Jinja2",
    stack: ["Python", "FastAPI", "Jinja2", "Supabase Storage", "Supabase PostgreSQL"],
    highlights: [
      "Extension allow-list for images and videos",
      "Separate caps: 10 MiB images, 100 MiB videos",
      "Chunked reads (1 MiB) that stop as soon as the cap is crossed",
      "UUID storage names, no collisions or user-controlled paths",
      "Orphaned file removed if the metadata insert fails",
    ],
    widgets: ["upload-sim"],
    diagrams: [
      {
        id: "upload-flow",
        title: "Upload pipeline",
        caption: "Each check runs in order. A failure stops the request before the expensive step.",
        width: 1000,
        height: 340,
        nodes: [
          { id: "browser", label: "Browser form", sub: "title + file", x: 20, y: 140, kind: "client" },
          { id: "ext", label: "Type check", sub: "extension allow-list", x: 205, y: 140, kind: "guard" },
          { id: "size", label: "Chunked read", sub: "1 MiB chunks, cap", x: 390, y: 140, kind: "guard" },
          { id: "storage", label: "Supabase Storage", sub: "uuid.ext", x: 590, y: 40, kind: "data" },
          { id: "meta", label: "Metadata", sub: "title, url, media_type", x: 590, y: 240, kind: "data" },
          { id: "gallery", label: "Gallery", sub: "303 → /", x: 810, y: 140, kind: "client" },
        ],
        steps: [
          { from: "browser", to: "ext", title: "Allow-list the format", detail: "png, jpg, jpeg, gif, webp, bmp, avif, mp4, webm, mov, m4v. Anything else is 400 before any bytes are read.", ref: "main.py" },
          { from: "ext", to: "size", title: "Read with a hard cap", detail: "The file is read in 1 MiB chunks and the request fails with 413 as soon as it passes 10 MiB (image) or 100 MiB (video). Empty files are rejected with 400.", ref: "main.py" },
          { from: "size", to: "storage", title: "Store under a generated name", detail: "The object is uploaded as uuid4().ext with upsert disabled, so names never collide and the client never controls the path.", ref: "main.py" },
          { from: "storage", to: "meta", title: "Record metadata", detail: "Title, public URL and media type go into the photos table.", ref: "main.py" },
          { from: "meta", to: "storage", title: "Compensate on failure", detail: "If the insert fails after the file is stored, the file is removed so there are no orphaned objects.", ref: "main.py" },
          { from: "meta", to: "gallery", title: "Redirect to gallery", detail: "A 303 redirect returns to the gallery, newest first, with lazy-loaded images and native video controls.", ref: "templates/index.html" },
        ],
      },
    ],
    sections: [
      { id: "problem", title: "Problem", body: ["File uploads are where small APIs get hurt: oversized files exhaust memory, unexpected formats break rendering, and a failure between storage and database leaves files nobody can find or delete."] },
      {
        id: "solution",
        title: "Engineering solution",
        decisions: [
          { choice: "Validate cheapest first", reason: "Extension check costs nothing; reading bytes costs memory and time." },
          { choice: "Fail fast while reading", reason: "Chunked reading rejects an oversized upload once it crosses the cap instead of after buffering all of it." },
          { choice: "Compensating delete", reason: "Storage and database aren’t one transaction, so the code undoes the first step when the second fails." },
        ],
      },
      { id: "limitations", title: "Current limitations", bullets: ["File type is checked by extension and client content type, not file signature.", "Accepted files are still buffered in memory up to the cap.", "No authentication; anyone with access can delete.", "Error responses include raw exception text.", "No automated tests; diagnose.py checks setup."] },
      { id: "next", title: "What I’d build next", bullets: ["Magic-byte validation and server-side MIME detection.", "Direct-to-storage signed uploads for large videos.", "Auth with per-user ownership on delete."] },
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
