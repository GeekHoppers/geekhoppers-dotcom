/**
 * Minimal, safe Markdown renderer for CMS rich-text fields (job description, requirements,
 * nice to have). Everything is HTML-escaped first; generated markup is stashed in tokens so
 * user text can never end up inside an attribute unescaped. Link/image URLs are limited to
 * http(s), mailto, relative paths and anchors.
 */

/** Legacy / fallback values may be string[] (one item per entry); turn those into a bullet list. */
export function toMarkdown(value: string | string[] | null | undefined): string {
  if (!value) return "";
  if (Array.isArray(value)) return value.filter((v) => v.trim()).map((v) => `- ${v}`).join("\n");
  return value;
}

const escapeHtml = (text: string) =>
  text.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]!);

const safeUrl = (url: string) => (/^(https?:\/\/|mailto:|\/(?!\/)|#|\.{1,2}\/)/i.test(url) ? url : "#");

function inline(escaped: string): string {
  const tokens: string[] = [];
  const stash = (html: string) => `\u0000${tokens.push(html) - 1}\u0000`;
  const emphasis = (text: string) =>
    text
      .replace(/\*\*(?=\S)(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/__(?=\S)(.+?)__/g, "<strong>$1</strong>")
      .replace(/\*(?=\S)(.+?)\*/g, "<em>$1</em>")
      .replace(/(^|[^\w])_(?=\S)(.+?)_(?!\w)/g, "$1<em>$2</em>")
      .replace(/~~(?=\S)(.+?)~~/g, "<del>$1</del>");
  let text = escaped
    .replace(/`([^`]+)`/g, (_, code) => stash(`<code>${code}</code>`))
    .replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+&quot;.*?&quot;)?\)/g, (_, label, href) =>
      stash(`<a href="${safeUrl(href)}" rel="noopener noreferrer">${emphasis(label)}</a>`),
    );
  text = emphasis(text);
  for (let i = 0; i < 3 && text.includes("\u0000"); i++) {
    text = text.replace(/\u0000(\d+)\u0000/g, (_, n) => tokens[Number(n)] ?? "");
  }
  return text;
}

export function renderMarkdown(source: string | string[] | null | undefined): string {
  const src = toMarkdown(source).replace(/[\u0000\u0002]/g, "").replace(/\r\n?/g, "\n").split("\n");
  const out: string[] = [];
  let paragraph: string[] = [];
  const flush = () => {
    if (paragraph.length) out.push(`<p>${inline(paragraph.join(" ").replace(/\u0002 /g, "\u0002")).replace(/\u0002/g, "<br>")}</p>`);
    paragraph = [];
  };
  const UL = /^\s*[-*+]\s+/;
  const OL = /^\s*\d+[.)]\s+/;
  let i = 0;
  while (i < src.length) {
    const line = src[i]!;
    const fence = /^\s*(```|~~~)/.exec(line);
    if (fence) {
      flush();
      const code: string[] = [];
      i++;
      while (i < src.length && !src[i]!.trim().startsWith(fence[1]!)) code.push(src[i++]!);
      i++;
      out.push(`<pre><code>${escapeHtml(code.join("\n"))}</code></pre>`);
      continue;
    }
    if (!line.trim()) {
      flush();
      i++;
      continue;
    }
    const heading = /^(#{1,6})\s+(.*?)\s*#*\s*$/.exec(line);
    if (heading) {
      flush();
      const level = heading[1]!.length;
      out.push(`<h${level}>${inline(escapeHtml(heading[2]!))}</h${level}>`);
      i++;
      continue;
    }
    if (/^\s*([-*_])(\s*\1){2,}\s*$/.test(line)) {
      flush();
      out.push("<hr>");
      i++;
      continue;
    }
    if (/^\s*>/.test(line)) {
      flush();
      const quote: string[] = [];
      while (i < src.length && /^\s*>/.test(src[i]!)) quote.push(src[i++]!.replace(/^\s*>\s?/, ""));
      out.push(`<blockquote>${renderMarkdown(quote.join("\n"))}</blockquote>`);
      continue;
    }
    if (UL.test(line) || OL.test(line)) {
      flush();
      const ordered = OL.test(line);
      const marker = ordered ? OL : UL;
      const items: string[] = [];
      while (i < src.length && marker.test(src[i]!)) {
        let item = src[i++]!.replace(marker, "");
        while (i < src.length && /^\s{2,}\S/.test(src[i]!) && !marker.test(src[i]!)) item += ` ${src[i++]!.trim()}`;
        items.push(`<li>${inline(escapeHtml(item))}</li>`);
      }
      const tag = ordered ? "ol" : "ul";
      out.push(`<${tag}>${items.join("")}</${tag}>`);
      continue;
    }
    paragraph.push(escapeHtml(line.trim()) + (/ {2,}$/.test(line) ? "\u0002" : ""));
    i++;
  }
  flush();
  return out.join("\n");
}

/** Markdown to plain text (for structured data / meta descriptions). */
export function markdownToText(source: string | string[] | null | undefined): string {
  return toMarkdown(source)
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/^\s*#{1,6}\s+/gm, "")
    .replace(/^\s*(?:[-*+]|\d+[.)])\s+/gm, "")
    .replace(/^\s*>\s?/gm, "")
    .replace(/[*_`~]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}
