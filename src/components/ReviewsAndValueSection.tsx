import { GOOGLE_MAPS_FLAGSHIP_URL, REVIEWS } from '../data/catalog';
import type { Locale } from '../types/store';

interface ReviewsAndValueSectionProps {
  locale: Locale;
}

export function ReviewsAndValueSection({ locale }: ReviewsAndValueSectionProps) {
  const isAr = locale === 'ar';

  const valueProps = isAr
    ? [
        {
          icon: 'room_service',
          title: 'توصيل مجاني لفنادق عمّان',
          desc: 'توصيل في نفس اليوم إلى أي فندق في عمّان للطلبات التي تتجاوز 50 د.أ.',
        },
        {
          icon: 'public',
          title: 'شحن دولي موثوق',
          desc: 'شحن سريع من الباب إلى الباب عبر DHL في صناديق خشبية مبطنة.',
        },
        {
          icon: 'verified_user',
          title: 'ختم الأصالة الرسمي',
          desc: 'تتضمن كل قطعة رقماً أرشيفياً وشهادة تعاونية الحرفيين المعتمدة.',
        },
        {
          icon: 'volunteer_activism',
          title: 'أثر مباشر على الحرفيين',
          desc: 'بدعم من صندوق الملك عبد الله الثاني للتنمية (KAFD) وفق معايير الأجور العادلة.',
        },
      ]
    : [
        {
          icon: 'room_service',
          title: 'Free Amman Hotel Delivery',
          desc: 'Same-day delivery to any hotel concierge in Amman on orders over 50 JOD.',
        },
        {
          icon: 'public',
          title: 'Worldwide Courier Export',
          desc: 'DHL door-to-door tracked transit in bespoke shock-absorbing wooden crates.',
        },
        {
          icon: 'verified_user',
          title: 'Official Authenticity Seal',
          desc: 'Each artifact includes archival catalog number & artisan cooperative certificate.',
        },
        {
          icon: 'volunteer_activism',
          title: 'Direct Artisan Impact',
          desc: 'Backed by King Abdullah II Fund for Development (KAFD) fair wage standards.',
        },
      ];

  function getAvatarClasses(tone: 'brass' | 'primary' | 'neutral'): string {
    if (tone === 'brass') return 'bg-secondary-fixed/60 text-deep-walnut';
    if (tone === 'primary') return 'bg-primary-fixed text-brand-primary';
    return 'bg-surface-container-high text-deep-walnut';
  }

  return (
    <>
      {/* Verified Patron Reviews */}
      <section className="w-full py-12 lg:py-20 px-4 sm:px-6 lg:px-12 bg-stone-cream">
        <div className="max-w-[1360px] mx-auto">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-10 gap-5">
            <div>
              <div className="inline-flex items-center gap-2 text-secondary text-xs uppercase tracking-widest mb-2 font-bold">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  reviews
                </span>
                <span>{isAr ? 'آراء ضيوفنا وزوارنا' : 'Voices of Our Patrons'}</span>
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-deep-walnut text-balance">
                {isAr
                  ? 'مسافرون ومقتنون يشاركوننا تجربتهم'
                  : 'Travelers & Connoisseurs Share Their Praise'}
              </h2>
            </div>

            <a
              href={GOOGLE_MAPS_FLAGSHIP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-surface-container-lowest hover:bg-surface-container-high transition-colors px-4 py-2.5 rounded-xl shadow-xs border border-outline-variant/25"
            >
              <div className="w-8 h-8 rounded-full bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed font-bold text-sm shrink-0">
                G
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-deep-walnut tabular-nums">
                  {isAr ? 'تقييم 4.5 / 5.0 نجوم' : '4.5 / 5.0 Star Rating'}
                </span>
                <span className="text-[11px] text-on-surface-variant inline-flex items-center gap-1">
                  {isAr
                    ? 'أكثر من 200 تقييم موثق على خرائط Google'
                    : 'Over 200+ Verified Reviews on Google Maps'}
                  <span className="material-symbols-outlined text-[12px]" aria-hidden="true">
                    open_in_new
                  </span>
                </span>
              </div>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REVIEWS.map((review) => (
              <article
                key={review.id}
                className="card bg-surface-container-lowest p-6 rounded-xl shadow-sm flex flex-col justify-between border border-outline-variant/20"
              >
                <div>
                  <div
                    className="flex items-center text-secondary mb-3"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <span
                        key={idx}
                        className="material-symbols-outlined material-symbols-filled text-[18px]"
                        aria-hidden="true"
                      >
                        star
                      </span>
                    ))}
                  </div>
                  <p className="text-sm sm:text-base text-on-surface-variant italic mb-6 leading-relaxed">
                    {review.quote[locale]}
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-outline-variant/20">
                  <div
                    className={`w-10 h-10 rounded-full font-bold flex items-center justify-center text-xs shrink-0 ${getAvatarClasses(
                      review.avatarTone,
                    )}`}
                  >
                    {review.initials[locale]}
                  </div>
                  <div>
                    <p className="font-editorial text-base font-bold text-deep-walnut leading-none">
                      {review.author[locale]}
                    </p>
                    <p className="text-xs text-on-surface-variant mt-1">
                      {review.role[locale]}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Column Value Propositions Bar */}
      <section className="w-full bg-surface-container-highest py-10 px-4 sm:px-6 lg:px-12">
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {valueProps.map((item) => (
            <div key={item.title} className="flex items-start gap-3">
              <span
                className="material-symbols-outlined text-brand-primary text-[28px] mt-0.5 shrink-0"
                aria-hidden="true"
              >
                {item.icon}
              </span>
              <div>
                <h3 className="font-editorial text-lg font-semibold text-deep-walnut">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-on-surface-variant mt-0.5 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
