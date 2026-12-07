# Content verification & open items

## Sources used

| Source | Access | Used for |
| --- | --- | --- |
| Resume (`Madhav_Reddy_Full_Stack_Engineer`, provided Dec 2026) | ✅ Read in full | Experience, dates, metrics (4+ yrs, 10+ apps, 50+ defects, ~30% fewer revision cycles), education, coursework, certification, skills |
| GitHub repositories (4 featured, all branches) | ✅ Cloned and read: README, source, tests, eval data | Case studies, architecture, skills evidence |
| GitHub profile repository list | ⚠️ Not accessible from the build environment | Could not review “other repositories”. No additional projects were added |
| LinkedIn profile | ⚠️ Blocked for automated access | Only the URL is used. Nothing on the site is sourced from LinkedIn |

## Decisions made on your behalf

1. **Gap Inc. wording.** The resume says “designed… scalable backend services”. Your brief asked not to imply you built Gap's core systems from scratch, so the site says *build and maintain*, *develop*, *integrate* and frames the work as on “existing retail applications”. Every bullet still comes from the resume.
2. **Smart Search** is described from the `feature/multi-llm` branch, which is where the multi-LLM, evaluation and security code lives. The page says so and links to that branch.
3. **Skills not on the resume or in any repo** (Kafka, Flask, Postman) were left out. Add them to `learning` in `skills.ts` if you'd like them shown as “currently learning”.
4. **Contact:** email shown (it's on your resume). Phone number not shown on the site.
5. **Live demos:** none of the projects has a public deployment, so no “Live demo” buttons appear. The loan API README mentions an AWS EC2 deployment, but no URL is public, so it isn't linked.
6. **Insights:** no articles are published. `/insights` lists planned topics and a template is ready.

## Recommended before sharing widely

- [ ] Merge `feature/multi-llm` into Smart Search `master` and update its README, so GitHub matches the case study.
- [ ] Remove the phone number from the public resume PDF, or accept it being public.
- [ ] Check LinkedIn titles and dates match the resume.
- [ ] Add graduation years in `education.ts` if you want them shown.
