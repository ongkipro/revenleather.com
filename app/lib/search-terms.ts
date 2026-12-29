/**
 * Product titles and tags are English in Shopify, so Indonesian shoppers searching
 * "dompet" or "tas ransel" get nothing. Expand common Indonesian terms to the catalog's
 * English vocabulary (OR-ed with the original term).
 */
const ID_TO_EN: Array<[RegExp, string]> = [
  [/\bdompet\b/i, 'wallet'],
  [/\b(tas )?ransel\b/i, 'backpack'],
  [/\btas selempang\b|\bselempang\b/i, 'sling'],
  // Before "pinggang", so a belt search is not translated to "waist".
  [/\bikat pinggang\b|\bsabuk\b/i, 'belt'],
  [/\btas pinggang\b|\bpinggang\b/i, 'waist'],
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

/**
 * Replaces known Indonesian terms with the catalog's English ones ("tas ransel" ->
 * "backpack") for the relevance-ranked `search` query. OR-ing both terms there matches
 * the whole catalog.
 */
export function translateSearchQuery(q: string): string {
  return ID_TO_EN.reduce((text, [re, en]) => text.replace(new RegExp(re.source, 'gi'), en), q);
}
