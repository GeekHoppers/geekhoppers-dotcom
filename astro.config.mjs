import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

const site =
  process.env.SITE_URL ||
  "https://geekhoppers.com" ||
  "punisher-approve-diligence.ngrok-free.dev";

export default defineConfig({
  site,
  output: "static",
  integrations: [
    sitemap({
      filter: (page) => !page.includes("/404"),
    }),
  ],
  build: {
    inlineStylesheets: "auto",
  },
  vite: {
    build: {
      cssMinify: "lightningcss",
    },
  },
});
