/**
 * Reven Leather Multi-Market Pricing Engine
 * 
 * Rules:
 * 1. Indonesia Market (revenleather.id / country=ID):
 *    - Defaults to exact local workshop IDR price (pattern harga utama)
 * 2. International Markets (US, Global, Arabic, Europe):
 *    - Formula: (Local IDR * 2) + 300,000 IDR
 *    - Converted to USD at fixed rate (Rp 18,000 / USD)
 *    - Automatically localized by Shopify Markets into AED, SAR, EUR, etc.
 */

export interface LocalPriceInfo {
  price: number;
  compareAtPrice: number;
  usdPrice: number;
  usdCompareAtPrice: number;
}

export const INDONESIA_LOCAL_PRICES: Record<string, LocalPriceInfo> = {
  "abimana-mini-pouch": {
    price: 360100,
    compareAtPrice: 599000,
    usdPrice: 57,
    usdCompareAtPrice: 80,
  },
  "adam-clutch-bag": {
    price: 510100,
    compareAtPrice: 510100,
    usdPrice: 73,
    usdCompareAtPrice: 102,
  },
  "alden-multibag": {
    price: 560100,
    compareAtPrice: 728000,
    usdPrice: 79,
    usdCompareAtPrice: 111,
  },
  "alw": {
    price: 220100,
    compareAtPrice: 358000,
    usdPrice: 41,
    usdCompareAtPrice: 57,
  },
  "amba-sleeve-l": {
    price: 750100,
    compareAtPrice: 750100,
    usdPrice: 100,
    usdCompareAtPrice: 140,
  },
  "amba-sleeve-m": {
    price: 600100,
    compareAtPrice: 600100,
    usdPrice: 83,
    usdCompareAtPrice: 116,
  },
  "amba-sleeve-s": {
    price: 540100,
    compareAtPrice: 540100,
    usdPrice: 77,
    usdCompareAtPrice: 108,
  },
  "angkara-multibag": {
    price: 820100,
    compareAtPrice: 998000,
    usdPrice: 108,
    usdCompareAtPrice: 151,
  },
  "apw": {
    price: 190100,
    compareAtPrice: 394000,
    usdPrice: 38,
    usdCompareAtPrice: 53,
  },
  "arcen-multi-pocket-totebag": {
    price: 1020100,
    compareAtPrice: 1326000,
    usdPrice: 130,
    usdCompareAtPrice: 182,
  },
  "ardana-multibag": {
    price: 540100,
    compareAtPrice: 540100,
    usdPrice: 77,
    usdCompareAtPrice: 108,
  },
  "arjuna-wallet": {
    price: 250100,
    compareAtPrice: 338000,
    usdPrice: 44,
    usdCompareAtPrice: 62,
  },
  "asgard-tas-laptop": {
    price: 1040100,
    compareAtPrice: 1498000,
    usdPrice: 132,
    usdCompareAtPrice: 185,
  },
  "aslan-wallet": {
    price: 290100,
    compareAtPrice: 496000,
    usdPrice: 49,
    usdCompareAtPrice: 69,
  },
  "asoka-wallet": {
    price: 230100,
    compareAtPrice: 398000,
    usdPrice: 42,
    usdCompareAtPrice: 59,
  },
  "barry-slingbag": {
    price: 510100,
    compareAtPrice: 758000,
    usdPrice: 73,
    usdCompareAtPrice: 102,
  },
  "batara-id-card": {
    price: 190100,
    compareAtPrice: 259000,
    usdPrice: 38,
    usdCompareAtPrice: 53,
  },
  "benjamin-handbag": {
    price: 620100,
    compareAtPrice: 769000,
    usdPrice: 86,
    usdCompareAtPrice: 120,
  },
  "bilfold-wallet": {
    price: 320100,
    compareAtPrice: 398000,
    usdPrice: 52,
    usdCompareAtPrice: 73,
  },
  "bima-slingbag": {
    price: 790100,
    compareAtPrice: 918000,
    usdPrice: 104,
    usdCompareAtPrice: 146,
  },
  "bisma-belt": {
    price: 370100,
    compareAtPrice: 399000,
    usdPrice: 58,
    usdCompareAtPrice: 81,
  },
  "broto-waistbag": {
    price: 610100,
    compareAtPrice: 750000,
    usdPrice: 84,
    usdCompareAtPrice: 118,
  },
  "darius-clucth-bag": {
    price: 420100,
    compareAtPrice: 650000,
    usdPrice: 63,
    usdCompareAtPrice: 88,
  },
  "dewa-exclusive-handbag": {
    price: 740100,
    compareAtPrice: 1019000,
    usdPrice: 99,
    usdCompareAtPrice: 139,
  },
  "frontier-bag": {
    price: 780100,
    compareAtPrice: 1250000,
    usdPrice: 103,
    usdCompareAtPrice: 144,
  },
  "futura-bag": {
    price: 560100,
    compareAtPrice: 718000,
    usdPrice: 79,
    usdCompareAtPrice: 111,
  },
  "gatot-kaca-belt": {
    price: 340100,
    compareAtPrice: 299000,
    usdPrice: 54,
    usdCompareAtPrice: 76,
  },
  "gavin": {
    price: 240100,
    compareAtPrice: 358000,
    usdPrice: 43,
    usdCompareAtPrice: 60,
  },
  "gerald-wallet": {
    price: 300100,
    compareAtPrice: 498000,
    usdPrice: 50,
    usdCompareAtPrice: 70,
  },
  "gio-handbag": {
    price: 460100,
    compareAtPrice: 460100,
    usdPrice: 68,
    usdCompareAtPrice: 95,
  },
  "glory": {
    price: 270100,
    compareAtPrice: 394000,
    usdPrice: 47,
    usdCompareAtPrice: 66,
  },
  "grafir-nama": {
    price: 15000,
    compareAtPrice: 15000,
    usdPrice: 18,
    usdCompareAtPrice: 25,
  },
  "greyson-handbag-clutch": {
    price: 560100,
    compareAtPrice: 728000,
    usdPrice: 79,
    usdCompareAtPrice: 111,
  },
  "harier-backpack": {
    price: 2370100,
    compareAtPrice: 2370100,
    usdPrice: 280,
    usdCompareAtPrice: 392,
  },
  "helsinki-tas-laptop": {
    price: 1270000,
    compareAtPrice: 1990000,
    usdPrice: 158,
    usdCompareAtPrice: 221,
  },
  "idcard": {
    price: 180100,
    compareAtPrice: 278000,
    usdPrice: 37,
    usdCompareAtPrice: 52,
  },
  "ironhide-pouch": {
    price: 450100,
    compareAtPrice: 589000,
    usdPrice: 67,
    usdCompareAtPrice: 94,
  },
  "jason-man-wallet": {
    price: 280100,
    compareAtPrice: 298000,
    usdPrice: 48,
    usdCompareAtPrice: 67,
  },
  "jayatra-handbag": {
    price: 530000,
    compareAtPrice: 989000,
    usdPrice: 76,
    usdCompareAtPrice: 106,
  },
  "khalid-clucth": {
    price: 570100,
    compareAtPrice: 829000,
    usdPrice: 80,
    usdCompareAtPrice: 112,
  },
  "khalid-pouch": {
    price: 530100,
    compareAtPrice: 829000,
    usdPrice: 76,
    usdCompareAtPrice: 106,
  },
  "khs": {
    price: 520100,
    compareAtPrice: 594000,
    usdPrice: 74,
    usdCompareAtPrice: 104,
  },
  "leather-balm": {
    price: 140100,
    compareAtPrice: 125000,
    usdPrice: 32,
    usdCompareAtPrice: 45,
  },
  "lisbon-handbag": {
    price: 530100,
    compareAtPrice: 659000,
    usdPrice: 76,
    usdCompareAtPrice: 106,
  },
  "magnus-multibag": {
    price: 720100,
    compareAtPrice: 695000,
    usdPrice: 97,
    usdCompareAtPrice: 136,
  },
  "mahameru-waistbag": {
    price: 430100,
    compareAtPrice: 698000,
    usdPrice: 64,
    usdCompareAtPrice: 90,
  },
  "mahawira-minipouch": {
    price: 410100,
    compareAtPrice: 539000,
    usdPrice: 62,
    usdCompareAtPrice: 87,
  },
  "mahesa-multibag": {
    price: 610100,
    compareAtPrice: 988000,
    usdPrice: 84,
    usdCompareAtPrice: 118,
  },
  "marque-slingbag": {
    price: 890100,
    compareAtPrice: 1099000,
    usdPrice: 116,
    usdCompareAtPrice: 162,
  },
  "mattew-handbag": {
    price: 510100,
    compareAtPrice: 889000,
    usdPrice: 73,
    usdCompareAtPrice: 102,
  },
  "maximus-belt": {
    price: 370100,
    compareAtPrice: 450000,
    usdPrice: 58,
    usdCompareAtPrice: 81,
  },
  "mirage-bag": {
    price: 580100,
    compareAtPrice: 794000,
    usdPrice: 81,
    usdCompareAtPrice: 113,
  },
  "nakula-pouch-bag": {
    price: 600100,
    compareAtPrice: 718000,
    usdPrice: 83,
    usdCompareAtPrice: 116,
  },
  "narendra-handbag": {
    price: 510100,
    compareAtPrice: 759000,
    usdPrice: 73,
    usdCompareAtPrice: 102,
  },
  "nayaka-pouch": {
    price: 500100,
    compareAtPrice: 699000,
    usdPrice: 72,
    usdCompareAtPrice: 101,
  },
  "osiris-backpack": {
    price: 1380000,
    compareAtPrice: 1699000,
    usdPrice: 170,
    usdCompareAtPrice: 238,
  },
  "oslo-multibag": {
    price: 570100,
    compareAtPrice: 829000,
    usdPrice: 80,
    usdCompareAtPrice: 112,
  },
  "outlander-backpack": {
    price: 1350100,
    compareAtPrice: 1998000,
    usdPrice: 167,
    usdCompareAtPrice: 234,
  },
  "padel-bag": {
    price: 800100,
    compareAtPrice: 859000,
    usdPrice: 106,
    usdCompareAtPrice: 148,
  },
  "pentador": {
    price: 200100,
    compareAtPrice: 394000,
    usdPrice: 39,
    usdCompareAtPrice: 55,
  },
  "prabu-wallet": {
    price: 290100,
    compareAtPrice: 398000,
    usdPrice: 49,
    usdCompareAtPrice: 69,
  },
  "rama-mini-pouch": {
    price: 420100,
    compareAtPrice: 539000,
    usdPrice: 63,
    usdCompareAtPrice: 88,
  },
  "ranger": {
    price: 190100,
    compareAtPrice: 318000,
    usdPrice: 38,
    usdCompareAtPrice: 53,
  },
  "reven-ammar-bag": {
    price: 850100,
    compareAtPrice: 918000,
    usdPrice: 111,
    usdCompareAtPrice: 155,
  },
  "reven-benicio-handbag": {
    price: 460100,
    compareAtPrice: 579000,
    usdPrice: 68,
    usdCompareAtPrice: 95,
  },
  "reven-bonature": {
    price: 750100,
    compareAtPrice: 918000,
    usdPrice: 100,
    usdCompareAtPrice: 140,
  },
  "reven-breaker-singbag": {
    price: 500100,
    compareAtPrice: 500100,
    usdPrice: 72,
    usdCompareAtPrice: 101,
  },
  "reven-diamante-handbag-2807": {
    price: 470100,
    compareAtPrice: 594000,
    usdPrice: 69,
    usdCompareAtPrice: 97,
  },
  "reven-hazar-waistbag": {
    price: 500100,
    compareAtPrice: 658000,
    usdPrice: 72,
    usdCompareAtPrice: 101,
  },
  "rogue": {
    price: 180100,
    compareAtPrice: 318000,
    usdPrice: 37,
    usdCompareAtPrice: 52,
  },
  "rover-slingbag": {
    price: 610100,
    compareAtPrice: 718000,
    usdPrice: 84,
    usdCompareAtPrice: 118,
  },
  "sadewa-multibag": {
    price: 690100,
    compareAtPrice: 977000,
    usdPrice: 93,
    usdCompareAtPrice: 130,
  },
  "saka-card-holder": {
    price: 170100,
    compareAtPrice: 249000,
    usdPrice: 36,
    usdCompareAtPrice: 50,
  },
  "sayekti-belt": {
    price: 320100,
    compareAtPrice: 249000,
    usdPrice: 52,
    usdCompareAtPrice: 73,
  },
  "steiner": {
    price: 600100,
    compareAtPrice: 758000,
    usdPrice: 83,
    usdCompareAtPrice: 116,
  },
  "torino-belt": {
    price: 340100,
    compareAtPrice: 445000,
    usdPrice: 54,
    usdCompareAtPrice: 76,
  },
  "vintage": {
    price: 340100,
    compareAtPrice: 398000,
    usdPrice: 54,
    usdCompareAtPrice: 76,
  },
  "xavier-wallet": {
    price: 170100,
    compareAtPrice: 318000,
    usdPrice: 36,
    usdCompareAtPrice: 50,
  },
  "yudistira-slingbag": {
    price: 860100,
    compareAtPrice: 900000,
    usdPrice: 112,
    usdCompareAtPrice: 157,
  },
  "yunus-slingbag": {
    price: 620100,
    compareAtPrice: 850000,
    usdPrice: 86,
    usdCompareAtPrice: 120,
  },
};

