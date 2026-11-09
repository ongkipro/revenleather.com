/**
 * Product titles and tags are English in Shopify, so Indonesian shoppers searching
 * "dompet" or "tas ransel" get nothing. Expand common Indonesian terms to the catalog's
 * English vocabulary (OR-ed with the original term).
 */
const ID_TO_EN: Array<[RegExp, string]> = [
  [/\bdompet\b/i, 'wallet'],
  [/\b(tas )?ransel\b/i, 'backpack'],
  [/\btas selempang\b|\bselempang\b/i, 'sling'],
  [/\btas pinggang\b|\bpinggang\b/i, 'waist'],
  [/\bikat pinggang\b|\bsabuk\b/i, 'belt'],
  [/\btas laptop\b/i, 'laptop'],
  [/\btas tangan\b|\bkotak\b/i, 'clutch'],
  [/\bkartu\b/i, 'card'],
  [/\bgantungan( kunci)?\b/i, 'key'],
  [/\bkulit\b/i, 'leather'],
  [/\bgrafir\b/i, 'engraving'],
  [/\bperawatan\b|\bbalsem\b/i, 'balm'],
  [/\btas\b/i, 'bag'],
];

export function expandSearchQuery(q: string): string {
  const extra = ID_TO_EN.filter(([re]) => re.test(q)).map(([, en]) => en);
  if (!extra.length) return q;
  return [q, ...new Set(extra)].map((t) => `(${t})`).join(' OR ');
}
