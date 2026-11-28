import { useState, type FormEvent } from 'react';
import {
  CONCIERGE_PHONE_DISPLAY,
  CONCIERGE_PHONE_HREF,
  JO_SHOP_LOGO_URL,
  WHATSAPP_BASE_URL,
} from '../data/catalog';
import { subscribeNewsletter } from '../services/api';
import type { Locale, ProductCategory } from '../types/store';
import { validateEmailAddress } from '../utils/storeLogic';
import { ResilientImage } from './ResilientImage';

interface FooterProps {
  locale: Locale;
  cartCount: number;
  onSelectCategory: (category: ProductCategory) => void;
  onOpenChronicles: (tab: 'chronicles' | 'report') => void;
  onOpenCart: () => void;
}

export function Footer({
  locale,
  cartCount,
  onSelectCategory,
  onOpenChronicles,
  onOpenCart,
}: FooterProps) {
  const isAr = locale === 'ar';
  const [email, setEmail] = useState('');
  const [statusMsg, setStatusMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null,
  );
  const [submitting, setSubmitting] = useState(false);

  async function handleNewsletterSubmit(e: FormEvent) {
    e.preventDefault();
    setStatusMsg(null);
    if (!validateEmailAddress(email)) {
      setStatusMsg({
        type: 'error',
        text: isAr
          ? 'يرجى إدخال بريد إلكتروني صحيح.'
          : 'Please enter a valid email address.',
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await subscribeNewsletter(email);
      setStatusMsg({ type: 'success', text: res.message[locale] });
      setEmail('');
    } catch {
      setStatusMsg({
        type: 'error',
        text: isAr ? 'حدث خطأ أثناء الاشتراك.' : 'Subscription failed. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <footer className="w-full bg-stone-cream text-on-surface border-t border-outline-variant/25 pb-24 lg:pb-0">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-12 py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 pb-10">
            {/* Brand & KAFD Summary */}
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3 mb-4">
                <ResilientImage
                  src={JO_SHOP_LOGO_URL}
                  alt={isAr ? 'شعار جو شوب' : 'Jo Shop Heritage Logo'}
                  className="h-9 w-9 object-contain rounded"
                  fallbackLabel="JO"
                />
                <span className="font-editorial text-xl font-bold text-brand-primary">
                  {isAr ? 'جو شوب للتراث (Jo Shop)' : 'Jo Shop Heritage'}
                </span>
              </div>
              <p className="text-sm text-on-surface-variant leading-relaxed mb-5">
                {isAr
                  ? 'مبادرة اجتماعية واقتصادية رسمية تحت الرعاية الملكية لصندوق الملك عبد الله الثاني للتنمية (KAFD). مكرّسة لتمكين الحرفيات المحليات، وصانعي الخزف، والنساجين التقليديين في جميع أنحاء المملكة الأردنية الهاشمية.'
                  : 'An official socio-economic initiative under the royal patronage of the King Abdullah II Fund for Development (KAFD). Dedicated to empowering local craftswomen, master potters, and traditional weavers across the Hashemite Kingdom of Jordan.'}
              </p>
              <div className="inline-flex items-center gap-2.5 bg-surface-container-high px-3.5 py-2 rounded-lg">
                <span
                  className="material-symbols-outlined material-symbols-filled text-secondary text-[20px]"
                  aria-hidden="true"
                >
                  star
                </span>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-on-surface tabular-nums">
                    {isAr ? 'تقييم 4.5 / 5.0' : '4.5 / 5.0 Rating'}
                  </span>
                  <span className="text-[11px] text-on-surface-variant">
                    {isAr ? 'تقييمات موثقة على خرائط Google' : 'Verified Google Boutique Reviews'}
                  </span>
                </div>
              </div>
            </div>

            {/* Flagship Boutiques */}
            <div className="lg:col-span-3">
              <h3 className="font-editorial text-xl font-semibold text-deep-walnut mb-4">
                {isAr ? 'معارضنا الرئيسية' : 'Flagship Boutiques'}
              </h3>
              <div className="space-y-4 text-sm text-on-surface-variant">
                <div>
                  <p className="font-semibold text-on-surface">
                    {isAr ? 'فرع جبل عمان والقلعة - شارع زهران' : 'Downtown Citadel & Zahran Atelier'}
                  </p>
                  <p>{isAr ? 'ممر شارع الرينبو، جبل عمّان' : 'Rainbow Street Corridor, Jabal Amman'}</p>
                  <p className="text-xs text-secondary font-semibold mt-0.5">
                    {isAr ? 'يومياً: 9:00 صباحاً – 11:00 مساءً' : 'Daily: 9:00 AM – 11:00 PM'}
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-on-surface">
                    {isAr ? 'فرع سيتي مول' : 'City Mall Experience Store'}
                  </p>
                  <p>
                    {isAr
                      ? 'الطابق الأول، شارع الملك عبد الله الثاني، عمّان'
                      : 'Level 1, King Abdullah II St, Amman'}
                  </p>
                  <p className="text-xs text-secondary font-semibold mt-0.5">
                    {isAr ? 'يومياً: 10:00 صباحاً – 11:00 مساءً' : 'Daily: 10:00 AM – 11:00 PM'}
                  </p>
                </div>
                <div className="pt-1">
                  <a
                    href={CONCIERGE_PHONE_HREF}
                    className="text-brand-primary font-semibold inline-flex items-center gap-1.5 hover:underline"
                  >
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      call
                    </span>
                    <span>
                      {isAr ? 'خدمة العملاء: ' : 'Direct Concierge: '}
                      <span dir="ltr" className="tabular-nums">
                        {CONCIERGE_PHONE_DISPLAY}
                      </span>
                    </span>
                  </a>
                </div>
              </div>
            </div>

            {/* Curated Crafts Links */}
            <div className="lg:col-span-2">
              <h3 className="font-editorial text-xl font-semibold text-deep-walnut mb-4">
                {isAr ? 'حرف منتقاة' : 'Curated Crafts'}
              </h3>
              <ul className="space-y-2 text-sm text-on-surface-variant">
                <li>
                  <a
                    href="#bestsellers"
                    onClick={() => onSelectCategory('ceramics')}
                    className="hover:text-brand-primary transition-colors"
                  >
                    {isAr ? 'فخار وخزف جرش والسلط' : 'Jerash & Salt Ceramics'}
                  </a>
                </li>
                <li>
                  <a
                    href="#bestsellers"
                    onClick={() => onSelectCategory('textiles')}
                    className="hover:text-brand-primary transition-colors"
                  >
                    {isAr ? 'المطرزات وبسط الكليم' : 'Silk & Bedouin Kilims'}
                  </a>
                </li>
                <li>
                  <a
                    href="#bestsellers"
                    onClick={() => onSelectCategory('gourmet')}
                    className="hover:text-brand-primary transition-colors"
                  >
                    {isAr ? 'عسل وزيت زيتون عجلون' : 'Ajloun Honey & Olive Oil'}
                  </a>
                </li>
                <li>
                  <a
                    href="#bestsellers"
                    onClick={() => onSelectCategory('apothecary')}
                    className="hover:text-brand-primary transition-colors"
                  >
                    {isAr ? 'أملاح ومعادن البحر الميت' : 'Dead Sea Apothecary'}
                  </a>
                </li>
                <li>
                  <a
                    href="#bestsellers"
                    onClick={() => onSelectCategory('gifts')}
                    className="hover:text-brand-primary transition-colors"
                  >
                    {isAr ? 'تحف خشب الزيتون والهدايا' : 'Olive Wood & Gift Boxes'}
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenChronicles('report')}
                    className="hover:text-brand-primary transition-colors text-start cursor-pointer"
                  >
                    {isAr ? 'تقرير أثر KAFD' : 'KAFD Impact Report'}
                  </button>
                </li>
              </ul>
            </div>

            {/* Newsletter Circle */}
            <div className="lg:col-span-3">
              <h3 className="font-editorial text-xl font-semibold text-deep-walnut mb-4">
                {isAr ? 'الشحن العالمي والقصص التراثية' : 'Global Shipping & Stories'}
              </h3>
              <p className="text-sm text-on-surface-variant mb-4">
                {isAr
                  ? 'اشترك للحصول على نشرات الحرفيين، وإصدارات التراث الحصرية، ومزايا الشحن الدولي عبر DHL.'
                  : 'Receive archival artisan journals, provenance releases, and international DHL door-to-door shipping privileges.'}
              </p>
              <form onSubmit={handleNewsletterSubmit} noValidate className="flex flex-col gap-2.5">
                <label htmlFor="newsletter-email" className="sr-only">
                  {isAr ? 'بريدك الإلكتروني الرسمي' : 'Your official email address'}
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={isAr ? 'بريدك الإلكتروني الرسمي' : 'Your official email address'}
                  className="input input-sm w-full bg-surface-container-lowest text-on-surface border-outline-variant/40 focus:outline-primary"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn btn-sm bg-primary-container hover:bg-brand-primary text-on-primary border-none text-xs uppercase tracking-wider font-bold"
                >
                  {submitting ? (
                    <span className="loading loading-spinner loading-xs" />
                  ) : isAr ? (
                    'انضم إلى دائرة التراث'
                  ) : (
                    'Join The Heritage Circle'
                  )}
                </button>
                {statusMsg && (
                  <p
                    role="status"
                    className={`text-xs font-medium ${
                      statusMsg.type === 'success' ? 'text-tertiary-container' : 'text-error'
                    }`}
                  >
                    {statusMsg.text}
                  </p>
                )}
              </form>
            </div>
          </div>

          <div className="pt-6 border-t border-outline-variant/25 flex flex-col md:flex-row items-center justify-between text-on-surface-variant text-xs gap-4">
            <p>
              {isAr
                ? '© 2026 الشركة الأردنية لترويج المنتجات التراثية (جو شوب). بدعم من صندوق الملك عبد الله الثاني للتنمية (KAFD).'
                : '© 2026 Jordanian Company for the Promotion of Heritage Products (Jo Shop). Supported by KAFD.'}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-5">
              <button
                type="button"
                onClick={() => onOpenChronicles('report')}
                className="hover:text-on-surface transition-colors cursor-pointer"
              >
                {isAr ? 'التجارة العادلة' : 'Fair Trade Provenance'}
              </button>
              <button
                type="button"
                onClick={() => onOpenChronicles('chronicles')}
                className="hover:text-on-surface transition-colors cursor-pointer"
              >
                {isAr ? 'إعادة الاستثمار الأخلاقي' : 'Ethical Reinvestment'}
              </button>
              <a href="#corporate" className="hover:text-on-surface transition-colors">
                {isAr ? 'هدايا الشركات والبروتوكول' : 'Protocol Gifting'}
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Desktop Floating WhatsApp & Call Concierge Assist */}
      <aside className="hidden lg:flex fixed bottom-5 end-5 z-40 items-center gap-3">
        <a
          href={`${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
            isAr
              ? 'مرحباً خدمة عملاء جو شوب، لدي استفسار'
              : 'Hello Jo Shop Concierge, I have an inquiry',
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn rounded-full bg-primary-container hover:bg-brand-primary text-on-primary border-none shadow-xl text-xs uppercase tracking-wider font-bold gap-2 px-5"
        >
          <span className="material-symbols-outlined text-[18px] text-secondary-fixed" aria-hidden="true">
            chat
          </span>
          <span>{isAr ? 'تواصل عبر واتساب' : 'Concierge Support'}</span>
        </a>
        <a
          href={CONCIERGE_PHONE_HREF}
          aria-label={isAr ? `اتصل بنا: ${CONCIERGE_PHONE_DISPLAY}` : `Call Concierge: ${CONCIERGE_PHONE_DISPLAY}`}
          className="btn btn-circle bg-deep-walnut hover:bg-brand-primary text-stone-cream border-none shadow-xl"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            call
          </span>
        </a>
      </aside>

      {/* Mobile Bottom Navigation Dock (DaisyUI dock, faithfully matching Mobile Stitch design) */}
      <nav
        aria-label={isAr ? 'شريط التنقل السفلي' : 'Mobile quick navigation'}
        className="dock dock-xs h-[52px] lg:hidden fixed bottom-0 inset-x-0 z-40 bg-surface/95 backdrop-blur-xl border-t border-outline-variant/25 text-on-surface-variant"
      >
        <a href="#top" className="text-primary-container font-semibold">
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            cottage
          </span>
          <span className="dock-label text-[10px]">{isAr ? 'الرئيسية' : 'Home'}</span>
        </a>
        <a href="#bestsellers">
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            grid_view
          </span>
          <span className="dock-label text-[10px]">{isAr ? 'المجموعات' : 'Crafts'}</span>
        </a>
        <a href="#boutiques">
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            storefront
          </span>
          <span className="dock-label text-[10px]">{isAr ? 'الفروع' : 'Stores'}</span>
        </a>
        <button type="button" onClick={onOpenCart} className="relative">
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            shopping_bag
          </span>
          <span className="dock-label text-[10px]">
            {isAr ? `الحقيبة (${cartCount})` : `Bag (${cartCount})`}
          </span>
        </button>
      </nav>
    </>
  );
}
