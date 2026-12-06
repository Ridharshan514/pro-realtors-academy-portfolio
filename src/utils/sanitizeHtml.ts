import DOMPurify from "dompurify";

const ALLOWED_TAGS = [
  "p",
  "br",
  "strong",
  "em",
  "b",
  "i",
  "u",
  "h2",
  "h3",
  "h4",
  "ul",
  "ol",
  "li",
  "a",
  "blockquote",
  "span",
  "hr",
];

const ALLOWED_ATTR = ["href", "target", "rel", "class"];

// Restrict link hrefs to safe schemes or relative paths.
const SAFE_URI_REGEXP = /^(?:(?:https?|mailto|tel):|\/(?!\/)|#)/i;

/**
 * Defensive non-DOM fallback sanitizer for Node/SSR environments where
 * `window` is not present. In browser runtime, DOMPurify is always used.
 */
export function stripDangerousHtmlFallback(html: string): string {
  return html
    .replace(/<(script|style|iframe|object|embed|form)\b[^>]*>[\s\S]*?<\/\1>/gi, "")
    .replace(/<(script|style|iframe|object|embed|form)\b[^>]*\/?>/gi, "")
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(
      /\s(href|src)\s*=\s*(["'])\s*(?:javascript|data|vbscript):[\s\S]*?\2/gi,
      ""
    );
}

/**
 * Sanitizes editorial HTML before rendering via `dangerouslySetInnerHTML`.
 * Protects against XSS if dynamic/CMS blog content is ever introduced.
 */
export function sanitizeBlogHtml(html: string): string {
  if (!html) return "";

  if (typeof window !== "undefined" && typeof DOMPurify?.sanitize === "function") {
    return DOMPurify.sanitize(html, {
      ALLOWED_TAGS,
      ALLOWED_ATTR,
      ALLOW_DATA_ATTR: false,
      ALLOWED_URI_REGEXP: SAFE_URI_REGEXP,
    });
  }

  return stripDangerousHtmlFallback(html);
}
