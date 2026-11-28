import { useEffect, useMemo, useState } from 'react';
import { ArtisanChroniclesModal } from './components/ArtisanChroniclesModal';
import { BoutiquesSection } from './components/BoutiquesSection';
import { CartDrawer } from './components/CartDrawer';
import { CorporateGiftingSection } from './components/CorporateGiftingSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { KafdStorySection } from './components/KafdStorySection';
import { ProductCatalog } from './components/ProductCatalog';
import { ProductQuickViewModal } from './components/ProductQuickViewModal';
import { ReviewsAndValueSection } from './components/ReviewsAndValueSection';
import {
  CONCIERGE_PHONE_DISPLAY,
  CONCIERGE_PHONE_HREF,
  PRODUCTS,
  WHATSAPP_BASE_URL,
} from './data/catalog';
import { fetchCatalogProducts } from './services/api';
import type {
  CartItem,
  Currency,
  Locale,
  Product,
  ProductCategory,
} from './types/store';
import {
  addItemToCart,
  filterProducts,
  getCartCount,
  removeItemFromCart,
  updateCartQuantity,
} from './utils/storeLogic';

const CART_STORAGE_KEY = 'joshop_heritage_cart_v1';
const WISHLIST_STORAGE_KEY = 'joshop_heritage_wishlist_v1';

function readStoredCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) {
      return [
        { productId: 'jerash-olive-platter', quantity: 1 },
        { productId: 'ajloun-honey-zaatar', quantity: 1 },
      ];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readStoredWishlist(): string[] {
  try {
    const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [locale, setLocale] = useState<Locale>('en');
  const [currency, setCurrency] = useState<Currency>('JOD');
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<CartItem[]>(readStoredCart);
  const [wishlistIds, setWishlistIds] = useState<string[]>(readStoredWishlist);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [chroniclesModal, setChroniclesModal] = useState<{
    open: boolean;
    tab: 'chronicles' | 'report';
  }>({ open: false, tab: 'chronicles' });
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const isAr = locale === 'ar';

  // Fetch catalog from Hono.js /api/catalog (falls back seamlessly to local data on GitHub Pages)
  useEffect(() => {
    let mounted = true;
    void fetchCatalogProducts().then((loaded) => {
      if (mounted && loaded.length > 0) {
        setProducts(loaded);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  // Sync HTML lang, dir, and document title for EN/AR switching
  useEffect(() => {
    const root = document.documentElement;
    root.lang = locale;
    root.dir = locale === 'ar' ? 'rtl' : 'ltr';
    root.setAttribute('data-theme', 'joshop');
    document.title =
      locale === 'ar'
        ? 'جو شوب — الحرف التراثية الأردنية والهدايا اليدوية'
        : 'Jo Shop — Jordanian Heritage Crafts & Artisan Gifts';
  }, [locale]);

  // Persist cart & wishlist
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlistIds]);

  // Auto-dismiss toast
  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const visibleProducts = useMemo(
    () => filterProducts(products, selectedCategory, searchQuery),
    [products, selectedCategory, searchQuery],
  );

  const cartCount = useMemo(() => getCartCount(cart), [cart]);

  function showToast(message: string) {
    setToastMessage(message);
  }

  function handleAddToCart(product: Product) {
    setCart((prev) => addItemToCart(prev, product.id, 1));
    showToast(
      isAr
        ? `تمت إضافة «${product.shortName.ar}» إلى حقيبتك التراثية`
        : `Added "${product.shortName.en}" to your Heritage Bag`,
    );
  }

  function handleToggleWishlist(productId: string) {
    const product = products.find((p) => p.id === productId);
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      if (product) {
        showToast(
          exists
            ? isAr
              ? `أُزيلت «${product.shortName.ar}» من المفضلة`
              : `Removed "${product.shortName.en}" from wishlist`
            : isAr
              ? `تم حفظ «${product.shortName.ar}» في المفضلة`
              : `Saved "${product.shortName.en}" to wishlist`,
        );
      }
      return next;
    });
  }

  function handleInspectById(productId: string) {
    const found = products.find((p) => p.id === productId);
    if (found) {
      setQuickViewProduct(found);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header
        locale={locale}
        currency={currency}
        searchQuery={searchQuery}
        cartCount={cartCount}
        wishlistCount={wishlistIds.length}
        activeSection={selectedCategory === 'all' ? 'heritage' : selectedCategory}
        onLocaleChange={setLocale}
        onCurrencyChange={setCurrency}
        onSearchChange={(q) => {
          setSearchQuery(q);
          if (q.trim() && window.scrollY < 320) {
            document.getElementById('bestsellers')?.scrollIntoView({ behavior: 'smooth' });
          }
        }}
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          setMobileMenuOpen(false);
        }}
        onOpenCart={() => setCartOpen(true)}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
      />

      <main className="flex-1 w-full pt-14 sm:pt-[6.5rem]">
        <HeroSection
          locale={locale}
          currency={currency}
          onInspectProduct={handleInspectById}
        />

        <ProductCatalog
          products={visibleProducts}
          locale={locale}
          currency={currency}
          selectedCategory={selectedCategory}
          searchQuery={searchQuery}
          wishlistIds={wishlistIds}
          onSelectCategory={setSelectedCategory}
          onSearchChange={setSearchQuery}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
          onQuickView={setQuickViewProduct}
        />

        <KafdStorySection
          locale={locale}
          onOpenChronicles={(tab) => setChroniclesModal({ open: true, tab })}
        />

        <CorporateGiftingSection locale={locale} />

        <BoutiquesSection locale={locale} onNotify={showToast} />

        <ReviewsAndValueSection locale={locale} />
      </main>

      <Footer
        locale={locale}
        cartCount={cartCount}
        onSelectCategory={setSelectedCategory}
        onOpenChronicles={(tab) => setChroniclesModal({ open: true, tab })}
        onOpenCart={() => setCartOpen(true)}
      />

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 flex"
          role="dialog"
          aria-modal="true"
          aria-label={isAr ? 'قائمة التنقل' : 'Navigation menu'}
        >
          <div className="relative z-10 w-72 max-w-[85vw] bg-stone-cream h-full shadow-2xl p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-outline-variant/25 mb-4">
                <span className="font-editorial text-2xl font-bold text-brand-primary">
                  {isAr ? 'جو شوب' : 'Jo Shop'}
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label={isAr ? 'إغلاق القائمة' : 'Close menu'}
                  className="btn btn-sm btn-circle btn-ghost"
                >
                  ✕
                </button>
              </div>

              <div className="flex items-center gap-2 mb-5">
                <button
                  type="button"
                  onClick={() => setCurrency('JOD')}
                  className={`btn btn-xs flex-1 ${
                    currency === 'JOD'
                      ? 'bg-brand-primary text-on-primary border-none'
                      : 'bg-surface-container-high text-deep-walnut border-none'
                  }`}
                >
                  {isAr ? 'د.أ (JOD)' : 'JOD'}
                </button>
                <button
                  type="button"
                  onClick={() => setCurrency('USD')}
                  className={`btn btn-xs flex-1 ${
                    currency === 'USD'
                      ? 'bg-brand-primary text-on-primary border-none'
                      : 'bg-surface-container-high text-deep-walnut border-none'
                  }`}
                >
                  USD ($)
                </button>
              </div>

              <ul className="menu p-0 space-y-1 text-sm font-semibold text-deep-walnut">
                <li>
                  <a
                    href="#bestsellers"
                    onClick={() => {
                      setSelectedCategory('all');
                      setMobileMenuOpen(false);
                    }}
                  >
                    {isAr ? 'جميع المجموعات التراثية' : 'All Heritage Collections'}
                  </a>
                </li>
                <li>
                  <a
                    href="#bestsellers"
                    onClick={() => {
                      setSelectedCategory('ceramics');
                      setMobileMenuOpen(false);
                    }}
                  >
                    {isAr ? 'الخزف والفخار التقليدي' : 'Traditional Ceramics'}
                  </a>
                </li>
                <li>
                  <a
                    href="#bestsellers"
                    onClick={() => {
                      setSelectedCategory('textiles');
                      setMobileMenuOpen(false);
                    }}
                  >
                    {isAr ? 'المطرزات وبسط البادية' : 'Embroidered Textiles'}
                  </a>
                </li>
                <li>
                  <a
                    href="#bestsellers"
                    onClick={() => {
                      setSelectedCategory('gourmet');
                      setMobileMenuOpen(false);
                    }}
                  >
                    {isAr ? 'خيرات الأرض والعسل' : 'Gourmet Terroir'}
                  </a>
                </li>
                <li>
                  <a href="#kafd-story" onClick={() => setMobileMenuOpen(false)}>
                    {isAr ? 'حرفيونا ومبادرة KAFD' : 'Our Artisans & KAFD'}
                  </a>
                </li>
                <li>
                  <a href="#corporate" onClick={() => setMobileMenuOpen(false)}>
                    {isAr ? 'هدايا الشركات والبروتوكول' : 'Corporate & VIP Gifting'}
                  </a>
                </li>
                <li>
                  <a href="#boutiques" onClick={() => setMobileMenuOpen(false)}>
                    {isAr ? 'فروعنا في عمّان' : 'Amman Boutiques'}
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-2 pt-4 border-t border-outline-variant/25">
              <a
                href={CONCIERGE_PHONE_HREF}
                className="btn btn-sm w-full bg-surface-container-high text-deep-walnut border-none gap-2"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  call
                </span>
                <span dir="ltr" className="tabular-nums">
                  {CONCIERGE_PHONE_DISPLAY}
                </span>
              </a>
              <a
                href={WHATSAPP_BASE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm w-full bg-primary-container text-on-primary border-none gap-2"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  chat
                </span>
                <span>{isAr ? 'خدمة العملاء واتساب' : 'WhatsApp Concierge'}</span>
              </a>
            </div>
          </div>
          <div
            className="fixed inset-0 bg-deep-walnut/50"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
        </div>
      )}

      {/* Slide-Over Shopping Bag & Checkout Drawer */}
      <CartDrawer
        open={cartOpen}
        locale={locale}
        currency={currency}
        cart={cart}
        products={products}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={(productId, qty) =>
          setCart((prev) => updateCartQuantity(prev, productId, qty))
        }
        onRemoveItem={(productId) =>
          setCart((prev) => removeItemFromCart(prev, productId))
        }
        onClearCart={() => setCart([])}
      />

      {/* Product Quick View Modal */}
      <ProductQuickViewModal
        product={quickViewProduct}
        locale={locale}
        currency={currency}
        isWishlisted={quickViewProduct ? wishlistIds.includes(quickViewProduct.id) : false}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
      />

      {/* Artisan Chronicles & KAFD Impact Modal */}
      <ArtisanChroniclesModal
        open={chroniclesModal.open}
        activeTab={chroniclesModal.tab}
        locale={locale}
        onTabChange={(tab) => setChroniclesModal({ open: true, tab })}
        onClose={() => setChroniclesModal((prev) => ({ ...prev, open: false }))}
      />

      {/* DaisyUI Toast Notification */}
      {toastMessage && (
        <div className="toast toast-center toast-bottom bottom-20 lg:bottom-6 z-50">
          <div
            role="status"
            className="alert bg-deep-walnut text-stone-cream border-none shadow-2xl text-xs sm:text-sm py-3 px-5"
          >
            <span
              className="material-symbols-outlined text-secondary-fixed text-[20px]"
              aria-hidden="true"
            >
              check_circle
            </span>
            <span>{toastMessage}</span>
          </div>
        </div>
      )}
    </div>
  );
}
