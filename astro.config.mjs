import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import responsiveImages from "./src/integrations/responsive-images.mjs";
import apiCsp from "./src/integrations/api-csp.mjs";
import purgeUnusedCss from "./src/integrations/purge-css.mjs";
import sitemapCanonicalOnly from "./src/integrations/sitemap-canonical-only.mjs";

const site = process.env.SITE_URL || "https://www.geekhoppers.com";
const productionHost = new URL(site).hostname;
const rootDomain = productionHost.replace(/^www\./, "");

const sectionHosts = [
  {
    section: "blog",
    basePath: "/blog",
    hosts: [
      "blog.localhost",
      "blog.127.0.0.1",
      process.env.BLOG_HOST,
      process.env.PUBLIC_BLOG_HOST,
      `blog.${rootDomain}`,
    ],
  },
  {
    section: "inspirations",
    basePath: "/inspirations",
    hosts: [
      "inspirations.localhost",
      "inspiration.localhost",
      "inspirations.127.0.0.1",
      process.env.INSPIRATIONS_HOST,
      process.env.PUBLIC_INSPIRATIONS_HOST,
      `inspirations.${rootDomain}`,
    ],
  },
].map((entry) => ({
  ...entry,
  hosts: [...new Set(entry.hosts.filter(Boolean).map((host) => host.toLowerCase()))],
}));

const assetPathPattern = /^\/(?:_astro|assets|fonts|@vite|@id|@fs|node_modules)(?:\/|$)/;
const filePathPattern = /\.[a-z0-9]+$/i;

function shouldRewritePath(pathname, basePath) {
  if (pathname.startsWith(`${basePath}/`) || pathname === basePath) return false;
  if (assetPathPattern.test(pathname) || filePathPattern.test(pathname)) return false;
  return true;
}

function rewriteSectionRequest(req) {
  const host = req.headers.host?.split(":")[0]?.toLowerCase();
  const route = sectionHosts.find((entry) => entry.hosts.includes(host));
  if (!route || !req.url) return;

  const url = new URL(req.url, "http://localhost");
  if (!shouldRewritePath(url.pathname, route.basePath)) return;

  const rewrittenPath = url.pathname === "/" ? `${route.basePath}/` : `${route.basePath}${url.pathname}`;
  req.url = `${rewrittenPath}${url.search}`;
}

function sectionSubdomainDevPlugin() {
  return {
    name: "geekhoppers-section-subdomains",
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        rewriteSectionRequest(req);
        next();
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        rewriteSectionRequest(req);
        next();
      });
    },
  };
}

export default defineConfig({
  site,
  output: "static",
  integrations: [
    responsiveImages(),
    purgeUnusedCss(),
    apiCsp(),
    sitemap({
      filter: (page) =>
        !page.includes("/404") &&
        !page.includes("/wall-of-love") &&
        !page.includes("/work") &&
        !page.includes("/privacy") &&
        !page.includes("/terms"),
    }),
    sitemapCanonicalOnly(),
  ],
  build: {
    inlineStylesheets: "always",
  },
  vite: {
    server: {
      allowedHosts: [
        "punisher-approve-diligence.ngrok-free.dev",
        ...sectionHosts.flatMap((entry) => entry.hosts),
      ],
    },
    plugins: [sectionSubdomainDevPlugin()],
    build: {
      cssMinify: "lightningcss",
    },
  },
});
