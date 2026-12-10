# Design

## Theme

Hop for Innovation

The site should feel like a confident, friendly engineering studio: crisp white surfaces, olive and sage brand color taken straight from the Geek Hoppers logo, soft rounded geometry, and generous whitespace. The work is still precise and system-minded, but the presentation is warm and approachable rather than a dark operations console.

## Brand palette

| Role | Name | HEX | RGB | Token |
| --- | --- | --- | --- | --- |
| Primary | Olive Green | `#506C31` | 80, 108, 49 | `--brand-olive` |
| Secondary | Sage Green | `#8DB073` | 141, 176, 115 | `--brand-sage` |
| Base | White | `#FFFFFF` | 255, 255, 255 | `--brand-white` |

Derived tints (in `tokens.css`): `--brand-olive-deep` (hover/dark gradients), `--brand-olive-night` (footer, dark bands), `--brand-sage-light`, `--brand-sage-mist` (pills, soft fills), `--brand-sage-wash` (alternate section background).

- Primary actions, links, active states: olive.
- Accents, dots, check icons, progress, highlights: sage.
- Dark sections use an olive-night → olive-deep gradient, never pure black.
- Legacy tokens (`--accent`, `--signal-*`, `--amber`) alias the brand palette so older components inherit the theme.

## Logos

Sources live in `public/assets/images/`. Web-ready transparent exports live in `public/assets/brand/`:

- `gh-mark.png` / `gh-mark-white.png`: the GH rocket mark (header, hero launch pad, quote band watermark).
- `gh-logo-stacked.png` / `gh-logo-stacked-white.png`: mark + wordmark + tagline (footer, About hero).
- `gh-icon-192.png`, `gh-icon-512.png`, `/favicon.ico`, `/favicon.png`, `/apple-touch-icon.png`: icons.

The header wordmark is live text: "GEEK" in sage, "HOPPERS" in olive, with the "Hop for Innovation" tagline.

## Typography

- Display: Poppins 600/700 for headlines (geometric, matches the logo wordmark). Slight negative tracking at large sizes.
- Body: Geist for paragraphs, labels, buttons, and navigation.
- Small labels and metadata use Geist uppercase with wide tracking inside soft pills.

## Layout

- Container max: 1240px.
- Desktop page margins: clamp from 20px to 64px.
- Section rhythm: clamp 56px to 96px.
- Home opens with a split hero: headline + CTAs on the left, an interactive "launch pad" lane card on the right.
- Page heroes use a white-to-sage-wash gradient with an on-palette illustration from `public/assets/images/` where available.

## Shape

Rounded by default: cards `18px`, feature panels `28px`, buttons, tabs, chips and labels are full pills. Circles are used for step numbers, icon buttons, and status dots.

## Components

- Header: white translucent bar, logo mark + two-tone wordmark, pill nav links with sage-mist hover, olive pill CTA.
- Button: olive filled pill (primary) or white pill with olive outline (secondary); lifts on hover.
- Section label: sage-mist pill with a sage dot.
- Cards: white, 1px olive-tinted border, soft shadow, lift + sage border on hover. Featured cards use an olive gradient.
- Footer: olive-night background with a sage gradient CTA card, stacked white logo, three link columns, round social buttons.

## Motion

Subtle and purposeful: hover lifts, fade-up lane panels, a slow dashed "hop trail" in the hero, and a pulsing status dot. All animation respects `prefers-reduced-motion`.

## SEO & Performance

Astro static output is the delivery model. Pages ship reusable metadata, canonical URLs, Open Graph tags (new `og.png`), semantic headings, sitemap generation, minimal client JavaScript, self-hosted preloaded fonts, and no Tailwind CDN or icon font.
