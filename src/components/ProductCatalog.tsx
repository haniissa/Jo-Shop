import { CATEGORY_TABS } from '../data/catalog';
import type { Currency, Locale, Product, ProductCategory } from '../types/store';
import { formatPrice, formatSecondaryPrice } from '../utils/storeLogic';
import { ResilientImage } from './ResilientImage';

interface ProductCatalogProps {
  products: Product[];
  locale: Locale;
  currency: Currency;
  selectedCategory: ProductCategory;
  searchQuery: string;
  wishlistIds: string[];
  onSelectCategory: (category: ProductCategory) => void;
  onSearchChange: (q: string) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
  onQuickView: (product: Product) => void;
}

function getBadgeToneClasses(tone: NonNullable<Product['badge']>['tone']): string {
  switch (tone) {
    case 'terracotta':
      return 'bg-terracotta text-on-primary';
    case 'navy':
      return 'bg-kafd-royal-navy text-on-primary';
    case 'forest':
      return 'bg-tertiary-container text-on-primary';
    case 'brass':
      return 'bg-secondary text-on-primary';
    case 'primary':
    default:
      return 'bg-primary-container text-on-primary';
  }
}

export function ProductCatalog({
  products,
  locale,
  currency,
  selectedCategory,
  searchQuery,
  wishlistIds,
  onSelectCategory,
  onSearchChange,
  onAddToCart,
  onToggleWishlist,
  onQuickView,
}: ProductCatalogProps) {
  const isAr = locale === 'ar';

  return (
    <section
      id="bestsellers"
      className="scroll-mt-16 sm:scroll-mt-28 w-full py-12 lg:py-16 px-4 sm:px-6 lg:px-12 bg-surface"
    >
      <div className="max-w-[1360px] mx-auto">
        {/* Section Header + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 lg:mb-10 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-secondary text-xs uppercase tracking-widest mb-2 font-bold">
              <span className="w-6 h-0.5 bg-secondary" aria-hidden="true" />
              <span>
                {isAr ? 'مباشرة من أيادي الحرفيين' : 'Direct From The Masters'}
              </span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-deep-walnut text-balance">
              {isAr
                ? 'الأكثر مبيعاً والقطع التراثية النادرة'
                : 'Heirloom Bestsellers & Handcrafted Relics'}
            </h2>
            <p className="text-sm sm:text-base text-on-surface-variant max-w-xl mt-2">
              {isAr
                ? 'كل قطعة مرقّمة بشكل فردي، ومفحوصة وفق أعلى معايير الجودة المتحفية، ومغلفة في صناديق هدايا فاخرة تحفظ قيمتها.'
                : 'Every creation is individually numbered, inspected for museum craftsmanship standards, and packaged in protective archival gift boxing.'}
            </p>
          </div>

          {/* Mobile Search Box */}
          <label className="input input-sm md:hidden flex items-center gap-2 bg-surface-container-lowest border-outline-variant/50 w-full">
            <span className="material-symbols-outlined text-outline text-[18px]" aria-hidden="true">
              search
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={isAr ? 'ابحث في المجموعات...' : 'Search heritage catalog...'}
              aria-label={isAr ? 'ابحث في المجموعات' : 'Search heritage catalog'}
              className="grow text-sm bg-transparent focus:outline-none"
            />
          </label>
        </div>

        {/* Interactive Category Switcher */}
        <div
          className="flex items-center gap-2 overflow-x-auto pb-2 mb-8 no-scrollbar"
          role="tablist"
          aria-label={isAr ? 'تصفية المنتجات حسب الفئة' : 'Filter catalog by craft category'}
        >
          {CATEGORY_TABS.map((tab) => {
            const active = selectedCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectCategory(tab.id)}
                className={`btn btn-sm whitespace-nowrap shrink-0 border-none text-xs font-bold tracking-wider ${
                  isAr ? '' : 'uppercase'
                } ${
                  active
                    ? 'bg-brand-primary text-on-primary shadow-sm hover:bg-primary-container'
                    : 'bg-surface-container-high text-on-surface hover:bg-surface-variant'
                }`}
              >
                {tab.label[locale]}
              </button>
            );
          })}
        </div>

        {/* Active Search Info Bar */}
        {searchQuery.trim() && (
          <div className="flex items-center justify-between gap-4 mb-6 bg-surface-container-low px-4 py-2.5 rounded-lg border border-outline-variant/30 text-sm">
            <span>
              {isAr
                ? `عرض ${products.length} نتيجة للبحث عن «${searchQuery}»`
                : `Showing ${products.length} heirloom match${products.length === 1 ? '' : 'es'} for "${searchQuery}"`}
            </span>
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="btn btn-xs btn-ghost text-brand-primary font-bold"
            >
              {isAr ? 'مسح البحث' : 'Clear search'}
            </button>
          </div>
        )}

        {/* Product Grid or Empty State */}
        {products.length === 0 ? (
          <div className="card bg-surface-container-lowest border border-outline-variant/30 p-10 text-center items-center">
            <span
              className="material-symbols-outlined text-4xl text-secondary mb-3"
              aria-hidden="true"
            >
              inventory_2
            </span>
            <h3 className="font-editorial text-2xl font-semibold text-deep-walnut mb-2">
              {isAr ? 'لم يتم العثور على قطع مطابقة' : 'No Matching Heirlooms Found'}
            </h3>
            <p className="text-sm text-on-surface-variant max-w-md mb-5">
              {isAr
                ? 'جرّب تعديل كلمات البحث أو استعرض جميع المجموعات التراثية الأردنية المتاحة.'
                : 'Try refining your search terms or browse our full collection of certified Jordanian artisan crafts.'}
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectCategory('all');
                onSearchChange('');
              }}
              className="btn bg-primary-container hover:bg-brand-primary text-on-primary border-none"
            >
              {isAr ? 'عرض جميع التحف' : 'View All Masterpieces'}
            </button>
          </div>
        ) : (
          <div
            data-testid="product-grid"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          >
            {products.map((product) => {
              const isWishlisted = wishlistIds.includes(product.id);
              return (
                <article
                  key={product.id}
                  data-testid="product-card"
                  className="card group bg-surface-container-lowest rounded-xl p-4 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between border border-outline-variant/20"
                >
                  <div>
                    <figure className="relative w-full aspect-[4/5] rounded-lg overflow-hidden bg-desert-sand mb-4">
                      <ResilientImage
                        src={product.imageUrl}
                        alt={product.imageAlt[locale]}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        fallbackLabel={product.name[locale]}
                      />
                      {product.badge && (
                        <span
                          className={`absolute top-3 start-3 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded shadow-sm ${getBadgeToneClasses(
                            product.badge.tone,
                          )}`}
                        >
                          {product.badge.text[locale]}
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => onToggleWishlist(product.id)}
                        aria-label={
                          isWishlisted
                            ? isAr
                              ? `إزالة ${product.shortName.ar} من المفضلة`
                              : `Remove ${product.shortName.en} from wishlist`
                            : isAr
                              ? `إضافة ${product.shortName.ar} إلى المفضلة`
                              : `Save ${product.shortName.en} to wishlist`
                        }
                        aria-pressed={isWishlisted}
                        className={`btn btn-circle btn-sm absolute top-3 end-3 border-none shadow ${
                          isWishlisted
                            ? 'bg-primary-container text-on-primary'
                            : 'bg-surface-container-lowest/90 text-deep-walnut hover:text-brand-primary'
                        }`}
                      >
                        <span
                          className={`material-symbols-outlined text-[18px] ${
                            isWishlisted ? 'material-symbols-filled' : ''
                          }`}
                          aria-hidden="true"
                        >
                          favorite
                        </span>
                      </button>
                    </figure>

                    {/* Clean Unboxed Metadata Row */}
                    <div className="flex items-center justify-between gap-2 text-xs text-on-surface-variant mb-1.5">
                      <span className="uppercase tracking-wider text-secondary font-bold truncate">
                        {product.guild[locale]}
                      </span>
                      <span className="inline-flex items-center gap-1 shrink-0 tabular-nums font-semibold">
                        <span
                          className="material-symbols-outlined material-symbols-filled text-secondary text-[14px]"
                          aria-hidden="true"
                        >
                          star
                        </span>
                        {product.rating.toFixed(1)} ({product.reviewCount})
                      </span>
                    </div>

                    <h3 className="font-editorial text-xl font-semibold text-deep-walnut mb-2 group-hover:text-brand-primary transition-colors leading-snug">
                      <button
                        type="button"
                        onClick={() => onQuickView(product)}
                        className="text-start hover:underline focus-visible:outline-2 focus-visible:outline-primary rounded"
                      >
                        {product.name[locale]}
                      </button>
                    </h3>

                    <p className="text-sm text-on-surface-variant line-clamp-2 mb-4 leading-relaxed">
                      {product.description[locale]}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-outline-variant/20">
                    <div className="flex items-baseline justify-between gap-2 mb-3">
                      <div className="tabular-nums">
                        <span className="font-editorial text-2xl font-bold text-brand-primary">
                          {formatPrice(product.priceJod, currency, locale)}
                        </span>
                        <span className="text-xs text-on-surface-variant ms-1.5">
                          {formatSecondaryPrice(product.priceJod, currency, locale)}
                        </span>
                      </div>
                      <span className="text-[11px] font-bold text-tertiary-container">
                        {product.stockLabel[locale]}
                      </span>
                    </div>

                    <div className="grid grid-cols-4 gap-2">
                      <button
                        type="button"
                        onClick={() => onAddToCart(product)}
                        aria-label={
                          isAr
                            ? `أضف ${product.shortName.ar} إلى الحقيبة`
                            : `Add ${product.shortName.en} to bag`
                        }
                        className="col-span-3 btn bg-primary-container hover:bg-brand-primary text-on-primary border-none text-xs uppercase tracking-wider font-bold gap-1.5"
                      >
                        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                          shopping_bag
                        </span>
                        <span>{isAr ? 'أضف إلى الحقيبة' : 'Add to Bag'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onQuickView(product)}
                        aria-label={
                          isAr
                            ? `معاينة سريعة: ${product.shortName.ar}`
                            : `Quick view ${product.shortName.en}`
                        }
                        className="col-span-1 btn bg-surface-container-high hover:bg-surface-variant text-on-surface border-none px-0"
                      >
                        <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                          visibility
                        </span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
