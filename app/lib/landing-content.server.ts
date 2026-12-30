import {BAGS, type Bag} from '~/lib/landing-bags.server';
import type {LandingEntry, LandingPage} from '~/lib/landing-pages';

/**
 * Text and photos of the ad landing pages, /lp/<Shopify product handle>: English (US) for
 * revenleather.com, Indonesian for revenleather.id. Server only, so a new product adds nothing to
 * the browser's download.
 * Facts come from the product description in Shopify; price, variants, gift and engraving are read
 * live and never written here.
 */
const FILES = import.meta.glob<string>(['/app/assets/lp/*/*.webp', '/app/assets/lp/*/small/*.webp'], {eager: true, query: '?url', import: 'default'});

const file = (handle: string, name: string) => FILES[`/app/assets/lp/${handle}/${name}.webp`];

/** Widths of the copy in `small/` and of the full photo. */
const WIDTHS = {hero: [720, 900], detail: [400, 640], life: [400, 640], way: [640, 960]};

const srcSets = (handle: string) =>
  Object.fromEntries(
    ['hero', 'detail-1', 'detail-2', 'detail-3', 'detail-4', 'life-1', 'life-2', 'way-work', 'way-road', 'way-evening']
      .filter((name) => file(handle, name) && file(handle, `small/${name}`))
      .map((name) => {
        const [small, full] = WIDTHS[name.split('-')[0] as keyof typeof WIDTHS];
        return [file(handle, name), `${file(handle, `small/${name}`)} ${small}w, ${file(handle, name)} ${full}w`];
      }),
  );

/** Every product folder has the same set of names. */
const photos = (handle: string) => ({
  srcSets: srcSets(handle),
  hero: file(handle, 'hero'),
  details: [1, 2, 3, 4].map((n) => file(handle, `detail-${n}`)),
  lifestyle: [1, 2].map((n) => file(handle, `life-${n}`)),
  ways: ['work', 'road', 'evening'].map((name) => file(handle, `way-${name}`)),
});

const hasAllPhotos = (handle: string) => {
  const {hero, details, lifestyle, ways} = photos(handle);
  return [hero, ...details, ...lifestyle, ...ways].every(Boolean);
};

/** Numeric variant ID -> texture file. */
const leathers = (handle: string, names: Record<string, string>) =>
  Object.fromEntries(Object.entries(names).map(([id, name]) => [id, file(handle, `leather-${name}`)]));

/** What every bag in `landing-bags.server.ts` shares. */
const SHARED = {
  EN: {
    cowhide: 'Genuine cowhide',
    lambskin: 'Genuine lambskin',
    warranty: '1-year warranty',
    certified: 'Certificate included',
    origin: 'Made in Indonesia',
    box: 'Reven box',
    dustBag: 'Dust bag',
    certificate: 'Authenticity certificate',
    warrantyCard: '1-year warranty card',
    waysTitle: 'Three ways to carry it.',
    moments: ['At work', 'On the road', 'In the evening'],
    inBox: 'Certificate of authenticity in every box',
    usage: '1-year usage warranty',
    returns: '30-day returns, unused and complete',
    engraving: 'Free name engraving',
  },
  ID: {
    cowhide: 'Kulit sapi asli',
    lambskin: 'Kulit domba asli',
    warranty: 'Garansi 1 tahun',
    certified: 'Bersertifikat',
    origin: 'Buatan Indonesia',
    box: 'Box Reven',
    dustBag: 'Dust bag',
    certificate: 'Sertifikat keaslian',
    warrantyCard: 'Kartu garansi 1 tahun',
    waysTitle: 'Tiga momen, satu tas.',
    moments: ['Saat bekerja', 'Di perjalanan', 'Malam hari'],
    inBox: 'Sertifikat keaslian di setiap box',
    usage: 'Garansi pemakaian 1 tahun',
    returns: 'Bisa dikembalikan 30 hari, belum dipakai dan lengkap',
    engraving: 'Gratis grafir nama',
  },
};

function bagText(bag: Bag, language: 'EN' | 'ID'): LandingEntry['text']['EN'] {
  const copy = bag[language];
  const t = SHARED[language];
  const promises = [
    {promise: t.inBox, icon: 'certificate' as const},
    bag.noWarranty ? {promise: t.returns, icon: 'returns' as const} : {promise: t.usage, icon: 'warranty' as const},
    {promise: t.engraving, icon: 'engraving' as const},
  ];
  return {
    headline: copy.headline,
    lead: copy.lead,
    points: [t[bag.leather ?? 'cowhide'], bag.noWarranty ? t.certified : t.warranty, t.origin],
    story: {title: copy.story[0], text: copy.story[1]},
    features: {title: copy.why, items: copy.features.map(([icon, title, text]) => ({icon, title, text}))},
    box: [
      {icon: 'tote', title: bag.name},
      {icon: 'box', title: t.box},
      {icon: 'bag', title: t.dustBag},
      {icon: 'certificate', title: t.certificate},
      ...(bag.noWarranty ? [] : [{icon: 'warranty' as const, title: t.warrantyCard}]),
    ],
    faq: copy.faq.map(([q, a]) => ({q, a})),
    waysTitle: t.waysTitle,
    waysText: copy.ways.map(([title, text], i) => ({moment: t.moments[i], title, text, ...promises[i]})),
    closing: copy.closing,
    heroAlt: copy.hero,
    captions: copy.captions,
    lifestyleAlts: copy.alts,
  };
}

