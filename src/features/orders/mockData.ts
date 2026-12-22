import type {
  Order,
  OrdersListResponse,
  OrdersQueryParams,
  OrderStatus,
  OrdersSummary,
} from "./types";

const STORAGE_KEY = "df_mock_orders_v1";

function daysAgoIso(daysAgo: number, hour = 10, minute = 30): string {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  date.setHours(hour, minute, 0, 0);
  return date.toISOString();
}

function buildInitialOrders(): Order[] {
  const raw: Array<Omit<Order, "items_count" | "subtotal" | "tax" | "total">> = [
    {
      id: 1,
      order_number: "ORD-2026-1001",
      customer_name_ar: "سارة العتيبي",
      customer_name_en: "Sara Al-Otaibi",
      customer_email: "sara.otaibi@example.com",
      customer_phone: "+966 50 412 8891",
      customer_city_ar: "الرياض",
      customer_city_en: "Riyadh",
      customer_orders_count: 14,
      customer_total_spent: 18420,
      status: "completed",
      payment_method: "apple_pay",
      currency: "SAR",
      shipping_fee: 25,
      discount: 50,
      items: [
        { id: 101, name_ar: "سماعات لاسلكية برو", name_en: "Wireless Pro Headphones", sku: "AUD-101", quantity: 1, unit_price: 890, total: 890 },
        { id: 102, name_ar: "حافظة شحن جلدية", name_en: "Leather Charging Case", sku: "ACC-204", quantity: 2, unit_price: 120, total: 240 },
      ],
      notes_ar: "التوصيل في الفترة المسائية بعد الساعة 5",
      notes_en: "Deliver in the evening after 5 PM",
      shipping_address_ar: "حي الملقا، طريق أنس بن مالك، الرياض",
      shipping_address_en: "Al-Malqa District, Anas bin Malik Rd, Riyadh",
      created_at: daysAgoIso(1, 14, 20),
      updated_at: daysAgoIso(1, 16, 45),
    },
    {
      id: 2,
      order_number: "ORD-2026-1002",
      customer_name_ar: "محمد الحربي",
      customer_name_en: "Mohammed Al-Harbi",
      customer_email: "m.harbi@example.com",
      customer_phone: "+966 55 789 3321",
      customer_city_ar: "جدة",
      customer_city_en: "Jeddah",
      customer_orders_count: 6,
      customer_total_spent: 6250,
      status: "processing",
      payment_method: "card",
      currency: "SAR",
      shipping_fee: 30,
      discount: 0,
      items: [
        { id: 103, name_ar: "لوحة مفاتيح ميكانيكية", name_en: "Mechanical Keyboard", sku: "KEY-301", quantity: 1, unit_price: 540, total: 540 },
        { id: 104, name_ar: "فأرة لاسلكية مريحة", name_en: "Ergonomic Wireless Mouse", sku: "MOU-118", quantity: 1, unit_price: 290, total: 290 },
      ],
      notes_ar: "يرجى الاتصال قبل الوصول",
      notes_en: "Please call before arrival",
      shipping_address_ar: "حي الشاطئ، شارع الأمير فيصل بن فهد، جدة",
      shipping_address_en: "Al-Shati District, Prince Faisal bin Fahd St, Jeddah",
      created_at: daysAgoIso(2, 9, 15),
      updated_at: daysAgoIso(2, 11, 10),
    },
    {
      id: 3,
      order_number: "ORD-2026-1003",
      customer_name_ar: "نورة القحطاني",
      customer_name_en: "Noura Al-Qahtani",
      customer_email: "noura.q@example.com",
      customer_phone: "+966 54 661 2094",
      customer_city_ar: "الدمام",
      customer_city_en: "Dammam",
      customer_orders_count: 9,
      customer_total_spent: 11300,
      status: "pending",
      payment_method: "bank_transfer",
      currency: "SAR",
      shipping_fee: 0,
      discount: 100,
      items: [
        { id: 105, name_ar: "شاشة عرض 27 بوصة 4K", name_en: "27-inch 4K Display", sku: "MON-402", quantity: 1, unit_price: 1950, total: 1950 },
      ],
      notes_ar: "في انتظار تأكيد التحويل البنكي",
      notes_en: "Awaiting bank transfer confirmation",
      shipping_address_ar: "حي الفيصلية، طريق الملك فهد، الدمام",
      shipping_address_en: "Al-Faisaliyah District, King Fahd Rd, Dammam",
      created_at: daysAgoIso(3, 18, 40),
      updated_at: daysAgoIso(3, 18, 40),
    },
    {
      id: 4,
      order_number: "ORD-2026-1004",
      customer_name_ar: "خالد السبيعي",
      customer_name_en: "Khalid Al-Subaie",
      customer_email: "khalid.sub@example.com",
      customer_phone: "+966 56 309 4412",
      customer_city_ar: "مكة المكرمة",
      customer_city_en: "Makkah",
      customer_orders_count: 3,
      customer_total_spent: 2150,
      status: "cancelled",
      payment_method: "cod",
      currency: "SAR",
      shipping_fee: 25,
      discount: 0,
      items: [
        { id: 106, name_ar: "شاحن سريع 65 واط", name_en: "65W Fast Charger", sku: "CHG-210", quantity: 2, unit_price: 145, total: 290 },
      ],
      notes_ar: "تم الإلغاء بناءً على طلب العميل",
      notes_en: "Cancelled upon customer request",
      shipping_address_ar: "حي العزيزية، شارع المسجد الحرام، مكة",
      shipping_address_en: "Al-Aziziyah District, Makkah",
      created_at: daysAgoIso(5, 11, 5),
      updated_at: daysAgoIso(4, 15, 22),
    },
    {
      id: 5,
      order_number: "ORD-2026-1005",
      customer_name_ar: "ريم الشهري",
      customer_name_en: "Reem Al-Shehri",
      customer_email: "reem.shehri@example.com",
      customer_phone: "+966 53 918 7740",
      customer_city_ar: "الرياض",
      customer_city_en: "Riyadh",
      customer_orders_count: 21,
      customer_total_spent: 29800,
      status: "completed",
      payment_method: "apple_pay",
      currency: "SAR",
      shipping_fee: 0,
      discount: 150,
      items: [
        { id: 107, name_ar: "حاسوب لوحي 11 بوصة", name_en: "11-inch Tablet Pro", sku: "TAB-505", quantity: 1, unit_price: 3200, total: 3200 },
        { id: 108, name_ar: "قلم رقمي ذكي", name_en: "Smart Digital Stylus", sku: "ACC-509", quantity: 1, unit_price: 490, total: 490 },
      ],
      notes_ar: "تغليف هدية مع بطاقة تهنئة",
      notes_en: "Gift wrap with greeting card",
      shipping_address_ar: "حي الياسمين، طريق الثمامة، الرياض",
      shipping_address_en: "Al-Yasmin District, Al-Thumamah Rd, Riyadh",
      created_at: daysAgoIso(8, 13, 10),
      updated_at: daysAgoIso(7, 17, 0),
    },
    {
      id: 6,
      order_number: "ORD-2026-1006",
      customer_name_ar: "عبدالله الدوسري",
      customer_name_en: "Abdullah Al-Dosari",
      customer_email: "a.dosari@example.com",
      customer_phone: "+966 50 227 5180",
      customer_city_ar: "الخبر",
      customer_city_en: "Khobar",
      customer_orders_count: 5,
      customer_total_spent: 4890,
      status: "completed",
      payment_method: "card",
      currency: "SAR",
      shipping_fee: 25,
      discount: 0,
      items: [
        { id: 109, name_ar: "كاميرا ويب عالية الدقة", name_en: "Full HD Webcam", sku: "CAM-112", quantity: 1, unit_price: 420, total: 420 },
        { id: 110, name_ar: "ميكروفون احترافي USB", name_en: "USB Studio Microphone", sku: "MIC-307", quantity: 1, unit_price: 680, total: 680 },
      ],
      notes_ar: "",
      notes_en: "",
      shipping_address_ar: "حي الحزام الذهبي، الخبر",
      shipping_address_en: "Golden Belt District, Khobar",
      created_at: daysAgoIso(11, 10, 45),
      updated_at: daysAgoIso(10, 14, 15),
    },
    {
      id: 7,
      order_number: "ORD-2026-1007",
      customer_name_ar: "فاطمة الزهراني",
      customer_name_en: "Fatima Al-Zahrani",
      customer_email: "fatima.z@example.com",
      customer_phone: "+966 59 440 6213",
      customer_city_ar: "جدة",
      customer_city_en: "Jeddah",
      customer_orders_count: 8,
      customer_total_spent: 9400,
      status: "processing",
      payment_method: "apple_pay",
      currency: "SAR",
      shipping_fee: 25,
      discount: 75,
      items: [
        { id: 111, name_ar: "ساعة ذكية رياضية", name_en: "Sport Smartwatch", sku: "WTC-601", quantity: 1, unit_price: 1290, total: 1290 },
      ],
      notes_ar: "المقاس 44 ملم - لون أسود",
      notes_en: "Size 44mm - Space Black",
      shipping_address_ar: "حي الروضة، شارع التحلية، جدة",
      shipping_address_en: "Al-Rawdah District, Tahlia St, Jeddah",
      created_at: daysAgoIso(14, 16, 30),
      updated_at: daysAgoIso(14, 18, 0),
    },
    {
      id: 8,
      order_number: "ORD-2026-1008",
      customer_name_ar: "عمر الشمري",
      customer_name_en: "Omar Al-Shammari",
      customer_email: "omar.sh@example.com",
      customer_phone: "+966 58 113 9456",
      customer_city_ar: "الرياض",
      customer_city_en: "Riyadh",
      customer_orders_count: 2,
      customer_total_spent: 1580,
      status: "pending",
      payment_method: "cod",
      currency: "SAR",
      shipping_fee: 30,
      discount: 0,
      items: [
        { id: 112, name_ar: "حقيبة لابتوب مقاومة للماء", name_en: "Waterproof Laptop Backpack", sku: "BAG-704", quantity: 1, unit_price: 340, total: 340 },
        { id: 113, name_ar: "حامل لابتوب ألمنيوم", name_en: "Aluminum Laptop Stand", sku: "STD-219", quantity: 1, unit_price: 210, total: 210 },
      ],
      notes_ar: "الدفع نقداً عند الاستلام",
      notes_en: "Cash on delivery",
      shipping_address_ar: "حي العليا، برج المملكة، الرياض",
      shipping_address_en: "Al-Olaya District, Riyadh",
      created_at: daysAgoIso(19, 12, 0),
      updated_at: daysAgoIso(19, 12, 0),
    },
    {
      id: 9,
      order_number: "ORD-2026-1009",
      customer_name_ar: "لمى الغامدي",
      customer_name_en: "Lama Al-Ghamdi",
      customer_email: "lama.g@example.com",
      customer_phone: "+966 55 302 8810",
      customer_city_ar: "أبها",
      customer_city_en: "Abha",
      customer_orders_count: 11,
      customer_total_spent: 14200,
      status: "completed",
      payment_method: "card",
      currency: "SAR",
      shipping_fee: 35,
      discount: 80,
      items: [
        { id: 114, name_ar: "مكبر صوت منزلي ذكي", name_en: "Smart Home Speaker", sku: "SPK-808", quantity: 2, unit_price: 590, total: 1180 },
      ],
      notes_ar: "",
      notes_en: "",
      shipping_address_ar: "حي المنهل، أبها",
      shipping_address_en: "Al-Manhal District, Abha",
      created_at: daysAgoIso(24, 15, 10),
      updated_at: daysAgoIso(22, 11, 20),
    },
    {
      id: 10,
      order_number: "ORD-2026-1010",
      customer_name_ar: "يوسف المالكي",
      customer_name_en: "Youssef Al-Malki",
      customer_email: "youssef.m@example.com",
      customer_phone: "+966 50 778 2314",
      customer_city_ar: "المدينة المنورة",
      customer_city_en: "Madinah",
      customer_orders_count: 4,
      customer_total_spent: 3920,
      status: "completed",
      payment_method: "bank_transfer",
      currency: "SAR",
      shipping_fee: 0,
      discount: 0,
      items: [
        { id: 115, name_ar: "راوتر واي فاي 6 ميش", name_en: "Wi-Fi 6 Mesh Router", sku: "NET-903", quantity: 1, unit_price: 1150, total: 1150 },
      ],
      notes_ar: "تم التحقق من الحوالة",
      notes_en: "Bank transfer verified",
      shipping_address_ar: "حي سلطانة، المدينة المنورة",
      shipping_address_en: "Sultana District, Madinah",
      created_at: daysAgoIso(29, 9, 30),
      updated_at: daysAgoIso(27, 13, 55),
    },
    {
      id: 11,
      order_number: "ORD-2026-1011",
      customer_name_ar: "هند المطيري",
      customer_name_en: "Hind Al-Mutairi",
      customer_email: "hind.m@example.com",
      customer_phone: "+966 54 881 4520",
      customer_city_ar: "الرياض",
      customer_city_en: "Riyadh",
      customer_orders_count: 16,
      customer_total_spent: 22100,
      status: "completed",
      payment_method: "apple_pay",
      currency: "SAR",
      shipping_fee: 0,
      discount: 200,
      items: [
        { id: 116, name_ar: "لابتوب أعمال 14 بوصة", name_en: "14-inch Business Laptop", sku: "LAP-100", quantity: 1, unit_price: 4850, total: 4850 },
      ],
      notes_ar: "توفير فاتورة ضريبية للشركة",
      notes_en: "Include corporate tax invoice",
      shipping_address_ar: "حي النخيل، الرياض",
      shipping_address_en: "Al-Nakheel District, Riyadh",
      created_at: daysAgoIso(35, 11, 20),
      updated_at: daysAgoIso(33, 16, 10),
    },
    {
      id: 12,
      order_number: "ORD-2026-1012",
      customer_name_ar: "طارق العنزي",
      customer_name_en: "Tariq Al-Anazi",
      customer_email: "tariq.a@example.com",
      customer_phone: "+966 53 215 6798",
      customer_city_ar: "تبوك",
      customer_city_en: "Tabuk",
      customer_orders_count: 7,
      customer_total_spent: 5400,
      status: "processing",
      payment_method: "card",
      currency: "SAR",
      shipping_fee: 35,
      discount: 0,
      items: [
        { id: 117, name_ar: "قرص تخزين خارجي SSD 2TB", name_en: "External SSD 2TB", sku: "STR-311", quantity: 1, unit_price: 780, total: 780 },
        { id: 118, name_ar: "موزع USB-C متعدد المنافذ", name_en: "USB-C Multiport Hub", sku: "ACC-412", quantity: 1, unit_price: 195, total: 195 },
      ],
      notes_ar: "",
      notes_en: "",
      shipping_address_ar: "حي المروج، تبوك",
      shipping_address_en: "Al-Muruj District, Tabuk",
      created_at: daysAgoIso(41, 14, 5),
      updated_at: daysAgoIso(40, 10, 40),
    },
    {
      id: 13,
      order_number: "ORD-2026-1013",
      customer_name_ar: "دانة البقمي",
      customer_name_en: "Dana Al-Buqami",
      customer_email: "dana.b@example.com",
      customer_phone: "+966 56 543 9012",
      customer_city_ar: "جدة",
      customer_city_en: "Jeddah",
      customer_orders_count: 12,
      customer_total_spent: 15600,
      status: "completed",
      payment_method: "apple_pay",
      currency: "SAR",
      shipping_fee: 0,
      discount: 60,
      items: [
        { id: 119, name_ar: "إضاءة مكتبية ذكية LED", name_en: "Smart LED Desk Lamp", sku: "LGT-205", quantity: 2, unit_price: 260, total: 520 },
      ],
      notes_ar: "",
      notes_en: "",
      shipping_address_ar: "حي الحمراء، جدة",
      shipping_address_en: "Al-Hamra District, Jeddah",
      created_at: daysAgoIso(48, 17, 50),
      updated_at: daysAgoIso(46, 12, 30),
    },
    {
      id: 14,
      order_number: "ORD-2026-1014",
      customer_name_ar: "سلطان الجهني",
      customer_name_en: "Sultan Al-Juhani",
      customer_email: "sultan.j@example.com",
      customer_phone: "+966 59 612 3409",
      customer_city_ar: "الدمام",
      customer_city_en: "Dammam",
      customer_orders_count: 1,
      customer_total_spent: 840,
      status: "cancelled",
      payment_method: "card",
      currency: "SAR",
      shipping_fee: 25,
      discount: 0,
      items: [
        { id: 120, name_ar: "باور بانك 20000 مللي أمبير", name_en: "20000mAh Power Bank", sku: "PWR-115", quantity: 2, unit_price: 185, total: 370 },
      ],
      notes_ar: "خطأ في عنوان التوصيل، سيتم إعادة الطلب",
      notes_en: "Incorrect shipping address, customer will reorder",
      shipping_address_ar: "حي الشاطئ الغربي، الدمام",
      shipping_address_en: "West Beach District, Dammam",
      created_at: daysAgoIso(55, 10, 15),
      updated_at: daysAgoIso(54, 9, 5),
    },
    {
      id: 15,
      order_number: "ORD-2026-1015",
      customer_name_ar: "أمل السديري",
      customer_name_en: "Amal Al-Sudairi",
      customer_email: "amal.s@example.com",
      customer_phone: "+966 50 901 3345",
      customer_city_ar: "الرياض",
      customer_city_en: "Riyadh",
      customer_orders_count: 19,
      customer_total_spent: 26750,
      status: "completed",
      payment_method: "bank_transfer",
      currency: "SAR",
      shipping_fee: 0,
      discount: 120,
      items: [
        { id: 121, name_ar: "طابعة ليزر ملونة لاسلكية", name_en: "Wireless Color Laser Printer", sku: "PRT-604", quantity: 1, unit_price: 1680, total: 1680 },
      ],
      notes_ar: "",
      notes_en: "",
      shipping_address_ar: "حي حطين، الرياض",
      shipping_address_en: "Hittin District, Riyadh",
      created_at: daysAgoIso(62, 13, 40),
      updated_at: daysAgoIso(60, 15, 15),
    },
    {
      id: 16,
      order_number: "ORD-2026-1016",
      customer_name_ar: "فهد العجمي",
      customer_name_en: "Fahad Al-Ajmi",
      customer_email: "fahad.ajmi@example.com",
      customer_phone: "+966 55 476 1122",
      customer_city_ar: "الخبر",
      customer_city_en: "Khobar",
      customer_orders_count: 10,
      customer_total_spent: 13100,
      status: "pending",
      payment_method: "bank_transfer",
      currency: "SAR",
      shipping_fee: 25,
      discount: 0,
      items: [
        { id: 122, name_ar: "كرسي مكتب مريح شبكي", name_en: "Ergonomic Mesh Office Chair", sku: "CHR-709", quantity: 1, unit_price: 1490, total: 1490 },
      ],
      notes_ar: "يتطلب التركيب عند التسليم",
      notes_en: "Requires assembly on delivery",
      shipping_address_ar: "حي العقربية، الخبر",
      shipping_address_en: "Al-Aqrabiyah District, Khobar",
      created_at: daysAgoIso(71, 11, 55),
      updated_at: daysAgoIso(71, 11, 55),
    },
    {
      id: 17,
      order_number: "ORD-2026-1017",
      customer_name_ar: "مها الفايز",
      customer_name_en: "Maha Al-Fayez",
      customer_email: "maha.f@example.com",
      customer_phone: "+966 54 128 7755",
      customer_city_ar: "الرياض",
      customer_city_en: "Riyadh",
      customer_orders_count: 13,
      customer_total_spent: 16890,
      status: "completed",
      payment_method: "apple_pay",
      currency: "SAR",
      shipping_fee: 0,
      discount: 90,
      items: [
        { id: 123, name_ar: "سماعة رأس لإلغاء الضوضاء", name_en: "Noise-Cancelling Headset", sku: "AUD-520", quantity: 1, unit_price: 1120, total: 1120 },
        { id: 124, name_ar: "كابل Thunderbolt 4", name_en: "Thunderbolt 4 Cable", sku: "CBL-211", quantity: 2, unit_price: 140, total: 280 },
      ],
      notes_ar: "",
      notes_en: "",
      shipping_address_ar: "حي السليمانية، الرياض",
      shipping_address_en: "Al-Sulimaniyah District, Riyadh",
      created_at: daysAgoIso(79, 16, 15),
      updated_at: daysAgoIso(77, 10, 45),
    },
    {
      id: 18,
      order_number: "ORD-2026-1018",
      customer_name_ar: "بدر الخالدي",
      customer_name_en: "Badr Al-Khalidi",
      customer_email: "badr.k@example.com",
      customer_phone: "+966 58 669 2041",
      customer_city_ar: "جدة",
      customer_city_en: "Jeddah",
      customer_orders_count: 5,
      customer_total_spent: 5120,
      status: "completed",
      payment_method: "cod",
      currency: "SAR",
      shipping_fee: 25,
      discount: 0,
      items: [
        { id: 125, name_ar: "جهاز بث تلفزيوني 4K", name_en: "4K Streaming Box", sku: "STR-880", quantity: 1, unit_price: 490, total: 490 },
        { id: 126, name_ar: "يد تحكم لاسلكية", name_en: "Wireless Game Controller", sku: "GAM-441", quantity: 1, unit_price: 270, total: 270 },
      ],
      notes_ar: "التواصل عبر الواتساب",
      notes_en: "Contact via WhatsApp",
      shipping_address_ar: "حي السلامة، جدة",
      shipping_address_en: "Al-Salamah District, Jeddah",
      created_at: daysAgoIso(86, 19, 10),
      updated_at: daysAgoIso(84, 14, 25),
    },
  ];

  return raw.map((order) => {
    const subtotal = order.items.reduce((sum, item) => sum + item.total, 0);
    const itemsCount = order.items.reduce((sum, item) => sum + item.quantity, 0);
    const tax = Math.round((subtotal - order.discount) * 0.15 * 100) / 100;
    const total =
      Math.round((subtotal - order.discount + tax + order.shipping_fee) * 100) / 100;
    return {
      ...order,
      subtotal,
      tax,
      total,
      items_count: itemsCount,
    };
  });
}

