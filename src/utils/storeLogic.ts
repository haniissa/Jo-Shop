import type {
  CartItem,
  CheckoutOrderPayload,
  CorporateInquiryPayload,
  Currency,
  DeliveryMethod,
  Locale,
  Product,
  ProductCategory,
} from '../types/store';

export const JOD_TO_USD_RATE = 1.41;
export const FREE_AMMAN_DELIVERY_THRESHOLD_JOD = 50;
export const AMMAN_DELIVERY_FEE_JOD = 4;
export const DHL_WORLDWIDE_FEE_JOD = 22;

export function convertJodToUsd(jod: number): number {
  return Math.round(jod * JOD_TO_USD_RATE);
}

export function formatPrice(
  amountJod: number,
  currency: Currency,
  locale: Locale,
): string {
  if (currency === 'USD') {
    const usd = convertJodToUsd(amountJod);
    return `$${usd} USD`;
  }
  return locale === 'ar' ? `${amountJod} د.أ` : `${amountJod} JOD`;
}

export function formatSecondaryPrice(
  amountJod: number,
  currency: Currency,
  locale: Locale,
): string {
  if (currency === 'USD') {
    return locale === 'ar' ? `(${amountJod} د.أ)` : `(${amountJod} JOD)`;
  }
  return `($${convertJodToUsd(amountJod)} USD)`;
}

export function filterProducts(
  products: Product[],
  category: ProductCategory,
  searchQuery: string,
): Product[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return products.filter((product) => {
    const categoryMatches = category === 'all' || product.category === category;
    if (!categoryMatches) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      product.name.en,
      product.name.ar,
      product.guild.en,
      product.guild.ar,
      product.governorate.en,
      product.governorate.ar,
      product.description.en,
      product.description.ar,
      product.catalogCode,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export function addItemToCart(cart: CartItem[], productId: string, delta = 1): CartItem[] {
  if (delta <= 0) {
    return cart;
  }
  const existing = cart.find((item) => item.productId === productId);
  if (existing) {
    return cart.map((item) =>
      item.productId === productId
        ? { ...item, quantity: item.quantity + delta }
        : item,
    );
  }
  return [...cart, { productId, quantity: delta }];
}

export function updateCartQuantity(
  cart: CartItem[],
  productId: string,
  nextQuantity: number,
): CartItem[] {
  if (nextQuantity <= 0) {
    return cart.filter((item) => item.productId !== productId);
  }
  return cart.map((item) =>
    item.productId === productId ? { ...item, quantity: nextQuantity } : item,
  );
}

export function removeItemFromCart(cart: CartItem[], productId: string): CartItem[] {
  return cart.filter((item) => item.productId !== productId);
}

export function getCartCount(cart: CartItem[]): number {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

export function calculateCartSubtotalJod(cart: CartItem[], products: Product[]): number {
  const productMap = new Map(products.map((p) => [p.id, p]));
  return cart.reduce((sum, item) => {
    const product = productMap.get(item.productId);
    if (!product) {
      return sum;
    }
    return sum + product.priceJod * item.quantity;
  }, 0);
}

export function calculateShippingJod(
  subtotalJod: number,
  deliveryMethod: DeliveryMethod,
): number {
  if (subtotalJod <= 0) {
    return 0;
  }
  if (deliveryMethod === 'boutique_pickup') {
    return 0;
  }
  if (deliveryMethod === 'hotel_concierge') {
    return subtotalJod >= FREE_AMMAN_DELIVERY_THRESHOLD_JOD ? 0 : AMMAN_DELIVERY_FEE_JOD;
  }
  return DHL_WORLDWIDE_FEE_JOD;
}

export function getFreeDeliveryProgress(subtotalJod: number): {
  qualified: boolean;
  remainingJod: number;
  percent: number;
} {
  const remainingJod = Math.max(0, FREE_AMMAN_DELIVERY_THRESHOLD_JOD - subtotalJod);
  const percent = Math.min(
    100,
    Math.round((subtotalJod / FREE_AMMAN_DELIVERY_THRESHOLD_JOD) * 100),
  );
  return {
    qualified: remainingJod === 0 && subtotalJod > 0,
    remainingJod,
    percent,
  };
}

export function validateCorporateInquiry(payload: CorporateInquiryPayload): string[] {
  const errors: string[] = [];
  if (!payload.organization.trim()) {
    errors.push('organization');
  }
  if (!payload.contactName.trim()) {
    errors.push('contactName');
  }
  if (!payload.phone.trim() || payload.phone.replace(/\D/g, '').length < 7) {
    errors.push('phone');
  }
  return errors;
}

export function validateCheckoutOrder(payload: CheckoutOrderPayload): string[] {
  const errors: string[] = [];
  if (!payload.customerName.trim()) {
    errors.push('customerName');
  }
  if (!payload.phone.trim() || payload.phone.replace(/\D/g, '').length < 7) {
    errors.push('phone');
  }
  if (!payload.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email.trim())) {
    errors.push('email');
  }
  if (payload.deliveryMethod !== 'boutique_pickup' && !payload.addressOrHotel.trim()) {
    errors.push('addressOrHotel');
  }
  if (!payload.items.length) {
    errors.push('items');
  }
  return errors;
}

export function validateEmailAddress(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}
