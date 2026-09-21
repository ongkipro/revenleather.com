export interface CollectionNavItem {
  title: string;
  handle: string;
  count: number;
  description: string;
  image: string;
  featuredProduct?: {
    title: string;
    handle: string;
  };
}

export const COLLECTIONS_NAV: CollectionNavItem[] = [
  {
    title: 'Handbag & Clutch',
    handle: 'handbag-clutch',
    count: 24,
    description: 'Koleksi clutch dan handbag pria berbahan 100% kulit sapi asli premium. Dirancang berkarakter maskulin untuk esensial harian dan gaya formal bergaransi resmi 1 tahun.',
    image: 'https://cdn.shopify.com/s/files/1/0779/4281/6822/collections/handbag-clutch.webp?v=1790005357',
    featuredProduct: {title: 'Reven Adam Clutch Bag', handle: 'adam-clutch-bag'},
  },
  {
    title: 'Sling Bag',
    handle: 'sling-bag',
    count: 19,
    description: 'Tas selempang dan crossbody pria berbahan kulit sapi asli pilihan. Tangguh, fungsional, dan ergonomis untuk kenyamanan mobilitas harian dengan garansi 1 tahun.',
    image: 'https://cdn.shopify.com/s/files/1/0779/4281/6822/collections/sling-bag.webp?v=1790005400',
    featuredProduct: {title: 'Reven Bima Sling Bag', handle: 'bima-slingbag'},
  },
  {
    title: 'Dompet & Wallet',
    handle: 'dompet-wallet',
    count: 15,
    description: 'Dompet pria bifold dan panjang dari 100% kulit sapi asli berkualitas. Presisi buatan tangan pengrajin lokal dengan patina alami yang elegan dan awet bertahun-tahun.',
    image: 'https://cdn.shopify.com/s/files/1/0779/4281/6822/collections/dompet-wallet.webp?v=1790005409',
    featuredProduct: {title: 'Reven Bilfold Wallet', handle: 'bilfold-wallet'},
  },
  {
    title: 'Aksesoris Kulit',
    handle: 'aksesoris-kulit',
    count: 5,
    description: 'Aksesoris esensial pria berbahan kulit sapi asli: ID card holder kerja, dompet kartu, hingga leather balm alami untuk menjaga ketahanan produk kulit Anda.',
    image: 'https://cdn.shopify.com/s/files/1/0779/4281/6822/collections/aksesoris-kulit.webp?v=1790005413',
    featuredProduct: {title: 'Reven Batara ID Card Holder', handle: 'batara-id-card'},
  },
  {
    title: 'Ikat Pinggang / Belt',
    handle: 'ikat-pinggang-belt',
    count: 5,
    description: 'Ikat pinggang pria 100% kulit sapi asli satu lapis utuh tanpa sambungan. Dilengkapi kepala gesper logam solid anti karat yang tangguh dan tahan lama.',
    image: 'https://cdn.shopify.com/s/files/1/0779/4281/6822/collections/ikat-pinggang-belt.webp?v=1790005422',
    featuredProduct: {title: 'Reven Bisma Belt', handle: 'bisma-belt'},
  },
  {
    title: 'Waist Bag',
    handle: 'waist-bag',
    count: 4,
    description: 'Tas pinggang dan dada maskulin berbahan kulit sapi asli premium. Kompak, praktis, dan aman untuk menyimpan esensial berharga saat beraktivitas aktif.',
    image: 'https://cdn.shopify.com/s/files/1/0779/4281/6822/collections/waist-bag.webp?v=1790005425',
    featuredProduct: {title: 'Reven Broto Waist Bag', handle: 'broto-waistbag'},
  },
  {
    title: 'Laptop Sleeve',
    handle: 'laptop-sleeve',
    count: 3,
    description: 'Sleeve laptop pelindung elegan berbahan kulit sapi asli dengan lapisan dalam lembut anti gores. Tersedia untuk ukuran 13 hingga 15 inci bergaransi resmi 1 tahun.',
    image: 'https://cdn.shopify.com/s/files/1/0779/4281/6822/collections/laptop-sleeve.webp?v=1790005428',
    featuredProduct: {title: 'Reven Asgard Leather Laptop Bag', handle: 'asgard-tas-laptop'},
  },
  {
    title: 'Backpack / Tas Ransel',
    handle: 'backpack-tas-ransel',
    count: 3,
    description: 'Tas ransel kulit sapi asli berkapasitas besar dengan kompartemen laptop khusus. Pilihan sempurna untuk kerja dinas, bisnis, maupun traveling harian.',
    image: 'https://cdn.shopify.com/s/files/1/0779/4281/6822/collections/backpack-tas-ransel.webp?v=1790005435',
    featuredProduct: {title: 'Reven Osiris Backpack', handle: 'osiris-backpack'},
  },
  {
    title: 'Totebag',
    handle: 'totebag',
    count: 1,
    description: 'Tas tote bag kulit pria berdaya tampung luas dengan saku multifungsi. Menghadirkan siluet modern minimalis yang kokoh untuk berbagai aktivitas harian.',
    image: 'https://cdn.shopify.com/s/files/1/0779/4281/6822/collections/totebag.webp?v=1790005439',
    featuredProduct: {title: 'Reven Arcen Multi-Pocket Totebag', handle: 'arcen-multi-pocket-totebag'},
  },
  {
    title: 'Layanan Kustom / Custom Service',
    handle: 'layanan-kustom',
    count: 1,
    description: 'Layanan personalisasi grafir nama dan inisial menggunakan mesin laser presisi tinggi. Hadirkan sentuhan eksklusif permanen pada produk kulit asli Reven Leather.',
    image: 'https://cdn.shopify.com/s/files/1/0779/4281/6822/collections/layanan-kustom.webp?v=1790005443',
    featuredProduct: {title: 'Layanan Grafir Nama Laser', handle: 'grafir-nama'},
  },
];
