export type StoreSettingsSectionId =
  | "profile"
  | "storefront"
  | "region"
  | "checkout"
  | "payments"
  | "shipping"
  | "policies"
  | "seo"
  | "status";

export interface StoreProfileSettings {
  storeName: string;
  description: string;
  logoUrl: string;
  faviconUrl: string;
  contactEmail: string;
  phone: string;
  whatsapp: string;
  address: string;
  instagram: string;
  twitter: string;
  tiktok: string;
}

export interface HeroBannerItem {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  ctaLabel: string;
  ctaUrl: string;
  enabled: boolean;
}

export interface HomepageSectionItem {
  id: string;
  key: "hero" | "categories" | "bestsellers" | "arrivals" | "banner" | "reviews";
  labelAr: string;
  labelEn: string;
  enabled: boolean;
}

export interface StorefrontSettings {
  announcementEnabled: boolean;
  announcementText: string;
  announcementUrl: string;
  banners: HeroBannerItem[];
  sections: HomepageSectionItem[];
  featuredCategories: string[];
  featuredProducts: string[];
}

export interface CurrencyRegionSettings {
  currency: "SAR" | "USD" | "AED" | "EGP";
  taxRate: number;
  pricesIncludeTax: boolean;
  supportedLanguages: Array<"ar" | "en">;
  timezone: string;
}

export interface CheckoutSettings {
  guestCheckout: boolean;
  minimumOrderAmount: number;
  requirePhone: boolean;
  requireEmail: boolean;
  requireAddressLine2: boolean;
  orderNumberPrefix: string;
}

export type PaymentGatewayStatus = "mock_ready" | "requires_keys" | "offline";

export interface PaymentMethodSetting {
  id: "cod" | "cards" | "wallets" | "bank_transfer";
  labelAr: string;
  labelEn: string;
  descriptionAr: string;
  descriptionEn: string;
  enabled: boolean;
  status: PaymentGatewayStatus;
}

export interface ShippingZoneSetting {
  id: string;
  name: string;
  regions: string;
  rate: number;
  freeThreshold: number;
  estimateDays: string;
  enabled: boolean;
}

export interface StorePoliciesSettings {
  returns: string;
  privacy: string;
  terms: string;
  shipping: string;
}

export interface SeoSettings {
  metaTitle: string;
  metaDescription: string;
  socialImageUrl: string;
  storeUrl: string;
}

export interface StoreStatusSettings {
  mode: "open" | "maintenance";
  maintenanceMessage: string;
  estimatedReturn: string;
}

export interface StoreSettingsData {
  profile: StoreProfileSettings;
  storefront: StorefrontSettings;
  region: CurrencyRegionSettings;
  checkout: CheckoutSettings;
  payments: PaymentMethodSetting[];
  shipping: ShippingZoneSetting[];
  policies: StorePoliciesSettings;
  seo: SeoSettings;
  status: StoreStatusSettings;
}

export interface ValidationErrors {
  storeName?: string;
  contactEmail?: string;
  taxRate?: string;
  minimumOrderAmount?: string;
  orderNumberPrefix?: string;
}
