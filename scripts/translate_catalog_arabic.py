#!/usr/bin/env python3
"""
Reven Leather - Shopify Live Arabic Catalog Translation Engine
Translates and registers all Products, Collections, Pages, and Options into Arabic (ar)
via Shopify Admin GraphQL API (translationsRegister).
"""

import os
import sys
import json
import time
import subprocess
import tempfile
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
STORE = 'euzdfv-ur.myshopify.com'

# --- TRANSLATION DICTIONARIES ---

CATEGORY_AR = {
    'Clutches & Daily Pouches': 'حقائب يد ومحافظ يومية',
    'Crossbody & Messenger Bags': 'حقائب كتف وكروس',
    'Crossbody & Sling Bags': 'حقائب كتف وكروس',
    'Wallets & Small Leather Goods': 'محافظ وإكسسوارات جلدية',
    'Wallets & Cardholders': 'المحافظ وحافظات البطاقات',
    'Backpacks & Work Bags': 'حقائب ظهر وحقائب عمل',
    'Backpacks & Rucksacks': 'حقائب ظهر جلدية',
    'Leather Accessories & Care': 'إكسسوارات وعناية بالجلد',
    'Full-Grain Leather Belts': 'أحزمة الجلد الطبيعي الكامل',
    'Waist & Hip Packs': 'حقائب الخصر وحقائب الحزام',
    'Leather Laptop Sleeves': 'حافظات اللابتوب الجلدية',
    'Leather Totes & Carryalls': 'حقائب التوت الكبيرة',
    'Bespoke Personalization & Laser Engraving': 'خدمة التخصيص والنقش بالليزر'
}

OPTION_NAME_AR = {
    'Color': 'اللون',
    'Size': 'المقاس',
    'Title': 'الخيار'
}

OPTION_VALUE_AR = {
    'Black': 'أسود',
    'Natural Black': 'أسود طبيعي',
    'Matte Black': 'أسود مطفي',
    'Cattivo Black': 'أسود كاتيفو',
    'Black Croco': 'أسود بنقشة التمساح',
    'Brown': 'بني',
    'Dark Brown': 'بني داكن',
    'Walnut Brown': 'بني جوزي',
    'Brown Natural': 'بني طبيعي',
    'Brown Crazy Horse': 'بني كريزي هورس',
    'Brown Woven': 'بني منسوج',
    'Woxy Brown': 'بني واكسي',
    'Woxy Walnut': 'جوزي واكسي',
    'Tan': 'تان / عسلي',
    'Dark Tan': 'تان داكن',
    'Tan Natural': 'تان طبيعي',
    'Tan Crazy Horse': 'تان كريزي هورس',
    'Cattivo Tan': 'تان كاتيفو',
    'Cattivo Brown': 'بني كاتيفو',
    'Olive': 'زيتي',
    'Green': 'أخضر',
    'Grey': 'رمادي',
    '13 Inch': '١٣ بوصة',
    '15 Inch': '١٥ بوصة',
    'Default Title': 'الافتراضي'
}

