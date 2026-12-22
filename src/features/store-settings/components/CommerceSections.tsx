import type { JSX } from "react";
import { AlertTriangle, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import type {
  CheckoutSettings,
  CurrencyRegionSettings,
  PaymentMethodSetting,
  ShippingZoneSetting,
  ValidationErrors,
} from "../types";
import { SectionIntro, StoreSettingRow } from "./StoreSettingRow";

export function CurrencyRegionSection({
  value,
  errors,
  isArabic,
  onChange,
}: {
  value: CurrencyRegionSettings;
  errors: ValidationErrors;
  isArabic: boolean;
  onChange: (next: CurrencyRegionSettings) => void;
}): JSX.Element {
  const toggleLang = (lang: "ar" | "en"): void => {
    const exists = value.supportedLanguages.includes(lang);
    const next = exists
      ? value.supportedLanguages.filter((l) => l !== lang)
      : [...value.supportedLanguages, lang];
    if (next.length === 0) return;
    onChange({ ...value, supportedLanguages: next });
  };

  return (
    <div className="divide-y divide-border/60">
      <SectionIntro
        title={isArabic ? "العملة والمنطقة" : "Currency & Region"}
        description={
          isArabic
            ? "العملة، ضريبة القيمة المضافة، اللغات المتاحة للعملاء، والمنطقة الزمنية."
            : "Storefront currency, VAT calculation, supported languages, and timezone."
        }
      />

      <StoreSettingRow
        htmlFor="region-currency"
        title={isArabic ? "العملة" : "Currency"}
        control={
          <Select
            value={value.currency}
            onValueChange={(val) =>
              onChange({
                ...value,
                currency: val as CurrencyRegionSettings["currency"],
              })
            }
          >
            <SelectTrigger id="region-currency" className="h-9 w-full rounded-[10px] sm:w-52">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="rounded-[10px]">
              <SelectItem value="SAR">{isArabic ? "ريال سعودي (ر.س)" : "SAR — Saudi Riyal"}</SelectItem>
              <SelectItem value="AED">{isArabic ? "درهم إماراتي (د.إ)" : "AED — UAE Dirham"}</SelectItem>
              <SelectItem value="EGP">{isArabic ? "جنيه مصري (ج.م)" : "EGP — Egyptian Pound"}</SelectItem>
              <SelectItem value="USD">{isArabic ? "دولار أمريكي ($)" : "USD — US Dollar"}</SelectItem>
            </SelectContent>
          </Select>
        }
      />

      <StoreSettingRow
        htmlFor="region-tax"
        title={isArabic ? "نسبة الضريبة (%)" : "Tax rate (%)"}
        error={errors.taxRate}
        control={
          <Input
            id="region-tax"
            type="number"
            min={0}
            max={100}
            dir="ltr"
            value={value.taxRate}
            onChange={(e) =>
              onChange({ ...value, taxRate: Number(e.target.value) })
            }
            className="h-9 w-full rounded-[10px] tabular-nums sm:w-32"
          />
        }
      />

      <StoreSettingRow
        title={isArabic ? "الأسعار شاملة للضريبة" : "Prices include tax"}
        description={
          isArabic
            ? "إذا كان مفعّلاً، تُعرض الأسعار شاملة الضريبة مباشرة."
            : "Display tax-inclusive prices across product cards."
        }
        control={
          <Switch
            checked={value.pricesIncludeTax}
            onCheckedChange={(checked) =>
              onChange({ ...value, pricesIncludeTax: checked })
            }
          />
        }
      />

      <StoreSettingRow
        title={isArabic ? "اللغات المدعومة" : "Supported languages"}
        control={
          <div className="flex items-center gap-2">
            {(["ar", "en"] as const).map((lang) => {
              const active = value.supportedLanguages.includes(lang);
              return (
                <button
                  key={lang}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleLang(lang)}
                  className={`h-9 rounded-[10px] border px-3.5 text-xs font-semibold transition-colors ${
                    active
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border text-muted-foreground hover:bg-muted/60"
                  }`}
                >
                  {lang === "ar" ? "العربية" : "English"}
                </button>
              );
            })}
          </div>
        }
      />

      <StoreSettingRow
        htmlFor="region-tz"
        title={isArabic ? "المنطقة الزمنية" : "Timezone"}
        control={
          <Select
            value={value.timezone}
            onValueChange={(timezone) => onChange({ ...value, timezone })}
          >
            <SelectTrigger id="region-tz" className="h-9 w-full rounded-[10px] sm:w-56">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="rounded-[10px]">
              <SelectItem value="Asia/Riyadh">Asia/Riyadh (GMT+3)</SelectItem>
              <SelectItem value="Asia/Dubai">Asia/Dubai (GMT+4)</SelectItem>
              <SelectItem value="Africa/Cairo">Africa/Cairo (GMT+2)</SelectItem>
              <SelectItem value="UTC">UTC (GMT+0)</SelectItem>
            </SelectContent>
          </Select>
        }
      />
    </div>
  );
}

