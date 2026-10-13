import type {LanguageCode} from './i18n';

export interface StorefrontTranslations {
  nav: {
    collections: string;
    allCollections: string;
    archive: string;
    atelier: string;
    heritage: string;
    craftsmanship: string;
    warranty: string;
    leatherCare: string;
    contact: string;
    laserService: string;
    search: string;
    bag: string;
    marketSelector: string;
    currency: string;
    language: string;
  };
  product: {
    addToBag: string;
    addingToBag: string;
    soldOut: string;
    unavailable: string;
    selectColor: string;
    selectSize: string;
    quantity: string;
    colorLabel: string;
    sizeLabel: string;
    inStock: string;
    freeShippingBadge: string;
    warrantyBadge: string;
    leatherBadge: string;
    handcraftedBadge: string;
    laserEngravingTitle: string;
    laserEngravingSubtitle: string;
    laserEngravingInputLabel: string;
    laserEngravingPlaceholder: string;
    laserEngravingNote: string;
    relatedCreationsTitle: string;
    relatedCreationsSubtitle: string;
    viewAllCreations: string;
    secureCheckoutGuarantee: string;
    dispatchNote: string;
  };
  accordions: {
    specsTitle: string;
    featuresTitle: string;
    packagingTitle: string;
    warrantyTitle: string;
    careTitle: string;
    unboxingLabel: string;
    warrantyCoverageLabel: string;
    defaultWarrantyText: string;
    careIntro: string;
    careTip1: string;
    careTip2: string;
    careTip3: string;
    careTip4: string;
    fallbackDescriptionTitle: string;
  };
  cart: {
    bagTitle: string;
    emptyBagTitle: string;
    emptyBagSubtitle: string;
    exploreArchive: string;
    subtotal: string;
    checkoutDisclaimer: string;
    proceedCheckout: string;
    viewFullBag: string;
    remove: string;
    freeGiftUnlock: string;
    freeShippingUnlock: string;
    freeShippingQualified: string;
    orderNotesLabel: string;
    orderNotesPlaceholder: string;
  };
  footer: {
    heritageHeadline: string;
    heritageDescription: string;
    addressLabel: string;
    atelierHours: string;
    curatedCollections: string;
    atelierServices: string;
    rightsReserved: string;
    privacyPolicy: string;
    termsOfService: string;
    warrantyPolicy: string;
    shippingPolicy: string;
    tagline: string;
  };
  modal: {
    title: string;
    subtitle: string;
    tabMarket: string;
    tabLanguage: string;
    searchPlaceholder: string;
    noResults: string;
    active: string;
    poweredBy: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, StorefrontTranslations> = {
  EN: {
    nav: {
      collections: 'Collections',
      allCollections: 'All Collections',
      archive: 'All Products Archive',
      atelier: 'The Atelier',
      heritage: 'Our Heritage & Story',
      craftsmanship: 'Materials & Craftsmanship',
      warranty: '1-Year Official Warranty',
      leatherCare: 'Leather Care & Maintenance',
      contact: 'Contact & Atelier Inquiries',
      laserService: 'Laser Monogramming Service',
      search: 'Search artisanal pieces...',
      bag: 'Shopping Bag',
      marketSelector: 'Market & Currency',
      currency: 'Currency',
      language: 'Language',
    },
    product: {
      addToBag: 'Add to Bag',
      addingToBag: 'Adding to Bag...',
      soldOut: 'Sold Out',
      unavailable: 'Unavailable',
      selectColor: 'Select Color',
      selectSize: 'Select Size',
      quantity: 'Quantity',
      colorLabel: 'Color',
      sizeLabel: 'Size',
      inStock: 'In Stock & Ready to Dispatch',
      freeShippingBadge: 'Free Worldwide Express Delivery',
      warrantyBadge: '1-Year Master Craftsman Warranty',
      leatherBadge: '100% Full-Grain Natural Cowhide',
      handcraftedBadge: 'Handcrafted in Malang, East Java',
      laserEngravingTitle: 'Bespoke Laser Monogramming',
      laserEngravingSubtitle:
        'Personalize with custom initials or your name, precision laser-engraved permanently into the leather.',
      laserEngravingInputLabel: 'Enter Initials / Name (Max 15 Characters):',
      laserEngravingPlaceholder: 'E.G. ALEXANDER W.',
      laserEngravingNote:
        'Uppercase letters, numbers, and spaces. Permanently debossed by CNC laser into the hide.',
      relatedCreationsTitle: 'Curated Recommendations',
      relatedCreationsSubtitle:
        'Complements handcrafted from identical hides and finishes by our artisans.',
      viewAllCreations: 'View All Atelier Pieces',
      secureCheckoutGuarantee: 'Direct official Shopify Payments secure checkout.',
      dispatchNote: 'Dispatched within 24 hours in luxury presentation box.',
    },
    accordions: {
      specsTitle: 'Material & Specifications',
      featuresTitle: 'Key Architectural Features',
      packagingTitle: 'Packaging & 1-Year Warranty',
      warrantyTitle: '1-Year Official Warranty Coverage',
      careTitle: 'Leather Care & Preservation Guide',
      unboxingLabel: 'Unboxing Inclusions:',
      warrantyCoverageLabel: 'Official Warranty Coverage:',
      defaultWarrantyText:
        'Every piece from Reven Leather is protected by an official 1-Year Global Warranty covering leather grain integrity, seam stitching, and zipper mechanisms. Crafted to endure a lifetime of daily carry.',
      careIntro:
        'Natural full-grain cowhide develops a rich, personal patina over time. Follow these recommendations to maintain its suppleness and luster:',
      careTip1: 'Dust regularly with a dry microfiber cloth or soft horsehair brush.',
      careTip2:
        'Apply natural leather balm or beeswax conditioner every 2–3 months to replenish essential hide moisture.',
      careTip3:
        'If exposed to water, blot gently with a dry cotton cloth and let air-dry naturally away from direct heaters or intense sunlight.',
      careTip4:
        'Store in a cool, ventilated room using the provided breathable cotton dust bag.',
      fallbackDescriptionTitle: 'Product Description & Specifications',
    },
    cart: {
      bagTitle: 'Atelier Shopping Bag',
      emptyBagTitle: 'Your Shopping Bag is Empty',
      emptyBagSubtitle:
        'Discover our timeless handcrafted leather goods meticulously made by master artisans.',
      exploreArchive: 'Explore Collections',
      subtotal: 'Subtotal:',
      checkoutDisclaimer:
        'Taxes and shipping calculated at checkout. Backed by 1-year warranty.',
      proceedCheckout: 'Proceed to Checkout',
      viewFullBag: 'View Full Bag & Summary',
      remove: 'Remove',
      freeGiftUnlock: 'Add to receive Complimentary Leather Gift',
      freeShippingUnlock: 'Add to unlock Free Express Delivery',
      freeShippingQualified: 'You have unlocked Free Express Delivery',
      orderNotesLabel: 'Order Notes & Gift Inscriptions (Optional)',
      orderNotesPlaceholder:
        'Special requests, delivery instructions, or gift messages...',
    },
    footer: {
      heritageHeadline: 'CV REVEN KREATIF INDUSTRI',
      heritageDescription:
        'Dedicated atelier for 100% authentic full-grain cowhide (Waxed Crazy Horse, Pull-Up, and Napa) backed by a 1-year global craftsmanship warranty.',
      addressLabel:
        'Jl. Pahlawan I No. 90, Karangrejo, Bululawang, Malang Regency, East Java 65171, Indonesia',
      atelierHours: 'Monday – Saturday: 08:00 – 17:00 (GMT+7)',
      curatedCollections: 'Curated Collections',
      atelierServices: 'Atelier & Services',
      rightsReserved: '© 2026 REVEN LEATHER. CV REVEN KREATIF INDUSTRI.',
      privacyPolicy: 'Privacy Policy',
      termsOfService: 'Terms of Service',
      warrantyPolicy: 'Refund & Warranty Policy',
      shippingPolicy: 'Worldwide Shipping Policy',
      tagline: 'Handcrafted Genuine Leather Goods',
    },
    modal: {
      title: 'Localization & Currency',
      subtitle: 'Select your market, checkout currency, and storefront language.',
      tabMarket: 'Market & Currency',
      tabLanguage: 'Storefront Language',
      searchPlaceholder: 'Search country, code, or currency (e.g. ID, AED, Euro)...',
      noResults: 'No matching country found.',
      active: 'Active',
      poweredBy: 'Powered by Shopify Markets',
    },
  },

  ID: {
    nav: {
      collections: 'Koleksi Kulit',
      allCollections: 'Semua Koleksi',
      archive: 'Katalog Seluruh Produk',
      atelier: 'Tentang Atelier',
      heritage: 'Sejarah & Dedikasi Kami',
      craftsmanship: 'Material & Keahlian Pengrajin',
      warranty: 'Garansi Resmi 1 Tahun',
      leatherCare: 'Panduan Perawatan Kulit Asli',
      contact: 'Kontak & Konsultasi Atelier',
      laserService: 'Layanan Grafir Laser Nama',
      search: 'Cari karya kulit sapi asli...',
      bag: 'Keranjang Belanja',
      marketSelector: 'Wilayah & Mata Uang',
      currency: 'Mata Uang',
      language: 'Bahasa',
    },
    product: {
      addToBag: 'Tambah ke Keranjang',
      addingToBag: 'Menambahkan...',
      soldOut: 'Habis Terjual',
      unavailable: 'Tidak Tersedia',
      selectColor: 'Pilih Warna',
      selectSize: 'Pilih Ukuran',
      quantity: 'Jumlah',
      colorLabel: 'Pilihan Warna',
      sizeLabel: 'Ukuran',
      inStock: 'Stok Tersedia & Siap Kirim Hari Ini',
      freeShippingBadge: 'Gratis Pengiriman Seluruh Indonesia',
      warrantyBadge: 'Garansi Resmi Pengrajin 1 Tahun',
      leatherBadge: '100% Kulit Sapi Asli Berkualitas',
      handcraftedBadge: 'Karya Asli Pengrajin Bululawang, Malang',
      laserEngravingTitle: 'Layanan Grafir Laser Nama Eksklusif',
      laserEngravingSubtitle:
        'Personalisasikan nama atau inisial Anda, diukir permanen dengan teknologi CNC laser berpresisi tinggi.',
      laserEngravingInputLabel: 'Masukkan Nama / Inisial (Maksimal 15 Karakter):',
      laserEngravingPlaceholder: 'CONTOH: RADEN ONGKI',
      laserEngravingNote:
        'Huruf kapital, angka, dan spasi. Terukir permanen langsung di lapisan kulit sapi.',
      relatedCreationsTitle: 'Rekomendasi Pilihan Master Craftsman',
      relatedCreationsSubtitle:
        'Koleksi pelengkap dari material kulit dan sentuhan finishing yang senada.',
      viewAllCreations: 'Lihat Semua Koleksi Kulit',
      secureCheckoutGuarantee: 'Pembayaran resmi aman langsung via Shopify Checkout.',
      dispatchNote: 'Dikemas rapi dalam Hard Box Eksklusif & Sertifikat Keaslian.',
    },
    accordions: {
      specsTitle: 'Material & Spesifikasi Produk',
      featuresTitle: 'Fitur & Keunggulan Utama',
      packagingTitle: 'Kelengkapan Paket & Garansi 1 Tahun',
      warrantyTitle: 'Cakupan Garansi Resmi 1 Tahun',
      careTitle: 'Panduan Perawatan Kulit Sapi Asli',
      unboxingLabel: 'Isi Paket Pembelian:',
      warrantyCoverageLabel: 'Jaminan Garansi Resmi 1 Tahun:',
      defaultWarrantyText:
        'Setiap produk Reven Leather dilindungi garansi resmi 1 tahun mencakup keaslian 100% kulit sapi alami, ketahanan jahitan nilon presisi, dan kelancaran ritsleting YKK. Dirancang tangguh untuk pemakaian seumur hidup.',
      careIntro:
        'Kulit sapi asli jenis Crazy Horse, Pull-Up, dan Napa akan semakin bernilai estetika tinggi seiring pemakaian (patina). Ikuti anjuran perawatan berikut:',
      careTip1: 'Bersihkan debu harian dengan kain microfiber kering atau sikat bulu kuda yang halus.',
      careTip2:
        'Oleskan leather balsam atau kondisioner lilin lebah alami setiap 2–3 bulan agar kulit tetap lentur dan lembap.',
      careTip3:
        'Bila terkena air hujan atau cairan, seka lembut dengan kain katun kering dan angin-anginkan di tempat teduh (jangan dijemur terik matahari langsung).',
      careTip4:
        'Simpan di tempat kering dan bersirkulasi baik menggunakan dust bag pelindung yang telah kami sediakan.',
      fallbackDescriptionTitle: 'Deskripsi & Spesifikasi Produk',
    },
    cart: {
      bagTitle: 'Keranjang Belanja Atelier',
      emptyBagTitle: 'Keranjang Belanja Anda Kosong',
      emptyBagSubtitle:
        'Temukan aneka karya kulit sapi asli berkualitas buatan pengrajin terbaik kami di Malang.',
      exploreArchive: 'Jelajahi Koleksi',
      subtotal: 'Subtotal:',
      checkoutDisclaimer:
        'Pajak dan ongkos kirim dihitung saat checkout. Dilindungi garansi resmi 1 tahun.',
      proceedCheckout: 'Lanjut ke Pembayaran',
      viewFullBag: 'Lihat Ringkasan Keranjang',
      remove: 'Hapus',
      freeGiftUnlock: 'Belanja lagi untuk dapatkan Bonus Kulit Asli',
      freeShippingUnlock: 'Belanja lagi untuk Gratis Ongkir',
      freeShippingQualified: 'Anda berhak mendapatkan Gratis Ongkir',
      orderNotesLabel: 'Catatan Pesanan & Permintaan Khusus (Opsional)',
      orderNotesPlaceholder:
        'Pesan pengiriman khusus, ucapan kartu hadiah, dll...',
    },
    footer: {
      heritageHeadline: 'CV REVEN KREATIF INDUSTRI',
      heritageDescription:
        'Atelier manufaktur spesialis 100% kulit sapi asli (Crazy Horse, Pull-Up, dan Napa) bergaransi resmi 1 tahun untuk pasar Indonesia dan mancanegara.',
      addressLabel:
        'Jl. Pahlawan I No. 90, Karangrejo, Bululawang, Kabupaten Malang, Jawa Timur 65171, Indonesia',
      atelierHours: 'Senin – Sabtu: 08:00 – 17:00 WIB',
      curatedCollections: 'Kategori Pilihan',
      atelierServices: 'Layanan & Bantuan',
      rightsReserved: '© 2026 REVEN LEATHER. CV REVEN KREATIF INDUSTRI.',
      privacyPolicy: 'Kebijakan Privasi',
      termsOfService: 'Syarat & Ketentuan',
      warrantyPolicy: 'Kebijakan Pengembalian & Garansi',
      shippingPolicy: 'Kebijakan Pengiriman',
      tagline: 'Karya Kulit Sapi Asli Berkualitas Indonesia',
    },
    modal: {
      title: 'Wilayah & Mata Uang Toko',
      subtitle: 'Sesuaikan pasar belanja, mata uang checkout, dan bahasa antarmuka.',
      tabMarket: 'Pasar & Mata Uang',
      tabLanguage: 'Pilihan Bahasa',
      searchPlaceholder: 'Cari negara, kode, atau mata uang (cth. ID, Rupiah, USD)...',
      noResults: 'Negara tidak ditemukan.',
      active: 'Aktif',
      poweredBy: 'Didukung oleh Shopify Markets',
    },
  },

  AR: {
    nav: {
      collections: 'التشكيلات الجلدية',
      allCollections: 'جميع التشكيلات',
      archive: 'أرشيف جميع المنتجات',
      atelier: 'عن الورشة الحرفية',
      heritage: 'تراثنا وقصتنا الحرفية',
      craftsmanship: 'المواد ودقة الصنعة',
      warranty: 'ضمان رسمي لمدة عام كامل',
      leatherCare: 'دليل العناية بالجلد الطبيعي',
      contact: 'تواصل مع الورشة الحرفية',
      laserService: 'خدمة نقش الاسم بالليزر',
      search: 'ابحث عن القطع الجلدية المصنوعة يدوياً...',
      bag: 'حقيبة التسوق',
      marketSelector: 'السوق والعملة',
      currency: 'العملة',
      language: 'اللغة',
    },
    product: {
      addToBag: 'أضف إلى الحقيبة',
      addingToBag: 'جاري الإضافة...',
      soldOut: 'نفدت الكمية',
      unavailable: 'غير متوفر',
      selectColor: 'اختر اللون',
      selectSize: 'اختر المقاس',
      quantity: 'الكمية',
      colorLabel: 'اللون',
      sizeLabel: 'المقاس',
      inStock: 'متوفر وجاهز للشحن الفوري',
      freeShippingBadge: 'شحن سريع مجاني لجميع الطلبات',
      warrantyBadge: 'ضمان الحرفي المعتمد لمدة عام كامل',
      leatherBadge: '100% جلد بقري طبيعي فاخر',
      handcraftedBadge: 'صنع يدوي متقن في مالانج، جاوة الشرقية',
      laserEngravingTitle: 'نقش ليزر مخصص للمونوغرام',
      laserEngravingSubtitle:
        'أضف طابعك الشخصي بحفر اسمك أو حروفك الأولى بالليزر بدقة متناهية ودائمة على الجلد الطبيعي.',
      laserEngravingInputLabel: 'أدخل الاسم أو الحروف الأولى (بحد أقصى 15 حرفاً):',
      laserEngravingPlaceholder: 'مثال: AHMED K.',
      laserEngravingNote:
        'حروف كبيرة وأرقام ومسافات. حفر دائم بتقنية CNC ليزر داخل مسام الجلد.',
      relatedCreationsTitle: 'إبداعات مختارة وموصى بها',
      relatedCreationsSubtitle:
        'قطع تكميلية مصنوعة يدوياً من نفس الجلود الطبيعية وتشطيبات ورشتنا.',
      viewAllCreations: 'استعرض جميع القطع الحرفية',
      secureCheckoutGuarantee: 'دفع رسمي آمن ومشفر عبر بوابة Shopify Payments.',
      dispatchNote: 'يتم الشحن خلال 24 ساعة في صندوق فاخر مناسب للإهداء.',
    },
    accordions: {
      specsTitle: 'المواصفات الفنية والمواد',
      featuresTitle: 'أبرز المميزات والتصميم',
      packagingTitle: 'التغليف والضمان لمدة عام',
      warrantyTitle: 'تفاصيل الضمان الرسمي لمدة عام',
      careTitle: 'دليل العناية بالجلد والحفاظ عليه',
      unboxingLabel: 'محتويات الصندوق الفاخر:',
      warrantyCoverageLabel: 'تغطية الضمان المعتمد:',
      defaultWarrantyText:
        'كل قطعة من ريفين ليزر محمية بضمان رسمي عالمي لمدة عام كامل يغطي سلامة حبيبات الجلد الطبيعي، ومتانة الخياطة، وسلاسة السحابات. صُممت لتدوم مدى الحياة.',
      careIntro:
        'يطور الجلد البقري الطبيعي طبقة عتيقة مميزة (باتينا) مع مرور الوقت. اتبع هذه النصائح للحفاظ على ليونته ورونقه:',
      careTip1: 'امسح الغبار بانتظام باستخدام قطعة قماش ناعمة أو فرشاة شعر الخيل.',
      careTip2:
        'استخدم بلسم الجلد الطبيعي أو شمع العسل كل شهرين إلى ثلاثة أشهر لتغذية الجلد وترطيبه.',
      careTip3:
        'في حال تعرضه للماء، جففه برفق بقطعة قماش قطنية ودعه يجف في مكان جيد التهوية بعيداً عن حرارة الشمس المباشرة.',
      careTip4:
        'احفظ القطعة في مكان جاف داخل كيس القماش القطني المرفق الذي يسمح بمرور الهواء.',
      fallbackDescriptionTitle: 'وصف المنتج والمواصفات الفنية',
    },
    cart: {
      bagTitle: 'حقيبة التسوق الخاصة بك',
      emptyBagTitle: 'حقيبة التسوق فارغة حالياً',
      emptyBagSubtitle:
        'اكتشف مجموعتنا الخالدة من المصنوعات الجلدية الطبيعية المصنوعة يدوياً بحرفية تامة.',
      exploreArchive: 'استعرض التشكيلات',
      subtotal: 'المجموع الفرعي:',
      checkoutDisclaimer:
        'تُحسب الضرائب وتكاليف الشحن عند إتمام الطلب. مدعوم بضمان لمدة عام كامل.',
      proceedCheckout: 'المتابعة إلى الدفع الآمن',
      viewFullBag: 'عرض حقيبة التسوق الكاملة',
      remove: 'إزالة',
      freeGiftUnlock: 'أضف المزيد للحصول على هدية جلدية فاخرة',
      freeShippingUnlock: 'أضف المزيد للحصول على الشحن السريع المجاني',
      freeShippingQualified: 'لقد حصلت على الشحن السريع المجاني',
      orderNotesLabel: 'ملاحظات الطلب أو الإهداء (اختياري)',
      orderNotesPlaceholder:
        'أي تعليمات خاصة للتوصيل أو رسالة هدية مخصصة...',
    },
    footer: {
      heritageHeadline: 'مؤسسة ريفين للصناعات الإبداعية (CV REVEN KREATIF INDUSTRI)',
      heritageDescription:
        'ورشة حرفية متخصصة في المشغولات الجلدية الطبيعية 100% (كريزي هورس، بول أب، ونابا) بضمان حرفي عالمي لمدة عام كامل.',
      addressLabel:
        'شارع باهلاوان 1 رقم 90، كارانجريجو، بولولاوانغ، مالانج، جاوة الشرقية 65171، إندونيسيا',
      atelierHours: 'الاثنين – السبت: 08:00 – 17:00 (توقيت غرب إندونيسيا)',
      curatedCollections: 'التشكيلات المميزة',
      atelierServices: 'خدمات الورشة والدعم',
      rightsReserved: '© 2026 ريفين ليزر. جميع الحقوق محفوظة.',
      privacyPolicy: 'سياسة الخصوصية',
      termsOfService: 'شروط الخدمة',
      warrantyPolicy: 'سياسة الضمان والاسترجاع',
      shippingPolicy: 'سياسة الشحن الدولي',
      tagline: 'مصنوعات جلدية أصلية وفاخرة صنعت لتدوم',
    },
    modal: {
      title: 'السوق والعملة',
      subtitle: 'اختر بلدك، وعملة الدفع، ولغة عرض المتجر المفضلة.',
      tabMarket: 'السوق والعملة',
      tabLanguage: 'لغة المتجر',
      searchPlaceholder: 'ابحث عن الدولة أو الرمز أو العملة (مثال: درهم، ريال، USD)...',
      noResults: 'لم يتم العثور على الدولة المطلوبة.',
      active: 'نشط',
      poweredBy: 'بدعم من Shopify Markets',
    },
  },
};

export function getTranslations(lang: LanguageCode = 'EN'): StorefrontTranslations {
  return TRANSLATIONS[lang] || TRANSLATIONS.EN;
}
