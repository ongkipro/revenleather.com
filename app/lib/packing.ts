/**
 * Fulfilment notes carried on cart lines (underscore keys: hidden at checkout, shown on
 * the Shopify order so the packing team knows which bonus to include).
 */
const GIFT_PACKING_NOTE: Record<string, string> = {
  leather_gift: 'Bonus kulit sapi asli (dompet STNK / card holder / pouch)',
  stnk_wallet: 'Bonus dompet STNK',
  card_holder: 'Bonus card holder',
  keychain: 'Bonus gantungan kunci',
};

export function giftPackingNote(value?: string | null): string | undefined {
  return value ? GIFT_PACKING_NOTE[value] : undefined;
}

export const GIFT_LOOKUP_QUERY = `#graphql
  query GiftLookup($ids: [ID!]!) {
    nodes(ids: $ids) {
      ... on ProductVariant {
        id
        product {
          freeGift: metafield(namespace: "reven", key: "free_gift") {
            value
          }
        }
      }
    }
  }
` as const;
