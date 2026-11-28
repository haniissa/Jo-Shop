import type {
  ArtisanChronicle,
  BoutiqueLocation,
  HeroShowcaseItem,
  LocalizedText,
  Product,
  ProductCategory,
  ReviewItem,
} from '../types/store';

export const JO_SHOP_LOGO_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuD4zwPJcCgY2LZ8XlSDmNk9qO5R8rFM_fqy3oo81RZLc9FA3CQejWxr8kexJ6l5ZuEqF_wFiU9h9OEPY8afh8EHub81f-5d8n2wrwl8yva5JPXxkYIcbrnOtXb749rlC43ri6wc2i6r8IOeCrhRWhDy9GwVXSVUjp0h7ysEz7KNjeeAOWIH_2dcDqf8S_sLRNwmk98kXgvyU3OHTMr4TbmZ4QWbKgQCClq4xhn7fRxE';

export const FLAGSHIP_HERO_MOBILE_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuD1lnvnRhxH07uWVmVMXrszVG4qqSoBAHYt6gU0U5Mdak2vmkteZV8F78ISgMfuFTRDOBR4EdyZjugwmat4djJ7OMKFbp8QJR8ewTA1txXnz-u9xbWYHS_SW5ORthZ15BRFuV2E0VHXjOTXo18awpPz2zp_bsUto-oMvUWeZuXFBVX5thbuqd6_Iqp-R1tweeD-OiHd8KGOjATi-fcEGdJed2fqpjZnaatfDnBRGgtb4CxFtrezPPkECQ';

export const AMMAN_MAP_BANNER_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBRy6FsUjqaGNCt58x1rBzhyO5vaW3hOZLE97yrdru9z5NTDXc4Rie55Ti1aFJsh_brtdR-VEuqbwyP1xSZEoy6t6sAGPHMGJ-5Zrc_cfpISdI1pB7uVjoPd9pPVSWC7gOtLhIQ4BBQ0qZkpUiA0Dd4uLyte2erL0hXgDQiQSS9z7nUy2OT50CjGW2BHxus2YRmRYhOw_zVHX_G0XJ1ocIEjtsanGsyW2yXtKTJg-7R';

export const MASTER_WEAVER_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuA55vt10zcm01NhInK2PkH_wVj3eiLjkMFB1JLmYJm16cWAST4LxsFauyw9oKe3wOjO0v7SdYRQKtKC3_OYSEDB9WA8iKm74RkkR52KjNidNu5v96PXREj2D4cfMnF7aOUMK30tCx256UcPVwS_r64x3-ICd7fEsdPK9gTAfhZdyiMgyXnOmzcMAqsRChEkSagoiMsb5Fr5_DfSW9aa448nSnL7-nuq77NxJy4iPCLMj-SeyRntvkZBQw';

export const ATRIUM_OLIVE_TREE_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCBCDYUOg0NnsP9YdBatgYzhhX9yJknxcP_eZEdmH9z7FWtlL4p6AawbNw7kLm2OHlfn4H2ojKOHmCz_5Opuvh-YyCx-T-_aemP3_un2PQfNzqx0SY-InJ36-rCvuSgKwcly0OTUjiIj8DjQRyLtXrU7ovXbT25t8gfrmvHpGxF2vShbnxx2zQzbfaCQxMTmPaWmpw4g0kyl_fpvrpkuZN--G6MUFe8EpBJvX8pKppyEz17Pjj1bIVfmw';

export const GOOGLE_MAPS_FLAGSHIP_URL =
  'https://www.google.com/maps/place/Jo+Shop/@31.9513105,35.9271543,12z/data=!4m15!1m8!3m7!1s0x151b5f9a3f52a3e9:0x6c1d4013bbeb73e7!2sJo+Shop!8m2!3d31.9513105!4d35.9271543!10e5!16s%2Fg%2F11ddxjnggd!3m5!1s0x151b5f9a3f52a3e9:0x6c1d4013bbeb73e7!8m2!3d31.9513105!4d35.9271543!16s%2Fg%2F11ddxjnggd';

export const GOOGLE_MAPS_CITY_MALL_URL = 'https://maps.google.com/?q=City+Mall+Amman+Jordan';

export const CONCIERGE_PHONE_DISPLAY = '07 9186 0820';
export const CONCIERGE_PHONE_HREF = 'tel:+962791860820';
export const WHATSAPP_BASE_URL = 'https://wa.me/962791860820';

export const CATEGORY_TABS: Array<{ id: ProductCategory; label: LocalizedText }> = [
  { id: 'all', label: { en: 'All Masterpieces', ar: 'جميع التحف' } },
  { id: 'ceramics', label: { en: 'Traditional Ceramics', ar: 'الخزف التقليدي' } },
  { id: 'textiles', label: { en: 'Embroidered Textiles', ar: 'المطرزات التراثية' } },
  { id: 'gourmet', label: { en: 'Gourmet Terroir', ar: 'خيرات الأرض' } },
  { id: 'apothecary', label: { en: 'Dead Sea Apothecary', ar: 'معادن البحر الميت' } },
  { id: 'gifts', label: { en: 'Gift Boxes & Woodcraft', ar: 'صناديق الهدايا والخشب' } },
];

