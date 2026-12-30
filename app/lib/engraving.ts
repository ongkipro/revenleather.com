/**
 * Name engraving is free on products tagged `engraving-included` (their price covers it) and a paid
 * add-on elsewhere: the Shopify product below, priced per market (PRICING.md).
 * In the cart the add-on's line is nested under the piece it belongs to (`parentRelationship`), so Shopify
 * removes it together with that piece. The metafield `reven.free_engraving` predates the fee and
 * only marks the 33 models with an approved engraving position.
 */
export const ENGRAVING_HANDLE = 'grafir-nama';

/** Longest name, as on page.revenleather.com. The texts that state it are in translations.ts and landing-pages.ts. */
export const ENGRAVING_MAX = 24;

/** Letters, numbers and spaces, in capitals. */
export const cleanEngraving = (name: string) =>
  name.toUpperCase().replace(/[^A-Z0-9 ]/g, '').slice(0, ENGRAVING_MAX);

/** What this product offers. Free engraving adds no cart line, only the name on the piece. */
export function engravingOffer(product?: {tags: string[]; freeEngraving?: {value: string} | null} | null) {
  if (product?.freeEngraving?.value !== 'true') return null;
  return product.tags.includes('engraving-included') ? 'free' : 'paid';
}

/**
 * The add-on is sold with a piece only. Product lists leave it out with `tag_not:addon` (the tag is
 * set in Shopify); search has no such filter and uses this check.
 */
export const isCatalogProduct = (product: {handle?: string | null}) => product.handle !== ENGRAVING_HANDLE;

interface EngravingLine {
  id: string;
  quantity: number;
  merchandise: {product?: {handle: string}};
  parentRelationship?: {parent: {id: string}} | null;
}

export const isEngravingLine = (line: EngravingLine) =>
  Boolean(line.parentRelationship) &&
  line.merchandise.product?.handle === ENGRAVING_HANDLE;

export const engravingFor = <L extends EngravingLine>(lines: L[], id: string) =>
  lines.find((line) => isEngravingLine(line) && line.parentRelationship?.parent.id === id);

/** Pieces in the bag; Shopify's `totalQuantity` also counts the engraving. */
export const countPieces = (cart?: {lines?: {nodes?: EngravingLine[]} | null} | null) =>
  (cart?.lines?.nodes ?? []).reduce((sum, line) => sum + (isEngravingLine(line) ? 0 : line.quantity), 0);

/** One engraving per piece: the add-on follows its piece's quantity and is never changed by itself. */
export function withEngravingQuantities(lines: EngravingLine[], updates: Array<{id: string; quantity: number}>) {
  return updates
    .filter(({id}) => !lines.some((line) => line.id === id && isEngravingLine(line)))
    .flatMap((update) => {
      const fee = update.quantity > 0 ? engravingFor(lines, update.id) : undefined;
      return fee ? [update, {id: fee.id, quantity: update.quantity}] : [update];
    });
}
