import { useEffect, useMemo, useState, type JSX } from "react";
import {
  CreditCard,
  FileText,
  Globe,
  LayoutTemplate,
  Power,
  RotateCcw,
  Save,
  Search,
  ShoppingCart,
  Store,
  Truck,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { ErrorState, TicketSkeleton } from "@/components/dashboard/StateFeedback";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import {
  fetchStoreSettings,
  saveStoreSettingsLocal,
} from "@/features/store-settings/api";
import {
  CheckoutSection,
  CurrencyRegionSection,
  PaymentsSection,
  ShippingSection,
} from "@/features/store-settings/components/CommerceSections";
import {
  PoliciesSection,
  SeoSection,
  StoreStatusSection,
} from "@/features/store-settings/components/PoliciesSeoStatusSections";
import {
  StorefrontSection,
  StoreProfileSection,
} from "@/features/store-settings/components/ProfileStorefrontSections";
import type {
  StoreSettingsData,
  StoreSettingsSectionId,
  ValidationErrors,
} from "@/features/store-settings/types";
import { toast } from "@/lib/toast";
import { cn } from "@/lib/utils";

function validateStoreSettings(
  data: StoreSettingsData,
  isArabic: boolean,
): ValidationErrors {
  const errors: ValidationErrors = {};
  if (!data.profile.storeName.trim()) {
    errors.storeName = isArabic
      ? "اسم المتجر مطلوب."
      : "Store name is required.";
  }
  if (
    !data.profile.contactEmail.trim() ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.profile.contactEmail.trim())
  ) {
    errors.contactEmail = isArabic
      ? "يرجى إدخال بريد إلكتروني صحيح."
      : "Please enter a valid email address.";
  }
  if (
    Number.isNaN(data.region.taxRate) ||
    data.region.taxRate < 0 ||
    data.region.taxRate > 100
  ) {
    errors.taxRate = isArabic
      ? "نسبة الضريبة يجب أن تكون بين 0 و 100."
      : "Tax rate must be between 0 and 100.";
  }
  if (
    Number.isNaN(data.checkout.minimumOrderAmount) ||
    data.checkout.minimumOrderAmount < 0
  ) {
    errors.minimumOrderAmount = isArabic
      ? "الحد الأدنى لا يمكن أن يكون سالباً."
      : "Minimum order cannot be negative.";
  }
  if (!data.checkout.orderNumberPrefix.trim()) {
    errors.orderNumberPrefix = isArabic
      ? "البادئة مطلوبة."
      : "Prefix is required.";
  }
  return errors;
}

