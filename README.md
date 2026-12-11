# Geek Hoppers Web — Codebase Wiki

Astro 7 static site for [Geek Hoppers](https://www.geekhoppers.com): digital engineering studio marketing, services, blog, inspirations, careers, and contact. Rebuilt from Stitch HTML/CSS exports and legacy React site content.

---

## Table of contents

1. [Quick start](#quick-start)
2. [Architecture](#architecture)
3. [Directory map](#directory-map)
4. [Routing & pages](#routing--pages)
5. [Data layer (`src/data/site.ts`)](#data-layer-srcdatasitets)
6. [Content collections (blog)](#content-collections-blog)
7. [Layouts & components](#layouts--components)
8. [Styling & design system](#styling--design-system)
9. [Client JavaScript](#client-javascript)
10. [Contact form & Google Forms](#contact-form--google-forms)
11. [Analytics & cookies](#analytics--cookies)
12. [SEO & structured data](#seo--structured-data)
13. [Subdomains & redirects](#subdomains--redirects)
14. [Deployment & headers](#deployment--headers)
15. [Performance & Lighthouse](#performance--lighthouse)
16. [Responsive behavior](#responsive-behavior)
17. [Feature flags & hidden routes](#feature-flags--hidden-routes)
18. [Environment variables](#environment-variables)
19. [Adding content](#adding-content)
20. [Source audits](#source-audits)

---

## Quick start

```bash
npm install
npm run dev      # http://127.0.0.1:4321/
npm run build    # outputs to dist/
npm run preview  # serves dist/ locally
npm run check    # Astro + TypeScript diagnostics
npm run validate # check + build
```

Production build with canonical site URL:

```bash
SITE_URL=https://www.geekhoppers.com npm run build
```

Local section subdomains (dev/preview only):

```text
http://blog.localhost:4321/
http://inspirations.localhost:4321/
```

---

## Architecture

| Layer | Choice | Why |
|-------|--------|-----|
| Framework | Astro 7, `output: "static"` | Fast, crawlable, minimal JS for a marketing site |
| Content | Typed matrix in `site.ts` + Astro Content Collections for blog | Single source of truth; MD posts with schema validation |
| Styling | Global CSS + brand tokens | No runtime CSS-in-JS; design tokens in `tokens.css`, final theme in `theme.css` |
| JS | Small islands in components | Mobile nav, motion, contact form, cookie consent |
| Sitemap | `@astrojs/sitemap` | Auto-generated; filters hidden routes |
| Deploy target | Static host (Cloudflare Pages, Netlify, etc.) | `public/_headers`, `public/_redirects` |

```
src/
├── pages/          File-based routes (Astro)
├── layouts/        BaseLayout shell
├── components/     Reusable UI blocks
├── data/site.ts    Services, FAQ, inspirations, careers, legal, nav
├── content/blog/   Markdown posts
├── lib/            Contact form + blog helpers
├── styles/         tokens, fonts, global, overrides
└── utils/          slugify, trustedHtml
```

---

## Directory map

### `src/pages/`

| Path | Purpose |
|------|---------|
| `index.astro` | Homepage — hero, lanes, build map, AEM band, inspirations, blog teaser |
| `about.astro` | Studio story, values, location, team |
| `contact.astro` | Inquiry form + direct contact panels |
| `careers.astro` | Open roles from `openRoles` |
| `faq.astro` | FAQ groups + JSON-LD `FAQPage` |
| `services.astro` | Services index |
| `services/[slug].astro` | Generated service detail pages + aliases |
| `services/digital-engineering.astro` | Digital lane overview |
| `services/adobe-experience-manager.astro` | AEM lane overview |
| `blog/index.astro` | Blog listing + category filter |
| `blog/[slug].astro` | Blog post pages |
| `inspirations/index.astro` | Reference concepts index |
| `inspirations/[slug].astro` | Inspiration detail pages |
| `work/`, `wall-of-love/` | Hidden until `publicFeatures` enabled |
| `privacy*`, `terms*` | Legal (hidden from nav/sitemap when flag off) |
| `404.astro` | Not found |

### `src/components/`

| Component | Role |
|-----------|------|
| `BaseLayout` (in `layouts/`) | HTML shell, meta, JSON-LD, fonts, header/footer |
| `Header.astro` | Primary nav, services dropdown, mobile menu |
| `Footer.astro` | Compact footer bar + social links |
| `HomeHero.astro` | Homepage dossier hero + routing board tabs |
| `PageHero.astro` | Inner-page hero with optional `HeroVisual` |
| `HeroVisual.astro` | Routing / dashboard / stack / inquiry / journal visuals |
| `LaneCards.astro` | Digital vs AEM lane cards |
| `BuildMap.astro` | Process timeline section |
| `SectionIntro.astro` | Reusable section label + headline + description |
| `Button.astro` | Primary / secondary CTA links |
| `ContactForm.astro` | Google Forms–backed inquiry form |
| `CookieConsent.astro` | GA4 consent banner |
| `SiteMotion.astro` | Scroll, reveal, routing, dashboard interactivity |
| `ContentLayout.astro` + `ContentNav.astro` | Sidebar nav for long-form pages |
| `BlogCategoryFilter.astro` | Client-side blog category chips |
| `LegalDocument.astro` | Privacy/terms renderer |
| `HUDLabel.astro`, `SignalDiagram.astro` | Technical UI accents |

### `src/lib/`

| File | Role |
|------|------|
| `contactForm.ts` | Google Form action URL, entry ID mapping, validation |
| `blog.ts` | Blog paths, dates, categories |

### `public/`

| Asset | Role |
|-------|------|
| `fonts/` | Self-hosted Geist + Poppins WOFF2 |
| `assets/images/` | Source brand logos and on-palette service illustrations (SVG) |
| `assets/brand/` | Web-ready transparent logo exports: `gh-mark*.png` (header/hero), `gh-logo-stacked*.png` (footer/about), `gh-icon-*.png` (manifest, JSON-LD) |
| `favicon.ico`, `favicon.png`, `apple-touch-icon.png`, `site.webmanifest` | Icons + PWA metadata |
| `og.png` | Default Open Graph image |
| `_headers` | Security headers (CSP, HSTS-related, etc.) |
| `_redirects` | Subdomain + apex → www rules |
| `robots.txt` | Crawler rules |

---

## Routing & pages

### Public routes (in nav + sitemap)

- `/` — Homepage
- `/services/`, `/services/digital-engineering/`, `/services/adobe-experience-manager/`
- 11 service detail slugs + legacy aliases (see `serviceRouteEntries` in `site.ts`)
- `/inspirations/` + 8 inspiration slugs
- `/blog/` + 5 posts (+ `building-scalable-web-applications` alias)
- `/about/`, `/faq/`, `/careers/`, `/contact/`

### Hidden routes (`publicFeatures` in `site.ts`)

Controlled by flags in `src/data/site.ts`:

```ts
export const publicFeatures = {
  work: false,
  wallOfLove: false,
  legalPages: false,
};
```

When `false`: routes exist in code but are excluded from nav, sitemap, and should not be linked publicly.

---

## Data layer (`src/data/site.ts`)

Central typed content matrix. Key exports:

| Export | Contents |
|--------|----------|
| `site` | Name, URL, email, phone, location, social |
| `navItems`, `visibleNavItems`, `isNavItemVisible()` | Header/footer navigation |
| `services`, `digitalServices`, `aemServices` | Full service catalog |
| `serviceLookup`, `serviceRouteEntries`, `getServicePath()` | Slug routing + aliases |
| `inspirations`, `getInspirationPath()` | Reference concept cards |
| `faqGroups` | FAQ sections + Q&A pairs |
| `openRoles`, `careerLanes` | Careers page |
| `heroLanes`, `dashboardSignals` | Homepage hero + dashboard visual data |
| `processSteps`, `inventory` | Build map / process copy |
| `legalDocs` | Privacy + terms content |
| `workProjects`, `proofNotes` | Work page (hidden) |

**To add a service:** extend the `services` array with `slug`, `group`, `outcomes`, `capabilities`, `techStack`, `process`, `related`, `seoDescription`. Aliases go in `aliases?: string[]`.

**To add an inspiration:** extend `inspirations` with `slug`, `title`, `summary`, `type`, `category`.

---

## Content collections (blog)

Config: `src/content.config.ts`

Posts live in `src/content/blog/*.md` with frontmatter:

```yaml
title: string
description: string
category: string
date: date
updated: date
readTime: string
author: string
aliases: string[]  # optional legacy URLs
```

`blog/[slug].astro` generates static paths from the collection. `BlogCategoryFilter` filters client-side on the index page.

---

## Layouts & components

### `BaseLayout.astro`

Every page wraps content in `BaseLayout` with props:

| Prop | Default | Purpose |
|------|---------|---------|
| `title` | required | `<title>` + OG title |
| `description` | required | Meta description |
| `active` | `""` | Highlights nav item (`work`, `inspirations`, `services`, `company`, `blog`, `contact`) |
| `ogImage` | `/og.png` | Social preview image |
| `canonicalPath` | current path | Override canonical URL |
| `noindex` | `false` | `robots` noindex |
| `jsonLd` | `[]` | Extra structured data objects |
| `home` | `false` | Adds `is-home` body class |

Includes: skip link, `Header`, `<main>`, `Footer`, `CookieConsent`, `SiteMotion`.

### Page patterns

1. **Marketing page:** `PageHero` → content sections → optional `split-band` CTA
2. **Long-form:** `ContentLayout` with sticky `ContentNav` sidebar
3. **Listing:** `SectionIntro` + grid/scroll of cards
4. **Dynamic slug:** `getStaticPaths()` from `site.ts` or content collection

---

## Styling & design system

Import chain: `BaseLayout` → `fonts.css` → `global.css` (→ `tokens.css` + `site-overrides.css`) → `theme.css`

### `tokens.css`

Brand palette, spacing, radii, shadows, and typography stacks:

- `--brand-olive` `#506C31` (primary) ? `--brand-sage` `#8DB073` (secondary) ? white surfaces
- Derived tints: `--brand-olive-deep`, `--brand-olive-night`, `--brand-sage-light`, `--brand-sage-mist`, `--brand-sage-wash`
- `--font-display`: Poppins ? `--font-body`: Geist
- `--container`: 1240px ? `--radius`, `--radius-lg`, `--radius-pill`
- `--page-x`, `--section-y`, `--gutter`: fluid spacing
- Legacy `--accent` / `--signal-*` tokens alias the brand palette

### `global.css`

Reset, typography, grid (`.grid-12`, `.span-*`), header/footer, heroes, cards, forms, responsive breakpoints.

### `site-overrides.css`

Homepage-specific motion, hero board, routing tabs, contact mockup, article category chips.

### `theme.css`

The "Hop for Innovation" visual layer loaded last: pill buttons and labels, rounded cards, header wordmark, home hero launch pad, olive bands, page-hero illustrations, and the `gh-footer`.

### Breakpoints

| Width | Behavior |
|-------|----------|
| `1180px` | Hero/decision-deck/build-map stack |
| `980px` | Mobile nav, single-column grids, form stack |
| `768px` | Lane tab scroll, safe-area insets |
| `720px` | Compact hero type, proof grid 2→1 |
| `480px` | Tighter padding, 44px touch targets |

---

## Client JavaScript

| Location | Behavior |
|----------|----------|
| `Header.astro` | Mobile menu toggle, dropdown close on Escape/outside click |
| `SiteMotion.astro` | Header scroll state, reveal animations, hero lane tabs, dashboard bars, footer glow, content nav spy |
| `ContactForm.astro` | Custom select UI, progress bar, Google Form POST, validation |
| `CookieConsent.astro` | Consent storage, deferred GA4 load |
| `BlogCategoryFilter.astro` | Category chip filtering |

`SiteMotion` respects `prefers-reduced-motion` and adds `static-page` fallback if init fails.

---

## Contact form & Google Forms

`ContactForm.astro` POSTs to Google Forms when configured.

### Required env vars

```bash
PUBLIC_GOOGLE_FORM_ACTION=https://docs.google.com/forms/d/e/FORM_ID/formResponse
PUBLIC_GOOGLE_FORM_ENTRY_FULL_NAME=entry.xxx
PUBLIC_GOOGLE_FORM_ENTRY_WORK_EMAIL=entry.xxx
PUBLIC_GOOGLE_FORM_ENTRY_PROJECT_BRIEF=entry.xxx
PUBLIC_GOOGLE_FORM_ENTRY_CONSENT=entry.xxx   # or PUBLIC_GOOGLE_FORM_ENTRY_PRIVACY_CONSENT
```

Optional field entry IDs are listed in `src/lib/contactForm.ts` (`fieldEnvKeys`).

Built-in verified mapping exists for form ID `1FAIpQLScVaJsJcua5WDri8Cm2JGcCL-Vnq0kuE-8vM1sjTg9K3LUlTw`.

`isContactFormConfigured()` gates live submit vs. disabled state.

---

## Analytics & cookies

- **GA4** loads only after user accepts analytics cookies (`CookieConsent.astro`)
- Consent stored in `localStorage` key `gh-cookie-consent` (`analytics` | `essential`)
- Override measurement ID: `PUBLIC_GA_MEASUREMENT_ID` (default `G-CRR2480SV0`)
- CSP in `public/_headers` allows `googletagmanager.com` + Google Analytics endpoints

---

## SEO & structured data

Every page gets Organization + WebSite JSON-LD from `BaseLayout`, plus a `BreadcrumbList` on every indexable sub-page.

`BaseLayout` also keeps titles short (no "| Geek Hoppers" suffix on titles over ~46 characters), trims meta descriptions to 160 characters at a word boundary, and emits `og:image` width/height/alt and `twitter:image:alt` (1280x720 for article covers and page scenes, 1200x630 for `/og.png`).

Page-specific schemas:

| Page | Schema |
|------|--------|
| FAQ | `FAQPage` |
| Services | `Service` per detail page |
| Blog posts | `BlogPosting` with image, section, publisher logo, `mainEntityOfPage` |
| Inspirations | `CreativeWork` with the scene illustration as image |

Sitemap excludes: `/404`, `/work/`, `/wall-of-love/`, `/privacy/`, `/terms/` (and variants). After the sitemap is written, `src/integrations/sitemap-canonical-only.mjs` removes any URL whose page is `noindex` or canonicalises elsewhere (alias routes such as `/services/aem-cloud/`).

---

## Subdomains & redirects

Three sections have their own subdomain. The single source of truth is `src/data/sections.mjs`:

| Subdomain | Section | Aliases |
|-----------|---------|---------|
| `careers.geekhoppers.com` | `/careers/` | — |
| `blog.geekhoppers.com` | `/blog/` | `blogs.geekhoppers.com` |
| `inspirations.geekhoppers.com` | `/inspirations/` | `inspiration.geekhoppers.com` |

### How the build works

`src/integrations/section-subdomains.mjs` runs last in the build and is controlled by these env vars:

| Env | Build output |
|-----|--------------|
| *(none)* | Single-host site; `/careers/`, `/blog/`… are normal pages. Used for local dev and previews. |
| `SITE_SECTION=blog` (or `careers`, `inspirations`) | **Section site**: `dist/` holds only that section at the root (`/my-post/`), plus shared assets. Links to other sections and to the main site become absolute (`https://www.geekhoppers.com/about/`, `https://careers.geekhoppers.com/`). Canonical, Open Graph, breadcrumb JSON-LD, `sitemap-*.xml` and `robots.txt` all use the subdomain. |
| `SECTION_SUBDOMAINS=true` | **Main www site** with subdomains on: every link, canonical and sitemap entry for a section points at its subdomain, section pages are left out of the www sitemap, and `/blog/...` etc. become redirect pages to the matching subdomain URL. |
| `SECTION_HOST_REDIRECTS=true` | With `SECTION_SUBDOMAINS=true`: leave `/careers/`, `/blog/`, `/inspirations/` out of `dist/` entirely so the host's 301 rules (`vercel.json`) handle them. |

Cookie consent is stored in a `.geekhoppers.com` cookie, so a choice on one host applies to all of them.

### Dev

The dev server (`npm run dev`) maps `careers.localhost`, `blog.localhost`, `blogs.localhost`, `inspirations.localhost` (and `<name>.geekhoppers.com`) to the matching section, so `http://blog.localhost:4321/` shows the blog index. To preview a real section build: `SITE_SECTION=blog npm run build && npm run preview`.

### Production (Vercel + Hostinger DNS)

The whole frontend runs on Vercel (team "Harsh Sinha's projects"); only the admin backend (`adminconsole.geekhoppers.com`) runs on Render. Every project imports `GeekHoppers/geekhoppers-dotcom` (`main`, framework Astro, Node 24.x) and redeploys on every push to `main`, including the content commits the admin backend makes, so no deploy hooks are needed. `vercel.json` sets the build command, output directory, trailing slashes, security/cache headers and the www → subdomain 301s.

| Vercel project | Env | Domains |
|---|---|---|
| `geekhoppers-www` | `SECTION_SUBDOMAINS=true`, `SECTION_HOST_REDIRECTS=true`, `SITE_URL`, `PUBLIC_GOOGLE_FORM_*`, `PUBLIC_GA_MEASUREMENT_ID` | `www.geekhoppers.com`; `geekhoppers.com` redirects (301) to it |
| `geekhoppers-careers` | `SITE_SECTION=careers` | `careers.geekhoppers.com` |
| `geekhoppers-blog` | `SITE_SECTION=blog` | `blog.geekhoppers.com`; `blogs.geekhoppers.com` redirects (308) to it |
| `geekhoppers-inspirations` | `SITE_SECTION=inspirations` | `inspirations.geekhoppers.com`; `inspiration.geekhoppers.com` redirects (308) to it |

DNS at Hostinger (hPanel → Domains → geekhoppers.com → DNS):

| Record | Value |
|---|---|
| `A @` | `76.76.21.21` (Vercel) |
| `CNAME www`, `careers`, `blog`, `blogs`, `inspirations`, `inspiration` | `cname.vercel-dns.com` |
| `CNAME adminconsole` | `geekhoppers-backend.onrender.com` (admin backend; not in any sitemap, `noindex` + `Disallow: /`) |

Old URLs such as `www.geekhoppers.com/blog/<post>/` return 301 to `blog.geekhoppers.com/<post>/` (`vercel.json` redirects, scoped to the www host). With `SECTION_HOST_REDIRECTS=true` the www build leaves the section pages out; without it, the build writes meta-refresh pages at those paths instead.

`public/_redirects` holds the equivalent rules for Netlify/Cloudflare Pages; Vercel ignores it.

### Sitemaps, Google Search Console and Google Analytics

- **Sitemaps**: `https://www.geekhoppers.com/sitemap-index.xml` lists the www sitemap plus `https://careers.geekhoppers.com/sitemap-0.xml`, `https://blog.geekhoppers.com/sitemap-0.xml` and `https://inspirations.geekhoppers.com/sitemap-0.xml`. Each subdomain also serves its own `robots.txt` and `sitemap-index.xml`. Only canonical, indexable pages are listed (aliases, `noindex` pages, 404, legal pages and the admin console are excluded). Entries carry `<lastmod>` from the page's structured data (`datePublished`/`dateModified`/`datePosted`) and `<image:image>` for page-specific share images.
- **Search Console**: use one **Domain property** for `geekhoppers.com` (verified by the `google-site-verification` TXT record at Hostinger); it covers every subdomain, so cross-subdomain sitemaps are accepted. Submit `https://www.geekhoppers.com/sitemap-index.xml` under *Sitemaps*. (URL-prefix properties per subdomain also work: submit that host's `/sitemap-index.xml`.)
- **Analytics**: one GA4 property (`G-CRR2480SV0`) on every host, loaded only after cookie consent. The cookie lives on `.geekhoppers.com`, so a visit that moves from www to blog stays one session. Each page view sends the full `page_location` and a `content_group` (`www`, `careers`, `blog`, `inspirations`) for per-site reports. Link Search Console in GA4 under *Admin → Product links → Search Console links* to see search queries next to traffic.
---

## Deployment & headers

Build output: `dist/` (49 static HTML pages + assets).

`public/_headers` sets:

- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy` (camera/mic/geo disabled)
- `Content-Security-Policy` (self + Google Forms/Analytics)

Ensure the host applies `_headers` (Cloudflare Pages) or equivalent.

---

## Performance & Lighthouse

### Critical: test the production build

**Do not** run Lighthouse against `npm run dev` or `npm run preview` — Vite dev bundles inflate JS and tank performance scores.

```bash
npm run build
npx serve dist -l 4322
# Audit http://localhost:4322/
```

### Optimizations in place

| Technique | Location |
|-----------|----------|
| CSS inlined in HTML | `astro.config.mjs` → `inlineStylesheets: "always"` |
| GA deferred until consent | `CookieConsent.astro` (removed from `<head>`) |
| Brand logo at `/assets/brand/gh-mark.png` | Transparent export of the provided logo, sized for the header |
| Critical fonts only | `fonts.css` — Geist 400–600 + Poppins 500–700, `font-display: swap` |
| Font synthesis | `font-synthesis: weight` for 500/600 weights |
| CSS minify | Lightning CSS via Vite |
| Self-hosted fonts | `public/fonts/*.woff2` with preload in `BaseLayout` |

### Target scores (production `dist/`, Jul 2026 audit)

All key pages should score **100** across Performance, Accessibility, Best Practices, and SEO on desktop, mobile (412×823), and tablet (834×1194) profiles.

Run the full matrix:

```bash
npm run build && npx serve dist -l 4322
npx lighthouse http://localhost:4322/ \
  --only-categories=performance,accessibility,best-practices,seo \
  --form-factor=mobile \
  --screenEmulation.mobile=true \
  --chrome-flags="--headless"
```

Reports are saved under `lighthouse-reports/` when running batch audits locally.

---

## Responsive behavior

The site is built mobile-first with fluid type (`clamp()`), `minmax(0, 1fr)` grids, and overflow guards (`overflow-x: hidden` on body).

Notable patterns:

- **Header:** hamburger menu below 980px; full horizontal nav above
- **Hero dossier:** two-column → single column at 1180px
- **Forms:** two-column → single column at 980px
- **Lane cards / article grids:** `auto-fit` + min widths
- **References scroll:** horizontal snap carousel on all sizes
- **Cookie banner:** safe-area aware positioning on notched devices

---

## Feature flags & hidden routes

Edit `publicFeatures` in `src/data/site.ts`:

```ts
work: true,        // shows Work nav + /work/ in sitemap
wallOfLove: true,  // enables /wall-of-love/
legalPages: true,  // exposes /privacy/, /terms/ publicly
```

Also update sitemap filter in `astro.config.mjs` when enabling hidden routes.

---

## Environment variables

| Variable | Required | Purpose |
|----------|----------|---------|
| `SITE_URL` | Build | Canonical origin (default `https://www.geekhoppers.com`) |
| `PUBLIC_GOOGLE_FORM_ACTION` | Contact | Google Form POST URL |
| `PUBLIC_GOOGLE_FORM_ENTRY_*` | Contact | Field entry IDs |
| `PUBLIC_GA_MEASUREMENT_ID` | Optional | GA4 property ID |
| `BLOG_HOST` / `PUBLIC_BLOG_HOST` | Optional | Extra blog subdomain host |
| `INSPIRATIONS_HOST` / `PUBLIC_INSPIRATIONS_HOST` | Optional | Extra inspirations subdomain host |

### Backend (careers + blog admin)

Job openings and blog posts are managed in a separate repository, **geekhoppers-backend** (Node + SQLite API with an `/admin` web UI).

The site never depends on the backend being awake. When something is published, changed or unpublished in the admin, the backend **commits a snapshot of published content into this repo**:

| Path | Contents |
|------|----------|
| `src/data/cms/jobs.json` | Published job openings |
| `src/data/cms/posts.json` | Published blog posts (markdown body included) |
| `public/cms-media/` | Images uploaded in the admin and used by published posts |

That commit triggers the normal site deploy. Builds read only these files:

- `src/lib/cms.ts` exposes the snapshot. `src/content.config.ts` merges CMS posts into the `blog` collection (CMS wins on slug clashes). `src/pages/careers.astro` renders CMS jobs with `JobPosting` JSON-LD, falling back to `openRoles` in `site.ts` until the first publish.
- If the backend sleeps (e.g. Render free tier after 15 minutes idle), is redeployed, or loses its disk, the site and every rebuild keep showing the last published jobs and posts. On a fresh database the backend restores them from this snapshot.
- **Job applications never touch the backend.** Each role on `/careers/` has "Apply with Gmail", "Use my email app" (`mailto:`), and Outlook links that open a pre-filled email to `site.hrEmail` (subject `Application: <role> ? Geek Hoppers`). The candidate attaches their resume and sends it themselves, so no candidate data is stored on our servers.
- Don't edit `src/data/cms/` by hand; changes are overwritten on the next publish.
---

## Adding content

### New blog post

1. Create `src/content/blog/my-post.md` with required frontmatter
2. Add a scene for its cover (and any inline images) to `SCENES` in `scripts/blog_scenes.py`. Show the technology the post is about (servers, CDN, browser, database, cookies, network), not decoration
3. `python scripts/generate-blog-art.py my-post` then `python scripts/image-renditions.py` (needs Pillow + numpy and Microsoft Edge/Chromium; set `BROWSER` to override)
4. `npm run build` — auto-generates `/blog/my-post/`

### Images and renditions

- `scripts/tech_illustrations.py`: vector icon kit (server, cloud, database, globe, cookie, shield, laptop, phone, browser, chip, gauge…) in the brand palette
- `scripts/blog_scenes.py`: per-image scenes (`SCENES` for blog images, `PAGE_SCENES` for `/assets/images/scenes/*.jpg` used on careers, services and inspiration pages)
- `scripts/generate-blog-art.py`: renders scenes to JPG and writes alt text into the markdown and `src/data/scene-alts.json`
- `scripts/image-renditions.py`: writes 480/800/1280 WebP renditions and `src/data/image-renditions.json`
- `ResponsiveImage.astro` renders `srcset`/`sizes`; `src/integrations/responsive-images.mjs` adds `srcset`, `sizes`, width/height and lazy loading to every other local `<img>` (including markdown images) after build
- `src/integrations/purge-css.mjs` strips unused rules from each page's inlined CSS after build (runtime classes are kept by scanning the client JS)

### New service

1. Add entry to `services[]` in `site.ts`
2. Rebuild — `[slug].astro` picks it up via `getStaticPaths()`

### New inspiration

1. Add to `inspirations[]` in `site.ts`
2. Rebuild — `[slug].astro` generates the page

### New page

1. Create `src/pages/my-page.astro`
2. Wrap in `BaseLayout` with title, description, `active` nav key

---

## Source audits

Legacy extraction notes (design + content migration):

- `docs/extraction/stitch-html-css-audit.md`
- `docs/extraction/old-site-content-audit.md`

---

## Commands reference

| Command | Description |
|---------|-------------|
| `npm run dev` | Dev server on `0.0.0.0:4321` |
| `npm run build` | Static build to `dist/` |
| `npm run preview` | Preview built site |
| `npm run check` | TypeScript + Astro diagnostics |
| `npm run validate` | `check` + `build` |

---

*Geek Hoppers — Noida, India. Engineering for websites, web apps, AI workflows, and enterprise AEM.*
