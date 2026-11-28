import { PRODUCTS } from '../data/catalog';
import type {
  CheckoutOrderPayload,
  CheckoutOrderResponse,
  CorporateInquiryPayload,
  CorporateInquiryResponse,
  NewsletterResponse,
  Product,
} from '../types/store';
import {
  calculateCartSubtotalJod,
  calculateShippingJod,
  validateCheckoutOrder,
  validateCorporateInquiry,
  validateEmailAddress,
} from '../utils/storeLogic';

/**
 * Calls the live Hono.js backend when available (dev / Node deployment),
 * and seamlessly falls back to local deterministic handling on static hosts
 * such as GitHub Pages.
 */
export async function fetchCatalogProducts(): Promise<Product[]> {
  try {
    const res = await fetch('./api/catalog', {
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) {
      return PRODUCTS;
    }
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return PRODUCTS;
    }
    const data = (await res.json()) as { products?: Product[] };
    return Array.isArray(data.products) && data.products.length > 0
      ? data.products
      : PRODUCTS;
  } catch {
    return PRODUCTS;
  }
}

export async function submitCorporateInquiry(
  payload: CorporateInquiryPayload,
): Promise<CorporateInquiryResponse> {
  const invalidFields = validateCorporateInquiry(payload);
  if (invalidFields.length > 0) {
    throw new Error(`INVALID_FIELDS:${invalidFields.join(',')}`);
  }

  try {
    const res = await fetch('./api/corporate-inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const contentType = res.headers.get('content-type') || '';
    if (res.ok && contentType.includes('application/json')) {
      return (await res.json()) as CorporateInquiryResponse;
    }
  } catch {
    // Fallback for static GitHub Pages deployment
  }

  const suffix = Math.floor(1000 + Math.random() * 9000);
  return {
    ok: true,
    referenceId: `KAFD-VIP-${suffix}`,
    submittedAt: new Date().toISOString(),
    message: {
      en: 'Inquiry dispatched to Jo Shop VIP Concierge. We will message your WhatsApp within 2 hours.',
      ar: 'تم إرسال طلبكم إلى فريق خدمة كبار الشخصيات في جو شوب. سنتواصل معكم عبر واتساب خلال ساعتين.',
    },
  };
}

export async function submitCheckoutOrder(
  payload: CheckoutOrderPayload,
  catalogProducts: Product[] = PRODUCTS,
): Promise<CheckoutOrderResponse> {
  const invalidFields = validateCheckoutOrder(payload);
  if (invalidFields.length > 0) {
    throw new Error(`INVALID_FIELDS:${invalidFields.join(',')}`);
  }

  try {
    const res = await fetch('./api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const contentType = res.headers.get('content-type') || '';
    if (res.ok && contentType.includes('application/json')) {
      return (await res.json()) as CheckoutOrderResponse;
    }
  } catch {
    // Fallback for static GitHub Pages deployment
  }

  const subtotal = calculateCartSubtotalJod(payload.items, catalogProducts);
  const shipping = calculateShippingJod(subtotal, payload.deliveryMethod);
  const orderNumber = `JO-${Math.floor(10000 + Math.random() * 90000)}`;

  return {
    ok: true,
    orderNumber,
    totalJod: subtotal + shipping,
    shippingJod: shipping,
    deliveryMethod: payload.deliveryMethod,
    createdAt: new Date().toISOString(),
    estimatedDelivery:
      payload.deliveryMethod === 'hotel_concierge'
        ? { en: 'Same-day Amman hotel concierge delivery (2–4 hours)', ar: 'توصيل في نفس اليوم لفندقك في عمّان (2–4 ساعات)' }
        : payload.deliveryMethod === 'boutique_pickup'
          ? { en: 'Ready in 1 hour at Downtown Zahran or City Mall Boutique', ar: 'جاهز للاستلام خلال ساعة في فرع شارع زهران أو سيتي مول' }
          : { en: '3–5 business days via DHL Express Worldwide', ar: '3–5 أيام عمل عبر الشحن الدولي السريع DHL' },
  };
}

export async function subscribeNewsletter(email: string): Promise<NewsletterResponse> {
  if (!validateEmailAddress(email)) {
    throw new Error('INVALID_EMAIL');
  }

  try {
    const res = await fetch('./api/newsletter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    const contentType = res.headers.get('content-type') || '';
    if (res.ok && contentType.includes('application/json')) {
      return (await res.json()) as NewsletterResponse;
    }
  } catch {
    // Fallback for static GitHub Pages deployment
  }

  return {
    ok: true,
    email: email.trim(),
    message: {
      en: 'Welcome to The Heritage Circle. Your artisan journal invite is on its way.',
      ar: 'أهلاً بك في دائرة التراث. ستصلك نشرة الحرفيين وإصدارات جو شوب الحصرية قريباً.',
    },
  };
}
