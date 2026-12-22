import type { JSX } from "react";
import {
  ArrowDown,
  ArrowUp,
  Eye,
  EyeOff,
  Megaphone,
  Plus,
  Store,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import type {
  HeroBannerItem,
  StorefrontSettings,
  StoreProfileSettings,
  ValidationErrors,
} from "../types";
import { SectionIntro, StoreSettingRow } from "./StoreSettingRow";

export function StoreProfileSection({
  value,
  errors,
  isArabic,
  onChange,
}: {
  value: StoreProfileSettings;
  errors: ValidationErrors;
  isArabic: boolean;
  onChange: (next: StoreProfileSettings) => void;
}): JSX.Element {
  const update = <K extends keyof StoreProfileSettings>(
    key: K,
    val: StoreProfileSettings[K],
  ): void => {
    onChange({ ...value, [key]: val });
  };

  return (
    <div className="divide-y divide-border/60">
      <SectionIntro
        title={isArabic ? "هوية المتجر" : "Store Profile"}
        description={
          isArabic
            ? "الاسم والشعار ومعلومات التواصل الظاهرة للعملاء في واجهة المتجر."
            : "Public branding, contact channels, and social links shown on the storefront."
        }
      />

      {/* Live Branding Preview */}
      <div className="py-5">
        <p className="mb-2.5 text-start text-xs font-medium text-muted-foreground">
          {isArabic ? "معاينة مباشرة للهوية" : "Live branding preview"}
        </p>
        <div className="flex items-center gap-3.5 rounded-xl border border-border/80 bg-muted/25 p-4">
          <div className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-card text-primary">
            {value.logoUrl ? (
              <img
                src={value.logoUrl}
                alt={value.storeName}
                className="size-full object-cover"
              />
            ) : (
              <Store className="size-5" aria-hidden="true" />
            )}
          </div>
          <div className="min-w-0 text-start">
            <p className="truncate text-sm font-bold text-foreground">
              {value.storeName || (isArabic ? "اسم المتجر" : "Store name")}
            </p>
            <p className="truncate text-xs text-muted-foreground">
              {value.description ||
                (isArabic ? "وصف مختصر للمتجر" : "Short store tagline")}
            </p>
          </div>
        </div>
      </div>

      <StoreSettingRow
        htmlFor="store-name"
        title={isArabic ? "اسم المتجر" : "Store name"}
        description={
          isArabic ? "يظهر في الشريط العلوي والفواتير." : "Shown in header & receipts."
        }
        error={errors.storeName}
        control={
          <Input
            id="store-name"
            value={value.storeName}
            onChange={(e) => update("storeName", e.target.value)}
            className="h-9 w-full rounded-[10px] sm:w-72"
          />
        }
      />

      <StoreSettingRow
        htmlFor="store-desc"
        title={isArabic ? "وصف المتجر" : "Description"}
        description={
          isArabic
            ? "نبذة مختصرة عن نشاطك التجاري."
            : "Brief description for customers."
        }
        control={
          <Textarea
            id="store-desc"
            rows={2}
            value={value.description}
            onChange={(e) => update("description", e.target.value)}
            className="w-full resize-none rounded-[10px] sm:w-72"
          />
        }
      />

      <StoreSettingRow
        htmlFor="store-logo"
        title={isArabic ? "رابط الشعار (Logo)" : "Logo URL"}
        description={
          isArabic ? "صيغة PNG أو SVG بخلفية شفافة." : "PNG or SVG with transparent bg."
        }
        control={
          <Input
            id="store-logo"
            dir="ltr"
            placeholder="https://.../logo.svg"
            value={value.logoUrl}
            onChange={(e) => update("logoUrl", e.target.value)}
            className="h-9 w-full rounded-[10px] sm:w-72"
          />
        }
      />

      <StoreSettingRow
        htmlFor="store-favicon"
        title={isArabic ? "رابط الأيقونة (Favicon)" : "Favicon URL"}
        description={
          isArabic ? "أيقونة المتصفح (32×32)." : "Browser tab icon (32×32)."
        }
        control={
          <Input
            id="store-favicon"
            dir="ltr"
            placeholder="https://.../favicon.ico"
            value={value.faviconUrl}
            onChange={(e) => update("faviconUrl", e.target.value)}
            className="h-9 w-full rounded-[10px] sm:w-72"
          />
        }
      />

      <StoreSettingRow
        htmlFor="store-email"
        title={isArabic ? "البريد الإلكتروني" : "Contact email"}
        error={errors.contactEmail}
        control={
          <Input
            id="store-email"
            type="email"
            dir="ltr"
            value={value.contactEmail}
            onChange={(e) => update("contactEmail", e.target.value)}
            className="h-9 w-full rounded-[10px] sm:w-64"
          />
        }
      />

      <StoreSettingRow
        htmlFor="store-phone"
        title={isArabic ? "رقم الهاتف" : "Phone"}
        control={
          <Input
            id="store-phone"
            dir="ltr"
            value={value.phone}
            onChange={(e) => update("phone", e.target.value)}
            className="h-9 w-full rounded-[10px] sm:w-56"
          />
        }
      />

      <StoreSettingRow
        htmlFor="store-whatsapp"
        title={isArabic ? "واتساب" : "WhatsApp"}
        control={
          <Input
            id="store-whatsapp"
            dir="ltr"
            value={value.whatsapp}
            onChange={(e) => update("whatsapp", e.target.value)}
            className="h-9 w-full rounded-[10px] sm:w-56"
          />
        }
      />

      <StoreSettingRow
        htmlFor="store-address"
        title={isArabic ? "العنوان" : "Address"}
        control={
          <Input
            id="store-address"
            value={value.address}
            onChange={(e) => update("address", e.target.value)}
            className="h-9 w-full rounded-[10px] sm:w-72"
          />
        }
      />

      <div className="py-5 text-start">
        <p className="mb-3 text-sm font-medium text-foreground">
          {isArabic ? "روابط التواصل الاجتماعي" : "Social links"}
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Input
            dir="ltr"
            aria-label="Instagram"
            placeholder="Instagram URL"
            value={value.instagram}
            onChange={(e) => update("instagram", e.target.value)}
            className="h-9 rounded-[10px]"
          />
          <Input
            dir="ltr"
            aria-label="X / Twitter"
            placeholder="X / Twitter URL"
            value={value.twitter}
            onChange={(e) => update("twitter", e.target.value)}
            className="h-9 rounded-[10px]"
          />
          <Input
            dir="ltr"
            aria-label="TikTok"
            placeholder="TikTok URL"
            value={value.tiktok}
            onChange={(e) => update("tiktok", e.target.value)}
            className="h-9 rounded-[10px]"
          />
        </div>
      </div>
    </div>
  );
}

export function StorefrontSection({
  value,
  isArabic,
  onChange,
}: {
  value: StorefrontSettings;
  isArabic: boolean;
  onChange: (next: StorefrontSettings) => void;
}): JSX.Element {
  const moveSection = (index: number, direction: -1 | 1): void => {
    const target = index + direction;
    if (target < 0 || target >= value.sections.length) return;
    const next = [...value.sections];
    [next[index], next[target]] = [next[target], next[index]];
    onChange({ ...value, sections: next });
  };

  const toggleSection = (id: string): void => {
    onChange({
      ...value,
      sections: value.sections.map((s) =>
        s.id === id ? { ...s, enabled: !s.enabled } : s,
      ),
    });
  };

  const addBanner = (): void => {
    const nextBanner: HeroBannerItem = {
      id: `bnr-${Date.now()}`,
      title: isArabic ? "عنوان البانر الجديد" : "New Hero Banner",
      subtitle: isArabic ? "وصف مختصر للحملة" : "Short campaign subtitle",
      imageUrl: "",
      ctaLabel: isArabic ? "تسوّق الآن" : "Shop now",
      ctaUrl: "/offers",
      enabled: true,
    };
    onChange({ ...value, banners: [...value.banners, nextBanner] });
  };

  const removeBanner = (id: string): void => {
    onChange({
      ...value,
      banners: value.banners.filter((b) => b.id !== id),
    });
  };

  return (
    <div className="divide-y divide-border/60">
      <SectionIntro
        title={isArabic ? "واجهة المتجر" : "Storefront"}
        description={
          isArabic
            ? "تحكم في شريط الإعلانات، البانرات الرئيسية، وترتيب أقسام الصفحة الرئيسية."
            : "Configure announcement bar, hero banners, homepage sections, and featured picks."
        }
      />

      {/* Announcement Bar + Live Preview */}
      <div className="space-y-4 py-5">
        <div className="flex items-center justify-between gap-4">
          <div className="text-start">
            <p className="text-sm font-medium text-foreground">
              {isArabic ? "شريط الإعلانات العلوي" : "Announcement bar"}
            </p>
            <p className="text-xs text-muted-foreground">
              {isArabic
                ? "شريط رفيع أعلى المتجر للعروض أو الشحن المجاني."
                : "Top promotional strip for offers or free shipping."}
            </p>
          </div>
          <Switch
            checked={value.announcementEnabled}
            onCheckedChange={(checked) =>
              onChange({ ...value, announcementEnabled: checked })
            }
            aria-label={isArabic ? "تفعيل شريط الإعلانات" : "Toggle announcement bar"}
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Input
            value={value.announcementText}
            onChange={(e) =>
              onChange({ ...value, announcementText: e.target.value })
            }
            placeholder={isArabic ? "نص الإعلان..." : "Announcement text..."}
            className="h-9 rounded-[10px]"
          />
          <Input
            dir="ltr"
            value={value.announcementUrl}
            onChange={(e) =>
              onChange({ ...value, announcementUrl: e.target.value })
            }
            placeholder="/offers"
            className="h-9 rounded-[10px]"
          />
        </div>

        {value.announcementEnabled ? (
          <div className="flex items-center justify-center gap-2 rounded-[10px] bg-primary px-4 py-2 text-xs font-medium text-primary-foreground">
            <Megaphone className="size-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{value.announcementText}</span>
          </div>
        ) : null}
      </div>

      {/* Hero Banners */}
      <div className="space-y-3 py-5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-foreground">
            {isArabic ? "البانرات الرئيسية" : "Hero banners"}
          </p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={addBanner}
            className="h-8 gap-1 rounded-[10px] text-xs"
          >
            <Plus className="size-3.5" aria-hidden="true" />
            <span>{isArabic ? "إضافة بانر" : "Add banner"}</span>
          </Button>
        </div>

        {value.banners.length === 0 ? (
          <p className="rounded-xl border border-dashed border-border py-6 text-center text-xs text-muted-foreground">
            {isArabic ? "لا توجد بانرات بعد." : "No banners added yet."}
          </p>
        ) : (
          <div className="space-y-2.5">
            {value.banners.map((banner) => (
              <div
                key={banner.id}
                className="flex flex-col gap-3 rounded-xl border border-border/70 bg-muted/20 p-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="grid flex-1 grid-cols-1 gap-2 sm:grid-cols-2">
                  <Input
                    value={banner.title}
                    onChange={(e) =>
                      onChange({
                        ...value,
                        banners: value.banners.map((b) =>
                          b.id === banner.id
                            ? { ...b, title: e.target.value }
                            : b,
                        ),
                      })
                    }
                    className="h-8 rounded-[10px] text-xs"
                  />
                  <Input
                    value={banner.ctaLabel}
                    onChange={(e) =>
                      onChange({
                        ...value,
                        banners: value.banners.map((b) =>
                          b.id === banner.id
                            ? { ...b, ctaLabel: e.target.value }
                            : b,
                        ),
                      })
                    }
                    className="h-8 rounded-[10px] text-xs"
                  />
                </div>
                <div className="flex items-center gap-2 self-end sm:self-center">
                  <Switch
                    checked={banner.enabled}
                    onCheckedChange={(checked) =>
                      onChange({
                        ...value,
                        banners: value.banners.map((b) =>
                          b.id === banner.id ? { ...b, enabled: checked } : b,
                        ),
                      })
                    }
                    aria-label={banner.title}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => removeBanner(banner.id)}
                    aria-label={isArabic ? "حذف البانر" : "Remove banner"}
                    className="size-8 rounded-lg text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="size-3.5" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Homepage Sections Reorder & Show/Hide */}
      <div className="space-y-3 py-5">
        <p className="text-start text-sm font-medium text-foreground">
          {isArabic
            ? "ترتيب وإظهار أقسام الصفحة الرئيسية"
            : "Homepage sections (show/hide & reorder)"}
        </p>
        <div className="divide-y divide-border/50 rounded-xl border border-border/70">
          {value.sections.map((section, idx) => (
            <div
              key={section.id}
              className="flex items-center justify-between gap-3 px-3.5 py-2.5"
            >
              <span className="inline-flex min-w-0 items-center gap-2 text-xs font-medium text-foreground">
                {section.enabled ? (
                  <Eye className="size-3.5 text-primary" aria-hidden="true" />
                ) : (
                  <EyeOff
                    className="size-3.5 text-muted-foreground"
                    aria-hidden="true"
                  />
                )}
                <span className="truncate">
                  {isArabic ? section.labelAr : section.labelEn}
                </span>
              </span>
              <div className="flex items-center gap-1">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  disabled={idx === 0}
                  onClick={() => moveSection(idx, -1)}
                  aria-label={isArabic ? "تحريك للأعلى" : "Move up"}
                  className="size-7 rounded-lg"
                >
                  <ArrowUp className="size-3.5" aria-hidden="true" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  disabled={idx === value.sections.length - 1}
                  onClick={() => moveSection(idx, 1)}
                  aria-label={isArabic ? "تحريك للأسفل" : "Move down"}
                  className="size-7 rounded-lg"
                >
                  <ArrowDown className="size-3.5" aria-hidden="true" />
                </Button>
                <Switch
                  checked={section.enabled}
                  onCheckedChange={() => toggleSection(section.id)}
                  aria-label={isArabic ? section.labelAr : section.labelEn}
                  className="ms-1 scale-90"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Picks */}
      <StoreSettingRow
        htmlFor="featured-cats"
        title={isArabic ? "التصنيفات المميزة" : "Featured categories"}
        description={
          isArabic ? "مفصولة بفاصلة." : "Comma-separated display list."
        }
        control={
          <Input
            id="featured-cats"
            value={value.featuredCategories.join(", ")}
            onChange={(e) =>
              onChange({
                ...value,
                featuredCategories: e.target.value
                  .split(",")
                  .map((s) => s.trim())
                  .filter(Boolean),
              })
            }
            className="h-9 w-full rounded-[10px] sm:w-72"
          />
        }
      />
      <StoreSettingRow
        htmlFor="featured-prods"
        title={isArabic ? "المنتجات المميزة" : "Featured products"}
        description={
          isArabic ? "مفصولة بفاصلة." : "Comma-separated display list."
        }
        control={
          <Input
            id="featured-prods"
            value={value.featuredProducts.join(", ")}
            onChange={(e) =>
              onChange({
                ...value,
                featuredProducts: e.target.value
                  .split(",")
                  .map((s) => s.trim())
                  .filter(Boolean),
              })
            }
            className="h-9 w-full rounded-[10px] sm:w-72"
          />
        }
      />
    </div>
  );
}
