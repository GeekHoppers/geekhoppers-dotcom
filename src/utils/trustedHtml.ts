const ALLOWED_INLINE_TAGS = new Set(["em", "strong", "br", "span"]);

/**
 * Renders trusted editorial markup (e.g. <em>) from controlled content sources.
 * All other tags are escaped before output.
 */
export function trustedHtml(input: string): string {
  const placeholders: string[] = [];

  const withPlaceholders = input.replace(/<\/?([a-z]+)(?:\s[^>]*)?>/gi, (match, tag: string) => {
    const normalized = tag.toLowerCase();
    if (!ALLOWED_INLINE_TAGS.has(normalized)) return match.replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const key = `__TRUSTED_TAG_${placeholders.length}__`;
    placeholders.push(match);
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