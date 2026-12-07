# Madhav Reddy Gundaram · Portfolio

Personal engineering portfolio: Generative AI & LLM applications, backend and full-stack work.
Built with Next.js 16 (App Router, static generation), React 19, TypeScript, Tailwind CSS 4, Lucide icons and MDX.

## Quick start

```bash
# Node.js 20.9+ (22 LTS recommended)
npm install
cp .env.example .env.local   # set NEXT_PUBLIC_SITE_URL
npm run dev                  # http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Local dev server with hot reload |
| `npm run build` | Production build; every page is pre-rendered as static HTML |
| `npm start` | Serve the production build on :3000 |
| `npm run lint` | ESLint (Next.js core-web-vitals + TypeScript rules) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run check:links` | Crawl the running site and verify every internal and external link |

## Project structure

```
src/
  app/                    Routes (App Router)
    page.tsx              Home: hero, snapshot, about, experience, projects, skills, education, contact
    projects/[slug]/      Case-study pages, statically generated from content/projects.ts
    insights/             Article index + MDX article pages
    opengraph-image.tsx   Social preview image, rendered at build time
    icon.svg              Favicon
    sitemap.ts robots.ts not-found.tsx
  components/
    home/                 Home sections + interactive hero diagram
    case/                 Case-study widgets: flow diagram, classifier demo, eval dashboard,
                          failover / event-stream / upload simulators
    diagram-svg.tsx       Shared SVG renderer for every architecture diagram
  content/                ← All editable content lives here (typed)
    site.ts               Name, links, resume path, SEO description
    experience.ts         Employment (from the resume)
    projects.ts           Case studies: sections, diagrams, metrics
    skills.ts             Skills, each linked to evidence (job or project)
    education.ts          Degrees, coursework, certifications
    smart-search-eval.ts  Evaluation numbers copied from the Smart Search repo
    insights/*.mdx        Articles (files starting with _ or marked draft are never published)
  lib/
    smart-search-rules.ts TypeScript port of Smart Search's rules layer (powers the live demo)
    insights.ts           MDX loader
public/resume/            Downloadable resume PDF
docs/                     Deployment, maintenance, test report, branding pack
scripts/check-links.mjs   Link checker
```

No backend, database, API keys or paid services. The only environment variable is the public site URL.

See also: [Deployment](docs/DEPLOYMENT.md) · [Maintenance & content guide](docs/MAINTENANCE.md) · [Test report](docs/TEST_REPORT.md) · [Content verification](docs/VERIFICATION.md) · [Branding pack](docs/branding/)
