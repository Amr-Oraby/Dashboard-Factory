export type JourneyStepKey =
  | "placed"
  | "confirmed"
  | "packed"
  | "shipped"
  | "delivered";

export type JourneyPaymentStatus = "paid" | "pending" | "refunded" | "failed";

export interface JourneyOrderItem {
  id: string;
  nameAr: string;
  nameEn: string;
  variantAr: string;
  variantEn: string;
  sku: string;
  quantity: number;
  unitPrice: number;
  imageUrl: string;
  accentBg: string;
}

export interface JourneyStep {
  key: JourneyStepKey;
  labelAr: string;
  labelEn: string;
  timestamp: string | null;
  locationAr: string;
  locationEn: string;
}

export interface JourneyActivityEntry {
  id: string;
  authorAr: string;
  authorEn: string;
  messageAr: string;
  messageEn: string;
  timestamp: string;
  kind: "system" | "note" | "payment" | "shipping";
}

export interface JourneyOrderData {
  id: string;
  orderNumber: string;
  placedAt: string;
  currency: string;
  currentStepIndex: number; // 0..4
  isCancelled: boolean;
  isRefunded: boolean;
  paymentStatus: JourneyPaymentStatus;
  subtotal: number;
  discount: number;
  shippingFee: number;
  tax: number;
  total: number;
  items: JourneyOrderItem[];
  steps: JourneyStep[];
  activity: JourneyActivityEntry[];
  customer: {
    nameAr: string;
    nameEn: string;
    initials: string;
    loyaltyTierAr: string;
    loyaltyTierEn: string;
    email: string;
    phone: string;
    whatsapp: string;
    totalOrders: number;
    lifetimeSpend: number;
    since: string;
    passportCode: string;
  };
  shipping: {
    addressAr: string;
    addressEn: string;
    cityAr: string;
    cityEn: string;
    originCityAr: string;
    originCityEn: string;
    courierAr: string;
    courierEn: string;
    trackingNumber: string;
    estimatedDelivery: string;
  };
  billing: {
    methodAr: string;
    methodEn: string;
    cardBrand: string;
    last4: string;
    transactionId: string;
    addressAr: string;
    addressEn: string;
  };
}

