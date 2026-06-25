# Geekhoppers Agency Experience

Astro static site rebuilt from the provided Geekhoppers HTML/design exports.

## Stack

- Astro 7 static output
- Reusable Astro layouts/components
- Global CSS design system with OKLCH tokens
- `@astrojs/sitemap` for sitemap generation
- Minimal client JavaScript for mobile navigation only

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

## Pages

- `/`
- `/services/`
- `/services/web-application-development/`
- `/work/saas-analytics-dashboard/`
- `/blog/`
- `/blog/building-scalable-web-applications/`
- `/faq/`
- `/careers/`
- `/contact/`
- `/privacy-policy/`
- `/terms-of-service/`

## Deployment

Set `SITE_URL` during build if the production domain differs from `https://geekhoppers.com`.

```bash
SITE_URL=https://www.example.com npm run build
```

The generated site is written to `dist/`.