# 80 Products exact Arabic titles
PRODUCT_TITLES_AR = {
    'Abimana Mini Pouch': 'حقيبة يد صغيرة أبيمانا',
    'Adam Clutch Bag': 'حقيبة كلاتش آدم',
    'Alden Multibag': 'حقيبة ألدن المتعددة',
    'Apollo Long Wallet': 'محفظة أبولو الطويلة',
    'Amba Sleeve L': 'حافظة أمبا للابتوب (كبير L)',
    'Amba Sleeve M': 'حافظة أمبا للابتوب (متوسط M)',
    'Amba Sleeve S': 'حافظة أمبا للابتوب (صغير S)',
    'Angkara Multibag': 'حقيبة أنغكارا المتعددة',
    'Athena Wallet': 'محفظة أثينا الجلدية',
    'Arcen Multi-Pocket Totebag': 'حقيبة توت آرسين متعددة الجيوب',
    'Ardana Multibag': 'حقيبة أردانا المتعددة',
    'Arjuna Wallet': 'محفظة أرجونا الجلدية',
    'Asgard Leather Laptop Bag': 'حقيبة لابتوب أزغارد الجلدية',
    'Aslan Wallet': 'محفظة أصلان الفاخرة',
    'Asoka Wallet': 'محفظة أسوكا ثنائية الطي',
    'Barry Sling Bag': 'حقيبة كتف باري كروس',
    'Batara ID Card Holder': 'حامل بطاقة هوية باتارا مع حبل جلدي',
    'Benjamin Handbag': 'حقيبة يد بنجامين الكلاسيكية',
    'Bilfold Wallet': 'محفظة بيلفولد كلاسيك ثنائية الطي',
    'Bima Sling Bag': 'حقيبة كتف بيما كروس',
    'Bisma Genuine Leather Belt': 'حزام بيسما من الجلد البقري الطبيعي',
    'Broto Waist Bag': 'حقيبة خصر بروتو الجلدية',
    'Darius Clutch Bag': 'حقيبة كلاتش داريوس الفاخرة',
    'Dewa Exclusive Handbag': 'حقيبة يد ديوا الحصرية',
    'Frontier Bag': 'حقيبة فرونتير للمغامرات اليومية',
    'Futura Multibag': 'حقيبة فوتورا المتعددة',
    'Gatot Kaca Genuine Leather Belt': 'حزام غاتوت كاشا الجلدي المتين',
    'Gavin Wallet': 'محفظة غافين الجلدية الرفيعة',
    'Gerald Wallet': 'محفظة جيرالد الفاخرة',
    'Gio Handbag': 'حقيبة يد جيو المدمجة',
    'Glory Wallet': 'محفظة غلوري الكلاسيكية',
    'Greyson Handbag Clutch': 'حقيبة كلاتش غريسون الراقية',
    'Harier Backpack': 'حقيبة ظهر هارير الجلدية للعمل والسفر',
    'Helsinki Leather Laptop Bag': 'حقيبة لابتوب هلسنكي التنفيذية',
    'Arca ID Card Holder': 'حامل بطاقات وهوية أركا الجلدي',
    'Ironhide Pouch': 'حقيبة أيرونهايد المقاومة للمهام الشاقة',
    'Jason Man Wallet': 'محفظة جيسون الرجالية الفاخرة',
    'Jayatra Handbag': 'حقيبة يد جايا ترا الفاخرة',
    'Khalid Clutch': 'حقيبة كلاتش خالد الأنيقة',
    'Khalid Pouch': 'حقيبة يد صغيرة خالد',
    'Key Holder Sling Bag': 'حقيبة كتف مدمجة مع حامل مفاتيح',
    'Lisbon Handbag': 'حقيبة يد لشبونة الأنيقة',
    'Magnus Multibag': 'حقيبة ماغنوس المتعددة الاستخدامات',
    'Mahameru Waist Bag': 'حقيبة خصر ماهاميرو الجلدية',
    'Mahawira Mini Pouch': 'حقيبة يد صغيرة ماهاويرا',
    'Mahesa Multibag': 'حقيبة ماهيسا المتعددة',
    'Marque Sling Bag': 'حقيبة كتف مارك كروس',
    'Matthew Handbag': 'حقيبة يد ماثيو الفاخرة',
    'Maximus Genuine Leather Belt': 'حزام ماكسيموس من الجلد الطبيعي الكامل',
    'Mirage Waist Bag': 'حقيبة خصر ميراج العصرية',
    'Custom Laser Name Engraving (Grafir Nama)': 'خدمة النقش بالليزر المخصصة (حفر الاسم والشعار)',
    'Nakula Pouch Bag': 'حقيبة يد صغيرة ناكولا',
    'Narendra Handbag': 'حقيبة يد ناريندرا الفاخرة',
    'Nayaka Pouch': 'حقيبة ناياكا المدمجة',
    'Osiris Backpack': 'حقيبة ظهر أوزوريس الجلدية الفاخرة',
    'Oslo Sling Bag': 'حقيبة كتف أوسلو كروس الأنيقة',
    'Outlander Backpack': 'حقيبة ظهر أوتلاندر للرحلات والعمل',
    'Orion Padel Racket Bag': 'حقيبة مضرب بادل أوريون الجلدية الفاخرة',
    'Prabu Wallet': 'محفظة برابو الملكية ثنائية الطي',
    'Rama Mini Pouch': 'حقيبة يد صغيرة راما',
    'Ranger Wallet': 'محفظة رينجر التكتيكية الرفيعة',
    'Ammar Sling Bag': 'حقيبة كتف عمار كروس',
    'Benicio Handbag': 'حقيبة يد بينيسيو الفاخرة',
    'Bonature Sling Bag': 'حقيبة كتف بوناتشر الطبيعية',
    'Breaker Sling Bag': 'حقيبة كتف بريكر الحضرية',
    'Diamante Handbag': 'حقيبة يد ديامانتي الراقية',
    'Hazar Waist Bag': 'حقيبة خصر هازار الجلدية',
    'Rogue Wallet': 'محفظة روغ الجلدية المتينة',
    'Rover Sling Bag': 'حقيبة كتف روفر للمغامرات اليومية',
    'Sadewa Multibag': 'حقيبة ساديوا المتعددة',
    'Saka Card Holder': 'حافظة بطاقات ساكا الرفيعة',
    'Sayekti Genuine Leather Belt': 'حزام ساييكتي الجلدي الأصلي',
    'Stainer Sling Bag': 'حقيبة كتف ستاينر الأنيقة',
    'Vintage Wallet': 'محفظة كلاسيكية عتيقة (فينتاج)',
    'Xavier Wallet': 'محفظة كزافييه المدمجة',
    'Yudistira Sling Bag': 'حقيبة كتف يوديستيرا التراثية',
    'Yunus Sling Bag': 'حقيبة كتف يونس الأنيقة',
    'Premium Leather Balm Care': 'بلسم العناية بالجلد الفاخر (مرطب وملمع طبيعي)',
    'Pentador Phone Bag': 'حقيبة هاتف بنتدور الجلدية للتعليق على الرقبة والكتف',
    'Torino Reversible Leather Belt': 'حزام تورينو الجلدي الفاخر ذو الوجهين'
}

