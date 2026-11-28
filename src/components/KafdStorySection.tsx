import {
  ATRIUM_OLIVE_TREE_IMAGE,
  KAFD_IMPACT_HIGHLIGHTS,
  MASTER_WEAVER_IMAGE,
} from '../data/catalog';
import type { Locale } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface KafdStorySectionProps {
  locale: Locale;
  onOpenChronicles: (initialTab: 'chronicles' | 'report') => void;
}

export function KafdStorySection({
  locale,
  onOpenChronicles,
}: KafdStorySectionProps) {
  const isAr = locale === 'ar';

  return (
    <section
      id="kafd-story"
      className="scroll-mt-16 sm:scroll-mt-28 w-full py-12 lg:py-20 px-4 sm:px-6 lg:px-12 bg-stone-cream relative overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial Story & Impact Metrics */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="inline-flex items-center gap-2 text-kafd-royal-navy text-xs uppercase tracking-widest mb-3 font-bold">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                account_balance
              </span>
              <span>
                {isAr
                  ? 'صندوق الملك عبد الله الثاني للتنمية (KAFD)'
                  : 'King Abdullah II Fund for Development (KAFD)'}
              </span>
            </div>

            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-deep-walnut mb-5 leading-tight text-balance">
              {isAr
                ? 'رسالة ملكية لصون الحرفية الشامية وتمكين المبدعين في الأرياف'
                : 'A Royal Mandate to Preserve Levantine Craftsmanship & Empower Rural Creators'}
            </h2>

            <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed mb-7">
              {isAr
                ? 'تأسست الشركة الأردنية لترويج المنتجات التراثية (جو شوب) برعاية مباشرة من صندوق الملك عبد الله الثاني للتنمية (KAFD)، لتحويل إرث الأردن الحرفي العريق إلى مصادر دخل مستدامة وكريمة. يُعاد استثمار كل دينار مباشرة في الجمعيات التعاونية القروية، ومشاغل التدريب المهني، وضمان أجور عادلة للحرفيات المستقلات.'
                : 'The Jordanian Company for the Promotion of Heritage Products (Jo Shop) was established under the direct aegis of KAFD to transform Jordan’s timeless handcraft legacy into sustainable, dignified livelihoods. Every dinar reinvests directly into rural village cooperatives, vocational training ateliers, and living wage compensation for independent women artisans.'}
            </p>

            {/* DaisyUI Stats Container */}
            <div className="stats stats-horizontal shadow-sm bg-surface-container-lowest border border-outline-variant/25 mb-8 w-full">
              {KAFD_IMPACT_HIGHLIGHTS.map((metric) => (
                <div key={metric.value} className="stat px-4 py-5">
                  <div
                    className={`stat-value font-editorial text-3xl sm:text-4xl font-bold tabular-nums ${metric.tone}`}
                  >
                    {metric.value}
                  </div>
                  <div className="stat-desc text-xs text-on-surface-variant font-semibold whitespace-normal mt-1">
                    {metric.label[locale]}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onOpenChronicles('chronicles')}
                className="btn bg-brand-primary hover:bg-primary-container text-on-primary border-none gap-2 text-xs font-bold uppercase tracking-wider px-6"
              >
                <span>{isAr ? 'اقرأ قصص الحرفيين' : 'Read Artisan Chronicles'}</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  menu_book
                </span>
              </button>
              <button
                type="button"
                onClick={() => onOpenChronicles('report')}
                className="btn bg-surface-container-high hover:bg-surface-variant text-on-surface border-none gap-2 text-xs font-semibold uppercase tracking-wider px-5"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  assessment
                </span>
                <span>
                  {isAr ? 'تقرير الأثر التنموي KAFD 2024' : '2024 KAFD Impact Report'}
                </span>
              </button>
            </div>
          </div>

          {/* Right: Master Artisan Portrait & Quote Card */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="bg-desert-sand p-5 sm:p-7 rounded-2xl shadow-md">
              <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden mb-5 bg-surface-container-high shadow-sm">
                <ResilientImage
                  src={MASTER_WEAVER_IMAGE}
                  alt={
                    isAr
                      ? 'الحرفية القديرة فاطمة الزعبي تنسج على النول الخشبي في أم قيس'
                      : 'Master Weaver Fatima Al-Zoubi weaving traditional textile on a wooden floor loom in Umm Qais'
                  }
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-walnut/80 via-deep-walnut/15 to-transparent flex items-end p-4">
                  <span className="text-stone-cream text-xs font-semibold tracking-wide">
                    {isAr
                      ? 'الحرفية القديرة فاطمة الزعبي • مرتفعات إربد الشمالية'
                      : 'Master Weaver Fatima Al-Zoubi • Irbid Northern Highlands'}
                  </span>
                </div>
              </div>

              {/* Artisan Quote */}
              <blockquote className="bg-stone-cream p-5 sm:p-6 rounded-xl relative shadow-xs">
                <span
                  className="material-symbols-outlined text-secondary text-[34px] absolute -top-4 start-3 opacity-55"
                  aria-hidden="true"
                >
                  format_quote
                </span>
                <p className="font-editorial text-lg sm:text-xl italic leading-relaxed text-deep-walnut mb-3">
                  {isAr
                    ? '«عندما يقتني أحدهم في لندن أو طوكيو أو عمّان قطعة من تطريزنا، فهو لا يشتري مجرد تذكار—بل يحتضن دعوات جدتي، وتاريخ قريتنا، ويساعدنا على تعليم بناتنا بكل فخر واعتزاز.»'
                    : '“When someone in London, Tokyo, or Amman buys our embroidery, they are not merely purchasing a souvenir—they are holding my grandmother’s prayers, our village history, and helping us educate our daughters with pride.”'}
                </p>
                <footer className="flex items-center justify-between pt-2">
                  <div>
                    <cite className="not-italic font-editorial text-lg font-bold text-deep-walnut block">
                      {isAr ? 'فاطمة الزعبي' : 'Fatima Al-Zoubi'}
                    </cite>
                    <span className="text-xs text-on-surface-variant">
                      {isAr
                        ? 'قائدة جمعية سيدات أم قيس التعاونية (شريكة منذ 2018)'
                        : 'Umm Qais Women’s Cooperative Leader (Partner Since 2018)'}
                    </span>
                  </div>
                  <div className="w-11 h-11 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-bold text-[11px] tracking-widest shrink-0">
                    KAFD
                  </div>
                </footer>
              </blockquote>
            </div>

            {/* Secondary Living Olive Tree Atrium Callout (featured in Mobile Stitch) */}
            <div className="sm:hidden relative w-full aspect-[16/9] rounded-xl overflow-hidden shadow-md bg-surface-container">
              <ResilientImage
                src={ATRIUM_OLIVE_TREE_IMAGE}
                alt={
                  isAr
                    ? 'شجرة الزيتون المعمرة داخل فرع جو شوب الرئيسي'
                    : 'Ancient indoor olive tree inside the sunlit Jo Shop flagship atrium'
                }
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-walnut/85 via-deep-walnut/25 to-transparent flex flex-col justify-end p-4 text-stone-cream">
                <span className="inline-flex items-center gap-1 text-secondary-fixed text-xs font-bold">
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    park
                  </span>
                  {isAr
                    ? 'شجرة زيتون معمرة في قلب المتجر'
                    : 'Ancient Olive Tree • Heart of the Atelier'}
                </span>
                <p className="text-xs text-stone-cream/90 mt-1">
                  {isAr
                    ? 'رمز الأرض الأردنية والبركة في معرضنا الرئيسي.'
                    : 'A living monument inside our flagship celebrating 2,000 years of Jordanian agrarian stewardship.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
