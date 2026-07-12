const ALLOWED_INLINE_TAGS = new Set(["em", "strong", "br", "span"]);

/**
 * Trusted-content boundary for editorial markup authored in src/data/site.ts
 * or hardcoded page props. Do not pass user input or CMS content here without
 * a stronger sanitization policy.
 *
 * Allowed tags are re-emitted as bare elements only (attributes stripped) so
 * event handlers or styles cannot ride along on author markup.
 */
export function trustedHtml(input: string): string {
  const placeholders: string[] = [];

  const withPlaceholders = input.replace(/<\/?([a-z]+)(?:\s[^>]*)?\/?>/gi, (match, tag: string) => {
    const normalized = tag.toLowerCase();
    if (!ALLOWED_INLINE_TAGS.has(normalized)) {
      return match.replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }

    const isClosing = /^<\//.test(match);
    // Never re-inject original attributes (onclick, style, etc.).
    const safeTag = isClosing
      ? `</${normalized}>`
      : normalized === "br"
        ? "<br>"
        : `<${normalized}>`;

    const key = `__TRUSTED_TAG_${placeholders.length}__`;
    placeholders.push(safeTag);
    return key;
  });

  const escaped = withPlaceholders
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

  return placeholders.reduce(
    (html, tag, index) => html.replace(`__TRUSTED_TAG_${index}__`, tag),
    escaped,
  );
}

/** Escape text for safe insertion into HTML text nodes / attributes. */
export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}