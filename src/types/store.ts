export type Locale = 'en' | 'ar';
export type Currency = 'JOD' | 'USD';

export type ProductCategory =
  | 'all'
  | 'ceramics'
  | 'textiles'
  | 'gourmet'
  | 'apothecary'
  | 'gifts';

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface Product {
  id: string;
  catalogCode: string;
  category: Exclude<ProductCategory, 'all'>;
  name: LocalizedText;
  shortName: LocalizedText;
  guild: LocalizedText;
  governorate: LocalizedText;
  description: LocalizedText;
  craftNotes: LocalizedText;
  dimensions: LocalizedText;
  priceJod: number;
  rating: number;
  reviewCount: number;
  stockLabel: LocalizedText;
  badge?: {
    text: LocalizedText;
    tone: 'terracotta' | 'navy' | 'forest' | 'brass' | 'primary';
  };
  imageUrl: string;
  imageAlt: LocalizedText;
  featuredInHero?: boolean;
}

export interface HeroShowcaseItem {
  id: string;
  productId: string;
  guild: LocalizedText;
  title: LocalizedText;
  priceJod: number;
  tag: LocalizedText;
  tagStyle: 'primary' | 'cream' | 'forest';
  imageUrl: string;
  imageAlt: LocalizedText;
}

export interface BoutiqueLocation {
  id: string;
  name: LocalizedText;
  subtitle: LocalizedText;
  corridorTag: LocalizedText;
  hours: LocalizedText;
  description: LocalizedText;
  amenities: Array<{
    icon: string;
    label: LocalizedText;
  }>;
  mapsUrl: string;
  phone: string;
  imageUrl: string;
  imageAlt: LocalizedText;
}

export interface ReviewItem {
  id: string;
  initials: LocalizedText;
  author: LocalizedText;
  role: LocalizedText;
  rating: number;
  quote: LocalizedText;
  avatarTone: 'brass' | 'primary' | 'neutral';
}

export interface ArtisanChronicle {
  id: string;
  name: LocalizedText;
  role: LocalizedText;
  governorate: LocalizedText;
  partnerSince: string;
  craft: LocalizedText;
  story: LocalizedText;
  quote: LocalizedText;
  imageUrl: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export type DeliveryMethod = 'hotel_concierge' | 'boutique_pickup' | 'dhl_worldwide';

export interface CorporateInquiryPayload {
  organization: string;
  contactName: string;
  phone: string;
  quantityTier: string;
  deliveryDate: string;
  notes: string;
  locale: Locale;
}

export interface CorporateInquiryResponse {
  ok: boolean;
  referenceId: string;
  message: LocalizedText;
  submittedAt: string;
}

export interface CheckoutOrderPayload {
  customerName: string;
  phone: string;
  email: string;
  deliveryMethod: DeliveryMethod;
  addressOrHotel: string;
  currency: Currency;
  locale: Locale;
  items: CartItem[];
}

export interface CheckoutOrderResponse {
  ok: boolean;
  orderNumber: string;
  totalJod: number;
  shippingJod: number;
  deliveryMethod: DeliveryMethod;
  estimatedDelivery: LocalizedText;
  createdAt: string;
}

export interface NewsletterResponse {
  ok: boolean;
  email: string;
  message: LocalizedText;
}
