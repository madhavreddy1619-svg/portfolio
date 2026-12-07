# Maintenance & content guide

All content is in `src/content/`. Components read from these files, so most updates never touch a component.

**Ground rule:** only add what your resume, LinkedIn or a public repository supports. The site says “independent project” and “demo” where that's true; keep it that way.

## Common updates

| I want to… | Edit |
| --- | --- |
| Change headline, intro, links, email | `src/content/site.ts` |
| Replace the resume | Overwrite `public/resume/Madhav-Reddy-Gundaram-Resume.pdf` (keep the name, or update `resume` in `site.ts`) |
| Add or change a job | `src/content/experience.ts`. Update `careerFacts` there too if the summary numbers change |
| Add a certification | `src/content/education.ts` → `certifications` (add `credentialUrl` if there's a verify link) |
| Add a skill | `src/content/skills.ts`. Give it evidence: `w("Company")` or `p("project-slug")` |
| List something you're learning | `learning` array in `skills.ts` (shown as “Currently learning”) |
| Update Smart Search eval numbers | `src/content/smart-search-eval.ts`. Copy from the repo's `evaluation_summary.json` / `evaluation_results.csv`, never by hand |

## Adding a project

1. Add an object to `projects` in `src/content/projects.ts`. TypeScript tells you which fields are required.
2. `diagrams[].nodes` use a coordinate space of `width × height` (e.g. 1000 × 340). Nodes are 160 × 58 unless you set `w`. Each `steps[]` entry draws an arrow and becomes one step of the walkthrough; `ref` is a file path in the repo and is linked to `codeBranch`.
3. Sections whose `id` is `problem`, `use-case` or `why-async` render above the diagram; the rest render after it.
4. Run `npm run build` and `npm run check:links`.

The page, sitemap entry, metadata and home-page card are generated automatically.

## Publishing an article

1. Copy `src/content/insights/_template.mdx` to e.g. `llm-provider-failover.mdx`.
2. Fill the frontmatter, write the article, set `draft: false`.
3. It appears on `/insights`, gets its own page and is added to the sitemap.

## If the Smart Search branch is merged

The case study links code to Smart Search's `master` branch (the multi-LLM work is merged), and its Live demo button points to https://smart-search-ten.vercel.app/. Update the classifier port in `src/lib/smart-search-rules.ts` if the rules change; the header comment lists the source files.

## Design tokens

Colours, fonts and the light/dark palettes are CSS variables at the top of `src/app/globals.css`. Change them there; components use the token names (`bg-elev`, `text-muted`, `border-line`, `text-accent`).
