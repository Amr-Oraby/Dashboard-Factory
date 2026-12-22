import type {
  Customer,
  CustomerPayload,
  CustomersListResponse,
  CustomersQueryParams,
  CustomersSummaryStats,
} from "./types";

const STORAGE_KEY = "df_mock_customers_v1";
const DEFAULT_PER_PAGE = 8;

export const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: "cust-1001",
    ar: { name: "طارق المنصور" },
    en: { name: "Tariq Al-Mansour" },
    email: "tariq.mansour@almanar.sa",
    phone: "+966 50 482 1930",
    tier: "enterprise",
    is_active: true,
    avatar: null,
    orders_count: 42,
    total_spent: 128450,
    created_at: "2024-09-14T09:30:00Z",
  },
  {
    id: "cust-1002",
    ar: { name: "نورة القحطاني" },
    en: { name: "Noura Al-Qahtani" },
    email: "noura.q@gulfventures.ae",
    phone: "+971 50 719 4402",
    tier: "enterprise",
    is_active: true,
    avatar: null,
    orders_count: 37,
    total_spent: 94200,
    created_at: "2024-10-02T11:15:00Z",
  },
  {
    id: "cust-1003",
    ar: { name: "كريم الشافعي" },
    en: { name: "Karim El-Shafei" },
    email: "karim@nilecommerce.eg",
    phone: "+20 100 542 8810",
    tier: "pro",
    is_active: true,
    avatar: null,
    orders_count: 24,
    total_spent: 38640,
    created_at: "2024-10-19T14:40:00Z",
  },
  {
    id: "cust-1004",
    ar: { name: "لينا حداد" },
    en: { name: "Lina Haddad" },
    email: "lina.haddad@levantstudio.jo",
    phone: "+962 79 310 6624",
    tier: "pro",
    is_active: true,
    avatar: null,
    orders_count: 19,
    total_spent: 27910,
    created_at: "2024-11-05T08:20:00Z",
  },
  {
    id: "cust-1005",
    ar: { name: "فيصل العتيبي" },
    en: { name: "Faisal Al-Otaibi" },
    email: "faisal@desertlogistics.sa",
    phone: "+966 55 901 3347",
    tier: "enterprise",
    is_active: true,
    avatar: null,
    orders_count: 51,
    total_spent: 162300,
    created_at: "2024-11-18T16:05:00Z",
  },
  {
    id: "cust-1006",
    ar: { name: "مريم الحسن" },
    en: { name: "Maryam Al-Hassan" },
    email: "maryam@qatarretail.qa",
    phone: "+974 55 218 7703",
    tier: "standard",
    is_active: false,
    avatar: null,
    orders_count: 6,
    total_spent: 4820,
    created_at: "2024-12-01T10:12:00Z",
  },
  {
    id: "cust-1007",
    ar: { name: "عمر بدران" },
    en: { name: "Omar Badran" },
    email: "omar.badran@medinahealth.sa",
    phone: "+966 54 673 9120",
    tier: "pro",
    is_active: true,
    avatar: null,
    orders_count: 16,
    total_spent: 22480,
    created_at: "2024-12-14T13:45:00Z",
  },
  {
    id: "cust-1008",
    ar: { name: "سارة الدوسري" },
    en: { name: "Sara Al-Dosari" },
    email: "sara.dosari@bahrtech.bh",
    phone: "+973 39 405 1189",
    tier: "standard",
    is_active: true,
    avatar: null,
    orders_count: 9,
    total_spent: 7950,
    created_at: "2025-01-08T09:00:00Z",
  },
  {
    id: "cust-1009",
    ar: { name: "يوسف الخالدي" },
    en: { name: "Youssef Al-Khalidi" },
    email: "youssef@kuwaitfreight.kw",
    phone: "+965 99 128 4501",
    tier: "enterprise",
    is_active: false,
    avatar: null,
    orders_count: 29,
    total_spent: 81750,
    created_at: "2025-01-22T15:30:00Z",
  },
  {
    id: "cust-1010",
    ar: { name: "دانا الزهراني" },
    en: { name: "Dana Al-Zahrani" },
    email: "dana.z@redsealabs.sa",
    phone: "+966 56 330 7845",
    tier: "pro",
    is_active: true,
    avatar: null,
    orders_count: 21,
    total_spent: 34120,
    created_at: "2025-02-04T12:10:00Z",
  },
  {
    id: "cust-1011",
    ar: { name: "أحمد السعيد" },
    en: { name: "Ahmed El-Said" },
    email: "ahmed.said@cairocloud.eg",
    phone: "+20 122 871 3309",
    tier: "standard",
    is_active: true,
    avatar: null,
    orders_count: 11,
    total_spent: 9640,
    created_at: "2025-02-19T17:25:00Z",
  },
  {
    id: "cust-1012",
    ar: { name: "رنا السويدي" },
    en: { name: "Rana Al-Suwaidi" },
    email: "rana@abudhabidesign.ae",
    phone: "+971 52 941 6022",
    tier: "pro",
    is_active: false,
    avatar: null,
    orders_count: 14,
    total_spent: 19300,
    created_at: "2025-03-03T10:50:00Z",
  },
  {
    id: "cust-1013",
    ar: { name: "خالد النعيمي" },
    en: { name: "Khalid Al-Nuaimi" },
    email: "khalid@omanports.om",
    phone: "+968 92 614 2870",
    tier: "standard",
    is_active: true,
    avatar: null,
    orders_count: 7,
    total_spent: 5490,
    created_at: "2025-03-17T08:40:00Z",
  },
  {
    id: "cust-1014",
    ar: { name: "هدى المالكي" },
    en: { name: "Huda Al-Malki" },
    email: "huda.malki@jeddahmart.sa",
    phone: "+966 53 778 2194",
    tier: "enterprise",
    is_active: true,
    avatar: null,
    orders_count: 33,
    total_spent: 109860,
    created_at: "2025-04-01T14:00:00Z",
  },
];

