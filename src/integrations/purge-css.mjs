import { readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { PurgeCSS } from "purgecss";

/**
 * Per-page unused CSS removal for the inlined stylesheets (build.inlineStylesheets: "always").
 * Every page used to carry the full ~150 KB stylesheet; keeping only rules a page can match
 * cuts HTML weight and, more importantly, style/layout time on low-end phones.
 *
 * Classes toggled at runtime are preserved by scanning the client JS bundles and inline
 * scripts as content; state/attribute selectors are safelisted.
 */
function files(dir, ext) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return files(path, ext);
    return name.endsWith(ext) ? [path] : [];
  });
}

const STYLE_BLOCK = /<style>([\s\S]*?)<\/style>/g;
const INLINE_SCRIPT = /<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g;

export default function purgeUnusedCss() {
  return {
    name: "geekhoppers-purge-css",
    hooks: {
      "astro:build:done": async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const bundleJs = files(join(root, "_astro"), ".js").map((file) => readFileSync(file, "utf8")).join("\n");
        let before = 0;
        let after = 0;
        for (const file of files(root, ".html")) {
          const html = readFileSync(file, "utf8");
          const blocks = [...html.matchAll(STYLE_BLOCK)];
          if (!blocks.length) continue;
          const css = blocks.map((m) => m[1]).join("\n");
          const scripts = [...html.matchAll(INLINE_SCRIPT)].map((m) => m[1]).join("\n");
          const [result] = await new PurgeCSS().purge({
            content: [
              { raw: html.replace(STYLE_BLOCK, ""), extension: "html" },
              { raw: `${bundleJs}\n${scripts}`, extension: "js" },
            ],
            css: [{ raw: css }],
            safelist: {
              standard: [/^is-/, /^has-/, /^motion-/, /^nav-link--enter$/, /^html$/, /^body$/],
              greedy: [/data-[\w-]+=/, /aria-[\w-]+=/, /\[open\]/],
            },
            fontFace: false,
            keyframes: true,
            variables: false,
          });
          before += css.length;
          after += result.css.length;
          let first = true;
          const next = html.replace(STYLE_BLOCK, () => {
            if (!first) return "";
            first = false;
            return `<style>${result.css}</style>`;
          });
          writeFileSync(file, next);
        }
        logger.info(`inlined CSS ${Math.round(before / 1024)} KB -> ${Math.round(after / 1024)} KB across pages`);
      },
    },
  };
}
