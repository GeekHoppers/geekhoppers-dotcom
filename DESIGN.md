# Design

## Theme

Technical Humanist

The system merges sharp engineering precision with a humane editorial voice. It preserves the existing Google Stitch export direction: cool off-white surfaces, black structural type, indigo signal accents, serif display headlines, Geist body copy, mono HUD labels, and hard 90-degree geometry.

## Color Tokens

Use OKLCH tokens in CSS while preserving the existing visual read.

- `--surface`: cool off-white page background
- `--surface-low`: faint blue-gray panels
- `--surface-raised`: white foreground surfaces
- `--ink`: near-black primary text
- `--muted`: dark blue-gray supporting text
- `--line`: subtle structural borders
- `--line-strong`: darker borders for active states
- `--accent`: technical indigo
- `--accent-strong`: deeper indigo for hover/focus
- `--inverse`: near-black dark section surface
- `--inverse-ink`: soft white text on dark sections

## Typography

- Display: Instrument Serif, regular and italic, for large brand headlines and editorial statements.
- Body: Geist for paragraphs, labels, buttons, and navigation.
- Technical labels: system monospace for bracketed HUD labels, status text, and protocol markers.
- Heading tracking must stay no tighter than `-0.035em`; body copy should sit between 60 and 75 characters per line.

## Layout

- Container max: 1280px.
- Desktop page margins: clamp from 24px to 64px.
- Mobile page margins: 20px.
- Major sections use 96px to 144px vertical rhythm.
- Use a 12-column grid for hero and complex marketing sections.
- Use hard-edged panels only when framing a real tool, proof, form, FAQ, or article module.

## Shape

Sharp by default. Buttons, cards, form controls, panels, images, and nav containers use `border-radius: 0`. Circular forms are reserved only for signal nodes or schematic diagrams.

## Components

- Header: translucent fixed bar, thin bottom border, uppercase navigation labels, sharp CTA.
- Button: 1px border, uppercase label, sweep/fill hover, visible focus outline.
- HUD Label: bracketed monospace label, small size, high tracking, used sparingly.
- Service Panel: sharp white panel with top protocol label, strong headline, and restrained hover.
- Signal Diagram: SVG or CSS-based technical routing visual using indigo traces.
- Form Field: bottom-border text inputs and sharp textareas/selects with indigo focus.
- FAQ Accordion: semantic disclosure buttons with explicit expanded state.

## Motion

Motion is precise and low-overhead. Use CSS transforms, opacity, stroke dash offsets, and subtle clip/fill effects. Avoid layout-property animation. All animation must respect `prefers-reduced-motion`.

## SEO & Performance

Astro static output is the delivery model. Pages should ship reusable metadata, canonical URLs, Open Graph tags, semantic headings, sitemap generation, minimal client JavaScript, preconnected font loading, and no Tailwind CDN or large icon font.