export const HERO_SHOWCASE_ITEMS: HeroShowcaseItem[] = [
  {
    id: 'hero-vase',
    productId: 'petra-rose-clay-vessel',
    guild: { en: 'Salt Potters Guild', ar: 'نقابة خزافي السلط' },
    title: { en: 'Petra Rose Clay Vessel', ar: 'مزهرية طين البتراء الوردي' },
    priceJod: 42,
    tag: { en: 'Featured Art', ar: 'تحفة مميزة' },
    tagStyle: 'primary',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAndMS7Qzp_8GLHrM44oDiVjF4VdNQDnkwiBXd-fpVv0OKl6-VUfSG5M_hwCJS00u29HXlO-RCmOQ_w-ols_md7anOJP1XrQ1RK491j0gOgQP7QG_4m4zwKt-glWnthv3RcEUmWUW_w_UE5qEr2t7TTywuu5KaAJtiSJXmrOwzz56TaUx5o5KAVtKp0iAQyfGNGoP2Bue25DYXHmWOq0Qpb2DnQey3TA6oJe7vkY2lUNuYg7PCNKesKEA',
    imageAlt: {
      en: 'Handcrafted contemporary ceramic vase with red and ochre Petra sandstone swirling vein patterns',
      ar: 'مزهرية فخارية يدوية بنقوش الحجر الوردي البتراوي',
    },
  },
  {
    id: 'hero-silk',
    productId: 'salti-silk-runner',
    guild: { en: 'Madaba Silk', ar: 'حرير مادبا' },
    title: { en: 'Heirloom Silk Stole', ar: 'شال حريري مطرز يدوياً' },
    priceJod: 58,
    tag: { en: 'Madaba Silk', ar: 'حرير مادبا' },
    tagStyle: 'cream',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDZRZGPvFKm64LZqAALjFddplM7ThmZUUga-uDIR4rF02VXfUnFyuh2QPzPTtaGZn507gYFs8p8Zqf9zWqKHwNmuH6Op_tjbst1RwIl7zYzfn8bc3pGLhmEZAf_n3jZ0IHOWT6bjOjAPWxtkvlp0yk_6a-9t3GISgEDW3O079yC_5oj2aCWzdRH8b3ij1dC6X4jrO6v8QxdMm1HT849oNWkm2lxz5QYUlT6Y9sIPUSRGdWCvV8n2I5biQ',
    imageAlt: {
      en: 'Traditional Jordanian red and ivory silk cross-stitch embroidery scarf',
      ar: 'شال حريري مطرز يدوياً بغرزة الصليب الأردنية التقليدية',
    },
  },
  {
    id: 'hero-olive',
    productId: 'ajloun-olive-reserve',
    guild: { en: 'Ajloun Orchards', ar: 'بساتين عجلون' },
    title: { en: 'Ajloun Ancient Olive Reserve', ar: 'زيت زيتون عجلون العتيق' },
    priceJod: 18,
    tag: { en: 'Harvest 2024', ar: 'قطفة 2024' },
    tagStyle: 'forest',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAs72kZxDz7HZtpsDoMn1Ny5J11A971Ol4O_UUeEN9kSzILOSNYyk_VvFJ90KVffQQKZWgqwtqAS_5q-HaDjo-6xdg7i70edR_pBiVfz0IOBQDjA5-32Ak4THqShiOR24mC2nikzvEr1BFFKAWp9U2oFMJtNs5Xza7NG3dIH5i721ApcskODEfGdPHRvVHiW7dto940g_ibZKU9so8cSe3gEj2mC3lutuItlDEhIswVvzggRkfF5yVTww',
    imageAlt: {
      en: 'Cold pressed extra virgin olive oil from ancient Ajloun orchards in Jordan',
      ar: 'زيت زيتون بكر ممتاز معصور على البارد من بساتين عجلون العريقة',
    },
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'jerash-olive-platter',
    catalogCode: 'JO-CR04',
    category: 'ceramics',
    name: {
      en: 'Jerash Hand-Painted Olive Branch Ceramic Platter',
      ar: 'طبق خزفي جراشي مرسوم يدوياً بغصن الزيتون',
    },
    shortName: {
      en: 'Jerash Olive Branch Platter',
      ar: 'طبق خزف جرش المزخرف',
    },
    guild: { en: 'Jerash Ceramic Workshop', ar: 'مشغل خزف جرش' },
    governorate: { en: 'Jerash, Northern Jordan', ar: 'جرش، شمال الأردن' },
    description: {
      en: 'Wheel-thrown by master artisans in northern Jordan using indigenous clays, individually hand-detailed with ancestral olive grove motifs.',
      ar: 'مشكّل على دولاب الفخار في شمال الأردن باستخدام الطين المحلي، ومزخرف يدوياً برسومات بساتين الزيتون العريقة.',
    },
    craftNotes: {
      en: 'Kiln-fired twice at 1,040°C with food-safe lead-free cobalt and sage glazes. Individually signed on the base by the potter.',
      ar: 'مشوي مرتين في الفرن على حرارة 1,040 درجة مئوية بطلاء زجاجي آمن للطعام وخالٍ من الرصاص. موقّع يدوياً أسفل القطعة.',
    },
    dimensions: { en: '32 cm diameter × 4.5 cm height', ar: 'القطر 32 سم × الارتفاع 4.5 سم' },
    priceJod: 38,
    rating: 4.9,
    reviewCount: 48,
    stockLabel: { en: 'In Stock', ar: 'متوفر' },
    badge: {
      text: { en: 'Bestseller', ar: 'الأكثر مبيعاً' },
      tone: 'terracotta',
    },
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD0Z6jPKsBJ_hLR_T1W02E-ADGT8P-hbzYag-7TV6mHb_nBRRZi5uY_qpSpc2Uydx6GHpb21-MVLrb5MFu6nJZGKXflPjc0DWmzxFQfIPt4ew64XsuiQzB5EUyD7QAL3N89bImdrUpWGFeoXdDa4qT1ptFqv3_4QIScW5LnVMl0J-OMdu4qKVthKs_IhPY11ejTAuGfO5OIyZG1CmReQarn7A5jFtdnHcYAI3R9ybjgIhEruqbL-LuC0g',
    imageAlt: {
      en: 'Traditional Jerash ceramic platter hand painted with cobalt blue and sage green olive branch patterns',
      ar: 'طبق خزفي من جرش مرسوم يدوياً بأغصان الزيتون',
    },
  },
  {
    id: 'salti-silk-runner',
    catalogCode: 'JO-TX22',
    category: 'textiles',
    name: {
      en: 'Salti Heirloom Cross-Stitch Table Runner (Pure Silk)',
      ar: 'مفرش طاولة سلطي مطرز يدوياً (حرير خالص)',
    },
    shortName: {
      en: 'Salti Heirloom Silk Runner',
      ar: 'مفرش طاولة سلطي مطرز',
    },
    guild: { en: 'As-Salt Heritage Guild', ar: 'جمعية تراث السلط' },
    governorate: { en: 'Al-Balqa (As-Salt)', ar: 'البلقاء (السلط)' },
    description: {
      en: 'Over 40 hours of meticulous needlecraft by senior Salti craftswomen. Certified UNESCO Intangible Heritage pattern catalog #JO-TX22.',
      ar: 'أكثر من 40 ساعة من التطريز اليدوي المتقن بأيدي حرفيات السلط. نقوش تراثية موثقة ضمن قوائم اليونسكو للتراث غير المادي.',
    },
    craftNotes: {
      en: 'Hand-embroidered with crimson and obsidian mulberry silk thread on unbleached Levantine linen.',
      ar: 'مطرز يدوياً بخيوط الحرير الطبيعي القرمزي والأسود على قماش الكتان الشامي الفاخر.',
    },
    dimensions: { en: '180 cm × 42 cm', ar: '180 سم × 42 سم' },
    priceJod: 75,
    rating: 5.0,
    reviewCount: 32,
    stockLabel: { en: 'Few Left', ar: 'كمية محدودة' },
    badge: {
      text: { en: 'Artisan Signature', ar: 'توقيع الحرفية' },
      tone: 'navy',
    },
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBFJtV4lGBvXGv1-Hu8KizE-XqzO4YsXE30DgsEGGnrrBmNB1imO4TVMoE4YqB6FnhlKWEwuFflDGc3J6g_su8hP6eK5PpwvXnK8HmlIfciidaogjByT2zH-M1xpPjaXcGPl8Xc0-zuIDlC4QoaQPXsM8qk3ILhNZi-iRYYD0Yr9EjCuyWsnAh1r_x0jjOcap3qJY8B6mxA8v7NyTyc_hQtSP0C9zbgjpFkqN5fAadYIoL_oOfMcQPx2A',
    imageAlt: {
      en: 'Salti heirloom hand embroidered table runner with intricate red and black silk geometric cross-stitch motifs',
      ar: 'مفرش طاولة سلطي مطرز يدوياً بالحرير',
    },
  },
  {
    id: 'ajloun-honey-zaatar',
    catalogCode: 'JO-GT09',
    category: 'gourmet',
    name: {
      en: "Royal Reserve Ajloun Oak Honey & Za'atar Set",
      ar: 'مجموعة عسل السنديان العجلوني والزعتر البري الفاخر',
    },
    shortName: {
      en: "Ajloun Honey & Za'atar Set",
      ar: 'مجموعة عسل السنديان والزعتر',
    },
    guild: { en: 'Ajloun Forest Cooperative', ar: 'تعاونية غابات عجلون' },
    governorate: { en: 'Ajloun Highlands', ar: 'مرتفعات عجلون' },
    description: {
      en: 'Wildcrafted mountain thyme blended with cold-pressed sumac and golden Raw Oak Forest Honey harvested from pristine northern Jordanian highlands.',
      ar: 'زعتر جبلي بري ممزوج بالسماق البلدي وعسل السنديان الذهبي الخام المقطوف من مرتفعات عجلون الشمالية النقية.',
    },
    craftNotes: {
      en: 'Single-origin unfiltered oak forest honey paired with stone-ground mountain za’atar and toasted sesame in a cedar presentation box.',
      ar: 'عسل غابات سنديان خام غير مفلتر مع زعتر جبلي مطحون على الحجر وسمسم محمص داخل صندوق خشبي فاخر.',
    },
    dimensions: { en: '500g Raw Honey + 250g Wild Za’atar', ar: '500 غرام عسل خام + 250 غرام زعتر بري' },
    priceJod: 24,
    rating: 4.8,
    reviewCount: 64,
    stockLabel: { en: 'Harvest Batch', ar: 'إنتاج موسمي' },
    badge: {
      text: { en: 'Gourmet Terroir', ar: 'خيرات الأرض' },
      tone: 'forest',
    },
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD_mgiS4y6na2fMxraPVJyL_NgA5y-cMd0hTlP1BjYkW5nUw5kTjsgTfA8JoJ_YrEbzQsQBqI4IjZx-PPR3s0Bdeq62kynW2eXhGqePi66MiB3rh9kK_RVLKIhKjEhLlnrCNaqKPpRF7YQDlDnSD_iSetJi6J5986dQYuxR2v15Y8JfTKKYt1VHdYAycVDWZQessHCUXmrT7nLTVFJPl9vH1zypHCuyO4vrjvDUH1jiZxLKI_2Tt3txVQ',
    imageAlt: {
      en: "Luxury gourmet gift pairing featuring golden oak honey and wild mountain za'atar thyme from Ajloun",
      ar: 'مجموعة عسل السنديان العجلوني والزعتر الجبلي',
    },
  },
  {
    id: 'dead-sea-soap-trio',
    catalogCode: 'JO-AP14',
    category: 'apothecary',
    name: {
      en: 'Dead Sea Mineral & Camel Milk Soap Trio',
      ar: 'ثلاثية صابون معادن البحر الميت وحليب النوق',
    },
    shortName: {
      en: 'Dead Sea & Camel Milk Trio',
      ar: 'ثلاثية صابون البحر الميت',
    },
    guild: { en: "Wadi Araba Women's Lab", ar: 'مختبر سيدات وادي عربة' },
    governorate: { en: 'Dead Sea & Wadi Araba', ar: 'البحر الميت ووادي عربة' },
    description: {
      en: 'Hand-cured cold process soaps blending therapeutic Dead Sea black mineral silt, nourishing Bedouin camel milk, and virgin olive oil.',
      ar: 'صابون طبيعي مصنّع على البارد يمزج بين طين البحر الميت الأسود الغني بالمعادن، وحليب النوق المغذي، وزيت الزيتون البكر.',
    },
    craftNotes: {
      en: 'Cured for 6 weeks in desert air, wrapped in unbleached hemp twine and sealed with Jo Shop crimson wax.',
      ar: 'مجفف طبيعياً لمدة 6 أسابيع في هواء الصحراء النقي، ومغلف بخيوط القنب وختم الشمع الأحمر.',
    },
    dimensions: { en: '3 × 115g Botanical Bars', ar: '3 قوالب نباتية × 115 غرام' },
    priceJod: 16,
    rating: 4.9,
    reviewCount: 91,
    stockLabel: { en: 'Best Value', ar: 'أفضل قيمة' },
    badge: {
      text: { en: 'Dead Sea Mineral', ar: 'معادن البحر الميت' },
      tone: 'navy',
    },
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAfY3lBMnM4Zd2mFMQIvkB8TLfgxyRafA4zJPylP5MJ4tva75kdVEkkeslwGKizNbv0B-s9FIP9O-QaIaTN94FvedgJNsQQl9d8vIf-OvL0h07rFhHvHPs81jVh990x9sFaw06hv5oryvEwWTaaftEFn2kJLPtOiDdlVwb5CbT0tCySBYbCcNf9H665Be7z29v7YxMTG99uv3rxi-T2zDpEsFGgAsQkbWDzVOtdw5IdqxjQqge-n4zYOw',
    imageAlt: {
      en: 'Artisanal botanical Dead Sea black mud bath salts and camel milk soap collection',
      ar: 'ثلاثية صابون وأملاح طين البحر الميت وحليب النوق',
    },
  },
  {
    id: 'petra-sandstone-mabkhara',
    catalogCode: 'JO-ST19',
    category: 'ceramics',
    name: {
      en: 'Hand-Chiseled Petra Rose Sandstone Mabkhara',
      ar: 'مبخرة الحجر الرملي الوردي البتراوي المنحوتة يدوياً',
    },
    shortName: {
      en: 'Petra Sandstone Mabkhara',
      ar: 'مبخرة حجر البتراء الوردي',
    },
    guild: { en: 'Wadi Musa Stonemasons', ar: 'نحاتو وادي موسى' },
    governorate: { en: 'Ma’an (Wadi Musa / Petra)', ar: 'معان (وادي موسى / البتراء)' },
    description: {
      en: 'Carved from natural geological sandstone deposits near Petra, echoing Nabataean capital architectural relief forms. Includes pure frankincense tears.',
      ar: 'منحوتة من صخور الحجر الرملي الطبيعي قرب البتراء، مستلهمة من تيجان الأعمدة النبطية العريقة. تشمل حبات اللبان النقي.',
    },
    craftNotes: {
      en: 'Hand-chiseled with brass liner cup for charcoal or resin incense. Every stone carries distinct rose-ochre striations.',
      ar: 'منحوتة يدوياً مع حوض نحاسي داخلي للفحم والبخور، وتتميز كل قطعة بتعريقات وردية طبيعية فريدة.',
    },
    dimensions: { en: '11 cm × 11 cm × 14 cm', ar: '11 سم × 11 سم × 14 سم' },
    priceJod: 32,
    rating: 4.7,
    reviewCount: 29,
    stockLabel: { en: 'Hand Carved', ar: 'نحت يدوي' },
    badge: {
      text: { en: 'Nabataean Legacy', ar: 'إرث نبطي' },
      tone: 'terracotta',
    },
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAG6cIKqqFmnOv2MRK3_alGarUMw0IAJ5LeYSqFUMVNWi4GuU9HAS8h-aYPSWqZwL88XEogGBpHnhG-6ogDG5noh-deFZL42IlsqX-3FMN_cwT4cZsYB3KyCGTzJGevXIeIdT13aj1_NPDKq5eygWGEyBO_1kmq0bg8Fl9kax5l4j4BDDwMnuGuvUUIeGNy0_oNBjJjygI5FbzcFC_f_4ueFNkYPfEW_QqeoT9knboTFIUega6CKxQPQA',
    imageAlt: {
      en: 'Chiseled rose colored sandstone incense burner shaped like an ancient Nabataean architectural capital',
      ar: 'مبخرة من الحجر الرملي الوردي البتراوي المنحوت يدوياً',
    },
  },
  {
    id: 'karak-olive-wood-bowl',
    catalogCode: 'JO-WD07',
    category: 'gifts',
    name: {
      en: 'Al-Karak Hand-Carved Olive Wood Serving Bowl',
      ar: 'وعاء تقديم منحوت يدوياً من خشب الزيتون الكركي',
    },
    shortName: {
      en: 'Al-Karak Olive Wood Bowl',
      ar: 'وعاء خشب الزيتون الكركي',
    },
    guild: { en: 'Al-Karak Woodturners', ar: 'خراطو خشب الكرك' },
    governorate: { en: 'Al-Karak, Southern Jordan', ar: 'الكرك، جنوب الأردن' },
    description: {
      en: 'Sculpted solely from sustainably pruned centuries-old southern Jordanian olive boughs. Hand-treated with organic beeswax.',
      ar: 'منحوت حصرياً من أغصان أشجار الزيتون المعمرة المقلمة بشكل مستدام في جنوب الأردن، ومعالج بشمع العسل الطبيعي.',
    },
    craftNotes: {
      en: 'Zero trees felled; turned from naturally seasoned pruning timber and finished with cold-pressed olive oil & raw beeswax.',
      ar: 'مصنوع من أغصان مقلمة بشكل مستدام دون قطع أي شجرة، ومصقول بزيت الزيتون البكر وشمع النحل.',
    },
    dimensions: { en: '28 cm × 22 cm × 9 cm', ar: '28 سم × 22 سم × 9 سم' },
    priceJod: 48,
    rating: 5.0,
    reviewCount: 17,
    stockLabel: { en: '5 Left', ar: 'متبقي 5 قطع' },
    badge: {
      text: { en: 'Limited Harvest', ar: 'إصدار محدود' },
      tone: 'brass',
    },
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD39pbuDvFVOcUJS99vHBphoxKBDcAfvXvaxHBS0G-9TNkg-QWEG855VI1mJk0qknqwgY0nWcknVUgxEH6Z2amhgBoVG4e2ZqMuxRUYI4GNGkZVZTMTs8P5Xiu4P6yGgHbv7hUalWhU-5H38HMZSsa2x0Il07Gt4eIYgHZSlkoh0oFKLl_0hOSCwVtR3MdwXRP0Pvn9HjtlmWtUfzgqehElHnqFy6SWg6Dl-TSdLtNbeSwECOkjuKVwLg',
    imageAlt: {
      en: 'Sculptural wooden serving bowl crafted from dense ancient Jordanian olive wood displaying swirling grain lines',
      ar: 'وعاء تقديم منحوت يدوياً من خشب الزيتون الكركي',
    },
  },
  {
    id: 'petra-rose-clay-vessel',
    catalogCode: 'JO-CR11',
    category: 'ceramics',
    name: {
      en: 'Petra Rose Clay Sculptural Vessel',
      ar: 'مزهرية طين البتراء الوردي التشكيلية',
    },
    shortName: {
      en: 'Petra Rose Clay Vessel',
      ar: 'مزهرية طين البتراء الوردي',
    },
    guild: { en: 'Salt Potters Guild', ar: 'نقابة خزافي السلط' },
    governorate: { en: 'As-Salt & Petra Region', ar: 'السلط وإقليم البتراء' },
    description: {
      en: 'Marbled red and ochre clay vessel celebrating the swirling sandstone strata of Wadi Musa, finished with a raw satin matte sheen.',
      ar: 'مزهرية من الطين الأحمر والمغرة بتعريقات مستلهمة من صخور وادي موسى الوردية ولمسة مطفية أنيقة.',
    },
    craftNotes: {
      en: 'Hand-thrown stoneware combining two local mineral-rich Jordan clays for organic marbling.',
      ar: 'مشغولة يدوياً بمزج نوعين من الطين الأردني الغني بالمعادن لتشكيل تموجات طبيعية.',
    },
    dimensions: { en: '24 cm height × 16 cm diameter', ar: 'الارتفاع 24 سم × القطر 16 سم' },
    priceJod: 42,
    rating: 4.9,
    reviewCount: 41,
    stockLabel: { en: 'In Stock', ar: 'متوفر' },
    badge: {
      text: { en: 'Featured Art', ar: 'تحفة مميزة' },
      tone: 'primary',
    },
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAndMS7Qzp_8GLHrM44oDiVjF4VdNQDnkwiBXd-fpVv0OKl6-VUfSG5M_hwCJS00u29HXlO-RCmOQ_w-ols_md7anOJP1XrQ1RK491j0gOgQP7QG_4m4zwKt-glWnthv3RcEUmWUW_w_UE5qEr2t7TTywuu5KaAJtiSJXmrOwzz56TaUx5o5KAVtKp0iAQyfGNGoP2Bue25DYXHmWOq0Qpb2DnQey3TA6oJe7vkY2lUNuYg7PCNKesKEA',
    imageAlt: {
      en: 'Handcrafted contemporary ceramic vase with red and ochre Petra sandstone swirling patterns',
      ar: 'مزهرية فخارية يدوية بنقوش الحجر الوردي البتراوي',
    },
    featuredInHero: true,
  },
  {
    id: 'badia-kilim-tapestry',
    catalogCode: 'JO-TX31',
    category: 'textiles',
    name: {
      en: 'Badia Hand-Woven Wool Kilim Tapestry',
      ar: 'بساط وكليم بادية الشام المنسوج يدوياً',
    },
    shortName: {
      en: 'Badia Kilim Tapestry',
      ar: 'بساط وكليم البادية',
    },
    guild: { en: 'Bani Hamida Badia Cooperative', ar: 'تعاونية بني حميدة للبادية' },
    governorate: { en: 'Madaba & Eastern Badia', ar: 'مادبا والبادية الشرقية' },
    description: {
      en: 'Flat-woven Bedouin wool kilim dyed with pomegranate rind, madder root, and wild walnut husks by women weavers of the Jordanian Badia.',
      ar: 'كليم صوف بلدي منسوج يدوياً على النول الأرضي ومصبوغ بأصباغ طبيعية من قشور الرمان والجوز بأيدي حرفيات البادية الأردنية.',
    },
    craftNotes: {
      en: '100% highland sheep wool spun by hand; includes signed cooperative weaver tag.',
      ar: 'صوف بلدي طبيعي 100% مغزول يدوياً مع بطاقة توقيع الحرفية الناسجة.',
    },
    dimensions: { en: '150 cm × 95 cm', ar: '150 سم × 95 سم' },
    priceJod: 78,
    rating: 5.0,
    reviewCount: 24,
    stockLabel: { en: 'Limited Run', ar: 'قطع محدودة' },
    badge: {
      text: { en: 'Badia Loom', ar: 'نول البادية' },
      tone: 'terracotta',
    },
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAtu9AdM_xPmIGu-PPy55JDW6bkvCYFzQL2xrKAv23WaFoGtjk8SqipDRJJJYYC4UmeWlV8NVqthAYPhCPbKVhfSy6M3aVmgVrwvv5MRYKaCicHJbI_R5iammnKxLSqxRoe3cIAv63G4P74IPg4L7KdGQ_OT_aj-5L1Ba60UeO8LOrEpELCBvGc6Wk3H__3EgAOZaptkqeQOL2bgskX7sOCraUbdo1mYawA1JMEgF8qQSlBAKVK7-CarQ',
    imageAlt: {
      en: 'Badia hand-woven geometric wool kilim tapestry displayed in Jo Shop',
      ar: 'بساط وكليم بادية الشام المنسوج يدوياً',
    },
  },
  {
    id: 'ajloun-olive-reserve',
    catalogCode: 'JO-GT15',
    category: 'gourmet',
    name: {
      en: 'Ajloun Ancient Grove Cold-Pressed Olive Oil Reserve',
      ar: 'زيت زيتون بكر ممتاز من بساتين عجلون العتيقة',
    },
    shortName: {
      en: 'Ajloun Olive Reserve',
      ar: 'زيت زيتون عجلون العتيق',
    },
    guild: { en: 'Ajloun Highland Groves', ar: 'بساتين مرتفعات عجلون' },
    governorate: { en: 'Ajloun, Northern Jordan', ar: 'عجلون، شمال الأردن' },
    description: {
      en: 'First-press extra virgin Nabali olive oil harvested from rain-fed Roman-era trees, bottled in UV-protective emerald glass with crimson wax seal.',
      ar: 'عصرة أولى على البارد من زيتون نبالي بعلي من أشجار معمرة في عجلون، معبأ في زجاج أخضر داكن ومختوم بالشمع.',
    },
    craftNotes: {
      en: 'Acidity below 0.35%. Numbered seasonal bottle with calligraphy kraft harvest tag.',
      ar: 'حموضة أقل من 0.35%. زجاجة موسمية مرقّمة ببطاقة خط عربي للقطفة.',
    },
    dimensions: { en: '500 ml Dark Glass Reserve Bottle', ar: 'عبوة زجاجية داكنة 500 مل' },
    priceJod: 18,
    rating: 4.9,
    reviewCount: 53,
    stockLabel: { en: 'Harvest 2024', ar: 'قطفة 2024' },
    badge: {
      text: { en: 'Single Grove', ar: 'قطفة واحدة' },
      tone: 'forest',
    },
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAs72kZxDz7HZtpsDoMn1Ny5J11A971Ol4O_UUeEN9kSzILOSNYyk_VvFJ90KVffQQKZWgqwtqAS_5q-HaDjo-6xdg7i70edR_pBiVfz0IOBQDjA5-32Ak4THqShiOR24mC2nikzvEr1BFFKAWp9U2oFMJtNs5Xza7NG3dIH5i721ApcskODEfGdPHRvVHiW7dto940g_ibZKU9so8cSe3gEj2mC3lutuItlDEhIswVvzggRkfF5yVTww',
    imageAlt: {
      en: 'Artisanal dark glass bottle of cold pressed extra virgin olive oil from Ajloun orchards',
      ar: 'زيت زيتون بكر ممتاز معصور على البارد من بساتين عجلون العريقة',
    },
    featuredInHero: true,
  },
];

