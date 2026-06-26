# Frontend Design Review: Geekhoppers Web (Repository-Wide)

Date: 2026-06-26  
Reviewer mode: Full repo audit (design + UX + accessibility + performance + security + code health)

## Context
- **Purpose**: Public-facing marketing and service website for Geekhoppers (Astro static output), covering services, references, blog, legal, contact.
- **User Task**: Understand capabilities quickly, choose the right service lane, and contact Geekhoppers with enough context to start discovery.
- **Aesthetic Direction**: Technical-editorial, high-contrast, “systems-first” visual language with motion-led transitions, tokenized OKLCH palette, and custom interaction flourishes.

## Summary
**Needs work** — strong design craft and excellent baseline performance, but there are blocking accessibility concerns, major trust/lead-capture risks, and maintainability/security hardening gaps.

## Design System Compliance (repo-level)
- [ ] Component exists in formal design system (Figma/component library reference not present in repo)
- [ ] Component usage verified in component library (no Storybook/design-system package found)
- [~] Implementation follows tokenized patterns (strong in `global.css`, but many inline style overrides remain)
- [~] Uses design tokens consistently (mostly yes, but repeated inline values bypass token abstraction)
- [~] Variants/states complete and standardized (mostly yes; no centralized variant docs)
- [ ] Design-to-build traceability documented (no design parity checklist or exceptions file)

## Aesthetic Quality
- [x] Clear conceptual direction (distinctive, non-generic)
- [x] Distinctive typography choices (Schibsted Grotesk + Geist)
- [x] Cohesive color palette with CSS variables (OKLCH token system)
- [x] Intentional motion language
- [x] Spatial composition and hierarchy are deliberate
- [~] Atmosphere and interaction density can overload motion-sensitive users

## Pillar Assessment

| Pillar | Status | Notes |
|---|---|---|
| Frictionless | 🟠 | IA and CTA routing are strong; contact conversion path relies on `mailto:` and can fail for many users. |
| Quality Craft | 🟠 | Visual craft is high; accessibility issues around cursor/motion and touch target spacing need fixes. |
| Trustworthy | 🟠 | Legal pages explicitly marked draft, form handling is weak for privacy/operational reliability, no explicit content-security posture in code. |

**Legend:** 🟢 Pass | 🟠 Needs attention | ⚫ Blocking issue

## Objective Checks Run

### Build / Dependencies / Security
- `npm install` ✅
- `npm run build` ✅ (47 routes generated)
- `npm audit --omit=dev` ✅
  - Vulnerabilities: 0 (info/low/moderate/high/critical all 0)
  - Dependencies: prod 204, optional 103, total 306

### Lighthouse (Preview build, local)
Pages tested: `/`, `/services/`, `/contact/`

| Page | Performance | Accessibility | Best Practices | SEO | FCP | LCP | TBT | CLS |
|---|---:|---:|---:|---:|---|---|---|---|
| `/` | 99 | 96 | 100 | 100 | 1.7s | 2.0s | 0ms | 0 |
| `/services/` | 99 | 100 | 100 | 100 | 1.7s | 2.0s | 0ms | 0 |
| `/contact/` | 99 | 100 | 100 | 100 | 1.5s | 1.8s | 0ms | 0 |

Primary flagged accessibility issue on `/`:  
- `target-size`: insufficient safe spacing/overlap around a CTA button (`a.btn`) in lower-page region.

### Bundle / Output Metrics
- Dist total size: **1,359,733 bytes**
- By type:
  - HTML: 47 files, 898,135 bytes
  - CSS: 1 file, 75,430 bytes
  - JS assets: 0 external files (client JS is inline scripts)
  - WOFF2: 6 files, 178,956 bytes
  - SVG: 2 files, 1,398 bytes
- Largest single asset: `dist/_astro/BaseLayout.*.css` (~75 KB)

## Blocking Issues (must fix)
1. **[Accessibility] Global cursor suppression in `CustomCursor.astro`**
   - `cursor: none !important` is applied broadly for fine pointers, replacing native affordance.
   - Risk: reduced usability for users relying on expected cursor semantics; can conflict with assistive workflows.
   - Severity: **Blocking**

2. **[Accessibility] Motion density + custom interaction complexity**
   - Multiple animation systems and pointer-reactive effects can be overwhelming despite partial reduced-motion checks.
   - Risk: vestibular discomfort and increased cognitive load.
   - Severity: **Blocking** for inclusive release quality.

