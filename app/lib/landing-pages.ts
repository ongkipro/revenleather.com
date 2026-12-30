import {PHONE_DISPLAY} from '~/lib/domain';

/** Types and shared wording of the ad landing pages; the content is in `landing-content.server.ts`. */
export type LandingIconName =
  | 'hide'
  | 'cards'
  | 'phone'
  | 'coins'
  | 'size'
  | 'warranty'
  | 'stitch'
  | 'wallet'
  | 'box'
  | 'certificate'
  | 'gift'
  | 'bag'
  | 'shipping'
  | 'returns'
  | 'strap'
  | 'compartments'
  | 'tote'
  | 'engraving';

interface LandingText {
  /** Three short lines; the last one is set in italics. */
  headline: [string, string, string];
  lead: string;
  points: [string, string, string];
  story: {title: string; text: string};
  features: {title: string; items: {icon: LandingIconName; title: string; text: string}[]};
  /** What comes in the parcel; the gift is added from the live product. */
  box: {icon: LandingIconName; title: string}[];
  /** Questions about this product; the shared ones follow (`getLandingHelp`). */
  faq: LandingQuestion[];
  /** A moment, what the product does there, and a promise the shop really makes. */
  waysTitle: string;
  waysText: {moment: string; title: string; text: string; promise: string; icon: LandingIconName}[];
  /** The last words of the closing line are set in italics. */
  closing: [string, string];
  heroAlt: string;
  /** One caption per detail photo, one alt text per lifestyle photo, in the same order. */
  captions: string[];
  lifestyleAlts: string[];
}

export interface LandingQuestion {
  q: string;
  a: string;
}

export interface LandingReview {
  name: string;
  /** Whole stars, 1 to 5, as the customer gave them. */
  rating: 1 | 2 | 3 | 4 | 5;
  /** Where and when, such as "Shopee, November 2026". */
  source: string;
  /** Numeric variant ID, for the colour. */
  variantId?: string;
  /** The customer's own words, and a faithful translation. */
  text: {EN: string; ID: string};
  /** The customer's own photo, used with permission. */
  photo?: string;
}

export interface LandingEntry {
  hero: string;
  /** Position in Shopify of the photo that shows the same scene as `hero`; left out of the gallery. */
  heroIndex?: number;
  details: string[];
  lifestyle: string[];
  /** Three brand scenes, one per `waysText`. Never presented as customer photos. */
  ways: string[];
  /**
   * Leather texture per variant (numeric ID), so a colour looks like hide and not like paint.
   * Generated from crops of the real product photos; the Cattivo ones from alden-multibag, same finish.
   */
  leathers: Record<string, string>;
  /** The real sale period. The Shopify price must go back up at `end`; without a sale leave it out. */
  sale?: {start: string; end: string};
  /** Genuine reviews only, never written or illustrated by us. Without them the section is not shown. */
  reviews?: LandingReview[];
  text: {EN: LandingText; ID: LandingText};
}

export type LandingPage = Omit<LandingEntry, 'text'> & LandingText;