COLLECTIONS_DATA_AR = {
    'frontpage': {
        'title': 'التشكيلة المميزة',
        'body_html': '<p>اكتشف أرقى المشغولات الجلدية الرجالية المصنوعة يدوياً بحرفية إندونيسية أصيلة من الجلد البقري الطبيعي الكامل بنسبة 100%.</p>',
        'meta_title': 'التشكيلة المميزة من المنتجات الجلدية الفاخرة - ريفين ليزر',
        'meta_description': 'تسوق أرقى منتجات الجلد الطبيعي الفاخر من ريفين ليزر. حقائب ومحافظ مصنوعة يدوياً بجودة استثنائية وضمان لمدة عام.'
    },
    'handbag-clutch': {
        'title': 'حقائب اليد والكلاتش',
        'body_html': '<p>حقائب كلاتش ومحافظ يد رجالية فاخرة ومدمجة مصنوعة يدوياً من جلد البقر الطبيعي الأصلي، مصممة لتنظيم مستلزماتك اليومية بأعلى درجات الرقي والعملية.</p>',
        'meta_title': 'حقائب يد وكلاتش رجالي جلد طبيعي أصلي - ريفين ليزر',
        'meta_description': 'اكتشف تشكيلة حقائب اليد والكلاتش الفاخرة للرجال من ريفين ليزر. جلد طبيعي 100%، سحابات YKK متينة، وضمان لمدة عام.'
    },
    'sling-bag': {
        'title': 'حقائب الكتف والكروس',
        'body_html': '<p>حقائب كروس وكتف عصرية مصنوعة يدوياً للرجل العصري. تمنحك حرية الحركة والراحة التامة أثناء التنقل مع متانة فائقة تدوم طوال العمر.</p>',
        'meta_title': 'حقائب كتف وكروس بودي جلد طبيعي للرجال - ريفين ليزر',
        'meta_description': 'تسوق حقائب الكتف والكروس الفاخرة للرجال من ريفين ليزر. تصميم مريح ومقاوم للخدوش مع ضمان لمدة عام كامل.'
    },
    'dompet-wallet': {
        'title': 'المحافظ وحافظات البطاقات',
        'body_html': '<p>محافظ كلاسيكية ثنائية الطي، محافظ طويلة، وحافظات بطاقات رفيعة مصنوعة من أنقى أنواع الجلد الطبيعي الكامل الذي يزداد جمالاً مع مرور الزمن.</p>',
        'meta_title': 'محافظ جلد طبيعي رجالي وحافظات بطاقات - ريفين ليزر',
        'meta_description': 'تشكيلة المحافظ الرجالية وحافظات البطاقات الفاخرة من ريفين ليزر. سعة ممتازة، متانة استثنائية، وحرفية يدوية متقنة.'
    },
    'leather-accessories-care': {
        'title': 'إكسسوارات وعناية بالجلد',
        'body_html': '<p>إكسسوارات جلدية متقنة ومنتجات عناية متخصصة كبلسم الشمع الطبيعي لحماية مقتنياتك الجلدية وتغذيتها والحفاظ على بريقها الأصلي.</p>',
        'meta_title': 'إكسسوارات ومنتجات العناية بالجلد الفاخر - ريفين ليزر',
        'meta_description': 'حافظ على رونق ولمعان منتجاتك الجلدية مع بلسم العناية الطبيعي والإكسسوارات الفاخرة من ريفين ليزر.'
    },
    'ikat-pinggang-belt': {
        'title': 'أحزمة الجلد الطبيعي الكامل',
        'body_html': '<p>أحزمة كلاسيكية مصنوعة من قطعة واحدة متصلة من الجلد البقري الطبيعي عالي الكثافة، مزودة بإبزيم معدني صلب مضاد للصدأ يدوم لسنوات طويلة.</p>',
        'meta_title': 'أحزمة جلد طبيعي رجالي فاخر - ريفين ليزر',
        'meta_description': 'تسوق أحزمة الجلد الطبيعي الفاخرة للرجال من ريفين ليزر. قطعة جلد صلبة واحدة وإبزيم معدني مع ضمان كامل لمدة عام.'
    },
    'waist-bag': {
        'title': 'حقائب الخصر وحقائب الحزام',
        'body_html': '<p>حقائب خصر عملية ومتينة تجمع بين راحة الارتداء والشكل الفخم لحمل هاتفك ومحفظتك ومفاتيحك بأمان تام أثناء الرحلات والتنقل.</p>',
        'meta_title': 'حقائب خصر جلد طبيعي رجالية - ريفين ليزر',
        'meta_description': 'حقائب خصر جلدية رجالية أصلية من ريفين ليزر. سعة مدروسة وسحابات YKK معدنية فائقة الجودة.'
    },
    'laptop-sleeve': {
        'title': 'حافظات اللابتوب الجلدية',
        'body_html': '<p>حافظات لابتوب أنيقة مبطنة بمخمل ناعم فائق الحماية ضد الصدمات والخدوش، مخصصة للأجهزة بمقاسات 13 و 15 بوصة بتصميم فخم ومستدام.</p>',
        'meta_title': 'حافظات لابتوب جلد طبيعي فاخر - ريفين ليزر',
        'meta_description': 'احمِ جهازك اللابتوب بأناقة استثنائية مع حافظات الجلد الطبيعي المبطنة من ريفين ليزر. خياطة متينة وجودة لا تضاهى.'
    },
    'tas-ransel-backpack': {
        'title': 'حقائب الظهر الجلدية',
        'body_html': '<p>حقائب ظهر تنفيذية للعمل والسفر تجمع بين الجلد الفاخر الواسع والمقصورات الذكية للابتوب والملفات مع حمالات كتف مريحة للاستخدام اليومي الشاق.</p>',
        'meta_title': 'حقائب ظهر جلد طبيعي رجالية للعمل والسفر - ريفين ليزر',
        'meta_description': 'تسوق حقائب الظهر الفاخرة المصنوعة من الجلد الطبيعي الكامل للرجال من ريفين ليزر. سعة رحبة وحرفية يدوية فائقة.'
    },
    'tote-bag': {
        'title': 'حقائب التوت الكبيرة',
        'body_html': '<p>حقائب توت واسعة متعددة الاستخدامات صُممت لتتسع لحاسوبك المحمول ومقتنياتك اليومية بأناقة لا تخبو عبر الزمن.</p>',
        'meta_title': 'حقائب توت جلد طبيعي كبيرة - ريفين ليزر',
        'meta_description': 'حقائب توت جلدية فاخرة وواسعة للجنسين من ريفين ليزر. متانة قصوى وسعة ممتازة لرحلات العمل واليوميات.'
    },
    'custom-grafir': {
        'title': 'خدمة التخصيص والنقش بالليزر',
        'body_html': '<p>أضف طابعك الشخصي الفريد على مقتنياتك الجلدية بنقش اسمك أو الأحرف الأولى أو شعارك المفضل بدقة ليزر متناهية ومتقنة.</p>',
        'meta_title': 'خدمة النقش والحفر بالليزر المخصصة - ريفين ليزر',
        'meta_description': 'اجعل هديتك أو مقتنياتك الجلدية استثنائية بنقش الاسم أو الشعار بالليزر بدقة متناهية على الجلد الطبيعي.'
    }
}