## Major Issues (should fix)
1. **[Trust/Conversion] Contact form uses `mailto:` action**
   - No durable submission pipeline, no deterministic success/error UX, no anti-spam, no robust telemetry.
   - This is a major business and reliability risk.

2. **[Security Hardening] `set:html` surfaces**
   - Used in hero/section title rendering and JSON-LD script injection.
   - Current data appears controlled, but this pattern becomes dangerous if content origin changes.
   - Requires explicit “trusted-only” policy and sanitization boundaries.

3. **[Maintainability] Heavy inline style usage across pages**
   - Extensive `style="..."` usage bypasses reusable token abstraction and complicates consistency/theming.
   - Impacts design-system governance and long-term maintainability.

4. **[Accessibility] Touch target spacing conflict on home page**
   - Lighthouse reports insufficient safe clickable spacing around CTA region.
   - Needs spacing/layout correction where neighboring interactive blocks crowd each other.

5. **[Trust] Legal documents explicitly state “Draft for review”**
   - UX honesty is good, but production trust posture is weakened if this remains unresolved.

## Minor Issues (refinement)
1. Duplicate dependency family risk (`lenis` and `@studio-freight/lenis` both present in `package.json`).
2. No explicit lint/test scripts in `package.json`; quality gates are mostly manual/build-only.
3. No formal design-system documentation in repo (tokens exist, governance docs do not).
4. Some decorative/interaction layers have very high visual complexity for a mostly informational marketing funnel.

## External Benchmark References Used
1. WCAG target size guidance (44x44, generally stronger touch ergonomics):  
   https://www.w3.org/WAI/WCAG21/Understanding/target-size.html
2. Reduced-motion principles and implementation patterns:  
   https://web.dev/articles/prefers-reduced-motion  
   https://www.w3.org/WAI/WCAG21/Understanding/animation-from-interactions.html
3. Animation performance best practices (`transform`/`opacity`, avoid layout-thrashing):  
   https://web.dev/articles/animations-guide
4. Focus visibility/appearance expectations:  
   https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html
5. Focus not obscured in layered layouts:  
   https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum
6. XSS prevention philosophy and unsafe HTML insertion risks:  
   https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html
7. Motion usability and distraction tradeoffs:  
   https://www.nngroup.com/articles/animation-usability/

## File-by-File Review (Exhaustive)

### Root / Config
- `package.json`
  - ✅ Lean dependency set for Astro static site.
  - ⚠️ Includes both `lenis` and `@studio-freight/lenis` (possible overlap/confusion).
  - ⚠️ Missing explicit lint/test scripts for CI quality posture.
- `README.md`
  - ✅ Clear route coverage and build guidance.
  - ⚠️ Lacks formal accessibility/performance/security checklist for contributors.
- `tsconfig.json`
  - ✅ Strict Astro baseline.

### Data Model
- `src/data/site.ts`
  - ✅ Strong typed content architecture and route entry modeling (`serviceRouteEntries`, `postRouteEntries`).
  - ✅ Good canonical helper usage (`getServicePath`, etc.).
  - ⚠️ Single large file increases merge friction and editorial risk.
  - ⚠️ Trusted-content assumptions are strong; if CMS/user-generated content is introduced, rendering safety contract must be formalized.

### Layout / Global Foundation
- `src/layouts/BaseLayout.astro`
  - ✅ Excellent SEO/metadata fundamentals (canonical, OG, twitter, JSON-LD, robots).
  - ✅ Includes skip-link and semantic page shell.
  - ⚠️ `set:html` used for JSON-LD injection; currently controlled, should remain strictly trusted.
  - ⚠️ Security headers/CSP not represented here (likely host-level concern, but important).
- `src/styles/fonts.css`
  - ✅ Local WOFF2 and `font-display: swap`.
- `src/styles/global.css`
  - ✅ High-quality OKLCH token system and consistent design language.
  - ✅ Focus-visible style present.
  - ⚠️ One global CSS payload (~75 KB) for all pages; monitor scaling.
  - ⚠️ Utility + component styling mixed heavily; could evolve toward clearer layering.

### Navigation / Footer / Core Components
- `src/components/Header.astro`
  - ✅ Semantic nav and responsive menu controls.
  - ✅ Escape handling and dropdown close behavior implemented.
  - ⚠️ Focus return/managed focus behavior should be explicitly validated in keyboard walkthroughs.