export function SettingsPage(): JSX.Element {
  const { i18n } = useTranslation("common");
  const isArabic = (i18n.resolvedLanguage ?? i18n.language ?? "ar").startsWith(
    "ar",
  );

  const [activeSection, setActiveSection] =
    useState<StoreSettingsSectionId>("profile");
  const [savedData, setSavedData] = useState<StoreSettingsData | null>(null);
  const [draft, setDraft] = useState<StoreSettingsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState<ValidationErrors>({});

  const load = async (): Promise<void> => {
    setLoading(true);
    setLoadError(false);
    try {
      const data = await fetchStoreSettings();
      setSavedData(data);
      setDraft(data);
    } catch {
      setLoadError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const isDirty = useMemo(() => {
    if (!savedData || !draft) return false;
    return JSON.stringify(savedData) !== JSON.stringify(draft);
  }, [savedData, draft]);

  const paymentOrShippingChanged = useMemo(() => {
    if (!savedData || !draft) return false;
    return (
      JSON.stringify(savedData.payments) !== JSON.stringify(draft.payments) ||
      JSON.stringify(savedData.shipping) !== JSON.stringify(draft.shipping)
    );
  }, [savedData, draft]);

  const navItems: ReadonlyArray<{
    id: StoreSettingsSectionId;
    label: string;
    icon: typeof Store;
  }> = [
    {
      id: "profile",
      label: isArabic ? "هوية المتجر" : "Store profile",
      icon: Store,
    },
    {
      id: "storefront",
      label: isArabic ? "واجهة المتجر" : "Storefront",
      icon: LayoutTemplate,
    },
    {
      id: "region",
      label: isArabic ? "العملة والمنطقة" : "Currency & region",
      icon: Globe,
    },
    {
      id: "checkout",
      label: isArabic ? "إتمام الطلب" : "Checkout",
      icon: ShoppingCart,
    },
    {
      id: "payments",
      label: isArabic ? "وسائل الدفع" : "Payments",
      icon: CreditCard,
    },
    {
      id: "shipping",
      label: isArabic ? "الشحن" : "Shipping",
      icon: Truck,
    },
    {
      id: "policies",
      label: isArabic ? "السياسات" : "Policies",
      icon: FileText,
    },
    {
      id: "seo",
      label: isArabic ? "محركات البحث SEO" : "SEO",
      icon: Search,
    },
    {
      id: "status",
      label: isArabic ? "حالة المتجر" : "Store status",
      icon: Power,
    },
  ];

  const handleSave = async (): Promise<void> => {
    if (!draft) return;
    const validationErrors = validateStoreSettings(draft, isArabic);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      toast.error(
        isArabic
          ? "يرجى تصحيح الحقول المحددة قبل الحفظ."
          : "Please fix highlighted fields before saving.",
      );
      return;
    }

    setSaving(true);
    try {
      await saveStoreSettingsLocal(draft);
      setSavedData(draft);

      if (paymentOrShippingChanged) {
        toast.info(
          isArabic
            ? "تم حفظ المسودة محلياً فقط — إعدادات الدفع والشحن غير مرتبطة بخادم حي بعد."
            : "Saved locally as a draft only — payment and shipping settings are not synced to a live backend.",
        );
      } else {
        toast.success(
          isArabic
            ? "تم حفظ مسودة إعدادات المتجر محلياً"
            : "Store settings draft saved locally",
        );
      }
    } catch {
      toast.error(
        isArabic
          ? "تعذر حفظ الإعدادات. يرجى المحاولة مرة أخرى."
          : "Could not save settings. Please try again.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDiscard = (): void => {
    if (!savedData) return;
    setDraft(savedData);
    setErrors({});
  };

  return (
    <div className="mx-auto max-w-[1040px] min-w-0 space-y-6 pb-24">
      <PageHeader
        title={isArabic ? "إعدادات المتجر" : "Store Settings"}
        description={
          isArabic
            ? "التحكم في واجهة المتجر الإلكتروني، الطلبات، الدفع، الشحن، والسياسات."
            : "Configure your customer-facing online store, checkout, payments, shipping, and policies."
        }
        breadcrumbs={[
          { label: isArabic ? "الرئيسية" : "Home", to: "/" },
          { label: isArabic ? "إعدادات المتجر" : "Store Settings" },
        ]}
      />

      {loading ? (
        <TicketSkeleton rows={5} />
      ) : loadError || !draft ? (
        <ErrorState
          title={
            isArabic
              ? "تعذر تحميل إعدادات المتجر"
              : "Failed to load store settings"
          }
          description={
            isArabic
              ? "حدث خطأ أثناء قراءة البيانات. يرجى إعادة المحاولة."
              : "Something went wrong while loading store configuration."
          }
          retryLabel={isArabic ? "إعادة المحاولة" : "Retry"}
          onRetry={() => void load()}
        />
      ) : (
        <div className="flex flex-col gap-6 md:flex-row md:items-start">
          {/* Secondary vertical nav (scrollable tabs on mobile) */}
          <nav
            aria-label={
              isArabic ? "أقسام إعدادات المتجر" : "Store settings sections"
            }
            className="flex shrink-0 gap-1 overflow-x-auto pb-1 md:sticky md:top-20 md:w-56 md:flex-col md:overflow-visible md:pb-0"
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setActiveSection(item.id)}
                  className={cn(
                    "flex h-10 shrink-0 items-center gap-2.5 rounded-[10px] px-3 text-start text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-muted/70 hover:text-foreground",
                  )}
                >
                  <Icon className="size-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Single Content Panel */}
          <section className="min-w-0 flex-1 rounded-2xl border border-border/80 bg-card px-6 py-2 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
            {activeSection === "profile" ? (
              <StoreProfileSection
                value={draft.profile}
                errors={errors}
                isArabic={isArabic}
                onChange={(profile) => setDraft({ ...draft, profile })}
              />
            ) : null}
            {activeSection === "storefront" ? (
              <StorefrontSection
                value={draft.storefront}
                isArabic={isArabic}
                onChange={(storefront) => setDraft({ ...draft, storefront })}
              />
            ) : null}
            {activeSection === "region" ? (
              <CurrencyRegionSection
                value={draft.region}
                errors={errors}
                isArabic={isArabic}
                onChange={(region) => setDraft({ ...draft, region })}
              />
            ) : null}
            {activeSection === "checkout" ? (
              <CheckoutSection
                value={draft.checkout}
                errors={errors}
                isArabic={isArabic}
                onChange={(checkout) => setDraft({ ...draft, checkout })}
              />
            ) : null}
            {activeSection === "payments" ? (
              <PaymentsSection
                value={draft.payments}
                isArabic={isArabic}
                onChange={(payments) => setDraft({ ...draft, payments })}
              />
            ) : null}
            {activeSection === "shipping" ? (
              <ShippingSection
                value={draft.shipping}
                currency={draft.region.currency}
                isArabic={isArabic}
                onChange={(shipping) => setDraft({ ...draft, shipping })}
              />
            ) : null}
            {activeSection === "policies" ? (
              <PoliciesSection
                value={draft.policies}
                isArabic={isArabic}
                onChange={(policies) => setDraft({ ...draft, policies })}
              />
            ) : null}
            {activeSection === "seo" ? (
              <SeoSection
                value={draft.seo}
                isArabic={isArabic}
                onChange={(seo) => setDraft({ ...draft, seo })}
              />
            ) : null}
            {activeSection === "status" ? (
              <StoreStatusSection
                value={draft.status}
                isArabic={isArabic}
                onChange={(status) => setDraft({ ...draft, status })}
              />
            ) : null}
          </section>
        </div>
      )}

      {/* Sticky Save / Discard Bar — appears ONLY when dirty */}
      {isDirty ? (
        <div
          role="region"
          aria-label={isArabic ? "تغييرات غير محفوظة" : "Unsaved changes"}
          className="fixed inset-x-4 bottom-4 z-40 mx-auto flex max-w-[1040px] flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card/95 px-4 py-3 shadow-lg backdrop-blur-md"
        >
          <p className="text-xs font-medium text-foreground sm:text-sm">
            {isArabic
              ? "لديك تغييرات غير محفوظة في إعدادات المتجر"
              : "You have unsaved store settings changes"}
          </p>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              disabled={saving}
              onClick={handleDiscard}
              className="h-9 gap-1.5 rounded-[10px] text-xs font-medium"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              <span>{isArabic ? "تجاهل" : "Discard"}</span>
            </Button>
            <Button
              type="button"
              size="sm"
              disabled={saving}
              onClick={() => void handleSave()}
              className="h-9 gap-1.5 rounded-[10px] px-4 text-xs font-semibold"
            >
              <Save className="size-3.5" aria-hidden="true" />
              <span>
                {saving
                  ? isArabic
                    ? "جارٍ الحفظ..."
                    : "Saving..."
                  : isArabic
                    ? "حفظ التغييرات"
                    : "Save"}
              </span>
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