/** Wording every landing page shares. */
export const LANDING_LABELS = {
  EN: {
    buy: 'Buy Now',
    save: 'Save {n}%',
    details: 'Up close',
    discount: 'You save',
    bonus: 'Bonus',
    sale: 'Flash sale',
    price: 'Price today',
    features: 'Features & benefits',
    colors: 'Colors',
    colorsTitle: '{n} colors. Pick yours.',
    colorsNote: 'Tap a color to order.',
    offer: 'The offer',
    offerTitle: 'A refined choice at a special price.',
    offerTitlePlain: 'Everything it comes with.',
    freeShipping: 'Free shipping',
    engraving: 'Name engraving included',
    engravingHint: 'Enter the name when you order',
    engravingItem: 'Name engraving, up to 15 characters. Takes 3–5 working days before shipping',
    offerTitleEngraving: 'Your name in real leather, one price.',
    engravingIncluded: 'Included',
    nameMissing: 'Enter the name to engrave.',
    engravingNote: 'Letters, numbers and spaces. Takes 3–5 working days before your order ships. An engraved piece can only be returned if it is defective.',
    soldOut: 'Sold out',
    included: 'Included in the price',
    product: 'Product details',
    productTitle: 'Everything to know before you order.',
    giftNote: 'card holder, pouch or document wallet',
    service: 'Shipping & returns',
    ways: 'Everyday use',
    reviews: 'Customer reviews',
    reviewsTitle: 'From people who carry it.',
    stars: '{n} out of 5 stars',
    faq: 'Questions',
    faqTitle: 'Good to know.',
    payment: 'Pay securely by card, Apple Pay, Google Pay or Shop Pay.',
  },
  ID: {
    buy: 'Beli Sekarang',
    save: 'Hemat {n}%',
    details: 'Detail yang bicara',
    discount: 'Potongan harga',
    bonus: 'Bonus',
    sale: 'Flash sale',
    price: 'Harga hari ini',
    features: 'Fitur & keunggulan',
    colors: 'Pilihan warna',
    colorsTitle: '{n} warna, pilih yang paling Anda.',
    colorsNote: 'Ketuk warna untuk memesan.',
    offer: 'Penawaran',
    offerTitle: 'Pilihan berkelas, harga spesial.',
    offerTitlePlain: 'Semua yang Anda dapatkan.',
    freeShipping: 'Gratis ongkir',
    engraving: 'Sudah termasuk grafir nama',
    engravingHint: 'Tulis nama Anda saat memesan',
    engravingItem: 'Grafir nama, maksimal 15 karakter. Butuh 3–5 hari kerja sebelum dikirim',
    offerTitleEngraving: 'Nama Anda di kulit asli, satu harga.',
    engravingIncluded: 'Sudah termasuk',
    nameMissing: 'Isi nama yang akan digrafir.',
    engravingNote: 'Huruf, angka, dan spasi. Butuh 3–5 hari kerja sebelum pesanan dikirim. Produk yang sudah digrafir hanya bisa dikembalikan bila cacat.',
    soldOut: 'Habis',
    included: 'Sudah termasuk',
    product: 'Detail produk',
    productTitle: 'Yang perlu Anda tahu sebelum memesan.',
    giftNote: 'dompet STNK, card holder, atau pouch',
    service: 'Pengiriman & pengembalian',
    ways: 'Pemakaian harian',
    reviews: 'Ulasan pembeli',
    reviewsTitle: 'Kata mereka yang memakainya.',
    stars: '{n} dari 5 bintang',
    faq: 'Pertanyaan',
    faqTitle: 'Yang sering ditanyakan.',
    payment: 'Bayar aman dengan QRIS, Virtual Account, Visa, atau Mastercard.',
  },
} as const;

/**
 * Shipping, returns and payment, the same for every product. Facts from /pages/faq, /pages/shipping
 * and the refund policy: change them together. Only US prices include import duties.
 * `engraving`: the page price includes a name, so every order is engraved; `freeShipping` when one piece is already above the free shipping amount.
 */
