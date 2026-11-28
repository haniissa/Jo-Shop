import {
  CONCIERGE_PHONE_DISPLAY,
  CONCIERGE_PHONE_HREF,
  JO_SHOP_LOGO_URL,
  WHATSAPP_BASE_URL,
} from '../data/catalog';
import type { Currency, Locale, ProductCategory } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface HeaderProps {
  locale: Locale;
  currency: Currency;
  searchQuery: string;
  cartCount: number;
  wishlistCount: number;
  activeSection: string;
  onLocaleChange: (locale: Locale) => void;
  onCurrencyChange: (currency: Currency) => void;
  onSearchChange: (q: string) => void;
  onSelectCategory: (category: ProductCategory) => void;
  onOpenCart: () => void;
  onOpenMobileMenu: () => void;
}

export function Header({
  locale,
  currency,
  searchQuery,
  cartCount,
  wishlistCount,
  activeSection,
  onLocaleChange,
  onCurrencyChange,
  onSearchChange,
  onSelectCategory,
  onOpenCart,
  onOpenMobileMenu,
}: HeaderProps) {
  const isAr = locale === 'ar';

  const navItems: Array<{
    id: string;
    label: string;
    href: string;
    category?: ProductCategory;
  }> = isAr
    ? [
        { id: 'heritage', label: 'مجموعات التراث', href: '#bestsellers', category: 'all' },
        { id: 'ceramics', label: 'الخزف اليدوي', href: '#bestsellers', category: 'ceramics' },
        { id: 'textiles', label: 'المطرزات', href: '#bestsellers', category: 'textiles' },
        { id: 'kafd', label: 'مبادرة KAFD', href: '#kafd-story' },
        { id: 'boutiques', label: 'فروعنا', href: '#boutiques' },
      ]
    : [
        { id: 'heritage', label: 'Collections', href: '#bestsellers', category: 'all' },
        { id: 'ceramics', label: 'Ceramics', href: '#bestsellers', category: 'ceramics' },
        { id: 'textiles', label: 'Textiles', href: '#bestsellers', category: 'textiles' },
        { id: 'kafd', label: 'KAFD Mission', href: '#kafd-story' },
        { id: 'boutiques', label: 'Boutiques', href: '#boutiques' },
      ];

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-stone-cream/95 backdrop-blur-md shadow-[0_2px_12px_-2px_rgba(44,34,30,0.06)]">
      {/* Slim KAFD Provenance Announcement Bar (Desktop/Tablet) */}
      <div className="hidden sm:block bg-brand-primary text-on-primary py-1.5 px-4">
        <div className="max-w-[1360px] mx-auto flex items-center justify-between gap-4 text-[11px] font-semibold tracking-wide">
          <p className="hidden md:block whitespace-nowrap shrink-0">
            {isAr
              ? 'بدعم من صندوق الملك عبد الله الثاني للتنمية (KAFD)'
              : 'Backed by King Abdullah II Fund for Development (KAFD)'}
          </p>
          <p className="mx-auto md:mx-0 truncate font-medium">
            {isAr
              ? 'شحن محلي لجميع محافظات المملكة وتوصيل دولي سريع • فروع جبل عمّان وسيتي مول'
              : 'Authentic Jordanian Craftsmanship • Downtown Amman & City Mall Boutiques • Worldwide Express'}
          </p>
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <a
              className="hover:text-secondary-fixed transition-colors inline-flex items-center gap-1 whitespace-nowrap"
              href={CONCIERGE_PHONE_HREF}
              dir="ltr"
            >
              <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                call
              </span>
              <span className="tabular-nums">{CONCIERGE_PHONE_DISPLAY}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main DaisyUI Navbar */}
      <div className="navbar min-h-[3.5rem] sm:min-h-[4.75rem] max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-12 gap-3 lg:gap-8">
        {/* Zone 1: Brand + Mobile Drawer Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label={isAr ? 'فتح القائمة الجانبية' : 'Open navigation menu'}
            className="btn btn-ghost btn-square btn-sm xl:hidden text-deep-walnut"
          >
            <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
              menu
            </span>
          </button>

          <a
            href="#top"
            className="flex items-center gap-3 shrink-0 focus-visible:outline-2 focus-visible:outline-primary rounded"
          >
            <ResilientImage
              src={JO_SHOP_LOGO_URL}
              alt={isAr ? 'شعار جو شوب' : 'Jo Shop Heritage Logo'}
              className="h-9 w-9 object-contain rounded"
              fallbackLabel="JO"
            />
            <span className="font-editorial text-xl sm:text-2xl font-bold text-brand-primary tracking-tight whitespace-nowrap">
              {isAr ? 'جو شوب' : 'Jo Shop'}
            </span>
          </a>
        </div>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav
          aria-label={isAr ? 'التنقل الرئيسي' : 'Primary navigation'}
          className="hidden xl:flex flex-1 items-center justify-center gap-7"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => {
                  if (item.category) {
                    onSelectCategory(item.category);
                  }
                }}
                className={`text-xs font-semibold tracking-wider whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors ${
                  isAr ? '' : 'uppercase'
                } ${
                  isActive
                    ? 'text-brand-primary border-brand-primary'
                    : 'text-on-surface-variant border-transparent hover:text-on-surface hover:border-secondary/40'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Search, Language, Currency, Bag */}
        <div className="flex items-center gap-2 sm:gap-3 ms-auto shrink-0">
          {/* Desktop Search */}
          <label className="input input-sm hidden md:flex items-center gap-2 bg-surface-container-lowest border-outline-variant/50 focus-within:border-primary w-44 lg:w-52 shadow-xs">
            <span
              className="material-symbols-outlined text-outline text-[18px]"
              aria-hidden="true"
            >
              search
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={isAr ? 'ابحث عن تحفة تراثية...' : 'Search heirloom crafts...'}
              aria-label={isAr ? 'ابحث عن المنتجات التراثية' : 'Search heirloom crafts'}
              className="grow text-xs text-on-surface placeholder:text-outline bg-transparent focus:outline-none"
            />
          </label>

          {/* Language Switcher (EN / AR) */}
          <button
            type="button"
            onClick={() => onLocaleChange(isAr ? 'en' : 'ar')}
            aria-label={isAr ? 'Switch to English' : 'التبديل إلى اللغة العربية'}
            className="btn btn-sm btn-ghost bg-surface-container-high hover:bg-surface-variant text-deep-walnut font-bold text-xs px-2.5 whitespace-nowrap shrink-0"
          >
            {isAr ? 'EN' : 'العربية'}
          </button>

          {/* Currency Switcher (JOD / USD) */}
          <div
            className="join bg-surface-container-high rounded-lg p-0.5 hidden sm:inline-flex shrink-0"
            role="group"
            aria-label={isAr ? 'اختيار العملة' : 'Select currency'}
          >
            <button
              type="button"
              onClick={() => onCurrencyChange('JOD')}
              className={`join-item px-2 py-1 text-[11px] font-bold rounded-md transition-colors whitespace-nowrap ${
                currency === 'JOD'
                  ? 'bg-surface-container-lowest text-brand-primary shadow-xs'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {isAr ? 'د.أ' : 'JOD'}
            </button>
            <button
              type="button"
              onClick={() => onCurrencyChange('USD')}
              className={`join-item px-2 py-1 text-[11px] font-bold rounded-md transition-colors whitespace-nowrap ${
                currency === 'USD'
                  ? 'bg-surface-container-lowest text-brand-primary shadow-xs'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              USD
            </button>
          </div>

          {/* WhatsApp Concierge */}
          <a
            href={WHATSAPP_BASE_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={isAr ? 'واتساب خدمة العملاء' : 'WhatsApp Concierge'}
            className="btn btn-ghost btn-square btn-sm hidden sm:inline-flex text-on-surface-variant hover:text-primary"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              chat
            </span>
          </a>

          {/* Primary Action: Shopping Bag */}
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={
              isAr
                ? `حقيبة التسوق (${cartCount} منتجات)`
                : `Shopping Bag (${cartCount} items)`
            }
            data-testid="open-bag-button"
            className="btn btn-sm bg-primary-container hover:bg-brand-primary text-on-primary border-none gap-1.5 px-3 whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              shopping_bag
            </span>
            <span className="hidden sm:inline text-xs font-bold">
              {isAr ? 'الحقيبة' : 'Bag'}
            </span>
            <span
              data-testid="bag-count-badge"
              className="tabular-nums text-xs font-bold bg-stone-cream/20 px-1.5 py-0.5 rounded"
            >
              {cartCount}
            </span>
          </button>

          {wishlistCount > 0 && (
            <span className="sr-only">
              {isAr ? `${wishlistCount} في المفضلة` : `${wishlistCount} saved in wishlist`}
            </span>
          )}
        </div>
      </div>
    </header>
  );
}