export function CheckoutSection({
  value,
  errors,
  isArabic,
  onChange,
}: {
  value: CheckoutSettings;
  errors: ValidationErrors;
  isArabic: boolean;
  onChange: (next: CheckoutSettings) => void;
}): JSX.Element {
  return (
    <div className="divide-y divide-border/60">
      <SectionIntro
        title={isArabic ? "إتمام الطلب" : "Checkout"}
        description={
          isArabic
            ? "قواعد سلة التسوق، الحقول المطلوبة من العميل، وبادئة أرقام الطلبات."
            : "Cart rules, required customer fields, and order numbering prefix."
        }
      />

      <StoreSettingRow
        title={isArabic ? "السماح بالشراء كضيف" : "Guest checkout"}
        description={
          isArabic
            ? "يتيح إتمام الطلب دون إنشاء حساب."
            : "Allow shoppers to complete orders without signing up."
        }
        control={
          <Switch
            checked={value.guestCheckout}
            onCheckedChange={(guestCheckout) =>
              onChange({ ...value, guestCheckout })
            }
          />
        }
      />

      <StoreSettingRow
        htmlFor="min-order"
        title={isArabic ? "الحد الأدنى للطلب" : "Minimum order amount"}
        error={errors.minimumOrderAmount}
        control={
          <Input
            id="min-order"
            type="number"
            min={0}
            dir="ltr"
            value={value.minimumOrderAmount}
            onChange={(e) =>
              onChange({ ...value, minimumOrderAmount: Number(e.target.value) })
            }
            className="h-9 w-full rounded-[10px] tabular-nums sm:w-36"
          />
        }
      />

      <StoreSettingRow
        htmlFor="order-prefix"
        title={isArabic ? "بادئة رقم الطلب" : "Order number prefix"}
        description={`${isArabic ? "مثال:" : "Preview:"} #${value.orderNumberPrefix || "ORD"}-4821`}
        error={errors.orderNumberPrefix}
        control={
          <Input
            id="order-prefix"
            dir="ltr"
            maxLength={8}
            value={value.orderNumberPrefix}
            onChange={(e) =>
              onChange({
                ...value,
                orderNumberPrefix: e.target.value.toUpperCase(),
              })
            }
            className="h-9 w-full rounded-[10px] font-mono-id sm:w-32"
          />
        }
      />

      <StoreSettingRow
        title={isArabic ? "إلزامية رقم الهاتف" : "Require phone number"}
        control={
          <Switch
            checked={value.requirePhone}
            onCheckedChange={(requirePhone) =>
              onChange({ ...value, requirePhone })
            }
          />
        }
      />
      <StoreSettingRow
        title={isArabic ? "إلزامية البريد الإلكتروني" : "Require email"}
        control={
          <Switch
            checked={value.requireEmail}
            onCheckedChange={(requireEmail) =>
              onChange({ ...value, requireEmail })
            }
          />
        }
      />
      <StoreSettingRow
        title={isArabic ? "إلزامية العنوان الإضافي" : "Require address line 2"}
        control={
          <Switch
            checked={value.requireAddressLine2}
            onCheckedChange={(requireAddressLine2) =>
              onChange({ ...value, requireAddressLine2 })
            }
          />
        }
      />
    </div>
  );
}

export function PaymentsSection({
  value,
  isArabic,
  onChange,
}: {
  value: PaymentMethodSetting[];
  isArabic: boolean;
  onChange: (next: PaymentMethodSetting[]) => void;
}): JSX.Element {
  return (
    <div className="divide-y divide-border/60">
      <SectionIntro
        title={isArabic ? "وسائل الدفع" : "Payments"}
        description={
          isArabic
            ? "تفعيل أو تعطيل بوابات الدفع في المتجر ومراجعة حالة الربط."
            : "Enable or disable payment methods and view gateway connection status."
        }
      />

      <div className="py-4">
        <div className="flex items-start gap-2.5 rounded-xl border border-warning/35 bg-warning/10 p-3.5 text-start text-xs text-amber-900 dark:text-amber-200">
          <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <p>
            {isArabic
              ? "وضع تجريبي: لا يوجد خادم مربوط ببوابات الدفع حالياً. يتم حفظ التبديلات محلياً للعرض فقط ولن تفعّل بوابات دفع حقيقية."
              : "Demo mode: No live payment backend is connected yet. Changes are stored locally as a draft and do not activate real gateways."}
          </p>
        </div>
      </div>

      {value.map((method) => (
        <StoreSettingRow
          key={method.id}
          title={isArabic ? method.labelAr : method.labelEn}
          description={isArabic ? method.descriptionAr : method.descriptionEn}
          control={
            <div className="flex items-center gap-3">
              <span className="rounded-full border border-border bg-muted/60 px-2.5 py-0.5 text-[10px] font-semibold text-muted-foreground">
                {method.status === "requires_keys"
                  ? isArabic
                    ? "يتطلب مفاتيح API"
                    : "API keys required"
                  : isArabic
                    ? "دفع يدوي"
                    : "Offline"}
              </span>
              <Switch
                checked={method.enabled}
                onCheckedChange={(enabled) =>
                  onChange(
                    value.map((m) => (m.id === method.id ? { ...m, enabled } : m)),
                  )
                }
                aria-label={isArabic ? method.labelAr : method.labelEn}
              />
            </div>
          }
        />
      ))}
    </div>
  );
}