- `src/components/Footer.astro`
  - ✅ Useful route index and clear contact lane.
  - ⚠️ Contact path still linked to `mailto:`.
- `src/components/Button.astro`
  - ✅ Reusable API and semantic anchor/button branching.
  - ⚠️ `compact` via inline style instead of class/tokenized variant.
- `src/components/SectionIntro.astro`
  - ✅ Consistent heading block abstraction.
  - ⚠️ `set:html` used in heading path; requires trusted content boundary.
- `src/components/LegalDocument.astro`
  - ✅ Readable legal navigation and section structure.
  - ⚠️ Explicit draft language in legal status reduces trust for production publishing.

### Hero / Visual Language Components
- `src/components/HomeHero.astro`
  - ✅ Strong narrative hierarchy and distinctive signature motif.
  - ⚠️ Uses `set:html` title insertion.
- `src/components/PageHero.astro`
  - ✅ Reusable and expressive page hero system.
  - ⚠️ Multiple inline delay styles spread animation concerns into templates.
- `src/components/HeroVisual.astro`
  - ✅ Flexible visual variants with consistent aesthetic.
  - ✅ Decorative visuals appropriately hidden from assistive tech where needed.

### Motion / Interaction Systems
- `src/components/SiteMotion.astro`
  - ✅ Uses `prefers-reduced-motion` checks.
  - ✅ IntersectionObserver fallback strategy exists.
  - ⚠️ Dense interaction features (magnetic effects, lane interactions, pointer transforms) increase complexity and maintenance.
- `src/components/MotionEngine.astro`
  - ✅ Broad motion choreography and reveal sequencing.
  - ⚠️ Large animation surface area and runtime cost risk.
  - ⚠️ Split text transformations can be fragile and costly.
- `src/components/CustomCursor.astro`
  - ❌ Blocking: cursor suppression and high-blend custom cursor behavior.
  - ⚠️ Adds complexity and can conflict with expected accessibility patterns.

### Contact / Conversion
- `src/components/ContactForm.astro`
  - ✅ Good field structure and useful prefill context from query params.
  - ❌ Major: `mailto:` transport model.
  - ⚠️ No explicit form-level consent/privacy acknowledgment in UI.

### Additional Components
- `src/components/LaneCards.astro`
  - ✅ Clear lane abstraction and capability chips.
- `src/components/BuildMap.astro`
  - ✅ Effective process communication pattern.
- `src/components/SignalDiagram.astro`
  - ✅ Strong visual reinforcement, semantic title in SVG.
- `src/components/ServicePanel.astro`
  - ✅ Visually rich card interaction.
  - ⚠️ Hardcoded visual decisions in component-scoped style (can drift from global token policy).
- `src/components/HUDLabel.astro`
  - ✅ Lightweight utility and consistent tone.

### Pages
- `src/pages/index.astro`
  - ✅ Strong information hierarchy and conversion scaffolding.
  - ⚠️ Lighthouse touch target spacing warning in CTA/adjacent area.
- `src/pages/services.astro`
  - ✅ Effective lane separation and route clarity.
  - ⚠️ Multiple inline style customizations.
- `src/pages/services/digital-engineering.astro`
  - ✅ Good process communication and lane-specific context.
  - ⚠️ Inline style usage.
- `src/pages/services/adobe-experience-manager.astro`
  - ✅ Cohesive AEM lane narrative.
  - ⚠️ Inline style usage.
- `src/pages/services/[slug].astro`
  - ✅ Strong dynamic route structure, related routing, canonical/noindex alias handling.
  - ⚠️ Inline style usage and trusted HTML rendering pattern dependencies.
- `src/pages/inspirations/index.astro`
  - ✅ Clear framing of references vs fake case studies.
  - ⚠️ Inline style usage.
- `src/pages/inspirations/[slug].astro`
  - ✅ Good dynamic context and service mapping.
  - ⚠️ Inline style usage.
- `src/pages/blog/index.astro`
  - ✅ Strong article index structure and metadata.
  - ⚠️ Inline style usage.
- `src/pages/blog/[slug].astro`
  - ✅ Good structured article rendering and related links.
  - ⚠️ Consider stronger semantic structure for large longform content landmarks.
