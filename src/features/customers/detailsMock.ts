import type { Customer } from "./types";

/**
 * MOCK DATA EXTENSIONS
 * The fields below do NOT exist in `Customer` (`src/features/customers/types.ts`).
 * They are intentionally isolated here so they can be replaced cleanly once the
 * backend exposes addresses, payment preference, tags, spending history, activity,
 * and internal notes endpoints.
 */

export type MockOrderStatus = "completed" | "processing" | "pending" | "cancelled";

export interface CustomerOrderRecord {
  id: string;
  orderNumber: string;
  date: string;
  itemsCount: number;
  total: number;
  status: MockOrderStatus;
}

export interface CustomerSpendingPoint {
  label: string;
  spend: number;
  [key: string]: string | number;
}

export interface CustomerTopProduct {
  id: string;
  nameAr: string;
  nameEn: string;
  units: number;
  total: number;
}

export interface CustomerActivityItem {
  id: string;
  date: string;
  titleAr: string;
  titleEn: string;
  detailAr: string;
  detailEn: string;
  kind: "order" | "payment" | "account" | "support";
}

export interface CustomerAddress {
  id: string;
  type: "shipping" | "billing";
  isDefault: boolean;
  labelAr: string;
  labelEn: string;
  lineAr: string;
  lineEn: string;
  cityAr: string;
  cityEn: string;
}

export interface CustomerNoteItem {
  id: string;
  author: string;
  content: string;
  updatedAt: string;
}

export interface CustomerDetailsExtension {
  lastOrderDate: string | null;
  preferredPaymentAr: string;
  preferredPaymentEn: string;
  tagsAr: string[];
  tagsEn: string[];
  addresses: CustomerAddress[];
  spending12m: CustomerSpendingPoint[];
  orders: CustomerOrderRecord[];
  topProducts: CustomerTopProduct[];
  activity: CustomerActivityItem[];
  initialNotes: CustomerNoteItem[];
}