export const BOUTIQUES: BoutiqueLocation[] = [
  {
    id: 'downtown-flagship',
    name: {
      en: 'Downtown Citadel & Zahran Atelier',
      ar: 'فرع جبل عمان والقلعة - شارع زهران',
    },
    subtitle: {
      en: '44 Zahran St, 1st Circle — Between Rainbow St. & Citadel Hill, Jabal Amman',
      ar: 'شارع 44 زهران، الدوار الأول — بين شارع الرينبو التاريخي وجبل القلعة، جبل عمّان',
    },
    corridorTag: {
      en: 'Citadel & Rainbow Corridor',
      ar: 'ممر القلعة وشارع الرينبو',
    },
    hours: {
      en: 'Open Daily 9:00 AM – 11:00 PM',
      ar: 'مفتوح يومياً 9:00 صباحاً – 11:00 مساءً',
    },
    description: {
      en: 'Our sunlit two-story historic limestone villa built around a living ancient olive tree, featuring live artisan workshops and hospitality lounge.',
      ar: 'مبنى حجري أصيل من طابقين تتوسطه شجرة زيتون معمرة، يضم ورشات حية للحرفيين ومجلس ضيافة القهوة العربية يومياً.',
    },
    amenities: [
      { icon: 'coffee', label: { en: 'Free Arabic Coffee & Dates', ar: 'قهوة عربية وتمور مجانية' } },
      { icon: 'inventory', label: { en: 'Complimentary Gift Wrapping', ar: 'تغليف هدايا فاخر مجاني' } },
      { icon: 'verified', label: { en: 'Live Artisan Demonstrations', ar: 'عروض حية للحرفيين' } },
      { icon: 'local_shipping', label: { en: 'Instant Hotel Suite Delivery', ar: 'توصيل فوري لفنادق عمّان' } },
    ],
    mapsUrl: GOOGLE_MAPS_FLAGSHIP_URL,
    phone: CONCIERGE_PHONE_DISPLAY,
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD_WBxp9Mo2qfjyOqSYRliFNLYi5JSz1qsy9H5P6U89qa6-Pr8ZXIm9V7E5ZTC1B7Fv0PW_Orf7GGFR7BqoBPeuh58e_fkltpEkxjRXbg-VwgoJNm1x9SwYBjkp1s-q2cU3o1lwnaf6pjI9wP6iuoSPBiTupB2hnj9YFCtwKhOBHW81QZc9ebqt85mgkG3cBxTiLHKZsyv6-ryVvexI-SiqUC1dWw_7m5vmpL31efzuMIYNoLIG26Dcxg',
    imageAlt: {
      en: 'Jo Shop Downtown Citadel flagship boutique interior and display counters',
      ar: 'معرض جو شوب في جبل عمان والقلعة - شارع زهران',
    },
  },
  {
    id: 'city-mall-boutique',
    name: {
      en: 'City Mall Experience Boutique',
      ar: 'فرع سيتي مول (City Mall)',
    },
    subtitle: {
      en: 'Level 1, King Abdullah II St, West Amman Commercial Hub',
      ar: 'الطابق الأول، شارع الملك عبد الله الثاني، غرب عمّان',
    },
    corridorTag: {
      en: 'Amman West Shopping Hub',
      ar: 'مركز التسوق غرب عمّان',
    },
    hours: {
      en: 'Open Daily 10:00 AM – 11:00 PM',
      ar: 'مفتوح يومياً 10:00 صباحاً – 11:00 مساءً',
    },
    description: {
      en: 'Modern gallery boutique offering 1-hour click & collect, duty-free travel packaging, and instant worldwide DHL courier dispatch.',
      ar: 'وجهة عصرية مثالية لاقتناء الهدايا التراثية السريعة، الاستلام خلال ساعة، والتغليف الآمن للشحن الدولي.',
    },
    amenities: [
      { icon: 'local_parking', label: { en: 'Free Underground Mall Parking', ar: 'مواقف مجانية تحت المول' } },
      { icon: 'bolt', label: { en: '1-Hour Click & Collect Service', ar: 'استلام سريع خلال ساعة' } },
      { icon: 'credit_card', label: { en: 'All International Cards & Currencies', ar: 'قبول جميع البطاقات والعملات' } },
      { icon: 'flight', label: { en: 'Duty-Free Export Packaging', ar: 'تغليف آمن للسفر والشحن' } },
    ],
    mapsUrl: GOOGLE_MAPS_CITY_MALL_URL,
    phone: CONCIERGE_PHONE_DISPLAY,
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAItBOOgcmVRSK-ciVJTekmezzTOxh3YjzC9vIi99DcQUjTnqF6ujTw54zPX4k6PNmYpcdQ6uEAkQRTeVKi0Owg_yMp-X7RDFwv5S5sDeFCyYRKw__XMFb97FM8jrrwQ1NoOi7QrzhKzA1ePAWCmVV_wDneU8hBvbkLZu4cGm7FXmPNbD1EctxBCtpQNe5tPLnedT79Vq9oaXC6Fa-gdp0GA47b-NagKxrMIe6F43-8GjEypK1RnnRR7A',
    imageAlt: {
      en: 'Modern luxury boutique interior inside City Mall Amman showcasing Jordanian heritage crafts',
      ar: 'فرع جو شوب في سيتي مول عمّان',
    },
  },
];

