import { useState, type FormEvent } from 'react';
import { submitCheckoutOrder } from '../services/api';
import type {
  CartItem,
  CheckoutOrderResponse,
  Currency,
  DeliveryMethod,
  Locale,
  Product,
} from '../types/store';
import {
  calculateCartSubtotalJod,
  calculateShippingJod,
  formatPrice,
  formatSecondaryPrice,
  getFreeDeliveryProgress,
  validateCheckoutOrder,
} from '../utils/storeLogic';
import { ResilientImage } from './ResilientImage';

interface CartDrawerProps {
  open: boolean;
  locale: Locale;
  currency: Currency;
  cart: CartItem[];
  products: Product[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, nextQuantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  open,
  locale,
  currency,
  cart,
  products,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const isAr = locale === 'ar';
  const [step, setStep] = useState<'bag' | 'checkout' | 'receipt'>('bag');
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('hotel_concierge');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [addressOrHotel, setAddressOrHotel] = useState('');
  const [invalidFields, setInvalidFields] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<CheckoutOrderResponse | null>(null);

  if (!open) {
    return null;
  }

  const productMap = new Map(products.map((p) => [p.id, p]));
  const subtotalJod = calculateCartSubtotalJod(cart, products);
  const shippingJod = calculateShippingJod(subtotalJod, deliveryMethod);
  const totalJod = subtotalJod + shippingJod;
  const freeProgress = getFreeDeliveryProgress(subtotalJod);

  async function handleCheckoutSubmit(event: FormEvent) {
    event.preventDefault();
    const payload = {
      customerName,
      phone,
      email,
      deliveryMethod,
      addressOrHotel,
      currency,
      locale,
      items: cart,
    };

    const errors = validateCheckoutOrder(payload);
    setInvalidFields(errors);
    if (errors.length > 0) {
      return;
    }

    setSubmitting(true);
    try {
      const response = await submitCheckoutOrder(payload, products);
      setReceipt(response);
      onClearCart();
      setStep('receipt');
    } finally {
      setSubmitting(false);
    }
  }

  function handleResetAndClose() {
    setStep('bag');
    setInvalidFields([]);
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bag-drawer-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-deep-walnut/55 backdrop-blur-xs"
        onClick={handleResetAndClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <div className="relative z-10 w-full max-w-md bg-surface h-full shadow-2xl flex flex-col border-s border-outline-variant/30">
        {/* Header */}
        <div className="px-5 py-4 bg-stone-cream border-b border-outline-variant/25 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="material-symbols-outlined text-brand-primary text-[22px]" aria-hidden="true">
              shopping_bag
            </span>
            <h2 id="bag-drawer-title" className="font-editorial text-2xl font-semibold text-deep-walnut">
              {step === 'receipt'
                ? isAr
                  ? 'تأكيد الطلب'
                  : 'Order Confirmed'
                : step === 'checkout'
                  ? isAr
                    ? 'إتمام الطلب والتوصيل'
                    : 'Heritage Checkout'
                  : isAr
                    ? 'حقيبة التراث'
                    : 'Your Heritage Bag'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label={isAr ? 'إغلاق حقيبة التسوق' : 'Close shopping bag'}
            className="btn btn-sm btn-circle btn-ghost text-deep-walnut"
          >
            ✕
          </button>
        </div>

        {/* Free Amman Hotel Concierge Progress Bar */}
        {step !== 'receipt' && cart.length > 0 && (
          <div className="px-5 py-3 bg-surface-container-low border-b border-outline-variant/20">
            <div className="flex items-center justify-between text-xs font-semibold text-deep-walnut mb-1.5">
              <span>
                {freeProgress.qualified
                  ? isAr
                    ? 'تهانينا! مؤهل للتوصيل المجاني لفنادق عمّان في نفس اليوم'
                    : 'Unlocked: Free Same-Day Amman Hotel Concierge Delivery'
                  : isAr
                    ? `أضف ${formatPrice(freeProgress.remainingJod, currency, locale)} للتوصيل المجاني لفنادق عمّان`
                    : `Add ${formatPrice(freeProgress.remainingJod, currency, locale)} for free Amman hotel delivery`}
              </span>
              <span className="tabular-nums text-brand-primary">{freeProgress.percent}%</span>
            </div>
            <progress
              className="progress progress-primary w-full h-2"
              value={freeProgress.percent}
              max={100}
            />
          </div>
        )}

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {step === 'receipt' && receipt ? (
            <div data-testid="order-receipt" className="space-y-5 py-4">
              <div className="card bg-tertiary-fixed/40 border border-tertiary/20 p-5 text-center items-center">
                <span
                  className="material-symbols-outlined text-tertiary text-4xl mb-2"
                  aria-hidden="true"
                >
                  verified
                </span>
                <p className="text-xs font-bold uppercase tracking-widest text-tertiary-container">
                  {isAr ? 'تم استلام طلبك بنجاح' : 'Provenance Order Confirmed'}
                </p>
                <h3 className="font-editorial text-3xl font-bold text-deep-walnut mt-1 tabular-nums">
                  #{receipt.orderNumber}
                </h3>
                <p className="text-sm text-on-surface-variant mt-2">
                  {receipt.estimatedDelivery[locale]}
                </p>
              </div>

              <div className="bg-surface-container-lowest rounded-xl p-4 border border-outline-variant/25 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">{isAr ? 'العميل' : 'Patron'}</span>
                  <span className="font-semibold text-deep-walnut">{customerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">{isAr ? 'الإجمالي المدفوع / عند الاستلام' : 'Order Total'}</span>
                  <span className="font-bold text-brand-primary tabular-nums">
                    {formatPrice(receipt.totalJod, currency, locale)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">{isAr ? 'شهادة المنشأ' : 'Authenticity Seal'}</span>
                  <span className="font-semibold text-kafd-royal-navy">
                    {isAr ? 'مرفقة بختم KAFD' : 'Included (KAFD Certified)'}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleResetAndClose}
                className="btn w-full bg-primary-container hover:bg-brand-primary text-on-primary border-none"
              >
                {isAr ? 'العودة إلى المتجر' : 'Continue Exploring Jo Shop'}
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <span
                className="material-symbols-outlined text-5xl text-secondary/70 mb-3"
                aria-hidden="true"
              >
                shopping_bag
              </span>
              <h3 className="font-editorial text-2xl font-semibold text-deep-walnut mb-1">
                {isAr ? 'حقيبتك فارغة حالياً' : 'Your Heritage Bag is Empty'}
              </h3>
              <p className="text-sm text-on-surface-variant max-w-xs mb-6">
                {isAr
                  ? 'اكتشف روائع الخزف الجراشي والمطرزات السلطية وعسل غابات عجلون.'
                  : 'Explore hand-thrown Jerash ceramics, Salti silk embroidery, and Ajloun highland terroir.'}
              </p>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="btn bg-primary-container hover:bg-brand-primary text-on-primary border-none"
              >
                {isAr ? 'تصفح المجموعات' : 'Browse Collections'}
              </button>
            </div>
          ) : step === 'bag' ? (
            <ul className="space-y-4">
              {cart.map((item) => {
                const product = productMap.get(item.productId);
                if (!product) return null;
                return (
                  <li
                    key={item.productId}
                    data-testid="cart-line-item"
                    className="flex gap-3.5 bg-surface-container-lowest p-3 rounded-xl border border-outline-variant/25"
                  >
                    <div className="w-20 h-24 rounded-lg overflow-hidden bg-desert-sand shrink-0">
                      <ResilientImage
                        src={product.imageUrl}
                        alt={product.imageAlt[locale]}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-[11px] font-bold text-secondary uppercase truncate">
                            {product.guild[locale]}
                          </p>
                          <h3 className="font-editorial text-base font-semibold text-deep-walnut leading-snug line-clamp-2">
                            {product.shortName[locale]}
                          </h3>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id)}
                          aria-label={
                            isAr
                              ? `حذف ${product.shortName.ar}`
                              : `Remove ${product.shortName.en}`
                          }
                          className="btn btn-xs btn-ghost text-on-surface-variant hover:text-error px-1"
                        >
                          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                            delete
                          </span>
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-2 mt-2">
                        <div className="join border border-outline-variant/40 rounded-lg">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(product.id, item.quantity - 1)}
                            aria-label={
                              isAr
                                ? `تقليل كمية ${product.shortName.ar}`
                                : `Decrease quantity of ${product.shortName.en}`
                            }
                            className="join-item btn btn-xs btn-ghost px-2"
                          >
                            −
                          </button>
                          <span className="join-item px-2.5 flex items-center text-xs font-bold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(product.id, item.quantity + 1)}
                            aria-label={
                              isAr
                                ? `زيادة كمية ${product.shortName.ar}`
                                : `Increase quantity of ${product.shortName.en}`
                            }
                            className="join-item btn btn-xs btn-ghost px-2"
                          >
                            +
                          </button>
                        </div>

                        <span className="font-editorial text-lg font-bold text-brand-primary tabular-nums">
                          {formatPrice(product.priceJod * item.quantity, currency, locale)}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : (
            <form id="heritage-checkout-form" onSubmit={handleCheckoutSubmit} noValidate className="space-y-4">
              {/* Delivery Method Selector */}
              <fieldset className="space-y-2">
                <legend className="text-xs font-bold uppercase tracking-wider text-deep-walnut mb-1.5">
                  {isAr ? 'طريقة التوصيل أو الاستلام' : 'Delivery / Collection Option'}
                </legend>
                {[
                  {
                    id: 'hotel_concierge' as const,
                    title: isAr ? 'توصيل لفنادق عمّان (نفس اليوم)' : 'Amman Hotel Concierge (Same Day)',
                    sub:
                      freeProgress.qualified
                        ? isAr
                          ? 'مجاني (للطلبات فوق 50 د.أ)'
                          : 'FREE (50+ JOD order)'
                        : formatPrice(4, currency, locale),
                  },
                  {
                    id: 'boutique_pickup' as const,
                    title: isAr ? 'استلام من الفرع (خلال ساعة)' : 'Boutique Click & Collect (1 Hour)',
                    sub: isAr ? 'مجاني • جبل عمّان أو سيتي مول' : 'FREE • Zahran St or City Mall',
                  },
                  {
                    id: 'dhl_worldwide' as const,
                    title: isAr ? 'شحن دولي جوي عبر DHL' : 'DHL Express Worldwide (64+ Countries)',
                    sub: formatPrice(22, currency, locale),
                  },
                ].map((opt) => (
                  <label
                    key={opt.id}
                    className={`flex items-center justify-between gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${
                      deliveryMethod === opt.id
                        ? 'border-primary bg-primary-fixed/15'
                        : 'border-outline-variant/35 bg-surface-container-lowest'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <input
                        type="radio"
                        name="deliveryMethod"
                        checked={deliveryMethod === opt.id}
                        onChange={() => setDeliveryMethod(opt.id)}
                        className="radio radio-primary radio-sm"
                      />
                      <div>
                        <p className="text-xs font-bold text-deep-walnut">{opt.title}</p>
                        <p className="text-[11px] text-on-surface-variant">{opt.sub}</p>
                      </div>
                    </div>
                  </label>
                ))}
              </fieldset>

              <div>
                <label htmlFor="checkout-name" className="block text-xs font-bold uppercase mb-1">
                  {isAr ? 'الاسم الكامل *' : 'Full Name *'}
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => {
                    setCustomerName(e.target.value);
                    setInvalidFields((prev) => prev.filter((f) => f !== 'customerName'));
                  }}
                  placeholder={isAr ? 'مثال: كريم منصور' : 'e.g. Elena Moretti'}
                  className={`input input-sm w-full bg-surface-container-lowest ${
                    invalidFields.includes('customerName') ? 'input-error' : 'border-outline-variant/40'
                  }`}
                />
                {invalidFields.includes('customerName') && (
                  <p className="text-xs text-error mt-1">
                    {isAr ? 'الاسم الكامل مطلوب.' : 'Full name is required.'}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="checkout-phone" className="block text-xs font-bold uppercase mb-1">
                    {isAr ? 'الهاتف / واتساب *' : 'Phone / WhatsApp *'}
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      setInvalidFields((prev) => prev.filter((f) => f !== 'phone'));
                    }}
                    placeholder="+962 79 000 0000"
                    className={`input input-sm w-full bg-surface-container-lowest ${
                      invalidFields.includes('phone') ? 'input-error' : 'border-outline-variant/40'
                    }`}
                  />
                  {invalidFields.includes('phone') && (
                    <p className="text-xs text-error mt-1">
                      {isAr ? 'رقم الهاتف مطلوب.' : 'Valid phone required.'}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="checkout-email" className="block text-xs font-bold uppercase mb-1">
                    {isAr ? 'البريد الإلكتروني *' : 'Email Address *'}
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    dir="ltr"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setInvalidFields((prev) => prev.filter((f) => f !== 'email'));
                    }}
                    placeholder="guest@example.com"
                    className={`input input-sm w-full bg-surface-container-lowest ${
                      invalidFields.includes('email') ? 'input-error' : 'border-outline-variant/40'
                    }`}
                  />
                  {invalidFields.includes('email') && (
                    <p className="text-xs text-error mt-1">
                      {isAr ? 'بريد إلكتروني صحيح مطلوب.' : 'Valid email required.'}
                    </p>
                  )}
                </div>
              </div>

              {deliveryMethod !== 'boutique_pickup' && (
                <div>
                  <label htmlFor="checkout-address" className="block text-xs font-bold uppercase mb-1">
                    {deliveryMethod === 'hotel_concierge'
                      ? isAr
                        ? 'اسم الفندق ورقم الغرفة في عمّان *'
                        : 'Amman Hotel Name & Suite / Room *'
                      : isAr
                        ? 'العنوان الدولي الكامل للشحن *'
                        : 'International Delivery Address *'}
                  </label>
                  <input
                    id="checkout-address"
                    type="text"
                    value={addressOrHotel}
                    onChange={(e) => {
                      setAddressOrHotel(e.target.value);
                      setInvalidFields((prev) => prev.filter((f) => f !== 'addressOrHotel'));
                    }}
                    placeholder={
                      deliveryMethod === 'hotel_concierge'
                        ? isAr
                          ? 'فندق سانت ريجيس عمّان، غرفة 402'
                          : 'St. Regis Amman, Room 402'
                        : isAr
                          ? 'المدينة، الدولة، الرمز البريدي'
                          : 'Street, City, Postal Code, Country'
                    }
                    className={`input input-sm w-full bg-surface-container-lowest ${
                      invalidFields.includes('addressOrHotel')
                        ? 'input-error'
                        : 'border-outline-variant/40'
                    }`}
                  />
                  {invalidFields.includes('addressOrHotel') && (
                    <p className="text-xs text-error mt-1">
                      {isAr ? 'يرجى إدخال عنوان التوصيل.' : 'Please enter your hotel or shipping address.'}
                    </p>
                  )}
                </div>
              )}

              <p className="text-[11px] text-on-surface-variant bg-surface-container-low p-2.5 rounded-lg">
                {isAr
                  ? 'الدفع عند الاستلام (نقداً أو بالبطاقة) متاح في عمّان، أو عبر رابط دفع آمن للشحن الدولي.'
                  : 'Cash / Card on Delivery supported across Amman; secure payment link sent for DHL international dispatch.'}
              </p>
            </form>
          )}
        </div>

        {/* Drawer Footer Summary */}
        {step !== 'receipt' && cart.length > 0 && (
          <div className="p-5 bg-stone-cream border-t border-outline-variant/25 space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-on-surface-variant">
                <span>{isAr ? 'المجموع الفرعي' : 'Subtotal'}</span>
                <span className="font-semibold text-deep-walnut tabular-nums">
                  {formatPrice(subtotalJod, currency, locale)}
                </span>
              </div>
              {step === 'checkout' && (
                <div className="flex justify-between text-on-surface-variant">
                  <span>{isAr ? 'الشحن والتوصيل' : 'Delivery & Crating'}</span>
                  <span className="font-semibold text-deep-walnut tabular-nums">
                    {shippingJod === 0
                      ? isAr
                        ? 'مجاني'
                        : 'Free'
                      : formatPrice(shippingJod, currency, locale)}
                  </span>
                </div>
              )}
              <div className="flex justify-between items-baseline pt-2 border-t border-outline-variant/20">
                <span className="font-bold text-deep-walnut">
                  {isAr ? 'الإجمالي التقديري' : 'Estimated Total'}
                </span>
                <div className="text-end tabular-nums">
                  <span
                    data-testid="cart-total-amount"
                    className="font-editorial text-2xl font-bold text-brand-primary"
                  >
                    {formatPrice(step === 'checkout' ? totalJod : subtotalJod, currency, locale)}
                  </span>
                  <span className="block text-[11px] text-on-surface-variant">
                    {formatSecondaryPrice(
                      step === 'checkout' ? totalJod : subtotalJod,
                      currency,
                      locale,
                    )}
                  </span>
                </div>
              </div>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="btn btn-lg w-full bg-primary-container hover:bg-brand-primary text-on-primary border-none text-xs uppercase tracking-wider font-bold"
              >
                {isAr ? 'متابعة لإتمام الطلب' : 'Proceed to Heritage Checkout'}
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setStep('bag')}
                  className="btn bg-surface-container-high text-deep-walnut border-none"
                >
                  {isAr ? 'رجوع' : 'Back'}
                </button>
                <button
                  type="submit"
                  form="heritage-checkout-form"
                  disabled={submitting}
                  className="btn flex-1 bg-primary-container hover:bg-brand-primary text-on-primary border-none text-xs uppercase tracking-wider font-bold"
                >
                  {submitting ? (
                    <span className="loading loading-spinner loading-sm" />
                  ) : isAr ? (
                    'تأكيد الطلب الآن'
                  ) : (
                    'Place Certified Order'
                  )}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
