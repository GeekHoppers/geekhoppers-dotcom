/**
 * Section subdomains. Each section is served from its own host, e.g.
 * careers.geekhoppers.com instead of www.geekhoppers.com/careers/.
 *
 * - SITE_SECTION=<key> builds a section site: dist/ contains only that section at the root,
 *   with links to other sections and to the main site rewritten to absolute URLs.
 * - SECTION_SUBDOMAINS=true on the main site build makes every link, canonical URL and
 *   sitemap entry point at the subdomains, and turns /<section>/... into redirects.
 * - With neither set, the site behaves as a single host (local development, previews).
 *
 * Used by astro.config.mjs, src/integrations/section-subdomains.mjs and the README deploy docs.
 */
export const MAIN_ORIGIN = "https://www.geekhoppers.com";
export const ROOT_DOMAIN = "geekhoppers.com";

export const SECTIONS = {
  careers: {
    basePath: "/careers",
    host: `careers.${ROOT_DOMAIN}`,
    aliases: [],
  },
  blog: {
    basePath: "/blog",
    host: `blog.${ROOT_DOMAIN}`,
    aliases: [`blogs.${ROOT_DOMAIN}`],
  },
  inspirations: {
    basePath: "/inspirations",
    host: `inspirations.${ROOT_DOMAIN}`,
    aliases: [`inspiration.${ROOT_DOMAIN}`],
  },
};

export const sectionOrigin = (key) => `https://${SECTIONS[key].host}`;

/** Section key from SITE_SECTION, or undefined for the main site. Throws on typos. */
export function currentSection(env = process.env) {
  const key = env.SITE_SECTION?.trim();
  if (!key) return undefined;
  if (!(key in SECTIONS)) {
    throw new Error(`Unknown SITE_SECTION "${key}". Use one of: ${Object.keys(SECTIONS).join(", ")}`);
  }
  return key;
}

/** True when links should point at the section subdomains. */
export function subdomainsEnabled(env = process.env) {
  return Boolean(currentSection(env)) || /^(1|true|yes)$/i.test(env.SECTION_SUBDOMAINS ?? "");
}
