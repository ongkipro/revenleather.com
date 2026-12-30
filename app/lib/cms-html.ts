/**
 * Normalizes CMS-authored HTML without mutating live Shopify Admin records:
 * 1. Marks #C29B4A gold text with `cms-gold-text` so ancestor-aware CSS upgrades it to
 *    #8F4820 on light surfaces while keeping #C29B4A inside dark editorial sections.
 * 2. Enforces 12px minimum text floor, Inter sans UI labels, and clean transitions.
 * 3. Deduplicates multiple contact links (wa.me, whatsapp:, tel:, mailto:, m.me, t.me)
 *    so each page carries at most one standalone contact CTA (preserving inner markup).
 *    `keepContactLinks` turns this off for the contact page, where every link has its own job.
 * 4. Runs in-app links through `localize`, so Arabic pages keep visitors inside /ar.
 * 5. Keeps phone numbers on one line and left to right, and links the first one to WhatsApp
 *    when the page has no contact link of its own.
 */
export function normalizeCmsHtml(
  rawHtml: string,
  localize: (path: string) => string = (path) => path,
  {keepContactLinks = false}: {keepContactLinks?: boolean} = {},
): string {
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

  if (allContactMatches.length > 1 && !keepContactLinks) {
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
  } else if (allContactMatches.length) {
    html = html.replace(contactAnchorRegex, (fullMatch, attrs: string, inner: string) => {
      if (/target=["']_blank["']/i.test(attrs) && !/\brel=/i.test(attrs)) {
        return `<a${attrs} rel="noopener noreferrer">${inner}</a>`;
      }
      return fullMatch;
    });
  }

  let linked = allContactMatches.length > 0;
  return html.replace(/\+62 \d{3}-\d{3,5}-\d{3,5}/g, (phone) => {
    const text = `<span dir="ltr" class="whitespace-nowrap">${phone}</span>`;
    if (linked) return text;
    linked = true;
    return `<a href="https://wa.me/${phone.replace(/\D/g, '')}">${text}</a>`;
  });
}

export interface CmsIntro {
  kicker: string;
  heading: string;
  lead: string;
}

/** Lifts the opening kicker, heading and lead out of a CMS page, so the page header shows them once. */
export function splitCmsIntro(html: string): {intro: CmsIntro | null; html: string} {
  const match = html.match(
    /<div class="text-center max-w-2xl[^"]*">\s*<span[^>]*>([\s\S]*?)<\/span>\s*<h2[^>]*>([\s\S]*?)<\/h2>\s*<p[^>]*>([\s\S]*?)<\/p>\s*<\/div>/,
  );
  if (!match) return {intro: null, html};
  return {
    intro: {kicker: match[1].trim(), heading: match[2].trim(), lead: match[3].trim()},
    html: html.replace(match[0], ''),
  };
}

export interface LegalHeading {
  id: string;
  label: string;
}

/** "SECTION 1 - ACCESS AND ACCOUNT" reads as "Section 1 - Access and account". */
function calmHeading(text: string): string {
  if (text !== text.toUpperCase() || text === text.toLowerCase()) return text;
  return text
    .toLowerCase()
    .replace(/(^|- )(\p{L})/gu, (_m, before: string, letter: string) => before + letter.toUpperCase())
    .replace(/shopify/g, 'Shopify');
}

/**
 * Gives legal text real headings and paragraphs. Shopify's editor stores section titles as
 * bold text and paragraphs as line breaks. Wording stays as written; only capitals are calmed.
 */
export function structureLegalHtml(rawHtml: string): {html: string; headings: LegalHeading[]} {
  const headings: LegalHeading[] = [];
  let html = rawHtml
    .replace(/<br\s*\/?>\s*<br\s*\/?>/gi, '</p><p>')
    .replace(/<p>\s*<strong>([^<]*)<\/strong>\s*(?:<br\s*\/?>|<\/p>\s*<p>)/gi, '<h2>$1</h2><p>');

  // A break between two long lines is a paragraph; short lines (an address) stay together.
  html = html.replace(/<p>([\s\S]*?)<\/p>/gi, (_m, inner: string) => {
    const lines = inner.split(/<br\s*\/?>/i);
    const long = (line: string) => line.replace(/<[^>]*>/g, '').trim().length > 70;
    return `<p>${lines.reduce((text, line, i) => text + (long(lines[i - 1]) || long(line) ? '</p><p>' : '<br>') + line)}</p>`;
  });

  html = html.replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, (_m, inner: string) => {
    const label = calmHeading(inner.replace(/<[^>]*>/g, '').trim());
    const id = `section-${headings.length + 1}`;
    headings.push({id, label});
    return `<h2 id="${id}">${label}</h2>`;
  });

  return {html, headings};
}
