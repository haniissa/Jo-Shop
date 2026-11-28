import {
  FLAGSHIP_HERO_MOBILE_IMAGE,
  GOOGLE_MAPS_FLAGSHIP_URL,
  HERO_SHOWCASE_ITEMS,
} from '../data/catalog';
import type { Currency, Locale } from '../types/store';
import { formatPrice, formatSecondaryPrice } from '../utils/storeLogic';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  locale: Locale;
  currency: Currency;
  onInspectProduct: (productId: string) => void;
}

export function HeroSection({
  locale,
  currency,
  onInspectProduct,
}: HeroSectionProps) {
  const isAr = locale === 'ar';

  const trustHighlights = isAr
    ? [
        { icon: 'verified_user', title: 'أصالة 100%', sub: 'منشأ أردني مسجل', color: 'text-secondary' },
        { icon: 'groups', title: '+350 حرفي', sub: 'في 12 محافظة', color: 'text-terracotta' },
        { icon: 'account_balance', title: 'مبادرة KAFD', sub: 'أثر اجتماعي وتنموي', color: 'text-kafd-royal-navy' },
        { icon: 'local_shipping', title: 'شحن عالمي', sub: 'عبر DHL الدولي', color: 'text-secondary' },
      ]
    : [
        { icon: 'verified_user', title: '100% Authentic', sub: 'Verified Origin', color: 'text-secondary' },
        { icon: 'groups', title: '350+ Artisans', sub: '12 Governorates', color: 'text-terracotta' },
        { icon: 'account_balance', title: 'KAFD Initiative', sub: 'Royal Mandate', color: 'text-kafd-royal-navy' },
        { icon: 'local_shipping', title: 'Global Delivery', sub: 'DHL Express', color: 'text-secondary' },
      ];

  const [primaryShowcase, secondarySilk, secondaryOlive] = HERO_SHOWCASE_ITEMS;

  return (
    <div id="top" className="scroll-mt-16 sm:scroll-mt-28">
      {/* Ambient Provenance Stripe */}
      <section className="w-full bg-surface-container-high py-2 px-4 border-b border-outline-variant/25">
        <div className="max-w-[1360px] mx-auto flex flex-wrap lg:flex-nowrap items-center justify-between gap-x-4 gap-y-1.5 text-on-surface-variant text-[10.5px] font-semibold tracking-wide">
          <div className="flex items-center gap-1.5 whitespace-nowrap">
            <span className="material-symbols-outlined text-[15px] text-terracotta shrink-0" aria-hidden="true">
              hotel_class
            </span>
            <span className={isAr ? '' : 'uppercase'}>
              {isAr
                ? 'توصيل مجاني في نفس اليوم لفنادق عمّان للطلبات فوق 50 د.أ'
                : 'Free Same-Day Amman Hotel Delivery (50+ JOD)'}
            </span>
          </div>
          <div className="hidden md:flex items-center gap-1.5 whitespace-nowrap">
            <span className="material-symbols-outlined text-[15px] text-secondary shrink-0" aria-hidden="true">
              verified
            </span>
            <span className={isAr ? '' : 'uppercase'}>
              {isAr
                ? 'ضمان الأصالة الملكي (KAFD) • شهادة منشأ موثقة مع كل طلب'
                : 'Royal KAFD Provenance Guarantee • Certificate in Every Crate'}
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 whitespace-nowrap">
            <span className="material-symbols-outlined text-[15px] text-terracotta shrink-0" aria-hidden="true">
              flight_takeoff
            </span>
            <span className={isAr ? '' : 'uppercase'}>
              {isAr
                ? 'شحن جوي دولي سريع إلى أكثر من 64 دولة حول العالم'
                : 'Worldwide Express Air Shipping to 64+ Countries'}
            </span>
          </div>
        </div>
      </section>

      {/* Editorial Hero Section */}
      <section className="relative w-full overflow-hidden bg-stone-cream py-10 lg:py-16 px-4 sm:px-6 lg:px-12">
        {/* Subtle Ambient Desert Glows */}
        <div
          className="absolute -top-32 -end-32 w-96 h-96 rounded-full bg-secondary-fixed/25 blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute bottom-0 -start-20 w-80 h-80 rounded-full bg-primary-fixed/25 blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
          {/* Left Column (Right in RTL): Editorial Headline & Conversion CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Google Rating & KAFD Trust Line (clean metadata typography) */}
            <a
              href={GOOGLE_MAPS_FLAGSHIP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-wrap items-center gap-2 text-xs font-semibold text-deep-walnut hover:text-primary transition-colors mb-5"
            >
              <span className="flex items-center text-secondary" aria-hidden="true">
                <span className="material-symbols-outlined material-symbols-filled text-[16px]">star</span>
                <span className="material-symbols-outlined material-symbols-filled text-[16px]">star</span>
                <span className="material-symbols-outlined material-symbols-filled text-[16px]">star</span>
                <span className="material-symbols-outlined material-symbols-filled text-[16px]">star</span>
                <span className="material-symbols-outlined text-[16px]">star_half</span>
              </span>
              <span className="font-bold tabular-nums">
                {isAr ? '4.5 / 5.0 (أكثر من 200 تقييم على Google)' : '4.5 / 5.0 (200+ Reviews on Google)'}
              </span>
              <span aria-hidden="true" className="text-secondary">·</span>
              <span className="text-kafd-royal-navy font-bold">
                {isAr ? 'مبادرة صندوق الملك عبد الله الثاني للتنمية' : 'KAFD Sovereign Initiative'}
              </span>
            </a>

            {/* Editorial Headline */}
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[3.5rem] text-deep-walnut font-medium leading-[1.12] tracking-tight mb-5 text-balance">
              {isAr ? (
                <>
                  التراث الأردني الأصيل،{' '}
                  <span className="text-primary-container block sm:inline">
                    صُنع يدوياً ليعيش في العالم الحديث
                  </span>
                </>
              ) : (
                <>
                  Authentic Jordanian Heritage,{' '}
                  <span className="italic font-normal text-primary-container block sm:inline">
                    Handcrafted for the Modern World
                  </span>
                </>
              )}
            </h1>

            <p className="text-base sm:text-lg text-on-surface-variant max-w-2xl mb-7 leading-relaxed">
              {isAr
                ? 'هدايا تراثية منتقاة بعناية، خزف مشكّل يدوياً، تطريز حريري متقن، وخيرات بساتين الزيتون العريقة—صُنعت بأخلاقيات عالية بأيدي أمهر الحرفيين الأردنيين تحت مظلة المبادرة الملكية.'
                : 'Curated heirloom gifts, hand-thrown ceramics, delicate silk cross-stitch embroidery, and ancient olive grove terroir—ethically shaped by independent Jordanian master artisans under royal initiative.'}
            </p>

            {/* Mobile Flagship Archway Card (matches Mobile Stitch design on small viewports) */}
            <div className="lg:hidden relative w-full aspect-[4/3] sm:aspect-[16/10] rounded-xl overflow-hidden shadow-md bg-desert-sand mb-6">
              <ResilientImage
                src={FLAGSHIP_HERO_MOBILE_IMAGE}
                alt={
                  isAr
                    ? 'واجهة فرع جو شوب الرئيسي في جبل عمان شارع زهران'
                    : 'Jo Shop Downtown Flagship store entrance archway'
                }
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-walnut/85 via-deep-walnut/25 to-transparent" />
              <div className="absolute bottom-3 inset-x-4 flex items-center justify-between gap-2 text-stone-cream">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="material-symbols-outlined text-[18px] text-secondary-fixed shrink-0" aria-hidden="true">
                    storefront
                  </span>
                  <span className="text-xs font-semibold truncate">
                    {isAr
                      ? 'فرع جبل عمان الرئيسي • شارع 44 زهران، الدوار الأول'
                      : 'Downtown Flagship • 44 Zahran St, 1st Circle'}
                  </span>
                </div>
                <span className="text-[11px] font-semibold bg-stone-cream/20 backdrop-blur-sm px-2 py-0.5 rounded shrink-0">
                  {isAr ? 'مفتوح يومياً' : 'Open Daily'}
                </span>
              </div>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-8">
              <a
                href="#bestsellers"
                className="btn btn-lg bg-primary-container hover:bg-brand-primary text-on-primary border-none shadow-md gap-2.5 text-xs sm:text-sm font-bold tracking-wider uppercase"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  shopping_bag
                </span>
                <span>{isAr ? 'تسوق مجموعات التراث' : 'Shop Heritage Collections'}</span>
              </a>
              <a
                href="#boutiques"
                className="btn btn-lg bg-surface-container-lowest hover:bg-surface-container-high text-deep-walnut border border-outline-variant/40 shadow-xs gap-2 text-xs sm:text-sm font-semibold tracking-wider uppercase"
              >
                <span className="material-symbols-outlined text-[20px] text-terracotta" aria-hidden="true">
                  storefront
                </span>
                <span>{isAr ? 'زيارة فروع عمّان' : 'Visit Amman Stores'}</span>
              </a>
              <a
                href="#corporate"
                className="btn btn-ghost text-brand-primary hover:bg-primary-fixed/30 text-xs sm:text-sm font-bold tracking-wider uppercase gap-1.5"
              >
                <span>{isAr ? 'هدايا الشركات' : 'Corporate Gifting'}</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  {isAr ? 'arrow_back' : 'arrow_forward'}
                </span>
              </a>
            </div>

            {/* 4-Column Trust Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 w-full">
              {trustHighlights.map((item) => (
                <div
                  key={item.title}
                  className="flex items-center gap-2 bg-surface-container-lowest/90 p-2.5 rounded-lg border border-outline-variant/25"
                >
                  <span
                    className={`material-symbols-outlined ${item.color} text-[20px] shrink-0`}
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <div className="flex flex-col min-w-0">
                    <span className="text-xs font-bold text-on-surface leading-tight">
                      {item.title}
                    </span>
                    <span className="text-[11px] text-on-surface-variant leading-tight mt-0.5">
                      {item.sub}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column (Left in RTL): 3-Card Tactile Showcase Mosaic */}
          <div className="hidden lg:block lg:col-span-5 relative">
            <div className="grid grid-cols-2 gap-4 items-center">
              {/* Signature Tall Card: Petra Rose Clay Vessel */}
              <button
                type="button"
                onClick={() => onInspectProduct(primaryShowcase.productId)}
                className="card bg-surface-container-lowest p-3 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-200 text-start border border-outline-variant/20 cursor-pointer"
              >
                <figure className="relative w-full aspect-[4/5] rounded-lg overflow-hidden bg-desert-sand mb-3">
                  <ResilientImage
                    src={primaryShowcase.imageUrl}
                    alt={primaryShowcase.imageAlt[locale]}
                    className="w-full h-full object-cover"
                    fallbackLabel={primaryShowcase.title[locale]}
                  />
                  <span className="absolute top-2.5 start-2.5 bg-primary-container text-on-primary text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded">
                    {primaryShowcase.tag[locale]}
                  </span>
                </figure>
                <div className="flex flex-col">
                  <span className="text-[11px] font-bold text-secondary uppercase tracking-wider">
                    {primaryShowcase.guild[locale]}
                  </span>
                  <h2 className="font-editorial text-lg font-semibold text-deep-walnut leading-snug mt-0.5">
                    {primaryShowcase.title[locale]}
                  </h2>
                  <p className="text-xs font-bold text-brand-primary mt-1 tabular-nums">
                    {formatPrice(primaryShowcase.priceJod, currency, locale)}{' '}
                    <span className="text-on-surface-variant font-normal">
                      {formatSecondaryPrice(primaryShowcase.priceJod, currency, locale)}
                    </span>
                  </p>
                </div>
              </button>

              {/* Stacked Pair: Silk Stole + Ajloun Olive Oil */}
              <div className="flex flex-col gap-4">
                {[secondarySilk, secondaryOlive].map((card) => (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => onInspectProduct(card.productId)}
                    className="card bg-surface-container-lowest p-3 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-200 text-start border border-outline-variant/20 cursor-pointer"
                  >
                    <figure className="relative w-full aspect-[4/3] rounded-lg overflow-hidden bg-desert-sand mb-2">
                      <ResilientImage
                        src={card.imageUrl}
                        alt={card.imageAlt[locale]}
                        className="w-full h-full object-cover"
                        fallbackLabel={card.title[locale]}
                      />
                      <span className="absolute bottom-2 end-2 bg-stone-cream/95 text-deep-walnut text-[10px] font-bold uppercase px-2 py-0.5 rounded shadow-xs">
                        {card.tag[locale]}
                      </span>
                    </figure>
                    <h2 className="font-editorial text-base font-semibold leading-tight text-deep-walnut">
                      {card.title[locale]}
                    </h2>
                    <p className="text-xs text-brand-primary font-bold mt-1 tabular-nums">
                      {formatPrice(card.priceJod, currency, locale)}{' '}
                      <span className="text-on-surface-variant font-normal">
                        {formatSecondaryPrice(card.priceJod, currency, locale)}
                      </span>
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Guaranteed Origin Seal Marker */}
            <div className="absolute -bottom-5 -start-5 flex items-center gap-3 bg-surface-container-lowest px-3.5 py-2.5 rounded-xl shadow-lg border border-outline-variant/30">
              <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  workspace_premium
                </span>
              </div>
              <div>
                <p className="text-xs font-bold text-deep-walnut">
                  {isAr ? 'منشأ مضمون' : 'Guaranteed Origin'}
                </p>
                <p className="text-[11px] text-on-surface-variant">
                  {isAr ? 'بمعايير الرعاية الملكية' : 'Royal Patronage Standard'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
