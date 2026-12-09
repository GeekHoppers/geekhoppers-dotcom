import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

/**
 * Runs after @astrojs/sitemap: keeps only canonical, indexable URLs in sitemap-*.xml.
 * Alias routes (e.g. /services/aem-cloud/) are noindex and canonicalise to their primary URL,
 * so listing them would send search engines conflicting signals.
 */
export default function sitemapCanonicalOnly() {
  return {
    name: "geekhoppers-sitemap-canonical-only",
    hooks: {
      "astro:build:done": ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const sitemaps = readdirSync(root).filter((name) => /^sitemap-\d+\.xml$/.test(name));
        let removed = 0;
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
            return entry;
          });
          writeFileSync(file, next);
        }
        logger.info(`removed ${removed} non-canonical URLs from sitemap`);
      },
    },
  };
}