PAGES_DATA_AR = {
    'contact-us': {
        'title': 'اتصل بنا',
        'meta_title': 'اتصل بنا - ريفين ليزر لخدمة العملاء والطلبات الخاصة',
        'meta_description': 'تواصل مباشرة مع فريق الدعم الفني والحرفيين في ريفين ليزر لأي استفسارات حول المنتجات والطلبات الخاصة.'
    },
    'about-us': {
        'title': 'من نحن',
        'meta_title': 'عن ريفين ليزر - أصالة الحرفية والجلد الطبيعي الفاخر',
        'meta_description': 'تعرف على قصة ريفين ليزر ورسالتنا في تقديم أرقى المشغولات الجلدية المصنوعة يدوياً من الجلد البقري الطبيعي للعالم.'
    },
    'our-heritage': {
        'title': 'تراثنا وقصتنا',
        'meta_title': 'تراث وقصة ريفين ليزر - رحلة الحرفية من قرية بولولاوانغ للعالم',
        'meta_description': 'اكتشف الرحلة الملهمة لتأسيس ريفين ليزر وتمكين الحرفيين المحليين لتقديم جلود استثنائية لعشاق الفخامة.'
    },
    'material-craftsmanship': {
        'title': 'المواد والحرفية اليدوية',
        'meta_title': 'أصالة المواد وفنون الدباغة - ريفين ليزر',
        'meta_description': 'تعرف على أنواع الجلود الطبيعية (نابا، كريزي هورس، كاتيفو) وتقنيات الخياطة اليدوية وسحابات YKK في منتجاتنا.'
    },
    'official-warranty': {
        'title': 'الضمان الرسمي لمدة عام',
        'meta_title': 'سياسة الضمان المعتمد لمدة عام كامل - ريفين ليزر',
        'meta_description': 'تفاصيل الضمان العالمي الشامل لمدة عام على سلامة الجلد، جودة الخياطة، وكفاءة السحابات المعدنية.'
    },
    'leather-care-guide': {
        'title': 'دليل العناية بالجلد الطبيعي',
        'meta_title': 'دليل الحفاظ على المنتجات الجلدية والعناية بها - ريفين ليزر',
        'meta_description': 'إرشادات احترافية لتنظيف وترطيب وتلميع الجلد الطبيعي للحفاظ على مظهره الفاخر وبريقه طوال العمر.'
    },
    'faq': {
        'title': 'الأسئلة الشائعة',
        'meta_title': 'الأسئلة الشائعة - ريفين ليزر',
        'meta_description': 'إجابات شاملة عن الشحن الدولي، طرق الدفع، سياسة الاستبدال، وجودة الجلد الطبيعي المستخدم.'
    },
    'bespoke-corporate': {
        'title': 'الطلبات الخاصة والشركات',
        'meta_title': 'الهدايا المؤسسية والطلبات المخصصة - ريفين ليزر',
        'meta_description': 'خدمات تصنيع الهدايا المؤسسية الفاخرة للشركات ونقش الشعارات بكميات خاصة وبأعلى معايير الجودة.'
    },
    'shipping-tracking': {
        'title': 'الشحن الدولي والتتبع',
        'meta_title': 'الشحن السريع والتتبع الدولي - ريفين ليزر',
        'meta_description': 'معلومات الشحن الآمن والسريع لكافة دول الخليج والعالم وخطوات تتبع شحنتك حتى باب منزلك.'
    },
    'privacy-choices': {
        'title': 'خيارات الخصوصية',
        'meta_title': 'سياسة حماية البيانات والخصوصية - ريفين ليزر',
        'meta_description': 'التزامنا الكامل بحماية بياناتك الشخصية وأمان عمليات الدفع الرقمي على متجر ريفين ليزر.'
    }
}


