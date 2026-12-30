import hero from '~/assets/lp/bilfold-wallet/hero.webp?url';
import snap from '~/assets/lp/bilfold-wallet/snap.webp?url';
import cards from '~/assets/lp/bilfold-wallet/cards.webp?url';
import space from '~/assets/lp/bilfold-wallet/space.webp?url';
import wayEvening from '~/assets/lp/bilfold-wallet/way-evening.webp?url';
import wayTravel from '~/assets/lp/bilfold-wallet/way-travel.webp?url';
import wayWork from '~/assets/lp/bilfold-wallet/way-work.webp?url';
import stitch from '~/assets/lp/bilfold-wallet/stitch.webp?url';
import restaurant from '~/assets/lp/bilfold-wallet/restaurant.webp?url';
import coffee from '~/assets/lp/bilfold-wallet/coffee.webp?url';
import leatherTan from '~/assets/lp/bilfold-wallet/leather-tan.webp?url';
import leatherBrown from '~/assets/lp/bilfold-wallet/leather-brown.webp?url';
import leatherBlack from '~/assets/lp/bilfold-wallet/leather-black.webp?url';
import leatherCattivoBrown from '~/assets/lp/bilfold-wallet/leather-cattivo-brown.webp?url';
import leatherCattivoBlack from '~/assets/lp/bilfold-wallet/leather-cattivo-black.webp?url';
import {PHONE_DISPLAY} from '~/lib/domain';
import leatherCattivoTan from '~/assets/lp/bilfold-wallet/leather-cattivo-tan.webp?url';

/**
 * Text and photos of the ad landing pages, /lp/<Shopify product handle>: English (US) for
 * revenleather.com, Indonesian for revenleather.id.
 * Price, variants, gift and engraving are never written here: they come from the live product.
 * lazy: kept in code for the pilot; move to a Shopify metaobject before adding more products.
 */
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
  | 'returns';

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