export const BOUTIQUE_GALLERY = [
  {
    id: 'terrace',
    icon: 'outdoor_grill',
    label: { en: 'Amman Citadel Panoramic Terrace', ar: 'تراس جبل القلعة البانورامي' },
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAg4u2kPMlVfdYb65nwqmMcH-Q61CuMiOhX7AfafG-2qdCgExEHB10dRDZT0yEG6IIDxuTide6L8pWT_LCUbWnZEYim0nKqIH9aRWpRHfQ8cYZbExVMuy8OIRv7tpww-61cS4MQBIKsPSL5aXST5fXvIm4g9oobpHgfoACGUZ9bILsGM2tG8iiOtHJPZvWZNlHxxQEAHeq5R3fB7bh3KZgawipBmP9q7mi3XTOyF5Kay6dIkAVKpJTfsw',
    alt: { en: 'Jo Shop Jabal Amman scenic terrace overlooking Citadel', ar: 'تراس جو شوب المطل على جبل القلعة' },
  },
  {
    id: 'mezzanine',
    icon: 'storefront',
    label: { en: 'Two-Story Heritage Atelier', ar: 'أتيليه تراثي من طابقين' },
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAPvsKwhv4Prfklus4-4KK4rM2o6yaGeO8a_5olHb_MT09g3aY9NBLYGI59-FUXo73W2yjl226Lh4obpOKyvrP3eX0mA9HbdPC74ABdGlw26p78x6Lncm5UAnIzABMmgdwhZ4tSy5syvl1ehbZ0moC28qKN4aCz48vH20Je2TuI-2gatDPiS6_EKChskEoD4tkkP9g_g2Uizu6mh_-dLI53EmbZdwkg4icfs7NRzdQDFLVjQTnmubv2Rw',
    alt: { en: 'Boutique mezzanine showcasing traditional Jordanian textiles and ceramics', ar: 'الميزانين الداخلي والحرف اليدوية' },
  },
  {
    id: 'facade',
    icon: 'verified',
    label: { en: 'Historic Stone Portal & Cafe', ar: 'البوابة الحجرية التاريخية والمقهى' },
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC11n49R8VhpgeEIGPK-D-bDB9gp-ec6Qsvb3DmKRDNBsnRgTie_xS8o8ehYA6PBS613Cp5CrXTJKyjp5lYxe5cC6cmJuRvHX3nNlHB46tSdy2Y_Ew9zzUfalTTuthA48G47LUDTqa9GERKdIAwXpIVzciaLwhm8zr6qr4Pql4ZZK6ic_SjQRjFLAZDj6xYEtJ2VhENPF3xoWEIa63RtO1n6GaPUkwWBtCE9knl7VH7JnMuUskISmoFrQ',
    alt: { en: 'Jo Shop historic limestone archway facade in Jabal Amman', ar: 'الواجهة الحجرية التاريخية لجو شوب' },
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-elena',
    initials: { en: 'EM', ar: 'إم' },
    author: { en: 'Elena Moretti', ar: 'إيلينا موريتي' },
    role: { en: 'Cultural Traveler • Milan, Italy', ar: 'مسافرة ثقافية • ميلانو، إيطاليا' },
    rating: 5,
    quote: {
      en: '“Far beyond a typical souvenir shop. Jo Shop is an authentic cultural gem. The Jerash ceramic bowl and wild Ajloun honey were carefully boxed in protective wooden crates with artisan signature cards. Delivered right to my room at the St. Regis Amman within 2 hours!”',
      ar: '«أبعد بكثير من مجرد متجر هدايا تقليدي. جو شوب جوهرة ثقافية أصيلة. وصلني وعاء خزف جرش وعسل عجلون البري في صناديق خشبية واقية مع بطاقة توقيع الحرفي إلى غرفتي في فندق سانت ريجيس عمّان خلال ساعتين!»',
    },
    avatarTone: 'brass',
  },
  {
    id: 'rev-tariq',
    initials: { en: 'TA', ar: 'طك' },
    author: { en: 'Tariq Al-Kurdi', ar: 'طارق الكردي' },
    role: { en: 'Protocol Officer • Amman', ar: 'مسؤول بروتوكول • عمّان' },
    rating: 5,
    quote: {
      en: '“We ordered 120 custom embroidered gift hampers for our regional diplomatic summit. The KAFD artisan stamp, wax seals, and direct WhatsApp concierge support from the Downtown Amman store made the entire execution flawless.”',
      ar: '«طلبنا 120 صندوق هدايا مطرزة لقمتنا الدبلوماسية الإقليمية. ختم KAFD الحرفي، والأختام الشمعية، والتنسيق المباشر عبر الواتساب مع فرع وسط البلد جعلت التنفيذ مثالياً للغاية.»',
    },
    avatarTone: 'primary',
  },
  {
    id: 'rev-vance',
    initials: { en: 'DR', ar: 'دف' },
    author: { en: 'David & Rachel Vance', ar: 'ديفيد وراشيل فانس' },
    role: { en: 'Visitors from Brooklyn, NY', ar: 'زوار من بروكلين، نيويورك' },
    rating: 5,
    quote: {
      en: '“Knowing that 100% of the proceeds support rural craftswomen across Jordan gave our gifts so much soul. The handmade olive wood bowl and Petra rose sandstone burner are pride of place on our dinner table back home in New York.”',
      ar: '«معرفة أن 100% من العائدات تدعم الحرفيات في أرياف الأردن منحت هدايانا روحاً وقيمة لا تُقدر بثمن. وعاء خشب الزيتون ومبخرة البتراء الوردية تزينان مائدتنا في نيويورك.»',
    },
    avatarTone: 'neutral',
  },
];