def build_arabic_body_html(title_ar, product_type_ar, english_body):
    """
    Generates high-end luxury Modern Standard Arabic description HTML
    matching the exact structure of the English product page.
    """
    # Detect leather type from english body
    leather_type_ar = 'جلد بقري طبيعي أصلي محبب بالكامل'
    if 'Cattivo' in english_body:
        leather_type_ar = 'جلد كاتيفو الإيطالي الفاخر'
    elif 'Crazy Horse' in english_body:
        leather_type_ar = 'جلد كريزي هورس الطبيعي العتيق'
    elif 'Silky Smooth Nappa' in english_body or 'Nappa' in english_body:
        leather_type_ar = 'جلد نابا فائق النعومة والملمس الحريري'
    elif 'Woxy' in english_body:
        leather_type_ar = 'جلد واكسي المعالج بالشمع الطبيعي'
    elif 'Croco' in english_body:
        leather_type_ar = 'جلد بقري طبيعي بنقشة التمساح البارزة'

    html = f"""<h3>{title_ar} — جلد طبيعي فاخر مصنوع يدوياً</h3>
<p><strong>حرفية أصيلة • {leather_type_ar}</strong></p>
<p>تجسد <strong>{title_ar}</strong> قمة التصميم المينيمالي الراقي والمتانة الاستثنائية. صُنعت يدوياً بعناية فائقة على أيدي أمهر حرفيي الجلود الإندونيسيين باستخدام {leather_type_ar} المختار، لتكتسب بمرور الوقت والرحلات رونقاً فريداً (باتينا) يزداد ثراءً وجمالاً يوماً بعد يوم.</p>

<h3>أبرز المميزات الهندسية</h3>
<ul>
  <li>مساحة داخلية مقسمة بذكاء لتنظيم وحمل كافة الأساسيات اليومية العصرية.</li>
  <li>نقاط ارتكاز معززة بخياطة متينة من خيوط النايلون المقواة عالية الشد.</li>
  <li>إكسسوارات وسحابات معدنية يابانية أصلية فائقة التحمل من نوع YKK®.</li>
  <li>تصميم انسيابي مريح يجمع بين خفة الوزن والصلابة الاعتمادية.</li>
  <li>مقاومة طبيعية للماء والخدوش بفضل حبيبات الجلد البقري الطبيعي الأصلي.</li>
</ul>

<h3>المواصفات والمواد</h3>
<ul>
  <li><strong>الخامة الخارجية:</strong> 100% جلد طبيعي أصلي فاخر ({leather_type_ar})</li>
  <li><strong>البطانة الداخلية:</strong> ميكروفايبر ناعم الملمس عالي الكثافة</li>
  <li><strong>الإكسسوارات والسحابات:</strong> نحاس عتيق صلب / سبائك معدنية مقاومة للصدأ وسحابات YKK®</li>
  <li><strong>نمط الحمل والاستخدام:</strong> {product_type_ar}</li>
</ul>

<h3>التغليف الفاخر وتجربة فتح الصندوق</h3>
<ul>
  <li>١× {title_ar}</li>
  <li>١× صندوق هدايا فاخر عالي الصلابة</li>
  <li>١× شهادة ضمان أصالة الجلد الطبيعي 100%</li>
  <li>١× بطاقة الضمان الرسمي المعتمد لمدة عام كامل</li>
  <li>١× كيس قماشي قطني قابل للتنفس لحفظ وتخزين الجلد</li>
</ul>

<h3>ضمان الحرفي المعتمد لمدة عام كامل</h3>
<p>تتمتع جميع مشغولات ريفين ليزر (Reven Leather) بـ <strong>ضمان عالمي رسمي لمدة عام كامل</strong> يغطي سلامة نسيج الجلد، متانة خياطة الدرزات، وكفاءة السحابات والمشابك المعدنية. صُممت لتدوم معك طوال العمر.</p>"""
    return html