function cloneInitialCustomers(): Customer[] {
  return INITIAL_CUSTOMERS.map((customer) => ({
    ...customer,
    ar: { ...customer.ar },
    en: { ...customer.en },
  }));
}

function readStore(): Customer[] {
  if (typeof window === "undefined") {
    return cloneInitialCustomers();
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seeded = cloneInitialCustomers();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
      return seeded;
    }
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed as Customer[];
    }
  } catch {
    // Fallback to initial seed data if localStorage is unavailable or malformed.
  }

  return cloneInitialCustomers();
}

function writeStore(customers: Customer[]): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(customers));
  } catch {
    // Ignore quota errors in demo mode.
  }
}

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error("Could not read avatar file."));
      }
    };
    reader.onerror = () => reject(new Error("Could not read avatar file."));
    reader.readAsDataURL(file);
  });
}

function computeStats(customers: Customer[]): CustomersSummaryStats {
  return customers.reduce<CustomersSummaryStats>(
    (acc, customer) => ({
      total: acc.total + 1,
      active: acc.active + (customer.is_active ? 1 : 0),
      enterprise: acc.enterprise + (customer.tier === "enterprise" ? 1 : 0),
      total_revenue: acc.total_revenue + customer.total_spent,
    }),
    { total: 0, active: 0, enterprise: 0, total_revenue: 0 },
  );
}

function simulateLatency(ms = 180): Promise<void> {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

export async function mockGetCustomers(
  params: CustomersQueryParams = {},
): Promise<CustomersListResponse> {
  await simulateLatency(160);
  const all = readStore();
  const stats = computeStats(all);

  const search = params.search?.trim().toLowerCase() ?? "";
  const tier = params.tier ?? "";
  const isActiveFilter = params.is_active ?? "";

  const filtered = all.filter((customer) => {
    if (search) {
      const haystack = [
        customer.ar.name,
        customer.en.name,
        customer.email,
        customer.phone,
        customer.id,
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(search)) {
        return false;
      }
    }

    if (tier && customer.tier !== tier) {
      return false;
    }

    if (isActiveFilter === "true" && !customer.is_active) {
      return false;
    }

    if (isActiveFilter === "false" && customer.is_active) {
      return false;
    }

    return true;
  });

  const perPage =
    params.per_page && params.per_page > 0 ? params.per_page : DEFAULT_PER_PAGE;
  const total = filtered.length;
  const lastPage = Math.max(1, Math.ceil(total / perPage));
  const currentPage = Math.min(Math.max(1, params.page ?? 1), lastPage);
  const start = (currentPage - 1) * perPage;

  return {
    data: filtered.slice(start, start + perPage),
    meta: {
      current_page: currentPage,
      last_page: lastPage,
      per_page: perPage,
      total,
    },
    stats,
  };
}

export async function mockGetCustomer(id: string): Promise<Customer> {
  await simulateLatency(120);
  const all = readStore();
  const found = all.find((customer) => customer.id === id);
  if (!found) {
    throw new Error("Customer not found.");
  }
  return found;
}

export async function mockCreateCustomer(
  payload: CustomerPayload,
): Promise<Customer> {
  await simulateLatency(220);
  const all = readStore();
  const avatarUrl =
    payload.avatar instanceof File
      ? await fileToDataUrl(payload.avatar)
      : null;

  const newCustomer: Customer = {
    id: `cust-${Date.now().toString().slice(-5)}`,
    ar: { name: payload.ar.name.trim() },
    en: { name: payload.en.name.trim() },
    email: payload.email.trim(),
    phone: payload.phone.trim(),
    tier: payload.tier,
    is_active: payload.is_active,
    avatar: avatarUrl,
    orders_count: 0,
    total_spent: 0,
    created_at: new Date().toISOString(),
  };

  writeStore([newCustomer, ...all]);
  return newCustomer;
}

export async function mockUpdateCustomer(
  id: string,
  payload: CustomerPayload,
): Promise<Customer> {
  await simulateLatency(220);
  const all = readStore();
  const index = all.findIndex((customer) => customer.id === id);
  if (index === -1) {
    throw new Error("Customer not found.");
  }

  const existing = all[index];
  let nextAvatar = existing.avatar;
  if (payload.avatar instanceof File) {
    nextAvatar = await fileToDataUrl(payload.avatar);
  } else if (payload.avatar === null) {
    nextAvatar = null;
  }

  const updated: Customer = {
    ...existing,
    ar: { name: payload.ar.name.trim() },
    en: { name: payload.en.name.trim() },
    email: payload.email.trim(),
    phone: payload.phone.trim(),
    tier: payload.tier,
    is_active: payload.is_active,
    avatar: nextAvatar,
  };

  const next = [...all];
  next[index] = updated;
  writeStore(next);
  return updated;
}

export async function mockDeleteCustomer(id: string): Promise<void> {
  await simulateLatency(180);
  const all = readStore();
  const next = all.filter((customer) => customer.id !== id);
  if (next.length === all.length) {
    throw new Error("Customer not found.");
  }
  writeStore(next);
}

export async function mockToggleCustomerStatus(
  id: string,
  isActive: boolean,
): Promise<Customer> {
  await simulateLatency(140);
  const all = readStore();
  const index = all.findIndex((customer) => customer.id === id);
  if (index === -1) {
    throw new Error("Customer not found.");
  }

  const updated: Customer = {
    ...all[index],
    is_active: isActive,
  };

  const next = [...all];
  next[index] = updated;
  writeStore(next);
  return updated;
}