function readStore(): Order[] {
  if (typeof window === "undefined") {
    return buildInitialOrders();
  }
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored) as unknown;
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed as Order[];
      }
    }
  } catch {
    // ignore storage errors and fall back to seed data
  }
  const initial = buildInitialOrders();
  writeStore(initial);
  return initial;
}

function writeStore(orders: Order[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
  } catch {
    // ignore quota errors
  }
}

function delay(ms = 220): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function computeSummary(orders: Order[]): OrdersSummary {
  return orders.reduce<OrdersSummary>(
    (acc, order) => {
      acc.total_orders += 1;
      if (order.status !== "cancelled") {
        acc.total_revenue += order.total;
      }
      if (order.status === "pending") {
        acc.pending_count += 1;
      }
      if (order.status === "completed") {
        acc.completed_count += 1;
      }
      return acc;
    },
    { total_orders: 0, total_revenue: 0, pending_count: 0, completed_count: 0 }
  );
}

export async function mockGetOrders(
  params: OrdersQueryParams = {}
): Promise<OrdersListResponse> {
  await delay();
  const allOrders = readStore();
  let filtered = [...allOrders];

  const search = params.search?.trim().toLowerCase();
  if (search) {
    filtered = filtered.filter(
      (o) =>
        o.order_number.toLowerCase().includes(search) ||
        o.customer_name_ar.toLowerCase().includes(search) ||
        o.customer_name_en.toLowerCase().includes(search) ||
        o.customer_email.toLowerCase().includes(search) ||
        o.customer_phone.toLowerCase().includes(search)
    );
  }

  if (params.status) {
    filtered = filtered.filter((o) => o.status === params.status);
  }

  if (params.payment_method) {
    filtered = filtered.filter((o) => o.payment_method === params.payment_method);
  }

  if (params.date_from) {
    const fromTime = new Date(params.date_from).getTime();
    if (!Number.isNaN(fromTime)) {
      filtered = filtered.filter((o) => new Date(o.created_at).getTime() >= fromTime);
    }
  }

  if (params.date_to) {
    const toDate = new Date(params.date_to);
    toDate.setHours(23, 59, 59, 999);
    const toTime = toDate.getTime();
    if (!Number.isNaN(toTime)) {
      filtered = filtered.filter((o) => new Date(o.created_at).getTime() <= toTime);
    }
  }

  const sortBy = params.sort_by ?? "created_at";
  const sortDir = params.sort_dir === "asc" ? 1 : -1;

  filtered.sort((a, b) => {
    if (sortBy === "total") {
      return (a.total - b.total) * sortDir;
    }
    if (sortBy === "order_number") {
      return a.order_number.localeCompare(b.order_number) * sortDir;
    }
    if (sortBy === "status") {
      return a.status.localeCompare(b.status) * sortDir;
    }
    return (
      (new Date(a.created_at).getTime() - new Date(b.created_at).getTime()) * sortDir
    );
  });

  const perPage = Math.max(1, params.per_page ?? 10);
  const total = filtered.length;
  const lastPage = Math.max(1, Math.ceil(total / perPage));
  const currentPage = Math.min(Math.max(1, params.page ?? 1), lastPage);
  const start = (currentPage - 1) * perPage;
  const paginated = filtered.slice(start, start + perPage);

  return {
    data: paginated,
    meta: {
      current_page: currentPage,
      last_page: lastPage,
      per_page: perPage,
      total,
    },
    summary: computeSummary(allOrders),
  };
}