const LANDING_PAGES: Record<string, LandingEntry> = {
  ...Object.fromEntries(
    // A page exists once all its photos do.
    Object.entries(BAGS).filter(([handle]) => hasAllPhotos(handle)).map(([handle, bag]) => [
      handle,
      {
        ...photos(handle),
        heroIndex: bag.heroIndex,
        leathers: leathers(handle, bag.leathers),
        text: {EN: bagText(bag, 'EN'), ID: bagText(bag, 'ID')},
      },
    ]),
  ),
  'bilfold-wallet': {
    ...photos('bilfold-wallet'),
    leathers: leathers('bilfold-wallet', {
      '47810898985014': 'tan',
      '47810899017782': 'brown',
      '47810899050550': 'cattivo-brown',
      '47810899083318': 'cattivo-black',
      '47810899116086': 'cattivo-tan',
      '48604088107062': 'black',
    }),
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
  'ardana-multibag': {
    ...photos('ardana-multibag'),
    heroIndex: 1,
    leathers: leathers('ardana-multibag', {'47810897313846': 'black', '47810897346614': 'brown'}),
    text: {
      EN: {
        headline: ['One small bag.', 'Two ways to wear it.', 'Always composed.'],
        lead: 'A compact cowhide multibag with a woven lower half. Wear it across the body or carry it by the hand strap.',
        points: ['Genuine cowhide', '1-year warranty', 'Made in Indonesia'],
        story: {title: 'Smooth above, woven below.', text: 'Full-grain cowhide with a woven texture, a suede interior and soft padding around your things.'},
        features: {
          title: 'Why the Ardana goes everywhere with you.',
          items: [
            {icon: 'hide', title: 'Full-grain cowhide', text: 'A smooth flap over a woven lower part, with the Reven name embossed.'},
            {icon: 'strap', title: '2 ways to carry', text: 'A long strap and a hand strap are both included.'},
            {icon: 'compartments', title: '3 compartments', text: 'Front, main and back, plus an extra section inside.'},
            {icon: 'stitch', title: 'Suede interior', text: 'Soft lining and light padding protect what you carry.'},
            {icon: 'size', title: '7.9 × 2 × 4.7 in', text: '20 × 5 × 12 cm: small outside, enough for the essentials.'},
          ],
        },
        box: [
          {icon: 'tote', title: 'Ardana Multibag'},
          {icon: 'strap', title: '2 straps: sling and hand strap'},
          {icon: 'box', title: 'Reven box'},
          {icon: 'bag', title: 'Dust bag'},
          {icon: 'certificate', title: 'Authenticity certificate'},
          {icon: 'warranty', title: '1-year warranty card'},
        ],
        faq: [
          {q: 'Is the Ardana real leather?', a: 'Yes. It is made of natural full-grain cowhide with a woven texture on the lower part. The lining is suede. A certificate of authenticity is included.'},
          {q: 'Will my phone fit?', a: 'The bag measures 7.9 × 2 × 4.7 in (20 × 5 × 12 cm) and is made for a phone, keys and small essentials. Compare the size of your phone first.'},
        ],
        waysTitle: 'Three ways to carry it.',
        waysText: [
          {moment: 'At work', title: 'Your desk essentials, together.', text: 'Phone, keys and cards sit in three separate compartments.', promise: 'Certificate of authenticity in every box', icon: 'certificate'},
          {moment: 'On the road', title: 'Hands free, bag in front.', text: 'The long strap turns it into a sling bag.', promise: '1-year usage warranty', icon: 'warranty'},
          {moment: 'In the evening', title: 'Swap the strap, change the look.', text: 'With the hand strap it becomes a slim handbag.', promise: 'Free name engraving', icon: 'engraving'},
        ],
        closing: ['Carry less.', 'Carry it well.'],
        heroAlt: 'Brown Ardana Multibag on a wooden table',
        captions: ['Reven name embossed in smooth leather.', 'Your phone within easy reach.', 'Main compartment with a suede interior.', 'Zip compartment at the back.'],
        lifestyleAlts: ['Man reading at a café with the brown Ardana Multibag on the table', 'Man in a dark suit wearing the black Ardana Multibag across the body'],
      },
      ID: {
        headline: ['Satu tas ringkas.', 'Dua gaya pakai.', 'Selalu rapi.'],
        lead: 'Multibag kulit sapi yang ringkas dengan tekstur woven di bagian bawah. Bisa diselempang atau ditenteng.',
        points: ['Kulit sapi asli', 'Garansi 1 tahun', 'Buatan Indonesia'],
        story: {title: 'Halus di atas, woven di bawah.', text: 'Kulit sapi full-grain dengan tekstur woven, interior suede, dan bantalan lembut untuk melindungi isinya.'},
        features: {
          title: 'Kenapa Ardana cocok menemani ke mana saja.',
          items: [
            {icon: 'hide', title: 'Kulit sapi full-grain', text: 'Penutup halus di atas tekstur woven, dengan emboss Reven.'},
            {icon: 'strap', title: '2 gaya pakai', text: 'Tali selempang dan tali handbag sudah termasuk.'},
            {icon: 'compartments', title: '3 kompartemen', text: 'Depan, utama, dan belakang, plus ruang ekstra di dalam.'},
            {icon: 'stitch', title: 'Interior suede', text: 'Lapisan lembut dan bantalan tipis melindungi isi tas.'},
            {icon: 'size', title: '20 × 5 × 12 cm', text: 'Ringkas di luar, cukup untuk barang penting.'},
          ],
        },
        box: [
          {icon: 'tote', title: 'Ardana Multibag'},
          {icon: 'strap', title: '2 tali: selempang dan handbag'},
          {icon: 'box', title: 'Box Reven'},
          {icon: 'bag', title: 'Dust bag'},
          {icon: 'certificate', title: 'Sertifikat keaslian'},
          {icon: 'warranty', title: 'Kartu garansi 1 tahun'},
        ],
        faq: [
          {q: 'Apakah Ardana kulit asli?', a: 'Ya. Bahannya kulit sapi natural full-grain dengan tekstur woven di bagian bawah. Bagian dalamnya suede. Sertifikat keaslian sudah termasuk.'},
          {q: 'Apakah HP saya muat?', a: 'Ukuran tas 20 × 5 × 12 cm, dibuat untuk HP, kunci, dan barang kecil. Cocokkan dulu dengan ukuran HP Anda.'},
        ],
        waysTitle: 'Tiga momen, satu tas.',
        waysText: [
          {moment: 'Saat bekerja', title: 'Barang penting jadi satu.', text: 'HP, kunci, dan kartu punya tempat di tiga kompartemen.', promise: 'Sertifikat keaslian di setiap box', icon: 'certificate'},
          {moment: 'Di perjalanan', title: 'Tangan bebas, tas di depan.', text: 'Tali panjangnya membuatnya jadi slingbag.', promise: 'Garansi pemakaian 1 tahun', icon: 'warranty'},
          {moment: 'Malam hari', title: 'Ganti tali, ganti gaya.', text: 'Dengan tali handbag, tampilannya jadi lebih formal.', promise: 'Gratis grafir nama', icon: 'engraving'},
        ],
        closing: ['Bawa seperlunya,', 'tetap berkelas.'],
        heroAlt: 'Ardana Multibag warna Cokelat di atas meja kayu',
        captions: ['Emboss Reven di kulit yang halus.', 'HP mudah dijangkau.', 'Ruang utama dengan interior suede.', 'Ruang beritsleting di belakang.'],
        lifestyleAlts: ['Pria membaca di kafe dengan Ardana Multibag cokelat di meja', 'Pria berjas gelap memakai Ardana Multibag hitam'],
      },
    },
  },
  'ironhide-pouch': {
    ...photos('ironhide-pouch'),
    heroIndex: 1,
    leathers: leathers('ironhide-pouch', {'47810903605302': 'brown', '47810903638070': 'black'}),
    text: {
      EN: {
        headline: ['Compact outside.', 'Roomy inside.', 'Quietly strong.'],
        lead: 'A milled cowhide pouch for your phone, cash and cards, with a leather wrist strap to carry it in one hand.',
        points: ['Genuine cowhide', '1-year warranty', 'Made in Indonesia'],
        story: {title: 'Grain you can feel.', text: 'Genuine cowhide with a mill finish, a smooth YKK zipper and a small Reven pin. Nothing more than it needs.'},
        features: {
          title: 'Why the Ironhide is easy to live with.',
          items: [
            {icon: 'hide', title: 'Milled genuine cowhide', text: 'Full-grain leather with a soft, pebbled surface.'},
            {icon: 'cards', title: '6 card slots', text: 'Your daily cards stay in order inside the bag.'},
            {icon: 'compartments', title: 'Room in sections', text: 'One main compartment, two inside it and one at the back.'},
            {icon: 'stitch', title: 'Original YKK zipper', text: 'Opens and closes smoothly every day.'},
            {icon: 'size', title: '8.7 × 2.8 × 5.1 in', text: '22 × 7 × 13 cm. Made by hand, so 1–2 cm can differ.'},
          ],
        },
        box: [
          {icon: 'tote', title: 'Ironhide Pouch'},
          {icon: 'box', title: 'Reven box'},
          {icon: 'bag', title: 'Dust bag'},
          {icon: 'certificate', title: 'Authenticity certificate'},
          {icon: 'warranty', title: '1-year warranty card'},
        ],
        faq: [
          {q: 'Is the Ironhide real leather?', a: 'Yes. It is made of full-grain cowhide with a mill finish and comes with a certificate of authenticity.'},
          {q: 'What fits inside?', a: 'A phone, cash and cards. It measures 8.7 × 2.8 × 5.1 in (22 × 7 × 13 cm) and has 6 card slots. Each piece is handmade, so sizes can vary by 1–2 cm.'},
        ],
        waysTitle: 'Three ways to carry it.',
        waysText: [
          {moment: 'At work', title: 'From desk to meeting in one hand.', text: 'Phone, cards and cash stay together, out of your pockets.', promise: 'Certificate of authenticity in every box', icon: 'certificate'},
          {moment: 'On the road', title: 'Easy to grab, easy to find.', text: 'The back compartment keeps your phone within reach.', promise: '1-year usage warranty', icon: 'warranty'},
          {moment: 'In the evening', title: 'Plain enough for a jacket.', text: 'A clean front with one small pin suits formal events.', promise: 'Free name engraving', icon: 'engraving'},
        ],
        closing: ['Small bag.', 'Solid character.'],
        heroAlt: 'Brown Ironhide Pouch on a wooden table',
        captions: ['Reven pin on pebbled cowhide.', '6 card slots inside.', 'Back compartment for your phone.', 'Smooth YKK zipper.'],
        lifestyleAlts: ['Man at a café table with the brown Ironhide Pouch', 'Man in a dark jacket holding the black Ironhide Pouch'],
      },
      ID: {
        headline: ['Ringkas di luar.', 'Lega di dalam.', 'Kuat tanpa banyak gaya.'],
        lead: 'Pouch kulit sapi mill finishing untuk HP, uang, dan kartu, dengan tali clutch kulit yang nyaman digenggam.',
        points: ['Kulit sapi asli', 'Garansi 1 tahun', 'Buatan Indonesia'],
        story: {title: 'Tekstur kulit yang terasa.', text: 'Kulit sapi asli mill finishing, resleting YKK yang halus, dan pin kecil Reven. Secukupnya, tidak berlebihan.'},
        features: {
          title: 'Kenapa Ironhide enak dipakai setiap hari.',
          items: [
            {icon: 'hide', title: 'Kulit sapi mill finishing', text: 'Kulit full-grain dengan permukaan berbintik yang lembut.'},
            {icon: 'cards', title: '6 slot kartu', text: 'Kartu harian tetap tertata di dalam tas.'},
            {icon: 'compartments', title: 'Ruang yang terbagi', text: 'Satu ruang utama, dua di dalamnya, dan satu di belakang.'},
            {icon: 'stitch', title: 'Resleting YKK original', text: 'Halus dibuka dan ditutup setiap hari.'},
            {icon: 'size', title: '22 × 7 × 13 cm', text: 'Buatan tangan, jadi ukuran bisa berbeda 1–2 cm.'},
          ],
        },
        box: [
          {icon: 'tote', title: 'Ironhide Pouch'},
          {icon: 'box', title: 'Box Reven'},
          {icon: 'bag', title: 'Dust bag'},
          {icon: 'certificate', title: 'Sertifikat keaslian'},
          {icon: 'warranty', title: 'Kartu garansi 1 tahun'},
        ],
        faq: [
          {q: 'Apakah Ironhide kulit asli?', a: 'Ya. Bahannya kulit sapi full-grain dengan mill finishing, dan disertai sertifikat keaslian.'},
          {q: 'Muat apa saja?', a: 'HP, uang, dan kartu. Ukurannya 22 × 7 × 13 cm dengan 6 slot kartu. Karena buatan tangan, ukuran bisa berbeda 1–2 cm.'},
        ],
        waysTitle: 'Tiga momen, satu tas.',
        waysText: [
          {moment: 'Saat bekerja', title: 'Dari meja ke meeting, satu genggaman.', text: 'HP, kartu, dan uang jadi satu, saku tetap kosong.', promise: 'Sertifikat keaslian di setiap box', icon: 'certificate'},
          {moment: 'Di perjalanan', title: 'Gampang diambil dan dicari.', text: 'Ruang belakangnya membuat HP mudah dijangkau.', promise: 'Garansi pemakaian 1 tahun', icon: 'warranty'},
          {moment: 'Malam hari', title: 'Pas dengan jas.', text: 'Bagian depan polos dengan satu pin kecil, cocok untuk acara formal.', promise: 'Gratis grafir nama', icon: 'engraving'},
        ],
        closing: ['Tas kecil,', 'karakter kuat.'],
        heroAlt: 'Ironhide Pouch warna Cokelat di atas meja kayu',
        captions: ['Pin Reven di kulit bertekstur.', '6 slot kartu di dalam.', 'Ruang belakang untuk HP.', 'Resleting YKK yang halus.'],
        lifestyleAlts: ['Pria di kafe dengan Ironhide Pouch cokelat', 'Pria berjas gelap memegang Ironhide Pouch hitam'],
      },
    },
  },
  'jayatra-handbag': {
    ...photos('jayatra-handbag'),
    heroIndex: 1,
    leathers: leathers('jayatra-handbag', {'47810903900214': 'black', '47810903932982': 'brown'}),
    text: {
      EN: {
        headline: ['One clean shape.', 'Woven all over.', 'Made to be noticed.'],
        lead: 'A slim cowhide clutch with a woven texture and room for the things a pocket cannot hold.',
        points: ['Genuine cowhide', '1-year warranty', 'Made in Indonesia'],
        story: {title: 'Texture does the talking.', text: 'Full-grain cowhide, woven from edge to edge, under a smooth band with the Reven name.'},
        features: {
          title: 'Why the Jayatra stands out quietly.',
          items: [
            {icon: 'hide', title: 'Woven full-grain cowhide', text: 'Genuine leather that is light in the hand and strong.'},
            {icon: 'cards', title: '6 card slots', text: 'Cards sit flat inside, next to a separate pocket.'},
            {icon: 'compartments', title: 'One wide compartment', text: 'Large enough for a phone, a notebook and travel papers.'},
            {icon: 'strap', title: 'Handbag or clutch', text: 'Hold it under the arm or use the clutch strap.'},
            {icon: 'size', title: '10.2 × 2.4 × 7.9 in', text: '26 × 6 × 20 cm, slim but roomy.'},
          ],
        },
        box: [
          {icon: 'tote', title: 'Jayatra Handbag'},
          {icon: 'strap', title: 'Clutch strap'},
          {icon: 'box', title: 'Reven box'},
          {icon: 'bag', title: 'Dust bag'},
          {icon: 'certificate', title: 'Authenticity certificate'},
          {icon: 'warranty', title: '1-year warranty card'},
        ],
        faq: [
          {q: 'Is the Jayatra real leather?', a: 'Yes. It is made of natural full-grain cowhide with a woven texture and comes with a certificate of authenticity.'},
          {q: 'What fits inside?', a: 'It measures 10.2 × 2.4 × 7.9 in (26 × 6 × 20 cm). Think of a phone, a small notebook, cards and papers. Check the measurements before you order it for a tablet.'},
        ],
        waysTitle: 'Three ways to carry it.',
        waysText: [
          {moment: 'At work', title: 'Papers and cards, in order.', text: 'One wide compartment with 6 card slots and a pocket.', promise: 'Certificate of authenticity in every box', icon: 'certificate'},
          {moment: 'On the road', title: 'Flat under your arm.', text: 'Only 2.4 in deep, so it stays close to the body.', promise: '1-year usage warranty', icon: 'warranty'},
          {moment: 'In the evening', title: 'A clutch that dresses up.', text: 'The woven surface needs no other decoration.', promise: 'Free name engraving', icon: 'engraving'},
        ],
        closing: ['Slim to hold.', 'Hard to forget.'],
        heroAlt: 'Brown Jayatra Handbag on a wooden table',
        captions: ['Reven embossed above the weave.', '6 card slots and a separate pocket.', 'Ring for the clutch strap.', 'Slim from the side.'],
        lifestyleAlts: ['Man reading at a café with the brown Jayatra Handbag on the table', 'Man in a dark suit carrying the black Jayatra Handbag'],
      },
      ID: {
        headline: ['Satu bentuk bersih.', 'Woven penuh.', 'Mudah diingat.'],
        lead: 'Clutch kulit sapi yang ramping dengan tekstur woven, muat barang yang tidak cukup di saku.',
        points: ['Kulit sapi asli', 'Garansi 1 tahun', 'Buatan Indonesia'],
        story: {title: 'Teksturnya yang bicara.', text: 'Kulit sapi full-grain bertekstur woven dari tepi ke tepi, dengan emboss Reven di bagian atas.'},
        features: {
          title: 'Kenapa Jayatra tampil beda tanpa berlebihan.',
          items: [
            {icon: 'hide', title: 'Kulit full-grain woven', text: 'Kulit sapi asli yang ringan di tangan dan kuat.'},
            {icon: 'cards', title: '6 slot kartu', text: 'Kartu tersusun rapi, di samping satu ruang terpisah.'},
            {icon: 'compartments', title: 'Satu ruang lebar', text: 'Cukup untuk HP, buku catatan, dan dokumen perjalanan.'},
            {icon: 'strap', title: 'Handbag atau clutch', text: 'Dikepit di lengan atau dibawa dengan tali clutch.'},
            {icon: 'size', title: '26 × 6 × 20 cm', text: 'Ramping, tapi lega.'},
          ],
        },
        box: [
          {icon: 'tote', title: 'Jayatra Handbag'},
          {icon: 'strap', title: 'Tali clutch'},
          {icon: 'box', title: 'Box Reven'},
          {icon: 'bag', title: 'Dust bag'},
          {icon: 'certificate', title: 'Sertifikat keaslian'},
          {icon: 'warranty', title: 'Kartu garansi 1 tahun'},
        ],
        faq: [
          {q: 'Apakah Jayatra kulit asli?', a: 'Ya. Bahannya kulit sapi natural full-grain dengan tekstur woven, dan disertai sertifikat keaslian.'},
          {q: 'Muat apa saja?', a: 'Ukurannya 26 × 6 × 20 cm, cukup untuk HP, buku catatan kecil, kartu, dan dokumen. Untuk tablet, cocokkan ukurannya dulu.'},
        ],
        waysTitle: 'Tiga momen, satu tas.',
        waysText: [
          {moment: 'Saat bekerja', title: 'Dokumen dan kartu tertata.', text: 'Satu ruang lebar dengan 6 slot kartu dan satu ruang terpisah.', promise: 'Sertifikat keaslian di setiap box', icon: 'certificate'},
          {moment: 'Di perjalanan', title: 'Rata di bawah lengan.', text: 'Tebalnya hanya 6 cm, jadi tetap dekat ke badan.', promise: 'Garansi pemakaian 1 tahun', icon: 'warranty'},
          {moment: 'Malam hari', title: 'Clutch untuk acara rapi.', text: 'Tekstur woven-nya sudah cukup jadi pusat perhatian.', promise: 'Gratis grafir nama', icon: 'engraving'},
        ],
        closing: ['Ramping digenggam,', 'sulit dilupakan.'],
        heroAlt: 'Jayatra Handbag warna Cokelat di atas meja kayu',
        captions: ['Emboss Reven di atas tekstur woven.', '6 slot kartu dan satu ruang terpisah.', 'Ring untuk tali clutch.', 'Ramping dari samping.'],
        lifestyleAlts: ['Pria membaca di kafe dengan Jayatra Handbag cokelat di meja', 'Pria berjas gelap membawa Jayatra Handbag hitam'],
      },
    },
  },
  'lisbon-handbag': {
    ...photos('lisbon-handbag'),
    leathers: leathers('lisbon-handbag', {'47810904883254': 'black', '47810904916022': 'brown', '47810904948790': 'tan', '47810904981558': 'green', '47810905014326': 'dark-tan'}),
    text: {
      EN: {
        headline: ['Made for the hand.', 'Sorted inside.', 'Better with age.'],
        lead: 'A Crazy Horse cowhide handbag with three compartments, a hand strap and a grip at the back.',
        points: ['Genuine cowhide', '1-year warranty', 'Made in Indonesia'],
        story: {title: 'Leather that keeps its story.', text: 'Crazy Horse cowhide picks up marks and shine as you use it, so no two bags stay the same.'},
        features: {
          title: 'Why the Lisbon keeps the day in order.',
          items: [
            {icon: 'hide', title: 'Crazy Horse cowhide', text: 'Full-grain leather with a waxed, vintage look.'},
            {icon: 'compartments', title: '3 main compartments', text: 'With a front pocket and a back pocket as well.'},
            {icon: 'cards', title: '6 card slots', text: 'Next to a zip pocket and a hidden pocket.'},
            {icon: 'strap', title: '2 ways to carry', text: 'By the hand strap or with your hand through the back grip.'},
            {icon: 'size', title: '9.8 × 1.8 × 6.3 in', text: '25 × 4.5 × 16 cm, slim enough to hold all day.'},
          ],
        },
        box: [
          {icon: 'tote', title: 'Lisbon Handbag'},
          {icon: 'box', title: 'Reven box'},
          {icon: 'bag', title: 'Dust bag'},
          {icon: 'certificate', title: 'Authenticity certificate'},
          {icon: 'warranty', title: '1-year warranty card'},
        ],
        faq: [
          {q: 'Is the Lisbon real leather?', a: 'Yes. It is made of full-grain Crazy Horse cowhide with a suede lining and comes with a certificate of authenticity.'},
          {q: 'Will my phone fit?', a: 'The bag measures 9.8 × 1.8 × 6.3 in (25 × 4.5 × 16 cm) and holds a phone in the main compartment, together with cards and keys.'},
        ],
        waysTitle: 'Three ways to carry it.',
        waysText: [
          {moment: 'At work', title: 'A place for each thing.', text: 'Three compartments, 6 card slots and a zip pocket.', promise: 'Certificate of authenticity in every box', icon: 'certificate'},
          {moment: 'On the road', title: 'A grip that does not tire.', text: 'Your hand slides through the strap at the back.', promise: '1-year usage warranty', icon: 'warranty'},
          {moment: 'In the evening', title: 'Keys and cards, nothing loose.', text: 'A hidden pocket keeps small valuables out of sight.', promise: 'Free name engraving', icon: 'engraving'},
        ],
        closing: ['Take it in hand.', 'Make it yours.'],
        heroAlt: 'Tan Lisbon Handbag on a wooden table',
        captions: ['Embossed Reven emblem on Crazy Horse leather.', '6 card slots in the main compartment.', 'Zip pocket at the back for your keys.', 'Back grip for a firm hold.'],
        lifestyleAlts: ['Man reading at a café with the tan Lisbon Handbag on the table', 'Man in a dark jacket carrying the tan Lisbon Handbag'],
      },
      ID: {
        headline: ['Pas di genggaman.', 'Rapi di dalam.', 'Makin lama makin bagus.'],
        lead: 'Handbag kulit sapi Crazy Horse dengan tiga kompartemen, strap tangan, dan pegangan di belakang.',
        points: ['Kulit sapi asli', 'Garansi 1 tahun', 'Buatan Indonesia'],
        story: {title: 'Kulit yang menyimpan cerita.', text: 'Kulit Crazy Horse memunculkan guratan dan kilau seiring dipakai, jadi tiap tas berbeda.'},
        features: {
          title: 'Kenapa Lisbon membuat hari lebih teratur.',
          items: [
            {icon: 'hide', title: 'Kulit sapi Crazy Horse', text: 'Kulit full-grain dengan kesan vintage.'},
            {icon: 'compartments', title: '3 kompartemen utama', text: 'Ditambah satu ruang depan dan satu ruang belakang.'},
            {icon: 'cards', title: '6 slot kartu', text: 'Bersama ruang beresleting dan ruang rahasia.'},
            {icon: 'strap', title: '2 gaya pakai', text: 'Ditenteng dengan strap tangan atau digenggam dari belakang.'},
            {icon: 'size', title: '25 × 4,5 × 16 cm', text: 'Cukup ramping untuk dibawa seharian.'},
          ],
        },
        box: [
          {icon: 'tote', title: 'Lisbon Handbag'},
          {icon: 'box', title: 'Box Reven'},
          {icon: 'bag', title: 'Dust bag'},
          {icon: 'certificate', title: 'Sertifikat keaslian'},
          {icon: 'warranty', title: 'Kartu garansi 1 tahun'},
        ],
        faq: [
          {q: 'Apakah Lisbon kulit asli?', a: 'Ya. Bahannya kulit sapi full-grain Crazy Horse dengan lapisan dalam suede, dan disertai sertifikat keaslian.'},
          {q: 'Apakah HP saya muat?', a: 'Ukuran tas 25 × 4,5 × 16 cm. Ruang utamanya muat HP, bersama kartu dan kunci.'},
        ],
        waysTitle: 'Tiga momen, satu tas.',
        waysText: [
          {moment: 'Saat bekerja', title: 'Semua ada tempatnya.', text: 'Tiga kompartemen, 6 slot kartu, dan ruang beresleting.', promise: 'Sertifikat keaslian di setiap box', icon: 'certificate'},
          {moment: 'Di perjalanan', title: 'Digenggam tanpa pegal.', text: 'Tangan masuk ke pegangan di bagian belakang.', promise: 'Garansi pemakaian 1 tahun', icon: 'warranty'},
          {moment: 'Malam hari', title: 'Kunci dan kartu tidak tercecer.', text: 'Ruang rahasianya untuk barang kecil yang berharga.', promise: 'Gratis grafir nama', icon: 'engraving'},
        ],
        closing: ['Genggam sekarang,', 'jadikan milik Anda.'],
        heroAlt: 'Lisbon Handbag warna Tan di atas meja kayu',
        captions: ['Emboss Reven di kulit Crazy Horse.', '6 slot kartu di ruang utama.', 'Ruang belakang untuk kunci.', 'Pegangan belakang yang mantap.'],
        lifestyleAlts: ['Pria membaca di kafe dengan Lisbon Handbag tan di meja', 'Pria berjas gelap membawa Lisbon Handbag tan'],
      },
    },
  },
  'nakula-pouch-bag': {
    ...photos('nakula-pouch-bag'),
    heroIndex: 1,
    leathers: leathers('nakula-pouch-bag', {'47810907209782': 'brown', '47810907242550': 'tan'}),
    text: {
      EN: {
        headline: ['Sling it.', 'Or hold it.', 'Ready either way.'],
        lead: 'A Crazy Horse cowhide bag that works as a sling bag or as a pouch in the hand, with five places to put things.',
        points: ['Genuine cowhide', '1-year warranty', 'Made in Indonesia'],
        story: {title: 'Honest leather, simple lines.', text: 'Spots, lines and uneven color are part of genuine Crazy Horse cowhide. They make each Nakula its own.'},
        features: {
          title: 'Why the Nakula fits a full day.',
          items: [
            {icon: 'hide', title: 'Crazy Horse cowhide', text: 'Full-grain leather with natural marks and depth.'},
            {icon: 'strap', title: '2 ways to carry', text: 'Sling bag with an adjustable strap, or pouch by the handle.'},
            {icon: 'compartments', title: '2 main compartments', text: 'Both divided inside, plus one extra inner compartment.'},
            {icon: 'phone', title: '2 front compartments', text: 'Phone and keys stay within easy reach.'},
            {icon: 'size', title: '9.8 × 3.9 × 5.9 in', text: '25 × 10 × 15 cm, with real depth.'},
          ],
        },
        box: [
          {icon: 'tote', title: 'Nakula Pouch Bag'},
          {icon: 'box', title: 'Reven box'},
          {icon: 'bag', title: 'Dust bag'},
          {icon: 'certificate', title: 'Authenticity certificate'},
          {icon: 'warranty', title: '1-year warranty card'},
        ],
        faq: [
          {q: 'Is the Nakula real leather?', a: 'Yes. It is made of full-grain Crazy Horse cowhide and comes with a certificate of authenticity. Natural marks and uneven color are normal, and the leather smell fades with use.'},
          {q: 'What fits inside?', a: 'It measures 9.8 × 3.9 × 5.9 in (25 × 10 × 15 cm). There are two front and two main compartments for a phone, keys, a wallet, a power bank and similar items.'},
        ],
        waysTitle: 'Three ways to carry it.',
        waysText: [
          {moment: 'At work', title: 'Small things, sorted.', text: 'Two divided main compartments keep chargers and papers apart.', promise: 'Certificate of authenticity in every box', icon: 'certificate'},
          {moment: 'On the road', title: 'Both hands free.', text: 'The adjustable strap stays comfortable all day.', promise: '1-year usage warranty', icon: 'warranty'},
          {moment: 'In the evening', title: 'Take off the strap.', text: 'Carry it by the side handle as a compact pouch.', promise: 'Free name engraving', icon: 'engraving'},
        ],
        closing: ['Two ways to carry.', 'One to keep.'],
        heroAlt: 'Tan Nakula Pouch Bag on a wooden table',
        captions: ['Embossed Reven emblem.', 'Divided main compartments.', 'Front compartment for your phone.', 'Sturdy side handle.'],
        lifestyleAlts: ['Man reading at a café with the tan Nakula Pouch Bag at his side', 'Man outside a restaurant holding the brown Nakula Pouch Bag'],
      },
      ID: {
        headline: ['Diselempang.', 'Atau digenggam.', 'Selalu siap.'],
        lead: 'Tas kulit sapi Crazy Horse yang bisa jadi slingbag atau pouch, dengan lima ruang simpan.',
        points: ['Kulit sapi asli', 'Garansi 1 tahun', 'Buatan Indonesia'],
        story: {title: 'Kulit apa adanya, desain sederhana.', text: 'Bintik, garis, dan warna yang tidak merata adalah ciri kulit Crazy Horse asli. Itu yang membuat tiap Nakula berbeda.'},
        features: {
          title: 'Kenapa Nakula cukup untuk seharian.',
          items: [
            {icon: 'hide', title: 'Kulit sapi Crazy Horse', text: 'Kulit full-grain dengan karakter alami.'},
            {icon: 'strap', title: '2 gaya pakai', text: 'Slingbag dengan tali adjustable, atau pouch yang digenggam.'},
            {icon: 'compartments', title: '2 ruang utama', text: 'Keduanya bersekat, ditambah satu ruang di dalam.'},
            {icon: 'phone', title: '2 ruang depan', text: 'HP dan kunci mudah dijangkau.'},
            {icon: 'size', title: '25 × 10 × 15 cm', text: 'Dalam dan benar-benar muat.'},
          ],
        },
        box: [
          {icon: 'tote', title: 'Nakula Pouch Bag'},
          {icon: 'box', title: 'Box Reven'},
          {icon: 'bag', title: 'Dust bag'},
          {icon: 'certificate', title: 'Sertifikat keaslian'},
          {icon: 'warranty', title: 'Kartu garansi 1 tahun'},
        ],
        faq: [
          {q: 'Apakah Nakula kulit asli?', a: 'Ya. Bahannya kulit sapi full-grain Crazy Horse dan disertai sertifikat keaslian. Bintik dan warna tidak merata itu wajar, dan bau khas kulit hilang seiring pemakaian.'},
          {q: 'Muat apa saja?', a: 'Ukurannya 25 × 10 × 15 cm. Ada dua ruang depan dan dua ruang utama untuk HP, kunci, dompet, power bank, dan sejenisnya.'},
        ],
        waysTitle: 'Tiga momen, satu tas.',
        waysText: [
          {moment: 'Saat bekerja', title: 'Barang kecil tertata.', text: 'Dua ruang utama bersekat memisahkan charger dan catatan.', promise: 'Sertifikat keaslian di setiap box', icon: 'certificate'},
          {moment: 'Di perjalanan', title: 'Dua tangan tetap bebas.', text: 'Tali adjustable-nya nyaman dipakai seharian.', promise: 'Garansi pemakaian 1 tahun', icon: 'warranty'},
          {moment: 'Malam hari', title: 'Lepas talinya.', text: 'Bawa dengan pegangan samping sebagai pouch.', promise: 'Gratis grafir nama', icon: 'engraving'},
        ],
        closing: ['Dua gaya pakai,', 'satu andalan.'],
        heroAlt: 'Nakula Pouch Bag warna Tan di atas meja kayu',
        captions: ['Emboss Reven yang tegas.', 'Ruang utama bersekat.', 'Ruang depan untuk HP.', 'Pegangan samping yang kokoh.'],
        lifestyleAlts: ['Pria membaca di kafe dengan Nakula Pouch Bag tan di sampingnya', 'Pria di depan restoran memegang Nakula Pouch Bag cokelat'],
      },
    },
  },
  'oslo-multibag': {
    ...photos('oslo-multibag'),
    heroIndex: 1,
    leathers: leathers('oslo-multibag', {'47810908651574': 'brown', '47810908684342': 'tan', '47810908717110': 'black'}),
    text: {
      EN: {
        headline: ['Light on you.', 'Big on order.', 'Leather all through.'],
        lead: 'A slim Crazy Horse cowhide sling bag with a quick front compartment and six card slots.',
        points: ['Genuine cowhide', '1-year warranty', 'Made in Indonesia'],
        story: {title: 'Simple shape, strong character.', text: 'Crazy Horse cowhide with a raised center panel, sturdy rings and a zipper made for years of use.'},
        features: {
          title: 'Why the Oslo is easy to reach for.',
          items: [
            {icon: 'hide', title: 'Crazy Horse cowhide', text: 'Full-grain leather with natural color variation.'},
            {icon: 'strap', title: 'Long adjustable strap', text: 'Set it to your height and wear it across the body.'},
            {icon: 'cards', title: '6 card slots', text: 'With a small pocket behind and one in front for receipts.'},
            {icon: 'compartments', title: 'Quick front compartment', text: 'Keys go in and out without opening the bag.'},
            {icon: 'size', title: '9.1 × 1.8 × 6.3 in', text: '23 × 4.5 × 16 cm, slim against the body.'},
          ],
        },
        box: [
          {icon: 'tote', title: 'Oslo Sling Bag'},
          {icon: 'box', title: 'Reven box'},
          {icon: 'bag', title: 'Dust bag'},
          {icon: 'certificate', title: 'Authenticity certificate'},
          {icon: 'warranty', title: '1-year warranty card'},
        ],
        faq: [
          {q: 'Is the Oslo real leather?', a: 'Yes. It is made of full-grain Crazy Horse cowhide and comes with a leather certificate.'},
          {q: 'What is the lining?', a: 'Polyester or suede. The lining is sent at random, so it cannot be chosen.'},
        ],
        waysTitle: 'Three ways to carry it.',
        waysText: [
          {moment: 'At work', title: 'Cards and receipts, separate.', text: 'Six slots, with a pocket behind and one in front.', promise: 'Certificate of authenticity in every box', icon: 'certificate'},
          {moment: 'On the road', title: 'Close to the body.', text: 'Only 1.8 in deep, with a strap you can adjust.', promise: '1-year usage warranty', icon: 'warranty'},
          {moment: 'In the evening', title: 'Everything you need, nothing else.', text: 'Phone, cards and keys in one slim bag.', promise: 'Free name engraving', icon: 'engraving'},
        ],
        closing: ['Travel light.', 'Keep it leather.'],
        heroAlt: 'Tan Oslo Sling Bag on a wooden table',
        captions: ['Reven embossed on the center panel.', '6 card slots inside.', 'Front compartment for your keys.', 'Hand strap at the back.'],
        lifestyleAlts: ['Tan Oslo Sling Bag worn across the body', 'Man in a dark jacket wearing the tan Oslo Sling Bag'],
      },
      ID: {
        headline: ['Ringan dibawa.', 'Rapi isinya.', 'Kulit asli seutuhnya.'],
        lead: 'Slingbag ramping dari kulit sapi Crazy Horse, dengan ruang depan yang cepat dibuka dan enam slot kartu.',
        points: ['Kulit sapi asli', 'Garansi 1 tahun', 'Buatan Indonesia'],
        story: {title: 'Bentuk simpel, karakter kuat.', text: 'Kulit sapi Crazy Horse dengan panel tengah menonjol, ring yang kokoh, dan resleting yang awet.'},
        features: {
          title: 'Kenapa Oslo selalu jadi pilihan pertama.',
          items: [
            {icon: 'hide', title: 'Kulit sapi Crazy Horse', text: 'Kulit full-grain dengan gradasi warna alami.'},
            {icon: 'strap', title: 'Tali panjang adjustable', text: 'Atur sesuai tinggi badan, nyaman diselempang.'},
            {icon: 'cards', title: '6 slot kartu', text: 'Dengan ruang kecil di belakang dan ruang nota di depan.'},
            {icon: 'compartments', title: 'Ruang depan praktis', text: 'Kunci keluar masuk tanpa membuka tas.'},
            {icon: 'size', title: '23 × 4,5 × 16 cm', text: 'Ramping menempel di badan.'},
          ],
        },
        box: [
          {icon: 'tote', title: 'Oslo Sling Bag'},
          {icon: 'box', title: 'Box Reven'},
          {icon: 'bag', title: 'Dust bag'},
          {icon: 'certificate', title: 'Sertifikat keaslian'},
          {icon: 'warranty', title: 'Kartu garansi 1 tahun'},
        ],
        faq: [
          {q: 'Apakah Oslo kulit asli?', a: 'Ya. Bahannya kulit sapi full-grain Crazy Horse dan disertai sertifikat kulit.'},
          {q: 'Apa bahan bagian dalamnya?', a: 'Polyester atau suede. Dikirim random, jadi tidak bisa dipilih.'},
        ],
        waysTitle: 'Tiga momen, satu tas.',
        waysText: [
          {moment: 'Saat bekerja', title: 'Kartu dan nota terpisah.', text: 'Enam slot, dengan ruang di belakang dan di depannya.', promise: 'Sertifikat keaslian di setiap box', icon: 'certificate'},
          {moment: 'Di perjalanan', title: 'Menempel di badan.', text: 'Tebalnya hanya 4,5 cm dan talinya bisa diatur.', promise: 'Garansi pemakaian 1 tahun', icon: 'warranty'},
          {moment: 'Malam hari', title: 'Bawa yang perlu saja.', text: 'HP, kartu, dan kunci dalam satu tas ramping.', promise: 'Gratis grafir nama', icon: 'engraving'},
        ],
        closing: ['Bawa ringan,', 'tetap kulit asli.'],
        heroAlt: 'Oslo Sling Bag warna Tan di atas meja kayu',
        captions: ['Emboss Reven di panel tengah.', '6 slot kartu di dalam.', 'Ruang depan untuk kunci.', 'Strap tangan di belakang.'],
        lifestyleAlts: ['Oslo Sling Bag tan dipakai selempang', 'Pria berjas gelap memakai Oslo Sling Bag tan'],
      },
    },
  },
  'sadewa-multibag': {
    ...photos('sadewa-multibag'),
    leathers: leathers('sadewa-multibag', {'47810911797302': 'black', '47810911830070': 'brown', '47810911862838': 'tan'}),
    text: {
      EN: {
        headline: ['Classic outside.', 'Capable inside.', 'Calm all day.'],
        lead: 'A cowhide sling bag with two roomy compartments, six card slots and space for a 7-inch tablet.',
        points: ['Genuine cowhide', '1-year warranty', 'Made in Indonesia'],
        story: {title: 'Named after a wayang figure.', text: 'Sadewa takes its name from a dignified character in Indonesian shadow-puppet tales. The bag is just as composed.'},
        features: {
          title: 'Why the Sadewa carries the day.',
          items: [
            {icon: 'hide', title: 'Two kinds of cowhide', text: 'Crazy Horse for Tan and Brown, smooth Nappa for Black.'},
            {icon: 'compartments', title: '2 roomy compartments', text: 'Divided inside, with a small zip pocket.'},
            {icon: 'cards', title: '6 card slots', text: 'Cards and cash stay in sight and in order.'},
            {icon: 'strap', title: 'Sling bag or handbag', text: 'A wide adjustable strap and a side handle.'},
            {icon: 'size', title: '10 × 4.3 × 6.1 in', text: '25.5 × 11 × 15.5 cm. Made by hand, so 1–2 cm can differ.'},
          ],
        },
        box: [
          {icon: 'tote', title: 'Sadewa Multibag'},
          {icon: 'box', title: 'Reven box'},
          {icon: 'bag', title: 'Dust bag'},
          {icon: 'certificate', title: 'Authenticity certificate'},
          {icon: 'warranty', title: '1-year warranty card'},
        ],
        faq: [
          {q: 'Is the Sadewa real leather?', a: 'Yes. Tan and Brown are Crazy Horse cowhide, Black is Nappa cowhide. A certificate of authenticity is included.'},
          {q: 'Does a tablet fit?', a: 'A 7-inch mini tablet fits. The bag measures 10 × 4.3 × 6.1 in (25.5 × 11 × 15.5 cm). Each piece is handmade, so sizes can vary by 1–2 cm.'},
        ],
        waysTitle: 'Three ways to carry it.',
        waysText: [
          {moment: 'At work', title: 'Room for a small tablet.', text: 'A 7-inch tablet, cards and cables fit side by side.', promise: 'Certificate of authenticity in every box', icon: 'certificate'},
          {moment: 'On the road', title: 'A wide strap for long days.', text: 'It spreads the weight and adjusts to your height.', promise: '1-year usage warranty', icon: 'warranty'},
          {moment: 'In the evening', title: 'From sling bag to handbag.', text: 'Use the side handle when the strap feels too casual.', promise: 'Free name engraving', icon: 'engraving'},
        ],
        closing: ['Room for the day.', 'Calm on the shoulder.'],
        heroAlt: 'Tan Sadewa Multibag on a wooden table',
        captions: ['Front pocket for your phone.', '6 card slots, cards in sight.', 'Roomy divided compartments.', 'Hand strap at the back.'],
        lifestyleAlts: ['Man reading at a café with the tan Sadewa Multibag on the table', 'Man in a navy jacket wearing the black Sadewa Multibag'],
      },
      ID: {
        headline: ['Klasik di luar.', 'Lega di dalam.', 'Tenang seharian.'],
        lead: 'Slingbag kulit sapi dengan dua ruang utama, enam slot kartu, dan tempat untuk tablet 7 inci.',
        points: ['Kulit sapi asli', 'Garansi 1 tahun', 'Buatan Indonesia'],
        story: {title: 'Dinamai dari tokoh wayang.', text: 'Sadewa terinspirasi dari tokoh pewayangan yang penuh wibawa. Tasnya pun tampil setenang itu.'},
        features: {
          title: 'Kenapa Sadewa kuat menemani seharian.',
          items: [
            {icon: 'hide', title: 'Dua jenis kulit sapi', text: 'Crazy Horse untuk Tan dan Cokelat, Nappa halus untuk Hitam.'},
            {icon: 'compartments', title: '2 ruang utama luas', text: 'Bersekat, dengan satu ruang kecil beresleting.'},
            {icon: 'cards', title: '6 slot kartu', text: 'Kartu dan uang terlihat dan tertata.'},
            {icon: 'strap', title: 'Slingbag atau handbag', text: 'Tali lebar adjustable dan handle samping.'},
            {icon: 'size', title: '25,5 × 11 × 15,5 cm', text: 'Buatan tangan, jadi ukuran bisa berbeda 1–2 cm.'},
          ],
        },
        box: [
          {icon: 'tote', title: 'Sadewa Multibag'},
          {icon: 'box', title: 'Box Reven'},
          {icon: 'bag', title: 'Dust bag'},
          {icon: 'certificate', title: 'Sertifikat keaslian'},
          {icon: 'warranty', title: 'Kartu garansi 1 tahun'},
        ],
        faq: [
          {q: 'Apakah Sadewa kulit asli?', a: 'Ya. Tan dan Cokelat memakai kulit sapi Crazy Horse, Hitam memakai kulit sapi Nappa. Sertifikat keaslian sudah termasuk.'},
          {q: 'Apakah tablet muat?', a: 'Tablet mini 7 inci muat. Ukuran tas 25,5 × 11 × 15,5 cm. Karena buatan tangan, ukuran bisa berbeda 1–2 cm.'},
        ],
        waysTitle: 'Tiga momen, satu tas.',
        waysText: [
          {moment: 'Saat bekerja', title: 'Muat tablet kecil.', text: 'Tablet 7 inci, kartu, dan kabel bisa berdampingan.', promise: 'Sertifikat keaslian di setiap box', icon: 'certificate'},
          {moment: 'Di perjalanan', title: 'Tali lebar untuk hari panjang.', text: 'Beban lebih merata dan panjangnya bisa diatur.', promise: 'Garansi pemakaian 1 tahun', icon: 'warranty'},
          {moment: 'Malam hari', title: 'Dari slingbag jadi handbag.', text: 'Pakai handle samping untuk tampilan lebih rapi.', promise: 'Gratis grafir nama', icon: 'engraving'},
        ],
        closing: ['Lega seharian,', 'siap setiap hari.'],
        heroAlt: 'Sadewa Multibag warna Tan di atas meja kayu',
        captions: ['Ruang depan untuk HP.', '6 slot kartu yang mudah dilihat.', 'Ruang utama luas dan bersekat.', 'Strap tangan di belakang.'],
        lifestyleAlts: ['Pria membaca di kafe dengan Sadewa Multibag tan di meja', 'Pria berjaket navy memakai Sadewa Multibag hitam'],
      },
    },
  },
};

/** Undefined when the product has no landing page, or none in this language. */
export function getLandingPage(handle: string, language: string): LandingPage | undefined {
  if (!Object.hasOwn(LANDING_PAGES, handle) || (language !== 'EN' && language !== 'ID')) return undefined;
  const {text, ...rest} = LANDING_PAGES[handle];
  return {...rest, ...text[language]};
}
