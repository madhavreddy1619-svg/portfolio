# Deployment

The site is fully static at build time, so any Next.js host works. Vercel is the simplest.

## Vercel (recommended)

1. Push this folder to a GitHub repository (private is fine).
2. In Vercel: **Add New → Project → Import** the repository. Framework preset: **Next.js**. Leave build settings as default.
3. **Settings → Environment Variables:** add `NEXT_PUBLIC_SITE_URL` = your final URL, e.g. `https://madhavgundaram.com` (or the `*.vercel.app` URL until you have a domain). Apply to Production and Preview.
4. Deploy. Every push to `main` redeploys; every pull request gets a preview URL.
5. Optional custom domain: **Settings → Domains → Add**, then follow the DNS instructions. Update `NEXT_PUBLIC_SITE_URL` and redeploy so canonical links, the sitemap and Open Graph URLs use the domain.

After the first deploy:

- Open `https://YOUR-URL/opengraph-image` to see the social preview image.
- Paste your URL into the [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) so LinkedIn caches the preview.
- Submit `https://YOUR-URL/sitemap.xml` in [Google Search Console](https://search.google.com/search-console).

## Any Node host

```bash
npm ci
NEXT_PUBLIC_SITE_URL=https://your-domain.com npm run build
npm start            # serves on port 3000; put it behind your reverse proxy
```

## Security notes

- No secrets are used. `.env*` files are git-ignored except `.env.example`.
- `next.config.ts` sets `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options` and `Permissions-Policy` headers and hides `X-Powered-By`.
- The resume PDF in `public/resume/` includes your phone number and email. Remove the phone number from that copy if you don't want it public.