export const MOCK_JOURNEY_ORDER: JourneyOrderData = {
  id: "ORD-2026-4821",
  orderNumber: "#ORD-4821",
  placedAt: "2026-12-20T09:18:00Z",
  currency: "SAR",
  currentStepIndex: 3, // Shipped
  isCancelled: false,
  isRefunded: false,
  paymentStatus: "paid",
  subtotal: 2480,
  discount: 180,
  shippingFee: 45,
  tax: 351.75,
  total: 2696.75,
  items: [
    {
      id: "itm-1",
      nameAr: "جاكيت كشمير خفيف بياقة واقفة",
      nameEn: "Lightweight Cashmere Collar Jacket",
      variantAr: "رمادي فحمي · مقاس L",
      variantEn: "Charcoal · Size L",
      sku: "CSH-JKT-042",
      quantity: 1,
      unitPrice: 1290,
      imageUrl: "",
      accentBg: "#ffe8e2",
    },
    {
      id: "itm-2",
      nameAr: "حذاء جلدي يدوي الصنع",
      nameEn: "Handcrafted Leather Derby Shoes",
      variantAr: "بني إسبريسو · مقاس 43",
      variantEn: "Espresso · EU 43",
      sku: "LTH-DRB-019",
      quantity: 1,
      unitPrice: 740,
      imageUrl: "",
      accentBg: "#f5efe6",
    },
    {
      id: "itm-3",
      nameAr: "وشاح صوف ميرينو منسوج",
      nameEn: "Woven Merino Wool Scarf",
      variantAr: "مرجاني دافئ · مقاس موحد",
      variantEn: "Warm Coral · One Size",
      sku: "MRN-SCF-008",
      quantity: 2,
      unitPrice: 225,
      imageUrl: "",
      accentBg: "#e7f1ec",
    },
  ],
  steps: [
    {
      key: "placed",
      labelAr: "تم الطلب",
      labelEn: "Placed",
      timestamp: "2026-12-20T09:18:00Z",
      locationAr: "الرياض · المتجر الإلكتروني",
      locationEn: "Riyadh · Online Store",
    },
    {
      key: "confirmed",
      labelAr: "تم التأكيد",
      labelEn: "Confirmed",
      timestamp: "2026-12-20T09:42:00Z",
      locationAr: "مركز التحقق",
      locationEn: "Verification Desk",
    },
    {
      key: "packed",
      labelAr: "تم التغليف",
      labelEn: "Packed",
      timestamp: "2026-12-20T15:10:00Z",
      locationAr: "مستودع شمال الرياض",
      locationEn: "Riyadh North Hub",
    },
    {
      key: "shipped",
      labelAr: "في الطريق",
      labelEn: "Shipped",
      timestamp: "2026-12-21T08:05:00Z",
      locationAr: "محطة فرز جدة",
      locationEn: "Jeddah Sort Facility",
    },
    {
      key: "delivered",
      labelAr: "تم التوصيل",
      labelEn: "Delivered",
      timestamp: null,
      locationAr: "حي الروضة، جدة",
      locationEn: "Al Rawdah, Jeddah",
    },
  ],
  activity: [
    {
      id: "act-1",
      authorAr: "النظام الآلي",
      authorEn: "Auto System",
      messageAr: "تم استلام الشحنة من شركة سمسا وإصدار بوليصة الشحن رقم SMSA-9048127.",
      messageEn: "Parcel handed over to SMSA Express with waybill SMSA-9048127.",
      timestamp: "2026-12-21T08:05:00Z",
      kind: "shipping",
    },
    {
      id: "act-2",
      authorAr: "نورة القحطاني",
      authorEn: "Noura Al-Qahtani",
      messageAr: "ملاحظة داخلية: تم تضمين بطاقة الإهداء وتغليف الصندوق الفاخر حسب طلب العميل.",
      messageEn: "Internal note: Gift card and signature rigid box included per customer request.",
      timestamp: "2026-12-20T14:55:00Z",
      kind: "note",
    },
    {
      id: "act-3",
      authorAr: "بوابة الدفع",
      authorEn: "Payment Gateway",
      messageAr: "تم تأكيد الدفع بنجاح عبر Apple Pay بمبلغ ٢,٦٩٦.٧٥ ر.س.",
      messageEn: "Payment authorized via Apple Pay for 2,696.75 SAR.",
      timestamp: "2026-12-20T09:19:00Z",
      kind: "payment",
    },
    {
      id: "act-4",
      authorAr: "بوابة الطلبات",
      authorEn: "Order Desk",
      messageAr: "تم إنشاء الطلب بنجاح وحجز جميع المنتجات من المخزون.",
      messageEn: "Order placed and inventory reserved across all 3 SKUs.",
      timestamp: "2026-12-20T09:18:00Z",
      kind: "system",
    },
  ],
  customer: {
    nameAr: "فيصل العتيبي",
    nameEn: "Faisal Al-Otaibi",
    initials: "FO",
    loyaltyTierAr: "عضو ذهبي",
    loyaltyTierEn: "Gold Member",
    email: "faisal.otaibi@example.sa",
    phone: "+966 50 482 9130",
    whatsapp: "966504829130",
    totalOrders: 18,
    lifetimeSpend: 24680,
    since: "2023-04-12",
    passportCode: "VIP-004821",
  },
  shipping: {
    addressAr: "شارع التحلية، مبنى ١٤، الدور الثالث، حي الروضة، جدة ٢٣٤٣٣",
    addressEn: "Tahlia St, Bldg 14, Floor 3, Al Rawdah District, Jeddah 23433",
    cityAr: "جدة",
    cityEn: "Jeddah",
    originCityAr: "الرياض",
    originCityEn: "Riyadh",
    courierAr: "سمسا إكسبرس",
    courierEn: "SMSA Express",
    trackingNumber: "SMSA-9048127-KSA",
    estimatedDelivery: "2026-12-23T18:00:00Z",
  },
  billing: {
    methodAr: "Apple Pay (فيزا)",
    methodEn: "Apple Pay (Visa)",
    cardBrand: "VISA",
    last4: "4821",
    transactionId: "TXN-8F91-440C-99A2",
    addressAr: "طريق الملك عبدالعزيز، الرياض ١٢٢١١، المملكة العربية السعودية",
    addressEn: "King Abdulaziz Rd, Riyadh 12211, Saudi Arabia",
  },
};
