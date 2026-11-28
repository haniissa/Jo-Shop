import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS } from '../data/catalog';
import {
  addItemToCart,
  calculateCartSubtotalJod,
  calculateShippingJod,
  convertJodToUsd,
  filterProducts,
  formatPrice,
  getCartCount,
  getFreeDeliveryProgress,
  removeItemFromCart,
  updateCartQuantity,
  validateCheckoutOrder,
  validateCorporateInquiry,
  validateEmailAddress,
} from './storeLogic';

test('converts and formats JOD and USD prices for English and Arabic locales', () => {
  assert.equal(convertJodToUsd(38), 54);
  assert.equal(convertJodToUsd(75), 106);
  assert.equal(formatPrice(38, 'JOD', 'en'), '38 JOD');
  assert.equal(formatPrice(38, 'JOD', 'ar'), '38 د.أ');
  assert.equal(formatPrice(38, 'USD', 'en'), '$54 USD');
});

test('filters products by category and bilingual search query', () => {
  const ceramics = filterProducts(PRODUCTS, 'ceramics', '');
  assert.ok(ceramics.length >= 2);
  assert.ok(ceramics.every((p) => p.category === 'ceramics'));

  const petraResults = filterProducts(PRODUCTS, 'all', 'Petra');
  assert.ok(petraResults.some((p) => p.id === 'petra-sandstone-mabkhara'));
  assert.ok(petraResults.some((p) => p.id === 'petra-rose-clay-vessel'));

  const arabicResults = filterProducts(PRODUCTS, 'all', 'عجلون');
  assert.ok(arabicResults.some((p) => p.id === 'ajloun-honey-zaatar'));
});

test('cart mutations calculate counts, subtotals, and shipping thresholds accurately', () => {
  let cart = addItemToCart([], 'jerash-olive-platter', 1); // 38 JOD
  assert.equal(getCartCount(cart), 1);
  assert.equal(calculateCartSubtotalJod(cart, PRODUCTS), 38);
  assert.equal(calculateShippingJod(38, 'hotel_concierge'), 4);
  assert.deepEqual(getFreeDeliveryProgress(38), {
    qualified: false,
    remainingJod: 12,
    percent: 76,
  });

  cart = addItemToCart(cart, 'ajloun-honey-zaatar', 1); // +24 = 62 JOD
  assert.equal(getCartCount(cart), 2);
  assert.equal(calculateCartSubtotalJod(cart, PRODUCTS), 62);
  assert.equal(calculateShippingJod(62, 'hotel_concierge'), 0);
  assert.equal(calculateShippingJod(62, 'boutique_pickup'), 0);
  assert.equal(calculateShippingJod(62, 'dhl_worldwide'), 22);
  assert.deepEqual(getFreeDeliveryProgress(62), {
    qualified: true,
    remainingJod: 0,
    percent: 100,
  });

  cart = updateCartQuantity(cart, 'jerash-olive-platter', 2);
  assert.equal(getCartCount(cart), 3);
  cart = removeItemFromCart(cart, 'ajloun-honey-zaatar');
  assert.equal(getCartCount(cart), 2);
});

test('validates corporate inquiry, checkout order, and newsletter email', () => {
  assert.deepEqual(
    validateCorporateInquiry({
      organization: '',
      contactName: '',
      phone: '123',
      quantityTier: '20-50',
      deliveryDate: '',
      notes: '',
      locale: 'en',
    }),
    ['organization', 'contactName', 'phone'],
  );

  assert.deepEqual(
    validateCorporateInquiry({
      organization: 'British Embassy Amman',
      contactName: 'Layla Haddad',
      phone: '+962 79 186 0820',
      quantityTier: '51-150',
      deliveryDate: '2026-12-15',
      notes: 'Custom brass seal',
      locale: 'en',
    }),
    [],
  );

  assert.deepEqual(
    validateCheckoutOrder({
      customerName: 'Elena Moretti',
      phone: '+962791234567',
      email: 'elena@example.com',
      deliveryMethod: 'hotel_concierge',
      addressOrHotel: 'St. Regis Amman, Suite 402',
      currency: 'JOD',
      locale: 'en',
      items: [{ productId: 'jerash-olive-platter', quantity: 1 }],
    }),
    [],
  );

  assert.equal(validateEmailAddress('patron@joshop.jo'), true);
  assert.equal(validateEmailAddress('not-an-email'), false);
});
