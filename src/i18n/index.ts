import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import arAppearance from "@/messages/ar/appearance.json";
import arAuth from "@/messages/ar/auth.json";
import arCommon from "@/messages/ar/common.json";
import arCustomers from "@/messages/ar/customers.json";
import arNotifications from "@/messages/ar/notifications.json";
import arOrders from "@/messages/ar/orders.json";
import enAppearance from "@/messages/en/appearance.json";
import enAuth from "@/messages/en/auth.json";
import enCommon from "@/messages/en/common.json";
import enCustomers from "@/messages/en/customers.json";
import enNotifications from "@/messages/en/notifications.json";
import enOrders from "@/messages/en/orders.json";

export const SUPPORTED_LANGUAGES = ["ar", "en"] as const;
export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];

export const DEFAULT_LANGUAGE: SupportedLanguage = "ar";
const LANGUAGE_STORAGE_KEY = "dashboard_lang";

export const resources = {
  ar: {
    common: arCommon,
    auth: arAuth,
    appearance: arAppearance,
    orders: arOrders,
    customers: arCustomers,
    notifications: arNotifications,
  },
  en: {
    common: enCommon,
    auth: enAuth,
    appearance: enAppearance,
    orders: enOrders,
    customers: enCustomers,
    notifications: enNotifications,
  },
} as const;

export function isSupportedLanguage(lang: string | null | undefined): lang is SupportedLanguage {
  return lang === "ar" || lang === "en";
}

function getInitialLanguage(): SupportedLanguage {
  if (typeof window === "undefined") {
    return DEFAULT_LANGUAGE;
  }
  const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
  return isSupportedLanguage(saved) ? saved : DEFAULT_LANGUAGE;
}

export function syncDocumentDirection(lang: string): void {
  if (typeof document === "undefined") {
    return;
  }
  const resolved: SupportedLanguage = isSupportedLanguage(lang) ? lang : DEFAULT_LANGUAGE;
  document.documentElement.lang = resolved;
  document.documentElement.dir = resolved === "ar" ? "rtl" : "ltr";
  if (typeof window !== "undefined") {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, resolved);
  }
}

const initialLanguage = getInitialLanguage();

void i18n.use(initReactI18next).init({
  resources,
  lng: initialLanguage,
  fallbackLng: DEFAULT_LANGUAGE,
  defaultNS: "common",
  ns: ["common", "auth", "appearance", "orders", "customers", "notifications"],
  interpolation: {
    escapeValue: false,
  },
});

syncDocumentDirection(initialLanguage);

i18n.on("languageChanged", (lng) => {
  syncDocumentDirection(lng);
});

export default i18n;