export function ShippingSection({
  value,
  currency,
  isArabic,
  onChange,
}: {
  value: ShippingZoneSetting[];
  currency: string;
  isArabic: boolean;
  onChange: (next: ShippingZoneSetting[]) => void;
}): JSX.Element {
  const addZone = (): void => {
    onChange([
      ...value,
      {
        id: `zone-${Date.now()}`,
        name: isArabic ? "منطقة شحن جديدة" : "New Shipping Zone",
        regions: isArabic ? "أضف المدن هنا" : "Add regions here",
        rate: 30,
        freeThreshold: 400,
        estimateDays: "2–4",
        enabled: true,
      },
    ]);
  };

  return (
    <div className="divide-y divide-border/60">
      <SectionIntro
        title={isArabic ? "الشحن والتوصيل" : "Shipping"}
        description={
          isArabic
            ? "إدارة مناطق الشحن، الأسعار، حد الشحن المجاني، ومدة التوصيل المتوقعة."
            : "Manage delivery zones, rates, free shipping thresholds, and ETA windows."
        }
      />

      <div className="py-4">
        <div className="flex items-start gap-2.5 rounded-xl border border-warning/35 bg-warning/10 p-3.5 text-start text-xs text-amber-900 dark:text-amber-200">
          <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <p>
            {isArabic
              ? "وضع تجريبي: إعدادات الشحن غير مرتبطة بخادم حي بعد — التغييرات تُحفظ كمسودة محلية فقط."
              : "Demo mode: Shipping settings are not synced to a live carrier backend — edits are saved as a local draft only."}
          </p>
        </div>
      </div>

      <div className="space-y-3 py-5">
        <div className="flex justify-end">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={addZone}
            className="h-8 gap-1 rounded-[10px] text-xs"
          >
            <Plus className="size-3.5" aria-hidden="true" />
            <span>{isArabic ? "إضافة منطقة" : "Add zone"}</span>
          </Button>
        </div>

        <div className="space-y-3">
          {value.map((zone) => (
            <div
              key={zone.id}
              className="space-y-3 rounded-xl border border-border/70 bg-muted/20 p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <Input
                  value={zone.name}
                  onChange={(e) =>
                    onChange(
                      value.map((z) =>
                        z.id === zone.id ? { ...z, name: e.target.value } : z,
                      ),
                    )
                  }
                  className="h-8 max-w-xs rounded-[10px] font-semibold"
                />
                <div className="flex items-center gap-2">
                  <Switch
                    checked={zone.enabled}
                    onCheckedChange={(enabled) =>
                      onChange(
                        value.map((z) =>
                          z.id === zone.id ? { ...z, enabled } : z,
                        ),
                      )
                    }
                    aria-label={zone.name}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => onChange(value.filter((z) => z.id !== zone.id))}
                    aria-label={isArabic ? "حذف المنطقة" : "Remove zone"}
                    className="size-8 rounded-lg text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="size-3.5" aria-hidden="true" />
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-4">
                <Input
                  value={zone.regions}
                  onChange={(e) =>
                    onChange(
                      value.map((z) =>
                        z.id === zone.id
                          ? { ...z, regions: e.target.value }
                          : z,
                      ),
                    )
                  }
                  placeholder={isArabic ? "المناطق" : "Regions"}
                  className="h-8 rounded-[10px] text-xs sm:col-span-2"
                />
                <Input
                  type="number"
                  min={0}
                  dir="ltr"
                  value={zone.rate}
                  onChange={(e) =>
                    onChange(
                      value.map((z) =>
                        z.id === zone.id
                          ? { ...z, rate: Number(e.target.value) }
                          : z,
                      ),
                    )
                  }
                  placeholder={`${isArabic ? "السعر" : "Rate"} (${currency})`}
                  className="h-8 rounded-[10px] text-xs tabular-nums"
                />
                <Input
                  type="number"
                  min={0}
                  dir="ltr"
                  value={zone.freeThreshold}
                  onChange={(e) =>
                    onChange(
                      value.map((z) =>
                        z.id === zone.id
                          ? { ...z, freeThreshold: Number(e.target.value) }
                          : z,
                      ),
                    )
                  }
                  placeholder={isArabic ? "شحن مجاني فوق" : "Free over"}
                  className="h-8 rounded-[10px] text-xs tabular-nums"
                />
              </div>
              <p className="text-start text-[11px] text-muted-foreground">
                {isArabic
                  ? `المدة المتوقعة: ${zone.estimateDays} أيام عمل`
                  : `Estimated delivery: ${zone.estimateDays} business days`}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