export function buildMockCustomerExtension(
  customer: Customer,
  isArabic: boolean,
): CustomerDetailsExtension {
  const baseTotal = Math.max(customer.total_spent, 0);
  const monthsAr = [
    "يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو",
    "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر",
  ];
  const monthsEn = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];
  const weights = [0.06, 0.08, 0.07, 0.09, 0.08, 0.11, 0.07, 0.09, 0.08, 0.1, 0.08, 0.09];

  const spending12m: CustomerSpendingPoint[] = weights.map((w, idx) => ({
    label: isArabic ? monthsAr[idx] : monthsEn[idx],
    spend: baseTotal > 0 ? Math.round(baseTotal * w) : 0,
  }));

  const orders: CustomerOrderRecord[] =
    customer.orders_count > 0
      ? [
          { id: "1001", orderNumber: "#ORD-4821", date: "2026-12-20", itemsCount: 3, total: 1240, status: "completed" },
          { id: "1002", orderNumber: "#ORD-4798", date: "2026-12-12", itemsCount: 2, total: 685.5, status: "processing" },
          { id: "1003", orderNumber: "#ORD-4740", date: "2026-11-28", itemsCount: 1, total: 430, status: "pending" },
          { id: "1004", orderNumber: "#ORD-4682", date: "2026-11-11", itemsCount: 4, total: 2190, status: "completed" },
          { id: "1005", orderNumber: "#ORD-4621", date: "2026-10-25", itemsCount: 2, total: 950, status: "completed" },
          { id: "1006", orderNumber: "#ORD-4589", date: "2026-10-08", itemsCount: 1, total: 310, status: "cancelled" },
          { id: "1007", orderNumber: "#ORD-4510", date: "2026-09-19", itemsCount: 3, total: 1480, status: "completed" },
          { id: "1008", orderNumber: "#ORD-4455", date: "2026-09-02", itemsCount: 2, total: 790, status: "completed" },
        ]
      : [];

  return {
    lastOrderDate: orders[0]?.date ?? null,
    preferredPaymentAr: "Apple Pay (فيزا •••• 4821)",
    preferredPaymentEn: "Apple Pay (Visa •••• 4821)",
    tagsAr: customer.tier === "enterprise" ? ["VIP", "شراء متكرر", "دفع سريع"] : ["عميل موثوق", "نشرة بريدية"],
    tagsEn: customer.tier === "enterprise" ? ["VIP", "Repeat Buyer", "Fast Checkout"] : ["Verified", "Newsletter"],
    addresses: [
      {
        id: "addr-ship",
        type: "shipping",
        isDefault: true,
        labelAr: "عنوان الشحن الافتراضي",
        labelEn: "Primary Shipping",
        lineAr: "شارع التحلية، مبنى ١٤، الدور ٣، حي الروضة",
        lineEn: "Tahlia St, Bldg 14, Floor 3, Al Rawdah",
        cityAr: "جدة ٢٣٤٣٣",
        cityEn: "Jeddah 23433",
      },
      {
        id: "addr-bill",
        type: "billing",
        isDefault: false,
        labelAr: "عنوان الفوترة",
        labelEn: "Billing Address",
        lineAr: "طريق الملك فهد، حي العليا، برج الأعمال",
        lineEn: "King Fahd Rd, Olaya District, Business Tower",
        cityAr: "الرياض ١٢٢١١",
        cityEn: "Riyadh 12211",
      },
    ],
    spending12m,
    orders,
    topProducts:
      customer.orders_count > 0
        ? [
            { id: "p-1", nameAr: "جاكيت كشمير خفيف", nameEn: "Lightweight Cashmere Jacket", units: 3, total: 3870 },
            { id: "p-2", nameAr: "حذاء جلدي يدوي", nameEn: "Handcrafted Leather Derby", units: 2, total: 1480 },
            { id: "p-3", nameAr: "وشاح صوف ميرينو", nameEn: "Merino Wool Scarf", units: 4, total: 900 },
          ]
        : [],
    activity: [
      {
        id: "act-1",
        date: "2026-12-20T10:24:00Z",
        titleAr: "إتمام الطلب #ORD-4821",
        titleEn: "Completed order #ORD-4821",
        detailAr: "تم تسليم الشحنة بنجاح للعميل.",
        detailEn: "Parcel delivered successfully to customer.",
        kind: "order",
      },
      {
        id: "act-2",
        date: "2026-12-12T09:15:00Z",
        titleAr: "تأكيد الدفع الإلكتروني",
        titleEn: "Payment authorized",
        detailAr: "تم تحصيل ٦٨٥.٥٠ ر.س عبر Apple Pay.",
        detailEn: "Charged 685.50 SAR via Apple Pay.",
        kind: "payment",
      },
      {
        id: "act-3",
        date: "2026-11-30T14:40:00Z",
        titleAr: "تواصل مع الدعم",
        titleEn: "Support conversation",
        detailAr: "استفسار حول موعد شحن الطلب وتمت الإجابة خلال 8 دقائق.",
        detailEn: "Delivery ETA inquiry answered in 8 minutes.",
        kind: "support",
      },
      {
        id: "act-4",
        date: customer.created_at,
        titleAr: "إنشاء الحساب",
        titleEn: "Account created",
        detailAr: "انضمام العميل إلى المتجر الإلكتروني.",
        detailEn: "Customer joined the online store.",
        kind: "account",
      },
    ],
    initialNotes: [
      {
        id: "note-1",
        author: isArabic ? "نورة القحطاني" : "Noura Al-Qahtani",
        content: isArabic
          ? "يفضّل التغليف الهادئ والتواصل عبر واتساب قبل التوصيل."
          : "Prefers minimal packaging and a WhatsApp message before delivery.",
        updatedAt: "2026-12-14T11:30:00Z",
      },
    ],
  };
}
