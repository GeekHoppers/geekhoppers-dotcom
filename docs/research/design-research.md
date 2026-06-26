# Design Research Notes

Reference captures saved in `docs/research/reference-captures/`:

- `sui-desktop.png`, `sui-mobile.png`, `sui-desktop.mp4`, `sui-mobile.mp4`
- `obys-experiment-desktop.png`, `obys-experiment-desktop.mp4`
- `digitalists-desktop.png`, `digitalists-desktop.mp4`
- `everswap-desktop.png`, `everswap-desktop.mp4`
- `capture-summary.json` with extracted headings, colors, fonts, media, and links

## Useful Signals

- Sui: one dominant first impression. The oversized headline becomes a spatial object through blur, glow, depth, and a black-to-blue field. The mobile version keeps the same drama but stacks simply.
- Obys Experiment: sparse chrome, huge confident type, thin structural rules, and very little decorative UI. The page feels made because it commits to a few hard constraints.
- Digitalists: committed color field, tiny operational metadata, and a memorable graphic mark. The lesson is not "use yellow"; it is to let one brand move own the viewport.
- Everswap: loader-heavy first impression. Treat this as an anti-reference for Geekhoppers: never hide the primary message behind animation or JavaScript.

## Direction For Geekhoppers

- Keep the Technical Humanist system: sharp geometry, cool neutrals, indigo signal accents, clear service lanes, direct engineering copy.
- Move the homepage hero from split-card composition to a stronger full-viewport signal field: dark surface, giant atmospheric heading, visible routing system, and immediate actions.
- Replace heavy global motion with progressive CSS and a tiny IntersectionObserver script. Motion should clarify state changes and scroll position, not become the product.
- Improve Lighthouse odds by removing global GSAP/Lenis/SplitType shipping, removing Google font requests, preloading local fonts, and keeping content visible without JavaScript.
- Improve SEO with stronger metadata affordances, sitemap link, Open Graph alt text, canonical handling, and more specific above-fold copy.

## Anti-Slop Checks

- No generic SaaS gradient hero with metric cards.
- No repeating section eyebrows as automatic grammar.
- No custom cursor or smooth-scroll takeover.
- No loader-gated content.
- No decorative noise filter or over-soft shadows.
