# LinkedIn content

Everything here uses only facts from your resume and public repositories. Copy, then adjust the voice so it sounds like you.

---

## 1. Headline (≤ 220 characters)

**Recommended**

> Software Engineer · Generative AI & LLM Applications · Full-Stack & Backend (React, Node.js, Python/FastAPI) · Building multi-LLM systems with failover, guardrails & evaluation

**Shorter alternative**

> Software Engineer | Generative AI & LLM Applications | Full-Stack & Backend Engineering

Why: recruiters search titles (“Software Engineer”, “LLM”, “Full Stack”) and stacks. The first version front-loads both, then names what makes you different.

---

## 2. About section

> I build software where AI makes a decision and ordinary engineering keeps that decision safe.
>
> For four years I've built web applications end to end. At Gap Inc. (contract, Nov 2024 – present) I work across existing retail applications: React and TypeScript interfaces, Node.js/Express services for catalog, inventory, pricing and orders, SQL tuning in PostgreSQL, MySQL and SQL Server, and production support. Before that, at Grafikos (2022–2024), I built client-facing React/TypeScript applications and the Node.js endpoints behind them, and resolved 50+ production defects.
>
> My recent focus is Generative AI. My flagship project, Smart Search, puts an intent layer in front of e-commerce search: deterministic rules handle known queries, and an LLM handles the rest. The LLM layer calls OpenAI with automatic failover to Claude, uses strict JSON-schema structured outputs, validates every response before the app trusts it, and treats user input as data to resist prompt injection. I evaluated both providers on the same labelled set for accuracy, latency, tokens and cost.
>
> Other projects: an ML scoring API (FastAPI, scikit-learn, PostgreSQL, Docker), an event-driven notification service (Node.js, Python, Redis Streams consumer groups), and a media upload API with size-capped chunked reads and storage cleanup.
>
> I'm looking for Generative AI, LLM, backend and full-stack engineering roles. Case studies, architecture diagrams and evaluation results: https://portfolio-kappa-ashen-81.vercel.app
>
> M.S. Computer Science & IT, Sacred Heart University (GPA 3.80) · Greater Boston, MA

---

## 3. Featured section: portfolio link

**Title:** Engineering portfolio: AI, backend & full-stack case studies

**Description (≤ 200 characters):**

> Interactive case studies: multi-LLM search with OpenAI→Claude failover and evaluation, an ML scoring API, and event-driven services. Architecture diagrams, real results and source code.

Add Smart Search as a second Featured item linking straight to `/projects/smart-search`:

> **Smart Search 2.0: intent-aware search with multi-LLM failover.** Rules first, LLM when needed, schema-validated output, prompt-injection handling and a provider evaluation. Interactive demo inside.

---

## 4. Launch announcement

> I just published my engineering portfolio: [URL]
>
> Instead of project cards, each project is a case study you can explore: the architecture, the decisions, how it fails, and what I'd change.
>
> The centrepiece is Smart Search, an intent layer for e-commerce search. A query like "coffee" stays a normal search. "Conference room setup for 10" becomes a guided list: tables, chairs, whiteboard, projector, beverages.
>
> A few things I cared about building it:
> → Rules handle known queries, so the LLM is only called when it adds value
> → OpenAI is primary, with automatic failover to Claude on timeouts, API errors or invalid output
> → Both models return strict JSON-schema output, and the app validates it again before trusting it
> → User input is passed as data, not instructions, and both models classified the injection attempts in my eval as unsupported
> → I evaluated both providers on the same queries: both 10/10 on my small set, with Claude ~1.0s and OpenAI ~1.2s median latency
>
> You can try the classifier and break a provider in the failover simulator right on the page.
>
> I'm currently looking for Generative AI, LLM, backend and full-stack engineering roles in the Boston area or remote. If you're building AI features into real products, I'd like to talk.
>
> #GenerativeAI #LLM #SoftwareEngineering #FastAPI #React

Tip: attach the Open Graph image (`/opengraph-image` on your deployed site) or a screen recording of the failover simulator. Posts with a visual get more reach.

---

## 5. Banner design concept (1584 × 396)

A ready-made banner is in `linkedin-banner.png`. The concept:

- **Background:** near-black `#0A0A0B` with one soft blue light from the top left (the same lighting as the site).
- **Right two-thirds:** a minimal system diagram in thin lines: `Rules engine → OpenAI → Claude → Schema check → PostgreSQL`, with the AI path in the accent blue `#8FB0FF`. It's the Smart Search request path, so the banner shows real work, not decoration.
- **Left third stays empty.** LinkedIn overlays your profile photo there on desktop and mobile.
- **Text (right-aligned, small):** “Building Intelligent Software. Engineering Reliable Systems.”
- **Avoid:** logos, robot imagery, stock code screenshots.

To regenerate it after a change, open `banner.html` in a browser at 1584×396 and screenshot it.

---

## 6. Networking introduction (≈ 20 seconds)

> “Hi, I'm Madhav. I'm a software engineer, four years full-stack, currently on a contract at Gap working on React and Node.js retail systems. Lately I've been building LLM applications. My main project is an e-commerce search layer that uses OpenAI with automatic failover to Claude, validates everything the model returns, and only calls the model when simple rules can't answer. I'm looking for roles where teams are putting AI into real products. What are you working on?”

**One-line version:** “I'm a full-stack engineer who builds LLM features with the same discipline as any other dependency: schemas, validation, failover and evaluation.”

---

## Consistency checklist

- [ ] LinkedIn headline, resume title and site positioning use the same three phrases: *Software Engineer · Generative AI & LLM Applications · Full-Stack & Backend*.
- [ ] Your resume currently says “Full Stack Engineer | React | Node.js | REST APIs” and describes Smart Search as using the OpenAI API only. Consider updating both to match the multi-LLM work, once it's merged to the repo's main branch.
- [ ] Add the portfolio URL to LinkedIn (Contact info → Website, and Featured), the GitHub profile README, and the resume header.
