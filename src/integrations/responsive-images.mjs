import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

/**
 * Post-build pass over the generated HTML so every local <img> (including markdown article
 * images, which the default markdown processor emits as bare tags) ships with:
 * - a WebP srcset + sizes when renditions exist in src/data/image-renditions.json
 * - intrinsic width/height (prevents layout shift)
 * - lazy loading / async decoding, except the first article image (likely the LCP element)
 */
const publicDir = fileURLToPath(new URL("../../public/", import.meta.url));
const manifestPath = fileURLToPath(new URL("../data/image-renditions.json", import.meta.url));
const ARTICLE_SIZES = "(min-width: 1100px) 720px, (min-width: 720px) 80vw, 100vw";

function svgSize(src) {
  const file = join(publicDir, src.replace(/^\//, ""));
  if (!existsSync(file)) return undefined;
  const head = readFileSync(file, "utf8").slice(0, 800);
  const width = head.match(/<svg[^>]*\swidth="(\d+(?:\.\d+)?)"/)?.[1];
  const height = head.match(/<svg[^>]*\sheight="(\d+(?:\.\d+)?)"/)?.[1];
  if (width && height) return { width: Math.round(+width), height: Math.round(+height) };
  const viewBox = head.match(/viewBox="[-\d.]+[\s,]+[-\d.]+[\s,]+([\d.]+)[\s,]+([\d.]+)"/);
  if (viewBox) return { width: Math.round(+viewBox[1]), height: Math.round(+viewBox[2]) };
  return undefined;
}

function htmlFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return htmlFiles(path);
    return name.endsWith(".html") ? [path] : [];
  });
}

const hasAttr = (tag, name) => new RegExp(`\\s${name}=`, "i").test(tag);

export function enhanceImages(html, manifest) {
  const articleStart = html.indexOf('class="article-body');
  let firstArticleImage = true;
  return html.replace(/<img\b[^>]*>/gi, (tag, offset) => {
    const src = tag.match(/\ssrc="([^"]+)"/i)?.[1];
    if (!src || !src.startsWith("/") || src.startsWith("//")) return tag;
    const inArticle = articleStart !== -1 && offset > articleStart;
    const entry = manifest[src];
    const size = entry ?? (src.endsWith(".svg") ? svgSize(src) : undefined);
    const extra = [];
    if (size && !hasAttr(tag, "width")) extra.push(`width="${size.width}"`);
    if (size && !hasAttr(tag, "height")) extra.push(`height="${size.height}"`);
    if (entry && !hasAttr(tag, "srcset")) {
      extra.push(`srcset="${entry.srcset.map(([w, url]) => `${url} ${w}w`).join(", ")}"`);
      if (!hasAttr(tag, "sizes")) {
        const fixedWidth = tag.match(/\swidth="(\d+)"/i)?.[1];
        const sizes = inArticle ? ARTICLE_SIZES : fixedWidth && +fixedWidth <= 400 ? `${fixedWidth}px` : "100vw";
        extra.push(`sizes="${sizes}"`);
      }
    }
    if (!hasAttr(tag, "loading")) {
      const eager = inArticle && firstArticleImage;
      extra.push(eager ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"');
    }
    if (inArticle) firstArticleImage = false;
    if (!hasAttr(tag, "decoding")) extra.push('decoding="async"');
    if (!extra.length) return tag;
    return tag.replace(/\s*\/?>$/, ` ${extra.join(" ")}>`);
  });
}

export default function responsiveImages() {
  return {
    name: "geekhoppers-responsive-images",
    hooks: {
      "astro:build:done": ({ dir, logger }) => {
        const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
        const files = htmlFiles(fileURLToPath(dir));
        let changed = 0;
        for (const file of files) {
          const html = readFileSync(file, "utf8");
          const next = enhanceImages(html, manifest);
          if (next !== html) {
            writeFileSync(file, next);
            changed += 1;
          }
        }
        logger.info(`enhanced images in ${changed}/${files.length} pages`);
      },
    },
  };
}