export const ARTISAN_CHRONICLES: ArtisanChronicle[] = [
  {
    id: 'fatima-alzoubi',
    name: { en: 'Fatima Al-Zoubi', ar: 'فاطمة الزعبي' },
    role: {
      en: 'Umm Qais Women’s Cooperative Leader',
      ar: 'قائدة جمعية سيدات أم قيس التعاونية',
    },
    governorate: { en: 'Irbid Northern Highlands', ar: 'مرتفعات إربد الشمالية' },
    partnerSince: '2018',
    craft: { en: 'Handloom Weaving & Levantine Cross-Stitch', ar: 'النسيج اليدوي والتطريز الشامي' },
    story: {
      en: 'Leading 28 rural craftswomen in northern Irbid, Fatima transformed traditional village looms into an internationally certified cooperative producing heirloom table runners and natural-dyed wool tapestries.',
      ar: 'تقود فاطمة 28 حرفية ريفية في شمال إربد، حيث حوّلت الأنوال القروية التقليدية إلى تعاونية معتمدة دولياً تنتج مفارش حريرية وبسطاً مصبوغة طبيعياً.',
    },
    quote: {
      en: '“When someone in London, Tokyo, or Amman buys our embroidery, they are not merely purchasing a souvenir—they are holding my grandmother’s prayers, our village history, and helping us educate our daughters with pride.”',
      ar: '«عندما يقتني أحدهم في لندن أو طوكيو أو عمّان قطعة من تطريزنا، فهو لا يشتري مجرد تذكار—بل يحتضن دعوات جدتي، وتاريخ قريتنا، ويساعدنا على تعليم بناتنا بكل فخر واعتزاز.»',
    },
    imageUrl: MASTER_WEAVER_IMAGE,
  },
  {
    id: 'um-ahmad',
    name: { en: 'Um Ahmad Al-Majali', ar: 'أم أحمد المجالي' },
    role: {
      en: 'Cooperative Leader, Wadi Ibn Hammad',
      ar: 'رئيسة تعاونية حرفيات وادي ابن حماد',
    },
    governorate: { en: 'Al-Karak Governorate', ar: 'محافظة الكرك' },
    partnerSince: '2019',
    craft: { en: 'Olive Wood Finishing & Natural Botanicals', ar: 'تشطيب خشب الزيتون والمنتجات الطبيعية' },
    story: {
      en: 'Working alongside southern woodturners and herbalists, Um Ahmad’s cooperative trains young women in sustainable beeswax wood conditioning and archival heritage gift assembly.',
      ar: 'تعمل أم أحمد مع خراطي الخشب في الجنوب لتدريب الشابات على معالجة خشب الزيتون بشمع النحل وتجهيز صناديق الهدايا التراثية.',
    },
    quote: {
      en: '“Every piece you acquire safeguards artisan dignity and funds university scholarships for daughters across Jordan’s villages and Badia.”',
      ar: '«كل قطعة تقتنونها تدعم كرامة الأسر الحرفية وتضمن استمرار تعليم أبنائنا وبناتنا في قرى وبوادي الأردن.»',
    },
    imageUrl: ATRIUM_OLIVE_TREE_IMAGE,
  },
];

export const KAFD_IMPACT_HIGHLIGHTS = [
  {
    value: '350+',
    label: { en: 'Master Artisans Supported', ar: 'حرفي وحرفية مدعومين' },
    tone: 'text-primary' as const,
  },
  {
    value: '12',
    label: { en: 'Governorates Unified', ar: 'محافظة أردنية مشاركة' },
    tone: 'text-secondary' as const,
  },
  {
    value: '82%',
    label: { en: 'Female Cooperative Leadership', ar: 'قيادة نسائية للتعاونيات' },
    tone: 'text-tertiary' as const,
  },
];
