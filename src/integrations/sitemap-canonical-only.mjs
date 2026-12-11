import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const DATE_KEYS = new Set(["dateModified", "datePublished", "datePosted"]);
const DEFAULT_OG_IMAGE = /\/og\.png$/;

/** Latest dateModified/datePublished/datePosted found in the page's JSON-LD, as YYYY-MM-DD. */
export function lastModified(html) {
  let latest;
  const visit = (node) => {
    if (Array.isArray(node)) return node.forEach(visit);
    if (!node || typeof node !== "object") return;
    for (const [key, value] of Object.entries(node)) {
      if (DATE_KEYS.has(key) && typeof value === "string") {
        const time = Date.parse(value);
        if (!Number.isNaN(time) && (latest === undefined || time > latest)) latest = time;
      } else {
        visit(value);
      }
    }
  };
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      visit(JSON.parse(json));
    } catch {
      // ignore malformed blocks
    }
  }
  return latest === undefined ? undefined : new Date(latest).toISOString().slice(0, 10);
}

/** Page-specific share image (og:image), skipping the site-wide default. */
export function shareImage(html) {
  const image = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
  return image && !DEFAULT_OG_IMAGE.test(image) ? image : undefined;
}

const escapeXml = (value) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/**
 * Runs after @astrojs/sitemap:
 * - keeps only canonical, indexable URLs (alias routes are noindex and canonicalise elsewhere);
 * - adds <lastmod> from the page's structured data and <image:image> for page-specific share images,
 *   which Search Console uses for recrawl scheduling and Google Images.
 */
export default function sitemapCanonicalOnly() {
  return {
    name: "geekhoppers-sitemap-canonical-only",
    hooks: {
      "astro:build:done": ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const sitemaps = readdirSync(root).filter((name) => /^sitemap-\d+\.xml$/.test(name));
        let removed = 0;
        let dated = 0;
        for (const name of sitemaps) {
          const file = join(root, name);
          const xml = readFileSync(file, "utf8");
          const next = xml.replace(/<url>\s*<loc>([^<]+)<\/loc>[\s\S]*?<\/url>/g, (entry, loc) => {
            const path = new URL(loc).pathname;
            const html = join(root, path, "index.html");
            if (!existsSync(html)) return entry;
            const page = readFileSync(html, "utf8");
            const canonical = page.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
            const noindex = /<meta name="robots" content="[^"]*noindex/.test(page);
            if (noindex || (canonical && new URL(canonical).pathname !== path)) {
              removed += 1;
              return "";
            }
            const lastmod = lastModified(page);
            const image = shareImage(page);
            if (lastmod) dated += 1;
            return (
              `<url><loc>${loc}</loc>` +
              (lastmod ? `<lastmod>${lastmod}</lastmod>` : "") +
              (image ? `<image:image><image:loc>${escapeXml(image)}</image:loc></image:image>` : "") +
              `</url>`
            );
          });
          writeFileSync(file, next);
        }
        logger.info(`removed ${removed} non-canonical URLs from sitemap; ${dated} URLs have lastmod`);
      },
    },
  };
}