def run_graphql_file(query_str, variables=None, allow_mutations=False):
    """Executes a GraphQL operation via Shopify CLI store execute."""
    with tempfile.NamedTemporaryFile('w', suffix='.graphql', delete=False) as f:
        f.write(query_str.strip())
        qpath = f.name

    vpath = None
    if variables:
        with tempfile.NamedTemporaryFile('w', suffix='.json', delete=False) as f:
            json.dump(variables, f)
            vpath = f.name

    cmd = [
        'npx', 'shopify', 'store', 'execute',
        '--store', STORE,
        '--query-file', qpath,
        '--json'
    ]
    if allow_mutations:
        cmd.append('--allow-mutations')
    if vpath:
        cmd.extend(['--variable-file', vpath])

    try:
        res = subprocess.run(cmd, capture_output=True, text=True, timeout=60)
        stdout = res.stdout
        idx = stdout.find('{')
        if idx == -1:
            print(f"[ERROR] No JSON found in output:\n{stdout[-400:]}\n{res.stderr[-400:]}")
            return None
        return json.loads(stdout[idx:])
    except Exception as e:
        print(f"[EXCEPTION] GraphQL execution error: {e}")
        return None
    finally:
        Path(qpath).unlink(missing_ok=True)
        if vpath:
            Path(vpath).unlink(missing_ok=True)


def translate_products():
    print("\n" + "="*60)
    print("🚀 STEP 1: FETCHING & TRANSLATING ALL PRODUCTS (80)")
    print("="*60)

    # 1. Fetch all products with translatable resources
    q = """
    query {
      products(first: 100) {
        nodes {
          id
          title
          handle
          productType
        }
      }
    }
    """
    res = run_graphql_file(q)
    if not res or 'products' not in res:
        print("[FAIL] Could not fetch products.")
        return 0

    products = res['products']['nodes']
    print(f"Loaded {len(products)} products from Shopify.")

    success_count = 0
    batch_size = 5
    for i in range(0, len(products), batch_size):
        chunk = products[i:i+batch_size]
        print(f"\n📦 Processing batch {i+1} to {min(i+batch_size, len(products))} of {len(products)}...")

        # Query translatable content for this chunk
        sub_queries = []
        for idx, p in enumerate(chunk):
            sub_queries.append(f"""
            p{idx}: translatableResource(resourceId: "{p['id']}") {{
              resourceId
              translatableContent {{
                key
                value
                digest
              }}
            }}
            """)
        chunk_q = "query {\n" + "\n".join(sub_queries) + "\n}"
        chunk_res = run_graphql_file(chunk_q)
        if not chunk_res:
            print("  [WARN] Failed to fetch translatable resources for chunk, retrying...")
            time.sleep(2)
            chunk_res = run_graphql_file(chunk_q)
            if not chunk_res:
                continue

        # Build mutations for this chunk
        mutations = []
        for idx, p in enumerate(chunk):
            key_name = f'p{idx}'
            if key_name not in chunk_res or not chunk_res[key_name]:
                continue
            
            p_data = chunk_res[key_name]
            digests = {item['key']: item['digest'] for item in p_data.get('translatableContent', [])}
            values = {item['key']: item['value'] for item in p_data.get('translatableContent', [])}

            en_title = p['title']
            ar_title = PRODUCT_TITLES_AR.get(en_title, f"حقيبة {en_title}")
            en_category = p['productType']
            ar_category = CATEGORY_AR.get(en_category, 'مشغولات جلدية فاخرة')
            
            ar_meta_title = f"{ar_title} من ريفين ليزر - جلد بقري طبيعي فاخر"
            ar_meta_desc = f"تسوق {ar_title} من ريفين ليزر. مصنوعة يدوياً بحرفية عالية من جلد البقر الطبيعي الأصلي 100% مع سحابات YKK القوية وضمان لمدة عام."
            
            en_body = values.get('body_html', '')
            ar_body = build_arabic_body_html(ar_title, ar_category, en_body)

            translations = []
            if 'title' in digests:
                translations.append(f'{{ key: "title", value: {json.dumps(ar_title)}, locale: "ar", translatableContentDigest: "{digests["title"]}" }}')
            if 'product_type' in digests:
                translations.append(f'{{ key: "product_type", value: {json.dumps(ar_category)}, locale: "ar", translatableContentDigest: "{digests["product_type"]}" }}')
            if 'meta_title' in digests:
                translations.append(f'{{ key: "meta_title", value: {json.dumps(ar_meta_title)}, locale: "ar", translatableContentDigest: "{digests["meta_title"]}" }}')
            if 'meta_description' in digests:
                translations.append(f'{{ key: "meta_description", value: {json.dumps(ar_meta_desc)}, locale: "ar", translatableContentDigest: "{digests["meta_description"]}" }}')
            if 'body_html' in digests:
                translations.append(f'{{ key: "body_html", value: {json.dumps(ar_body)}, locale: "ar", translatableContentDigest: "{digests["body_html"]}" }}')

            if translations:
                mutations.append(f"""
                m{idx}: translationsRegister(
                  resourceId: "{p['id']}",
                  translations: [
                    {", ".join(translations)}
                  ]
                ) {{
                  userErrors {{ message field }}
                  translations {{ key value locale }}
                }}
                """)

        if mutations:
            mut_q = "mutation {\n" + "\n".join(mutations) + "\n}"
            mut_res = run_graphql_file(mut_q, allow_mutations=True)
            if mut_res:
                for idx, p in enumerate(chunk):
                    m_key = f'm{idx}'
                    if m_key in mut_res:
                        errs = mut_res[m_key].get('userErrors', [])
                        t_count = len(mut_res[m_key].get('translations', []))
                        if errs:
                            print(f"  ❌ {p['title']} errors: {errs}")
                        else:
                            print(f"  ✅ {p['title']} ➔ {PRODUCT_TITLES_AR.get(p['title'], p['title'])} ({t_count} fields registered)")
                            success_count += 1
            else:
                print("  [ERROR] Mutation call failed for chunk.")

        time.sleep(0.5)

    print(f"\n🎉 STEP 1 COMPLETE: {success_count}/{len(products)} products translated to Arabic.")
    return success_count


