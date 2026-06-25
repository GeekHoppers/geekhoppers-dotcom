# Stitch HTML/CSS Extraction Audit

Source folder inspected: `/Users/aditya/Downloads/stitch_geekhoppers_agency_experience`.

The Stitch exports define the visual system used by the rebuild: cool off-white surface, black structural type, indigo accent traces, Instrument Serif display headings, Geist body copy, monospace HUD labels, thin borders, sharp corners, blueprint grid backgrounds, and restrained CSS motion.

## Files Inspected

| Export | Code | Key page/purpose | Main retained patterns |
| --- | ---: | --- | --- |
| `geekhoppers_home_technical_signal_fix/code.html` | 540 lines | Homepage | two-lane strategy, build protocol, AEM lane, selected labs, engineering inventory, technical button, routing traces |
| `geekhoppers_services_unified_design/code.html` | 481 lines | Services hub | digital vs AEM split, all five digital services, all six AEM services, service routing map |
| `geekhoppers_web_application_development_refined/code.html` | 532 lines | Web app service detail | service-detail rhythm, related services, reliable web application positioning |
| `geekhoppers_blog_refined_unified/code.html` | 366 lines | Blog index | engineering journal tone, article grid, topic taxonomy, technical journal CTA |
| `geekhoppers_building_scalable_web_applications_finalized/code.html` | 588 lines | Blog detail | article hero, section index, progress concept, related posts, article CTA |
| `geekhoppers_faq_protocol_finalized/code.html` | 357 lines | FAQ | standalone FAQ route, category anchors, accordion structure, FAQPage-ready content |
| `geekhoppers_contact_final_refinement/code.html` | 315 lines | Contact | inquiry form, direct contact details, next-step path |
| `geekhoppers_careers_refined_lanes/code.html` | 442 lines | Careers | future role lanes, work values, register interest flow |
| `geekhoppers_client_notes/code.html` | 386 lines | Client notes | honest proof standard, no fake praise, no invented metrics |
| `geekhoppers_saas_analytics_dashboard_refined_unified/code.html` | 436 lines | SaaS reference/work page | dashboard reference, patterns, architecture, nearby directions |
| `geekhoppers_terms_of_service_refined_draft/code.html` | 381 lines | Terms | legal sidebar, draft notice, terms sections |
| `geekhoppers_privacy_policy/screen.png` | image only | Privacy | route preserved from source map and rebuilt with matching legal layout |

## CSS Motifs Extracted

- `technical-button` sweep/fill interaction.
- `nav-link` underline and letter-spacing hover.
- `blueprint-grid` background with low-opacity indigo lines.
- `hud-label` and bracketed protocol language.
- Hard-edged `card-sharp` panels.
- SVG signal traces with `stroke-dasharray` motion.
- Load/reveal motion with opacity and transform only.
- Reduced-motion override.

## Rebuild Decisions

- Removed Tailwind CDN, Material Symbols font, and page-local scripts from the final implementation.
- Recreated the visual system in `src/styles/global.css` as static CSS tokens and reusable classes.
- Replaced the overused generic signal animation with multiple variants: routing, dashboard, stack, journal, and inquiry.
- Preserved old export routes where they represented public pages, and added canonical/noindex handling for aliases.
