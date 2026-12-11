import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { MAIN_ORIGIN, SECTIONS, currentSection, sectionOrigin, subdomainsEnabled } from "../data/sections.mjs";

/**
 * Turns the single-host build into section subdomains (see src/data/sections.mjs).
 * Runs last, after sitemap/CSS/image post-processing.
 */
const ROOT_FILES = ["_headers", "favicon.ico", "favicon.png", "apple-touch-icon.png", "og.png", "site.webmanifest"];
const ROOT_DIRS = ["_astro", "assets", "fonts", "cms-media"];
const ASSET_PATH = /^\/(?:_astro|assets|fonts|cms-media)\/|^\/(?:favicon\.(?:ico|png)|apple-touch-icon\.png|og\.png|site\.webmanifest)$/;

function walk(dir, ext) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return walk(path, ext);
    return name.endsWith(ext) ? [path] : [];
  });
}

function sectionForPath(pathname) {
  return Object.entries(SECTIONS).find(
    ([, s]) => pathname === s.basePath || pathname.startsWith(`${s.basePath}/`),
  )?.[0];
}

/** Where a site-root path should point when rendered on `here` (undefined = main site). */
export function mapPath(pathname, here) {
  if (ASSET_PATH.test(pathname)) return pathname;
  const target = sectionForPath(pathname);
  if (target) {
    const rest = pathname.slice(SECTIONS[target].basePath.length) || "/";
    return target === here ? rest : `${sectionOrigin(target)}${rest}`;
  }
  return here ? `${MAIN_ORIGIN}${pathname}` : pathname;
}

/** Rewrites internal links, canonical/OG URLs and JSON-LD for a page rendered on `here`. */
export function rewriteHtml(html, here) {
  const escapedMain = MAIN_ORIGIN.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return html
    // root-relative href/action attributes (not protocol-relative //host)
    .replace(/(\s(?:href|action)=")(\/(?!\/)[^"#?]*)([^"]*)"/g, (_m, attr, path, suffix) => `${attr}${mapPath(path, here)}${suffix}"`)
    // absolute main-site URLs in canonical, og:url, JSON-LD, etc.
    .replace(new RegExp(`${escapedMain}(\\/[^"'\\s<)\\\\]*)`, "g"), (m, path) => {
      const mapped = mapPath(path, here);
      if (mapped.startsWith("http")) return mapped;
      // a path that belongs to the current section: make it absolute on its own origin
      return here ? `${sectionOrigin(here)}${mapped}` : m;
    });
}

function redirectStub(url) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Moved</title>` +
    `<link rel="canonical" href="${url}"><meta name="robots" content="noindex,follow">` +
    `<meta http-equiv="refresh" content="0; url=${url}">` +
    `<script>location.replace(${JSON.stringify(url)}+location.search+location.hash)</script>` +
    `</head><body><p>This page has moved to <a href="${url}">${url}</a>.</p></body></html>`;
}

function rewriteSitemap(root, keepLoc) {
  for (const name of readdirSync(root).filter((n) => /^sitemap-\d+\.xml$/.test(n))) {
    const file = join(root, name);
    const xml = readFileSync(file, "utf8").replace(/<url>\s*<loc>([^<]+)<\/loc>[\s\S]*?<\/url>/g, (entry, loc) => {
      const next = keepLoc(loc);
      return next ? entry.replace(loc, next) : "";
    });
    writeFileSync(file, xml);
  }
}

function buildSection(root, key, logger) {
  const { basePath } = SECTIONS[key];
  const origin = sectionOrigin(key);
  const sectionDir = join(root, basePath.slice(1));
  if (!existsSync(sectionDir)) throw new Error(`Section output ${sectionDir} not found`);

  const out = `${root.replace(/[\\/]$/, "")}-section`;
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  cpSync(sectionDir, out, { recursive: true });
  for (const dir of ROOT_DIRS) if (existsSync(join(root, dir))) cpSync(join(root, dir), join(out, dir), { recursive: true });
  for (const file of ROOT_FILES) if (existsSync(join(root, file))) cpSync(join(root, file), join(out, file));
  if (existsSync(join(root, "404.html"))) cpSync(join(root, "404.html"), join(out, "404.html"));

  let pages = 0;
  for (const file of walk(out, ".html")) {
    writeFileSync(file, rewriteHtml(readFileSync(file, "utf8"), key));
    pages += 1;
  }

  // Sitemap and robots for this host only.
  const sectionPrefix = `${MAIN_ORIGIN}${basePath}`;
  for (const name of readdirSync(root).filter((n) => /^sitemap-.*\.xml$/.test(n))) cpSync(join(root, name), join(out, name));
  rewriteSitemap(out, (loc) => (loc === sectionPrefix || loc.startsWith(`${sectionPrefix}/`) ? `${origin}${loc.slice(sectionPrefix.length) || "/"}` : undefined));
  for (const name of readdirSync(out).filter((n) => /^sitemap-\d+\.xml$/.test(n))) {
    const file = join(out, name);
    writeFileSync(file, readFileSync(file, "utf8").replaceAll(`<image:loc>${MAIN_ORIGIN}/`, `<image:loc>${origin}/`));
  }
  if (existsSync(join(out, "sitemap-index.xml"))) {
    writeFileSync(join(out, "sitemap-index.xml"), readFileSync(join(out, "sitemap-index.xml"), "utf8").replaceAll(MAIN_ORIGIN, origin));
  }
  writeFileSync(join(out, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap-index.xml\n`);

  rmSync(root, { recursive: true, force: true });
  renameSync(out, root);
  logger.info(`built ${origin} (${pages} pages)`);
}