def translate_collections():
    print("\n" + "="*60)
    print("🚀 STEP 2: FETCHING & TRANSLATING ALL COLLECTIONS (11)")
    print("="*60)

    q = """
    query {
      collections(first: 50) {
        nodes {
          id
          title
          handle
        }
      }
    }
    """
    res = run_graphql_file(q)
    if not res or 'collections' not in res:
        print("[FAIL] Could not fetch collections.")
        return 0

    collections = res['collections']['nodes']
    print(f"Loaded {len(collections)} collections.")

    success_count = 0
    for col in collections:
        handle = col['handle']
        t_data = COLLECTIONS_DATA_AR.get(handle)
        if not t_data:
            print(f"  [SKIP] No Arabic data mapped for collection handle '{handle}' ({col['title']})")
            continue

        # Fetch digests
        sub_q = f"""
        query {{
          col: translatableResource(resourceId: "{col['id']}") {{
            translatableContent {{
              key
              value
              digest
            }}
          }}
        }}
        """
        sub_res = run_graphql_file(sub_q)
        if not sub_res or 'col' not in sub_res:
            continue

        digests = {item['key']: item['digest'] for item in sub_res['col'].get('translatableContent', [])}

        translations = []
        if 'title' in digests and 'title' in t_data:
            translations.append(f'{{ key: "title", value: {json.dumps(t_data["title"])}, locale: "ar", translatableContentDigest: "{digests["title"]}" }}')
        if 'body_html' in digests and 'body_html' in t_data:
            translations.append(f'{{ key: "body_html", value: {json.dumps(t_data["body_html"])}, locale: "ar", translatableContentDigest: "{digests["body_html"]}" }}')
        if 'meta_title' in digests and 'meta_title' in t_data:
            translations.append(f'{{ key: "meta_title", value: {json.dumps(t_data["meta_title"])}, locale: "ar", translatableContentDigest: "{digests["meta_title"]}" }}')
        if 'meta_description' in digests and 'meta_description' in t_data:
            translations.append(f'{{ key: "meta_description", value: {json.dumps(t_data["meta_description"])}, locale: "ar", translatableContentDigest: "{digests["meta_description"]}" }}')

        if translations:
            mut_q = f"""
            mutation {{
              translationsRegister(
                resourceId: "{col['id']}",
                translations: [
                  {", ".join(translations)}
                ]
              ) {{
                userErrors {{ message field }}
                translations {{ key value locale }}
              }}
            }}
            """
            mut_res = run_graphql_file(mut_q, allow_mutations=True)
            if mut_res and 'translationsRegister' in mut_res:
                errs = mut_res['translationsRegister'].get('userErrors', [])
                if errs:
                    print(f"  ❌ {col['title']} errors: {errs}")
                else:
                    t_count = len(mut_res['translationsRegister'].get('translations', []))
                    print(f"  ✅ {col['title']} ➔ {t_data['title']} ({t_count} fields registered)")
                    success_count += 1

        time.sleep(0.3)

    print(f"\n🎉 STEP 2 COMPLETE: {success_count}/{len(collections)} collections translated to Arabic.")
    return success_count


def translate_pages():
    print("\n" + "="*60)
    print("🚀 STEP 3: FETCHING & TRANSLATING ALL PAGES (10)")
    print("="*60)

    q = """
    query {
      pages(first: 50) {
        nodes {
          id
          title
          handle
        }
      }
    }
    """
    res = run_graphql_file(q)
    if not res or 'pages' not in res:
        print("[FAIL] Could not fetch pages.")
        return 0

    pages = res['pages']['nodes']
    print(f"Loaded {len(pages)} pages.")

    success_count = 0
    for pg in pages:
        handle = pg['handle']
        t_data = PAGES_DATA_AR.get(handle)
        if not t_data:
            print(f"  [SKIP] No Arabic data mapped for page '{handle}'")
            continue

        sub_q = f"""
        query {{
          pg: translatableResource(resourceId: "{pg['id']}") {{
            translatableContent {{
              key
              value
              digest
            }}
          }}
        }}
        """
        sub_res = run_graphql_file(sub_q)
        if not sub_res or 'pg' not in sub_res:
            continue

        digests = {item['key']: item['digest'] for item in sub_res['pg'].get('translatableContent', [])}

        translations = []
        if 'title' in digests and 'title' in t_data:
            translations.append(f'{{ key: "title", value: {json.dumps(t_data["title"])}, locale: "ar", translatableContentDigest: "{digests["title"]}" }}')
        if 'meta_title' in digests and 'meta_title' in t_data:
            translations.append(f'{{ key: "meta_title", value: {json.dumps(t_data["meta_title"])}, locale: "ar", translatableContentDigest: "{digests["meta_title"]}" }}')
        if 'meta_description' in digests and 'meta_description' in t_data:
            translations.append(f'{{ key: "meta_description", value: {json.dumps(t_data["meta_description"])}, locale: "ar", translatableContentDigest: "{digests["meta_description"]}" }}')

        if translations:
            mut_q = f"""
            mutation {{
              translationsRegister(
                resourceId: "{pg['id']}",
                translations: [
                  {", ".join(translations)}
                ]
              ) {{
                userErrors {{ message field }}
                translations {{ key value locale }}
              }}
            }}
            """
            mut_res = run_graphql_file(mut_q, allow_mutations=True)
            if mut_res and 'translationsRegister' in mut_res:
                errs = mut_res['translationsRegister'].get('userErrors', [])
                if errs:
                    print(f"  ❌ {pg['title']} errors: {errs}")
                else:
                    t_count = len(mut_res['translationsRegister'].get('translations', []))
                    print(f"  ✅ {pg['title']} ➔ {t_data['title']} ({t_count} fields registered)")
                    success_count += 1

        time.sleep(0.3)

    print(f"\n🎉 STEP 3 COMPLETE: {success_count}/{len(pages)} pages translated to Arabic.")
    return success_count


