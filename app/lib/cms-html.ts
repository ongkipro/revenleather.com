/**
 * Normalizes CMS-authored HTML without mutating live Shopify Admin records:
 * 1. Marks #C29B4A gold text with `cms-gold-text` so ancestor-aware CSS upgrades it to
 *    #8F4820 on light surfaces while keeping #C29B4A inside dark editorial sections.
 * 2. Enforces 12px minimum text floor, Inter sans UI labels, and clean transitions.
 * 3. Deduplicates multiple contact links (wa.me, whatsapp:, tel:, mailto:, m.me, t.me)
 *    so each page carries at most one standalone contact CTA (preserving inner markup).
 * 4. Runs in-app links through `localize`, so Arabic pages keep visitors inside /ar.
 */
export function normalizeCmsHtml(rawHtml: string, localize: (path: string) => string = (path) => path): string {
  if (!rawHtml) return '';

  let html = rawHtml.replace(/class=(["'])([^"']*)\1/gi, (_m, quote, cls: string) => {
    const next = cls
      .replace(/\btext-\[(?:8|9|10|11)(?:\.[0-9]+)?px\]/g, 'text-xs')
      .replace(/\bfont-mono\b/g, 'font-sans')
      .replace(/\btracking-tight\b/g, 'tracking-[-0.015em]')
      .replace(/\btransition-all\b/g, 'transition-colors')
      .replace(/\btext-\[#C29B4A\]/gi, 'text-[#C29B4A] cms-gold-text');
    return `class=${quote}${next}${quote}`;
  });

  html = html.replace(
    /(<a\b[^>]*?\shref=)(["'])(\/(?!\/)[^"']*)\2/gi,
    (_m, before: string, quote: string, path: string) => `${before}${quote}${localize(path)}${quote}`,
  );

  const contactAnchorRegex =
    /<a\b([^>]*href=["'](?:https?:\/\/(?:api\.whatsapp\.com|wa\.me)\/|whatsapp:|tel:|mailto:|https?:\/\/(?:www\.)?m\.me\/|https?:\/\/t\.me\/)[^"']*["'][^>]*)>([\s\S]*?)<\/a>/gi;
  const allContactMatches = Array.from(html.matchAll(contactAnchorRegex));

  if (allContactMatches.length > 1) {
    let seen = 0;
    const lastIndex = allContactMatches.length - 1;
    html = html.replace(contactAnchorRegex, (fullMatch, attrs: string, inner: string) => {
      const current = seen++;
      if (current < lastIndex) {
        const preservedInner = inner.replace(/\s*(?:→|&rarr;|&#8594;)\s*$/gi, '').trim();
        return `<span class="inline-block text-sm font-sans font-medium text-[#1A1614]">${preservedInner}</span>`;
      }
      if (/target=["']_blank["']/i.test(attrs) && !/\brel=/i.test(attrs)) {
        return `<a${attrs} rel="noopener noreferrer">${inner}</a>`;
      }
      return fullMatch;
    });
  } else if (allContactMatches.length === 1) {
    html = html.replace(contactAnchorRegex, (fullMatch, attrs: string, inner: string) => {
      if (/target=["']_blank["']/i.test(attrs) && !/\brel=/i.test(attrs)) {
        return `<a${attrs} rel="noopener noreferrer">${inner}</a>`;
      }
      return fullMatch;
    });
  }

  return html;
}
