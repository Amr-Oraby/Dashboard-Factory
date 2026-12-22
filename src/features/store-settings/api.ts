import { DEFAULT_STORE_SETTINGS } from "./mockData";
import type { StoreSettingsData } from "./types";

const STORAGE_KEY = "dashboard_factory_store_settings_v1";

/**
 * Typed service layer for Store Settings.
 * Currently backed by localStorage mock data because no store-settings backend
 * endpoints exist yet. Swap the implementation here when real API endpoints are ready.
 */
export async function fetchStoreSettings(): Promise<StoreSettingsData> {
  await new Promise((resolve) => setTimeout(resolve, 180));
  if (typeof window === "undefined") {
    return DEFAULT_STORE_SETTINGS;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STORE_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<StoreSettingsData>;
    return {
      profile: { ...DEFAULT_STORE_SETTINGS.profile, ...parsed.profile },
      storefront: {
        ...DEFAULT_STORE_SETTINGS.storefront,
        ...parsed.storefront,
      },
      region: { ...DEFAULT_STORE_SETTINGS.region, ...parsed.region },
      checkout: { ...DEFAULT_STORE_SETTINGS.checkout, ...parsed.checkout },
      payments: parsed.payments ?? DEFAULT_STORE_SETTINGS.payments,
      shipping: parsed.shipping ?? DEFAULT_STORE_SETTINGS.shipping,
      policies: { ...DEFAULT_STORE_SETTINGS.policies, ...parsed.policies },
      seo: { ...DEFAULT_STORE_SETTINGS.seo, ...parsed.seo },
      status: { ...DEFAULT_STORE_SETTINGS.status, ...parsed.status },
    };
  } catch {
    return DEFAULT_STORE_SETTINGS;
  }
}

export async function saveStoreSettingsLocal(
  data: StoreSettingsData,
): Promise<{ persistedLocally: true; realBackendSynced: false }> {
  await new Promise((resolve) => setTimeout(resolve, 220));
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    throw new Error("STORAGE_WRITE_FAILED");
  }
  return { persistedLocally: true, realBackendSynced: false };
}
