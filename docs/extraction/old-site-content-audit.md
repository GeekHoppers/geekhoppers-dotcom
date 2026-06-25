# Old React Site Content Audit

Source folder inspected: `/Users/aditya/code/projects/geek-website`.

The old site is a Vite/React SPA with useful content but weak crawlability, duplicated proof data, placeholder testimonials, and no per-route metadata. The rebuild uses the content as source material, not as final proof.

## Public Route Inventory

| Old route | Rebuild status |
| --- | --- |
| `/` | Rebuilt as Astro homepage |
| `/services` | Rebuilt as services hub |
| `/services/:serviceId` | Rebuilt as static generated pages for all 11 service routes plus legacy aliases |
| `/inspirations` | Rebuilt as references/inspirations index |
| `/inspirations/:categoryId` | Rebuilt as generated reference detail pages |
| `/wall-of-love` | Preserved as honest Client Notes page; placeholder testimonials not republished |
| `/blog` | Rebuilt as static blog index |
| `/blog/:slug` | Rebuilt as static generated pages for all 5 posts |
| `/contact` | Rebuilt with service and inspiration query context wiring |
| `/privacy` | Rebuilt as canonical legal page |
| `/terms` | Rebuilt as canonical legal page |
| `/auth`, `/admin/*` | Inventoried but omitted from public static marketing rebuild |

## Services Extracted

Digital services:

- Website Designing
- Web Application Development
- AI & Machine Learning
- Data Science & Analytics
- Website Maintenance & Support

AEM services:

- AEM Sites Implementation
- AEM Edge Delivery Services
- AEM Digital Asset Management
- AEM Forms
- AEM Commerce Integration
- AEM as a Cloud Service

Unsupported hard guarantees and unverifiable claims from the old copy were softened. Examples: perfect Lighthouse guarantees, uptime percentages, Fortune 500 positioning, and unsourced percentage improvements.

## Blog Posts Extracted

- `scalable-web-applications`
- `ui-ux-design-guide-2024`
- `ai-transforming-small-business`
- `cybersecurity-essentials`
- `ecommerce-optimization-strategies`

The rebuild keeps the route/topic coverage but rewrites generic or dated phrasing into a more credible Geekhoppers studio voice and removes unsourced statistics.

## Inspirations Extracted

The old site mixed template concepts, vertical capability pages, and implied portfolio work. The rebuild labels these honestly as reference directions:

- SaaS Analytics Dashboard
- E-Commerce Platform
- AI Workflow Console
- Enterprise Website System
- Startup MVP Launchpad
- Healthcare Portal
- AEM Content Operations
- Portfolio & Personal Brand

Contact query context is now wired through `?inspiration=` and legacy `?template=`.

## Proof/Testimonial Handling

The old site contained multiple disconnected testimonial arrays with contradictory names, companies, and metrics. Those were not republished as verified social proof. The rebuilt `/wall-of-love/` route explains the proof standard and preserves the route without inventing trust.
