# Geek Hoppers Web

Astro static site rebuilt from the Geek Hoppers Stitch HTML/CSS exports and the older React site content.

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
SITE_URL=https://www.geekhoppers.com npm run build
```

The contact form posts to Google Forms when these public build-time variables are set:

```bash
PUBLIC_GOOGLE_FORM_ACTION=https://docs.google.com/forms/d/e/.../formResponse
PUBLIC_GOOGLE_FORM_ENTRY_FULL_NAME=entry....
PUBLIC_GOOGLE_FORM_ENTRY_WORK_EMAIL=entry....
PUBLIC_GOOGLE_FORM_ENTRY_PROJECT_BRIEF=entry....
PUBLIC_GOOGLE_FORM_ENTRY_CONSENT=entry....
# PUBLIC_GOOGLE_FORM_ENTRY_PRIVACY_CONSENT is also supported.
```

Local section subdomains are supported by the dev server:

```text
http://blog.localhost:4321/
http://inspirations.localhost:4321/
```

Production rewrites are configured for `blog.geekhoppers.com` and `inspirations.geekhoppers.com`.

## Route Coverage

- `/`
- `/services/`
- `/services/digital-engineering/`
- `/services/adobe-experience-manager/`
- 11 generated service detail pages plus legacy aliases
- `/inspirations/`
- 8 generated inspiration/reference pages
- `/blog/`
- 5 generated blog posts plus the previous scalable-app alias
- `/faq/`
- `/careers/`
- `/contact/`

Hidden but retained routes are excluded from public navigation and sitemap output until approved: `/work/`, `/wall-of-love/`, `/privacy/`, and `/terms/` plus their aliases/details.

## Source Audits

- `docs/extraction/stitch-html-css-audit.md`
- `docs/extraction/old-site-content-audit.md`
