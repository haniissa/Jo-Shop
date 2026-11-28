import type { Currency, Locale, Product } from '../types/store';
import { formatPrice, formatSecondaryPrice } from '../utils/storeLogic';
import { ResilientImage } from './ResilientImage';

interface ProductQuickViewModalProps {
  product: Product | null;
  locale: Locale;
  currency: Currency;
  isWishlisted: boolean;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
}

export function ProductQuickViewModal({
  product,
  locale,
  currency,
  isWishlisted,
  onClose,
  onAddToCart,
  onToggleWishlist,
}: ProductQuickViewModalProps) {
  if (!product) {
    return null;
  }

  const isAr = locale === 'ar';

  return (
    <div
      className="modal modal-open"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
    >
      <div className="modal-box max-w-3xl p-0 overflow-hidden bg-surface-container-lowest border border-outline-variant/30">
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Product Image */}
          <div className="relative bg-desert-sand aspect-[4/5] md:aspect-auto md:h-full">
            <ResilientImage
              src={product.imageUrl}
              alt={product.imageAlt[locale]}
              className="w-full h-full object-cover"
              fallbackLabel={product.name[locale]}
            />
            <span className="absolute bottom-3 start-3 bg-deep-walnut/85 text-stone-cream text-[11px] font-mono px-2.5 py-1 rounded">
              {isAr ? `رمز الأرشيف: ${product.catalogCode}` : `Archive #${product.catalogCode}`}
            </span>
          </div>

          {/* Contiguous Purchase Module */}
          <div className="p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div>
              <div className="flex items-start justify-between gap-3 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                  {product.guild[locale]} · {product.governorate[locale]}
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={isAr ? 'إغلاق المعاينة' : 'Close quick view'}
                  className="btn btn-sm btn-circle btn-ghost text-deep-walnut -mt-1 -me-1"
                >
                  ✕
                </button>
              </div>

              <h2
                id="quick-view-title"
                className="font-editorial text-2xl sm:text-3xl font-semibold text-deep-walnut leading-snug mb-3"
              >
                {product.name[locale]}
              </h2>

              <div className="flex items-baseline gap-2.5 mb-4 tabular-nums">
                <span className="font-editorial text-3xl font-bold text-brand-primary">
                  {formatPrice(product.priceJod, currency, locale)}
                </span>
                <span className="text-sm text-on-surface-variant">
                  {formatSecondaryPrice(product.priceJod, currency, locale)}
                </span>
                <span className="ms-auto text-xs font-bold text-tertiary-container">
                  {product.stockLabel[locale]}
                </span>
              </div>

              <p className="text-sm text-on-surface-variant leading-relaxed mb-4">
                {product.description[locale]}
              </p>

              <div className="bg-surface-container-low rounded-xl p-3.5 space-y-2 text-xs text-on-surface-variant">
                <p>
                  <strong className="text-deep-walnut">
                    {isAr ? 'حرفية الصنع: ' : 'Craftsmanship: '}
                  </strong>
                  {product.craftNotes[locale]}
                </p>
                <p>
                  <strong className="text-deep-walnut">
                    {isAr ? 'المقاسات / المحتوى: ' : 'Dimensions / Spec: '}
                  </strong>
                  {product.dimensions[locale]}
                </p>
                <p>
                  <strong className="text-kafd-royal-navy">
                    {isAr ? 'شهادة KAFD: ' : 'KAFD Guarantee: '}
                  </strong>
                  {isAr
                    ? 'مرفقة بشهادة منشأ ثنائية اللغة وصندوق هدايا واقٍ.'
                    : 'Includes bilingual provenance certificate & archival gift boxing.'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => {
                  onAddToCart(product);
                  onClose();
                }}
                className="btn flex-1 bg-primary-container hover:bg-brand-primary text-on-primary border-none text-xs uppercase tracking-wider font-bold gap-2"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  shopping_bag
                </span>
                <span>{isAr ? 'أضف إلى الحقيبة' : 'Add to Heritage Bag'}</span>
              </button>
              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label={isAr ? 'حفظ في المفضلة' : 'Save to wishlist'}
                aria-pressed={isWishlisted}
                className={`btn btn-square border-none ${
                  isWishlisted
                    ? 'bg-primary-fixed text-brand-primary'
                    : 'bg-surface-container-high text-deep-walnut'
                }`}
              >
                <span
                  className={`material-symbols-outlined text-[20px] ${
                    isWishlisted ? 'material-symbols-filled' : ''
                  }`}
                  aria-hidden="true"
                >
                  favorite
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop bg-deep-walnut/55" onClick={onClose} />
    </div>
  );
}
