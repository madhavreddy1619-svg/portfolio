# Content verification & open items

## Sources used

| Source | Access | Used for |
| --- | --- | --- |
| Resume (`Madhav_Reddy_Achyuraa_Updated_Resume`, provided Dec 17, 2026) | ✅ Read in full | Experience, dates, metrics (4+ yrs, 10+ apps, 50+ defects, ~30% fewer revision cycles), education, coursework, certification, skills |
| GitHub repositories (4 featured, all branches) | ✅ Cloned and read: README, source, tests, eval data | Case studies, architecture, skills evidence |
| GitHub profile repository list | ⚠️ Not accessible from the build environment | Could not review “other repositories”. No additional projects were added |
| LinkedIn profile | ⚠️ Blocked for automated access | Only the URL is used. Nothing on the site is sourced from LinkedIn |

## Decisions made on your behalf

1. **Gap Inc. wording.** The resume says “designed… scalable backend services”. Your brief asked not to imply you built Gap's core systems from scratch, so the site says *build and maintain*, *develop*, *integrate* and frames the work as on “existing retail applications”. Every bullet still comes from the resume.
2. **Smart Search**: the multi-LLM, evaluation and security work has been merged into `master`, and the case study's code links point there.
3. **Skills not on the resume or in any repo** (Kafka, Flask, Postman) were left out. Add them to `learning` in `skills.ts` if you'd like them shown as “currently learning”.
4. **Contact:** email shown (it's on your resume). Phone number not shown on the site.
5. **Live demos:** Smart Search is live at https://smart-search-ten.vercel.app/ and has a “Live demo” button. The other projects have no public deployment, so they show no button. The loan API README mentions an AWS EC2 deployment, but no URL is public, so it isn't linked.
6. **Insights:** no articles are published. `/insights` lists planned topics and a template is ready.

## Recommended before sharing widely

- [x] Merge `feature/multi-llm` into Smart Search `master`, so GitHub matches the case study.
- [ ] Remove the phone number from the public resume PDF, or accept it being public.
- [ ] Check LinkedIn titles and dates match the resume.
- [ ] Add graduation years in `education.ts` if you want them shown.

## Resume update (Dec 7, 2026)
- Experience, skills and the downloadable PDF now follow `Madhav_Reddy_Deloitte_Resume_Portfolio.docx`.
- Gap RAG / Pinecone work is described as contributions to an existing assistant, as the resume words it.
- In the site's PDF copy, the resume's "Portfolio" link was changed from a per-deployment Vercel URL to the production URL.
- The resume's LinkedIn link (`madhav-reddy-gundaram-123360394`) differs from the one on the site (`madhav-g-123360394`). LinkedIn blocks automated checks, so the site still uses the link that was provided earlier.

## Resume update (Dec 17, 2026)
- Positioning, intro, experience, skills and the downloadable PDF now follow `Madhav_Reddy_Achyuraa_Updated_Resume.pdf` (Full Stack Software Engineer | Python | Generative AI | REST APIs | AWS).
- The site now uses the LinkedIn URL from this resume (`madhav-reddy-gundaram-123360394`), replacing `madhav-g-123360394`. LinkedIn blocks automated checks, so confirm it opens your profile.
- Project case studies and live demo links are unchanged; the resume's project bullets already match them.
- The resume says Smart Search was containerized and deployed on AWS EC2. The case study doesn't cover that, so skills evidence for Docker and AWS EC2 still points only to the loan and notification projects.