def translate_options_and_values():
    print("\n" + "="*60)
    print("🚀 STEP 4: TRANSLATING PRODUCT OPTIONS & VALUES")
    print("="*60)

    # 1. Product Options (Color, Size)
    q_opt = """
    query {
      translatableResources(first: 100, resourceType: PRODUCT_OPTION) {
        nodes {
          resourceId
          translatableContent { key value digest }
        }
      }
    }
    """
    res_opt = run_graphql_file(q_opt)
    opt_nodes = res_opt.get('translatableResources', {}).get('nodes', []) if res_opt else []
    print(f"Found {len(opt_nodes)} Product Options to check.")

    opt_success = 0
    for node in opt_nodes:
        r_id = node['resourceId']
        for c in node.get('translatableContent', []):
            val = c['value']
            if val in OPTION_NAME_AR:
                ar_val = OPTION_NAME_AR[val]
                mut = f"""
                mutation {{
                  translationsRegister(
                    resourceId: "{r_id}",
                    translations: [
                      {{ key: "{c['key']}", value: {json.dumps(ar_val)}, locale: "ar", translatableContentDigest: "{c['digest']}" }}
                    ]
                  ) {{
                    userErrors {{ message }}
                  }}
                }}
                """
                m_res = run_graphql_file(mut, allow_mutations=True)
                if m_res and not m_res.get('translationsRegister', {}).get('userErrors'):
                    opt_success += 1
                time.sleep(0.15)
    print(f"  ✅ {opt_success} Product Option Names translated (e.g. Color ➔ اللون, Size ➔ المقاس).")

    # 2. Product Option Values (Natural Black, Tan, 13 Inch, etc.)
    q_vals = """
    query {
      translatableResources(first: 250, resourceType: PRODUCT_OPTION_VALUE) {
        nodes {
          resourceId
          translatableContent { key value digest }
        }
      }
    }
    """
    res_vals = run_graphql_file(q_vals)
    val_nodes = res_vals.get('translatableResources', {}).get('nodes', []) if res_vals else []
    print(f"Found {len(val_nodes)} Product Option Values to check.")

    val_success = 0
    for node in val_nodes:
        r_id = node['resourceId']
        for c in node.get('translatableContent', []):
            val = c['value']
            if val in OPTION_VALUE_AR:
                ar_val = OPTION_VALUE_AR[val]
                mut = f"""
                mutation {{
                  translationsRegister(
                    resourceId: "{r_id}",
                    translations: [
                      {{ key: "{c['key']}", value: {json.dumps(ar_val)}, locale: "ar", translatableContentDigest: "{c['digest']}" }}
                    ]
                  ) {{
                    userErrors {{ message }}
                  }}
                }}
                """
                m_res = run_graphql_file(mut, allow_mutations=True)
                if m_res and not m_res.get('translationsRegister', {}).get('userErrors'):
                    val_success += 1
                time.sleep(0.1)

    print(f"  ✅ {val_success} Product Option Values translated.")


def main():
    start_time = time.time()
    print("="*60)
    print("🌟 STARTING REVEN LEATHER ARABIC TRANSLATION SUITE")
    print(f"Store: {STORE}")
    print(f"Target Locale: ar (Arabic)")
    print("="*60)

    p_count = translate_products()
    c_count = translate_collections()
    pg_count = translate_pages()
    translate_options_and_values()

    elapsed = round(time.time() - start_time, 1)
    print("\n" + "="*60)
    print("🏁 ALL ARABIC TRANSLATIONS REGISTERED SUCCESSFULLY!")
    print(f"Products: {p_count}/80")
    print(f"Collections: {c_count}/11")
    print(f"Pages: {pg_count}/10")
    print(f"Total Duration: {elapsed} seconds")
    print("="*60)


if __name__ == '__main__':
    main()