export async function mockGetOrder(id: number | string): Promise<Order> {
  await delay(180);
  const numericId = Number(id);
  const found = readStore().find(
    (o) => o.id === numericId || o.order_number === String(id)
  );
  if (!found) {
    throw new Error("Order not found");
  }
  return found;
}

export async function mockUpdateOrderStatus(
  id: number,
  status: OrderStatus
): Promise<Order> {
  await delay(180);
  const orders = readStore();
  const idx = orders.findIndex((o) => o.id === id);
  if (idx === -1) {
    throw new Error("Order not found");
  }
  const updated: Order = {
    ...orders[idx],
    status,
    updated_at: new Date().toISOString(),
  };
  orders[idx] = updated;
  writeStore(orders);
  return updated;
}

export async function mockDeleteOrder(id: number): Promise<void> {
  await delay(180);
  const orders = readStore().filter((o) => o.id !== id);
  writeStore(orders);
}

export async function mockBulkUpdateOrderStatus(
  ids: number[],
  status: OrderStatus
): Promise<void> {
  await delay(220);
  const idSet = new Set(ids);
  const now = new Date().toISOString();
  const orders = readStore().map((o) =>
    idSet.has(o.id) ? { ...o, status, updated_at: now } : o
  );
  writeStore(orders);
}

export async function mockBulkDeleteOrders(ids: number[]): Promise<void> {
  await delay(220);
  const idSet = new Set(ids);
  const orders = readStore().filter((o) => !idSet.has(o.id));
  writeStore(orders);
}