- `src/pages/contact.astro`
  - ✅ Clear inquiry framing and direct contact alternatives.
  - ❌ Conversion and operational risk inherits `mailto:`.
- `src/pages/faq.astro`
  - ✅ Good use of `details` for disclosure and FAQ structured data.
  - ⚠️ Heavy inline style usage.
- `src/pages/careers.astro`
  - ✅ Clear lane expectations and culture signaling.
  - ⚠️ `mailto:` CTA path and many inline style overrides.
- `src/pages/wall-of-love.astro`
  - ✅ Honest “proof pending” positioning (trust-positive tone).
  - ⚠️ Might underperform socially without verified references; strategic decision needed.
- `src/pages/work/saas-analytics-dashboard.astro`
  - ✅ Strong concept demonstration and data-UI tone.
  - ⚠️ Dense inline style usage and decorative animation density.
- `src/pages/privacy.astro` / `privacy-policy.astro`
  - ✅ Canonical + alias/noindex handling is technically correct.
  - ⚠️ Legal “draft” status remains a trust gap.
- `src/pages/terms.astro` / `terms-of-service.astro`
  - ✅ Canonical + alias/noindex handling is technically correct.
  - ⚠️ Legal “draft” status remains a trust gap.
- `src/pages/404.astro`
  - ✅ Clear fallback and recovery CTAs.
  - ⚠️ Minor inline style usage.

## Security Review Highlights
- Dependency vulnerabilities: **none found** by `npm audit`.
- Pattern scan findings:
  - `set:html` appears in controlled contexts; keep strict trusted-data boundaries.
  - No obvious `eval`, `new Function`, `dangerouslySetInnerHTML`, or `target="_blank"` misuse found in source scans.
  - Contact data handling relies on email client behavior (`mailto`) rather than controlled backend flow.
- Recommended security hardening:
  1. Define and enforce trusted-content policy for HTML insertion points.
  2. Adopt strong Content-Security-Policy and Referrer-Policy at hosting layer.
  3. Replace `mailto` form transport with controlled endpoint and server-side validation/rate limiting.

## Health / Quality / Best-Practice Assessment
- **Code health**: Good modular structure, but interaction complexity and inline styling reduce maintainability.
- **UI quality**: High visual craft and cohesion.
- **UX quality**: Strong narrative and wayfinding; conversion pipeline reliability needs improvement.
- **A11y quality**: Mostly strong baseline with critical issues around cursor behavior/motion and one target-size spacing collision.
- **Performance quality**: Excellent measured scores; maintain vigilance as animation/features grow.
- **Operational quality**: Build-only quality gate is too thin for long-term scaling.

## Final Verdict
**Needs work before “best-in-class” sign-off.**  
The design language and craft are already strong, and measured runtime performance is excellent. The key blockers are accessibility inclusivity (cursor + motion + touch target spacing), conversion/trust reliability (`mailto` lead flow + draft legal posture), and maintainability/security hardening around inline styles and trusted HTML boundaries.

## Second-Pass Delta (Extra Full Sweep)
Performed an additional full source sweep over all `src/**/*.{astro,ts,css}` files to confirm prior findings.

### New/strengthened findings from the second pass
1. **Unused component code present**
   - `src/components/CustomCursor.astro`
   - `src/components/MotionEngine.astro`
   - `src/components/ServicePanel.astro`
   These components are currently not imported/used in active page/layout composition.

2. **Global CSS appears heavily layered/overridden**
   - `src/styles/global.css` is very large and contains repeated selector families (e.g., `.hud-label`, `.section-label`, typography blocks) at multiple distant ranges.
   - This increases cascade ambiguity and raises maintenance/debug risk.

3. **Inline style footprint confirmed as high**
   - Many page templates use direct `style="..."` overrides for spacing, color, and animation delay.
   - This weakens token governance and design consistency controls.

4. **Event-listener lifecycle is mixed**
   - `CustomCursor` has explicit listener cleanup patterns.
   - `Header`/`SiteMotion` attach multiple listeners without symmetric teardown (acceptable for full document reload navigation, but brittle if transitions/router are introduced later).

5. **High-risk rendering surfaces unchanged**
   - `set:html` usages remain in hero/section title rendering and JSON-LD script output.
   - Safe only while data remains trusted and controlled.

### Confidence update
This second pass **did not reduce severity** of prior blockers/majors; it **reinforced** them.  
Overall verdict remains: **Needs work**.
