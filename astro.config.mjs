import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

const site = process.env.SITE_URL || "https://www.geekhoppers.com";

export default defineConfig({
  site,
  output: "static",
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes("/404") &&
        !page.includes("/wall-of-love") &&
        !page.includes("/work") &&
        !page.includes("/privacy") &&
        !page.includes("/terms"),
    }),
  ],
  build: {
    inlineStylesheets: "auto",
  },
  vite: {
    server: {
      allowedHosts: ["punisher-approve-diligence.ngrok-free.dev"],
    },
    build: {
      cssMinify: "lightningcss",
    },
  },
});