export function getLocalPrice(handle: string): LocalPriceInfo | null {
  return INDONESIA_LOCAL_PRICES[handle] || null;
}

/**
 * Localizes a single product object for Indonesia (ID) market
 */
export function localizeProduct<T extends Record<string, any>>(
  product: T | null | undefined,
  country?: string,
): T {
  if (!product || country !== "ID") return product as T;

  const handle = product.handle;
  const local = handle ? INDONESIA_LOCAL_PRICES[handle] : null;
  if (!local) return product;

  const updated: any = {...product};

  // 1. Update priceRange
  if (updated.priceRange) {
    updated.priceRange = {
      ...updated.priceRange,
      minVariantPrice: {
        amount: local.price.toString(),
        currencyCode: "IDR",
      },
      maxVariantPrice: {
        amount: local.price.toString(),
        currencyCode: "IDR",
      },
    };
  }

  // 2. Update variants
  if (updated.variants?.nodes && Array.isArray(updated.variants.nodes)) {
    updated.variants = {
      ...updated.variants,
      nodes: updated.variants.nodes.map((v: any) => ({
        ...v,
        price: {
          amount: local.price.toString(),
          currencyCode: "IDR",
        },
        compareAtPrice: local.compareAtPrice
          ? {
              amount: local.compareAtPrice.toString(),
              currencyCode: "IDR",
            }
          : v.compareAtPrice,
      })),
    };
  }

  return updated as T;
}

/**
 * Localizes an array of product cards or items for Indonesia (ID) market
 */
export function localizeProducts<T extends Record<string, any>>(
  products: T[] | null | undefined,
  country?: string,
): T[] {
  if (!products || !Array.isArray(products)) return [];
  if (country !== "ID") return products;
  return products.map((p) => localizeProduct(p, country));
}
