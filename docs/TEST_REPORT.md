# Test & validation report

Run on 7 Dec 2026 against the production build (`next build && next start`) on a local machine, Chrome 158.0.8127.88 headless. Numbers on the deployed site will differ slightly with real network latency; re-run Lighthouse on the live URL after deploying.

## Build, types, lint

| Check | Result |
| --- | --- |
| `next build` | ✅ 14 routes pre-rendered as static HTML, no warnings |
| `tsc --noEmit` | ✅ 0 errors (strict mode) |
| `eslint .` (next/core-web-vitals + typescript) | ✅ 0 errors, 0 warnings |

## Lighthouse 13.7 (localhost)

| Page | Mobile P / A / BP / SEO | Desktop P / A / BP / SEO |
| --- | --- | --- |
| `/` | 99 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/projects/smart-search` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/projects/loan-eligibility-scoring-api` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/projects/realtime-notification-service` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/projects/photo-video-sharing-api` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/insights` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |

The first run found three accessibility issues (logo link label mismatch, heading order in the diagram panel, chart bars below 24 px target size). All three were fixed before the run above.

## Accessibility (axe-core 4, WCAG 2.0/2.1/2.2 A + AA + best practice)

All 7 routes (including the 404) in **dark** and **light** themes: **0 violations** after fixing one contrast issue (step number on the highlighted diagram step in dark mode).

Manual checks:

- First Tab focuses “Skip to content”; every control is reachable by keyboard with a visible focus ring.
- Diagrams expose a full text description via `aria-label`; step changes and widget results are announced with `aria-live`.
- Evaluation chart has a table view, a legend, and direct value labels (not colour alone). Chart palette validated for colour-vision deficiency (ΔE ≥ 26).
- `prefers-reduced-motion`: animations and smooth scrolling disabled; all widgets still work (tested).

## Functional tests (Playwright, both themes, with and without reduced motion)

| Interaction | Result |
| --- | --- |
| Theme toggle switches and persists | ✅ |
| Diagram step navigation (next / play / click step) | ✅ |
| Classifier demo: “coffee setup for the office” → 4 guided categories | ✅ |
| Failover simulator: provider state changes update the trace | ✅ |
| Eval chart → table view (10 rows) | ✅ |
| Event simulator: sign up → redeliver → duplicate detected | ✅ |
| Mobile menu opens and navigates to `#projects` (390 px) | ✅ |
| No horizontal overflow at 390 px on any page | ✅ |
| Browser console errors on any page | ✅ none |

## Links

`npm run check:links`: 8 pages and 18 external links checked, **0 broken**. LinkedIn blocks automated requests, so that one link was checked by hand. Every code reference in the case studies (all `ref:` paths) exists in the repositories at the linked branch.

## Content accuracy checks

| Claim | How it was verified |
| --- | --- |
| Classifier demo matches the real app | TypeScript port run against the Python `classify_with_rules` on 21 queries: 21/21 identical outputs |
| Evaluation numbers | Every latency value in `smart-search-eval.ts` matched against `evaluation_results.csv` (20/20 rows) |
| “8 / 8 guardrail unit tests pass” | Re-ran `test_input_guardrails.py`: 8 passed |
| Fallback when all providers fail | Re-ran `test_all_providers_failure.py` offline: passed |
| Failover on timeout **and** on schema-invalid output | Checked with mocked providers against `classify_with_ai`: both fail over to Claude |
| Employment, dates, metrics, certification | Resume (Dec 2026) |