interface LandingEntry {
  hero: string;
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

const LANDING_PAGES: Record<string, LandingEntry> = {
  'bilfold-wallet': {
    hero,
    details: [snap, cards, space, stitch],
    lifestyle: [restaurant, coffee],
    ways: [wayWork, wayTravel, wayEvening],
    leathers: {
      '47810898985014': leatherTan,
      '47810899017782': leatherBrown,
      '47810899050550': leatherCattivoBrown,
      '47810899083318': leatherCattivoBlack,
      '47810899116086': leatherCattivoTan,
      '48604088107062': leatherBlack,
    },
    text: {
      EN: {
        headline: ['One wallet.', 'All your essentials.', 'Full of character.'],
        lead: 'Cards, cash, coins and even your phone, organized in one long wallet made of genuine cowhide.',
        points: ['Genuine cowhide', '1-year warranty', 'Made in Indonesia'],
        story: {
          title: 'Real leather character, details that work.',
          text: 'Matte cowhide, a snap closure and well-organized storage: refined looks for everyday needs.',
        },
        features: {
          title: 'Why the Bilfold earns its place in your day.',
          items: [
            {icon: 'hide', title: '100% genuine cowhide', text: 'Full-grain Crazy Horse leather with a rugged matte texture.'},
            {icon: 'cards', title: '10 card slots', text: 'Bank cards, IDs and everyday cards each have their own place.'},
            {icon: 'phone', title: 'Room for your phone', text: 'The main compartment holds a smartphone, depending on its size.'},
            {icon: 'coins', title: 'Zippered coin pocket', text: 'Coins and small items stay secure.'},
            {icon: 'size', title: '7.5 × 3.9 in', text: 'A long wallet (19 × 10 cm) that keeps your bills flat.'},
          ],
        },
        box: [
          {icon: 'wallet', title: 'Bilfold Wallet'},
          {icon: 'box', title: 'Reven box'},
          {icon: 'bag', title: 'Dust bag'},
          {icon: 'certificate', title: 'Authenticity certificate'},
          {icon: 'warranty', title: '1-year warranty card'},
        ],
        faq: [
          {
            q: 'Is the Bilfold Wallet real leather?',
            a: 'Yes. It is made of full-grain cowhide with a matte Crazy Horse finish and comes with a certificate of authenticity.',
          },
          {
            q: 'Will my phone fit?',
            a: 'The wallet measures 7.5 × 3.9 in (19 × 10 cm) and the main compartment holds a smartphone. Compare the size of your phone first; large models may not fit.',
          },
        ],
        waysTitle: 'Three ways to carry it.',
        waysText: [
          {moment: 'At work', title: 'Every card has its slot.', text: 'Ten slots keep bank cards and IDs apart, so the right one is quick to find.', promise: 'Certificate of authenticity in every box', icon: 'certificate'},
          {moment: 'On the road', title: 'Cash and phone in one place.', text: 'The main compartment takes unfolded bills and a smartphone, depending on its size.', promise: '1-year usage warranty', icon: 'warranty'},
          {moment: 'In the evening', title: 'Closed with one snap.', text: 'The strap keeps everything inside; coins stay behind their own zipper.', promise: '30-day returns, unused and complete', icon: 'returns'},
        ],
        closing: ['Carry what matters.', 'Show your character.'],
        heroAlt: 'Tan Bilfold Wallet on a wooden table',
        captions: [
          'Snap closure and embossed Reven emblem.',
          '10 slots for the cards that matter.',
          'Roomy cash compartment.',
          'Neat stitching on matte leather.',
        ],
        lifestyleAlts: ['Man in a blazer holding a tan Bilfold Wallet', 'Tan Bilfold Wallet on a café table'],
      },
      ID: {
        headline: ['Satu dompet.', 'Semua esensial.', 'Tetap berkarakter.'],
        lead: 'Kartu, uang, koin, hingga smartphone tertata dalam dompet panjang dari kulit sapi asli.',
        points: ['Kulit sapi asli', 'Garansi 1 tahun', 'Buatan Indonesia'],
        story: {
          title: 'Karakter kulit asli, detail yang fungsional.',
          text: 'Kulit bertekstur doff, penutup kancing, dan ruang simpan yang tertata. Tampil elegan, siap dipakai setiap hari.',
        },
        features: {
          title: 'Kenapa Bilfold layak jadi dompet andalan Anda.',
          items: [
            {icon: 'hide', title: '100% kulit sapi asli', text: 'Kulit full-grain Crazy Horse dengan tekstur doff yang maskulin.'},
            {icon: 'cards', title: '10 slot kartu', text: 'Kartu ATM, identitas, dan kartu harian punya tempatnya sendiri.'},
            {icon: 'phone', title: 'Muat smartphone', text: 'Ruang utamanya cukup untuk smartphone, sesuai ukuran perangkat.'},
            {icon: 'coins', title: 'Ruang koin beritsleting', text: 'Koin dan barang kecil tersimpan aman.'},
            {icon: 'size', title: '19 × 10 cm', text: 'Model panjang, uang kertas tersimpan rapi tanpa dilipat.'},
          ],
        },
        box: [
          {icon: 'wallet', title: 'Bilfold Wallet'},
          {icon: 'box', title: 'Box Reven'},
          {icon: 'bag', title: 'Dust bag'},
          {icon: 'certificate', title: 'Sertifikat keaslian'},
          {icon: 'warranty', title: 'Kartu garansi 1 tahun'},
        ],
        faq: [
          {
            q: 'Apakah Bilfold Wallet kulit asli?',
            a: 'Ya. Bahannya kulit sapi full-grain Crazy Horse dengan tekstur doff, dan disertai sertifikat keaslian.',
          },
          {
            q: 'Apakah HP saya muat?',
            a: 'Ukuran dompet 19 × 10 cm dan ruang utamanya muat smartphone. Cocokkan dulu dengan ukuran HP Anda; model besar bisa saja tidak muat.',
          },
        ],
        waysTitle: 'Tiga momen, satu dompet.',
        waysText: [
          {moment: 'Saat bekerja', title: 'Tiap kartu ada tempatnya.', text: 'Sepuluh slot memisahkan kartu bank dan identitas, jadi cepat ditemukan.', promise: 'Sertifikat keaslian di setiap box', icon: 'certificate'},
          {moment: 'Di perjalanan', title: 'Uang dan HP jadi satu.', text: 'Ruang utamanya muat uang kertas tanpa dilipat dan smartphone, sesuai ukurannya.', promise: 'Garansi pemakaian 1 tahun', icon: 'warranty'},
          {moment: 'Malam hari', title: 'Tertutup dengan satu kancing.', text: 'Penutupnya menjaga isi dompet, dan koin punya ruang beritsleting sendiri.', promise: 'Bisa dikembalikan 30 hari, belum dipakai dan lengkap', icon: 'returns'},
        ],
        closing: ['Bawa yang penting,', 'tunjukkan karakter Anda.'],
        heroAlt: 'Bilfold Wallet warna Tan di atas meja kayu',
        captions: [
          'Penutup kancing dan emboss Reven.',
          '10 slot untuk kartu penting.',
          'Ruang uang yang lega.',
          'Jahitan rapi di atas kulit doff.',
        ],
        lifestyleAlts: ['Pria berjas memegang Bilfold Wallet warna Tan', 'Bilfold Wallet warna Tan di meja kafe'],
      },
    },
  },
};

export type LandingPage = Omit<LandingEntry, 'text'> & LandingText;

/** Undefined when the product has no landing page, or none in this language. */
export function getLandingPage(handle: string, language: string): LandingPage | undefined {
  if (!Object.hasOwn(LANDING_PAGES, handle) || (language !== 'EN' && language !== 'ID')) return undefined;
  const {text, ...photos} = LANDING_PAGES[handle];
  return {...photos, ...text[language]};
}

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
 */
export function getLandingHelp(language: 'EN' | 'ID', country: string): {service: {icon: LandingIconName; title: string; text: string}[]; faq: LandingQuestion[]} {
  if (language === 'ID') {
    return {
      service: [
        {icon: 'shipping', title: 'Ongkir Rp 20.000', text: 'Ke seluruh Indonesia, gratis mulai belanja Rp 1.300.000. Ada nomor resi.'},
        {icon: 'returns', title: 'Bisa dikembalikan 30 hari', text: 'Sejak pesanan diterima, selama belum dipakai dan lengkap.'},
      ],
      faq: [
        {q: 'Berapa ongkirnya?', a: 'Rp 20.000 ke seluruh Indonesia, gratis mulai belanja Rp 1.300.000. Lama pengiriman tergantung tujuan dan kurir.'},
        {q: 'Bisakah dikembalikan?', a: 'Bisa, dalam 30 hari setelah pesanan diterima, selama belum dipakai dan lengkap dengan box, sertifikat, kartu garansi, dan bonusnya. Hubungi kami dulu lewat WhatsApp. Bila kesalahan dari kami, biaya kirim balik kami tanggung.'},
        {q: 'Bagaimana cara membayar?', a: 'Lewat checkout Shopify yang aman: QRIS, Virtual Account, Visa, atau Mastercard. Kami tidak melayani bayar di tempat (COD).'},
        {q: 'Bagaimana klaim garansi?', a: `Garansi pemakaian berlaku 1 tahun. Kirim nomor pesanan dan foto bagian yang bermasalah ke WhatsApp ${PHONE_DISPLAY}.`},
      ],
    };
  }
  const us = country === 'US';
  return {
    service: [
      {
        icon: 'shipping',
        title: us ? '$1.99 shipping' : 'US$1.99 shipping',
        text: us ? 'Tracked, and free from $85.' : 'Tracked, and free from US$85. Shown in your currency at checkout where available.',
      },
      ...(us ? [{icon: 'box' as const, title: 'Import duties included', text: 'Nothing more to pay on delivery.'}] : []),
      {icon: 'returns', title: '30-day returns', text: 'From the day you receive it, unused and complete.'},
    ],
    faq: [
      us
        ? {q: 'How much is shipping, and will I pay import duties?', a: 'Shipping is $1.99, or free from $85. US prices already include import duties, and orders ship duties-paid with DHL Express, so there is nothing more to pay on delivery. Delivery time depends on the destination.'}
        : {q: 'How much is shipping, and will I pay import duties?', a: 'International shipping is US$1.99, or free from US$85. Import duties or taxes in your country, if any, are paid by you on delivery. Delivery time depends on the destination and courier.'},
      {q: 'Can I return it?', a: 'Yes, within 30 days of receiving it, as long as it is unused and complete with its box, certificate, warranty card and gift. Message us on WhatsApp first. If the mistake is ours, we pay the return shipping.'},
      {q: 'How can I pay?', a: 'At our secure Shopify checkout: card, Apple Pay, Google Pay or Shop Pay. Cash on delivery is not available.'},
      {q: 'How does the warranty work?', a: `The usage warranty runs for 1 year. Send your order number and photos of the affected part on WhatsApp to ${PHONE_DISPLAY}.`},
    ],
  };
}

/** Landing pages bring their own small header and footer. */
export const isLandingPath = (pathname: string) => /^\/lp\/[^/]/.test(pathname);