function buildMain(root, logger, env = process.env) {
  // With host 301 rules (vercel.json), drop the section pages so nothing shadows the
  // redirects; otherwise leave meta-refresh pages so old URLs still forward.
  const hostRedirects = /^(1|true|yes)$/i.test(env.SECTION_HOST_REDIRECTS ?? "");
  let stubs = 0;
  for (const [key, { basePath }] of Object.entries(SECTIONS)) {
    const dir = join(root, basePath.slice(1));
    if (hostRedirects) {
      stubs += walk(dir, ".html").length;
      rmSync(dir, { recursive: true, force: true });
      continue;
    }
    for (const file of walk(dir, ".html")) {
      const rel = relative(dir, dirname(file)).split(sep).filter(Boolean).join("/");
      const url = `${sectionOrigin(key)}/${rel ? `${rel}/` : ""}`;
      writeFileSync(file, redirectStub(url));
      stubs += 1;
    }
  }
  let pages = 0;
  for (const file of walk(root, ".html")) {
    const html = readFileSync(file, "utf8");
    if (html.includes('http-equiv="refresh"')) continue;
    writeFileSync(file, rewriteHtml(html, undefined));
    pages += 1;
  }
  rewriteSitemap(root, (loc) => (sectionForPath(new URL(loc).pathname) ? undefined : loc));
  // One sitemap index for the whole domain: Search Console (Domain property) accepts
  // cross-subdomain sitemaps, so submitting www's index covers every section site.
  const index = join(root, "sitemap-index.xml");
  if (existsSync(index)) {
    const entries = Object.keys(SECTIONS)
      .map((key) => `<sitemap><loc>${sectionOrigin(key)}/sitemap-0.xml</loc></sitemap>`)
      .join("");
    writeFileSync(index, readFileSync(index, "utf8").replace("</sitemapindex>", `${entries}</sitemapindex>`));
  }
  logger.info(`linked ${pages} pages to section subdomains; ${stubs} section URLs ${hostRedirects ? "left to host redirects" : "now redirect"}`);
}

export default function sectionSubdomains() {
  return {
    name: "geekhoppers-section-subdomains",
    hooks: {
      "astro:build:done": ({ dir, logger }) => {
        if (!subdomainsEnabled()) return;
        const root = fileURLToPath(dir);
        const key = currentSection();
        if (key) buildSection(root, key, logger);
        else buildMain(root, logger);
      },
    },
  };
}