export function getLandingHelp(
  language: 'EN' | 'ID',
  country: string,
  {freeShipping, engraving}: {freeShipping: boolean; engraving: boolean},
): {service: {icon: LandingIconName; title: string; text: string}[]; faq: LandingQuestion[]} {
  if (language === 'ID') {
    return {
      service: [
        freeShipping
          ? {icon: 'shipping', title: 'Gratis ongkir', text: 'Ke seluruh Indonesia, dengan nomor resi.'}
          : {icon: 'shipping', title: 'Ongkir Rp 20.000', text: 'Ke seluruh Indonesia, gratis mulai belanja Rp 1.300.000. Ada nomor resi.'},
        engraving
          ? {icon: 'returns', title: 'Cacat? Bisa dikembalikan', text: 'Dalam 30 hari sejak pesanan diterima. Produk yang sudah digrafir tidak bisa dikembalikan karena alasan lain.'}
          : {icon: 'returns', title: 'Bisa dikembalikan 30 hari', text: 'Sejak pesanan diterima, selama belum dipakai dan lengkap.'},
      ],
      faq: [
        {q: 'Berapa ongkirnya?', a: `${freeShipping ? 'Gratis ke seluruh Indonesia, karena belanjanya di atas Rp 1.300.000.' : 'Rp 20.000 ke seluruh Indonesia, gratis mulai belanja Rp 1.300.000.'} Pesanan dikirim dari Indonesia atau Malaysia. Lama pengiriman tergantung tujuan dan kurir.`},
        ...(engraving ? [{q: 'Apakah harganya sudah termasuk grafir nama?', a: 'Sudah. Tulis nama maksimal 15 huruf atau angka setelah mengetuk Beli Sekarang. Grafir butuh 3–5 hari kerja sebelum pesanan dikirim. Tidak perlu grafir? Produk ini juga dijual tanpa grafir di halaman produk toko kami.'}] : []),
        {q: 'Bisakah dikembalikan?', a: `${engraving ? 'Karena digrafir khusus untuk Anda, produk ini hanya bisa dikembalikan bila cacat, dalam 30 hari setelah pesanan diterima.' : 'Bisa, dalam 30 hari setelah pesanan diterima, selama belum dipakai dan lengkap dengan box, sertifikat, kartu garansi, dan bonusnya.'} Hubungi kami dulu lewat WhatsApp. Bila kesalahan dari kami, biaya kirim balik kami tanggung.`},
        {q: 'Bagaimana cara membayar?', a: 'Lewat checkout Shopify yang aman: QRIS, Virtual Account, Visa, atau Mastercard. Kami tidak melayani bayar di tempat (COD).'},
        {q: 'Bagaimana klaim garansi?', a: `Garansi pemakaian berlaku 1 tahun. Kirim nomor pesanan dan foto bagian yang bermasalah ke WhatsApp ${PHONE_DISPLAY}.`},
      ],
    };
  }
  const us = country === 'US';
  const from = us ? '$85' : 'US$85';
  const rate = us ? '$1.99' : 'US$1.99';
  const cost = freeShipping ? `Shipping is free, because the order is over ${from}.` : `${us ? 'Shipping' : 'International shipping'} is ${rate}, or free from ${from}.`;
  return {
    service: [
      {
        icon: 'shipping',
        title: freeShipping ? 'Free shipping' : `${rate} shipping`,
        text: freeShipping ? 'Tracked to your door.' : `Tracked, and free from ${from}.${us ? '' : ' Shown in your currency at checkout where available.'}`,
      },
      ...(us ? [{icon: 'box' as const, title: 'Import duties included', text: 'Nothing more to pay on delivery.'}] : []),
      engraving
        ? {icon: 'returns', title: 'Returns for defects', text: 'Within 30 days of receiving it. An engraved piece cannot be returned for other reasons.'}
        : {icon: 'returns', title: '30-day returns', text: 'From the day you receive it, unused and complete.'},
    ],
    faq: [
      us
        ? {q: 'How much is shipping, and will I pay import duties?', a: `${cost} US prices already include import duties, and orders ship duties-paid with DHL Express from Indonesia or Malaysia, so there is nothing more to pay on delivery. Delivery time depends on the destination.`}
        : {q: 'How much is shipping, and will I pay import duties?', a: `${cost} Orders ship from Indonesia or Malaysia. Import duties or taxes in your country, if any, are paid by you on delivery. Delivery time depends on the destination and courier.`},
      ...(engraving ? [{q: 'Is name engraving included in the price?', a: 'Yes. Enter up to 15 letters or numbers after you tap Buy Now. Engraving takes 3–5 working days before your order ships. No engraving needed? The same product is sold without it on its product page in our store.'}] : []),
      {q: 'Can I return it?', a: `${engraving ? 'It is engraved for you, so it can only be returned if it is defective, within 30 days of receiving it.' : 'Yes, within 30 days of receiving it, as long as it is unused and complete with its box, certificate, warranty card and gift.'} Message us on WhatsApp first. If the mistake is ours, we pay the return shipping.`},
      {q: 'How can I pay?', a: 'At our secure Shopify checkout: card, Apple Pay, Google Pay or Shop Pay. Cash on delivery is not available.'},
      {q: 'How does the warranty work?', a: `The usage warranty runs for 1 year. Send your order number and photos of the affected part on WhatsApp to ${PHONE_DISPLAY}.`},
    ],
  };
}

/** Landing pages bring their own small header and footer. */
export const isLandingPath = (pathname: string) => /^\/lp\/[^/]/.test(pathname);
