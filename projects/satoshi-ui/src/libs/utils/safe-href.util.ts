const ALLOWED_URL_SCHEME_PATTERN = /^(?:https?|mailto|tel):/i;
const SCHEME_PATTERN = /^[a-z][a-z\d+.-]*:/i;
const CONTROL_OR_WHITESPACE_PATTERN = /[\u0000-\u0020\u007f]/g;

/**
 * @description Sanitizes a URL before it is rendered as an HTML href.
 * @param href URL supplied by the consumer.
 * @returns Safe URL or an inert fragment for unsafe schemes.
 * @author Steveen Cues
 * @version 1.0.0
 */
export function sanitizeHref(href: string): string {
  const normalizedHref = href.replace(CONTROL_OR_WHITESPACE_PATTERN, "");
  const scheme = normalizedHref.match(SCHEME_PATTERN)?.[0];

  if (scheme !== undefined && !ALLOWED_URL_SCHEME_PATTERN.test(scheme)) {
    return "#";
  }

  return href;
}
