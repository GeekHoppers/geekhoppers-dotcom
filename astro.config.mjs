import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

const site =
  process.env.SITE_URL ||
  "https://punisher-approve-diligence.ngrok-free.dev";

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
    server: {
      allowedHosts: ["punisher-approve-diligence.ngrok-free.dev"],
    },
    build: {
      cssMinify: "lightningcss",
    },
  },
});
