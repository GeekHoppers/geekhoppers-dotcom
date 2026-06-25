# Geekhoppers Web

Astro static site rebuilt from the Geekhoppers Stitch HTML/CSS exports and the older React site content.

## Why Astro

The site is mostly public marketing, service, blog, legal, and reference content. Astro keeps the output static, crawlable, fast, and low-JavaScript. Next.js was considered, but static export adds more framework surface for this project without improving the current needs.

## Stack

- Astro 7 static output
- Typed content matrix in `src/data/site.ts`
- Reusable Astro layouts/components
- Global CSS design system with OKLCH tokens
- `@astrojs/sitemap` for sitemap generation
- Minimal client JavaScript for mobile navigation and contact context prefill

## Commands

```bash
npm install
npm run dev
npm run build
npm run preview
```

Local development runs at:

```text
http://127.0.0.1:4321/
```

The current working review URL is:

```text
https://punisher-approve-diligence.ngrok-free.dev
```

Set `SITE_URL` when building for production:

```bash
SITE_URL=https://geekhoppers.com npm run build
```

## Route Coverage

- `/`
- `/services/`
- `/services/digital-engineering/`
- `/services/adobe-experience-manager/`
- 11 generated service detail pages plus legacy aliases
- `/inspirations/`
- 8 generated inspiration/reference pages
- `/work/saas-analytics-dashboard/`
- `/blog/`
- 5 generated blog posts plus the previous scalable-app alias
- `/faq/`
- `/careers/`
- `/wall-of-love/`
- `/contact/`
- `/privacy/` and `/privacy-policy/`
- `/terms/` and `/terms-of-service/`

## Source Audits

- `docs/extraction/stitch-html-css-audit.md`
- `docs/extraction/old-site-content-audit.md`
