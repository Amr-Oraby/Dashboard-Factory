import { useState, type JSX } from "react";
import { AlertTriangle, CheckCircle2, Globe, Wrench } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import type {
  SeoSettings,
  StorePoliciesSettings,
  StoreStatusSettings,
} from "../types";
import { SectionIntro, StoreSettingRow } from "./StoreSettingRow";

export function PoliciesSection({
  value,
  isArabic,
  onChange,
}: {
  value: StorePoliciesSettings;
  isArabic: boolean;
  onChange: (next: StorePoliciesSettings) => void;
}): JSX.Element {
  const tabs: ReadonlyArray<{ key: keyof StorePoliciesSettings; label: string }> = [
    { key: "returns", label: isArabic ? "الاسترجاع" : "Returns" },
    { key: "privacy", label: isArabic ? "الخصوصية" : "Privacy" },
    { key: "terms", label: isArabic ? "الشروط" : "Terms" },
    { key: "shipping", label: isArabic ? "سياسة الشحن" : "Shipping" },
  ];

  return (
    <div className="divide-y divide-border/60">
      <SectionIntro
        title={isArabic ? "سياسات المتجر" : "Policies"}
        description={
          isArabic
            ? "النصوص القانونية الظاهرة للعملاء في تذييل المتجر وصفحة إتمام الطلب."
            : "Customer-facing legal policies linked in footer and checkout."
        }
      />

      <div className="py-5">
        <Tabs defaultValue="returns" className="space-y-4">
          <TabsList className="rounded-[10px]">
            {tabs.map((tab) => (
              <TabsTrigger key={tab.key} value={tab.key} className="rounded-lg text-xs">
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
          {tabs.map((tab) => (
            <TabsContent key={tab.key} value={tab.key}>
              <Textarea
                rows={7}
                value={value[tab.key]}
                onChange={(e) =>
                  onChange({ ...value, [tab.key]: e.target.value })
                }
                aria-label={tab.label}
                className="rounded-[10px] leading-relaxed"
              />
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
}

export function SeoSection({
  value,
  isArabic,
  onChange,
}: {
  value: SeoSettings;
  isArabic: boolean;
  onChange: (next: SeoSettings) => void;
}): JSX.Element {
  return (
    <div className="divide-y divide-border/60">
      <SectionIntro
        title={isArabic ? "تحسين محركات البحث (SEO)" : "SEO"}
        description={
          isArabic
            ? "كيف يظهر متجرك في نتائج بحث Google وعند مشاركة الرابط على الشبكات."
            : "Control how your store appears in Google Search and social share cards."
        }
      />

      <StoreSettingRow
        htmlFor="seo-title"
        title={isArabic ? "عنوان الصفحة (Title)" : "Meta title"}
        description={`${value.metaTitle.length}/60`}
        control={
          <Input
            id="seo-title"
            value={value.metaTitle}
            onChange={(e) => onChange({ ...value, metaTitle: e.target.value })}
            className="h-9 w-full rounded-[10px] sm:w-80"
          />
        }
      />

      <StoreSettingRow
        htmlFor="seo-desc"
        title={isArabic ? "الوصف التعريفي (Description)" : "Meta description"}
        description={`${value.metaDescription.length}/160`}
        control={
          <Textarea
            id="seo-desc"
            rows={3}
            value={value.metaDescription}
            onChange={(e) =>
              onChange({ ...value, metaDescription: e.target.value })
            }
            className="w-full resize-none rounded-[10px] sm:w-80"
          />
        }
      />

      <StoreSettingRow
        htmlFor="seo-image"
        title={isArabic ? "صورة المشاركة الاجتماعية" : "Social share image"}
        description="1200×630 px"
        control={
          <Input
            id="seo-image"
            dir="ltr"
            placeholder="https://.../og-image.png"
            value={value.socialImageUrl}
            onChange={(e) =>
              onChange({ ...value, socialImageUrl: e.target.value })
            }
            className="h-9 w-full rounded-[10px] sm:w-80"
          />
        }
      />

      {/* Live Google & Social Previews */}
      <div className="grid grid-cols-1 gap-4 py-5 md:grid-cols-2">
        <div className="space-y-2 rounded-xl border border-border/80 bg-background p-4 text-start">
          <p className="font-mono-id text-[10px] uppercase tracking-wider text-muted-foreground">
            {isArabic ? "معاينة Google" : "Google Preview"}
          </p>
          <p dir="ltr" className="truncate text-[11px] text-muted-foreground text-start">
            {value.storeUrl}
          </p>
          <p className="line-clamp-1 text-sm font-semibold text-primary">
            {value.metaTitle}
          </p>
          <p className="line-clamp-2 text-xs text-muted-foreground">
            {value.metaDescription}
          </p>
        </div>

        <div className="overflow-hidden rounded-xl border border-border/80 bg-background text-start">
          <div className="flex h-20 items-center justify-center bg-muted/50 text-xs text-muted-foreground">
            {value.socialImageUrl ? (
              <img
                src={value.socialImageUrl}
                alt="Social preview"
                className="size-full object-cover"
              />
            ) : (
              <Globe className="size-6 opacity-50" aria-hidden="true" />
            )}
          </div>
          <div className="space-y-0.5 p-3">
            <p className="line-clamp-1 text-xs font-semibold text-foreground">
              {value.metaTitle}
            </p>
            <p dir="ltr" className="truncate text-[11px] text-muted-foreground text-start">
              {value.storeUrl.replace(/^https?:\/\//, "")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function StoreStatusSection({
  value,
  isArabic,
  onChange,
}: {
  value: StoreStatusSettings;
  isArabic: boolean;
  onChange: (next: StoreStatusSettings) => void;
}): JSX.Element {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const isMaintenance = value.mode === "maintenance";

  const handleToggleMode = (): void => {
    if (!isMaintenance) {
      setConfirmOpen(true);
    } else {
      onChange({ ...value, mode: "open" });
    }
  };

  return (
    <div className="divide-y divide-border/60">
      <SectionIntro
        title={isArabic ? "حالة المتجر" : "Store Status"}
        description={
          isArabic
            ? "افتح المتجر لاستقبال الطلبات أو فعّل وضع الصيانة مؤقتاً."
            : "Keep the storefront open or switch temporarily to maintenance mode."
        }
      />

      <div className="py-5">
        <div
          className={`flex flex-col gap-4 rounded-xl border p-4 sm:flex-row sm:items-center sm:justify-between ${
            isMaintenance
              ? "border-warning/40 bg-warning/10"
              : "border-success/35 bg-success/10"
          }`}
        >
          <div className="flex items-start gap-3 text-start">
            {isMaintenance ? (
              <Wrench className="mt-0.5 size-5 shrink-0 text-amber-700 dark:text-amber-300" />
            ) : (
              <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-700 dark:text-emerald-300" />
            )}
            <div>
              <p className="text-sm font-semibold text-foreground">
                {isMaintenance
                  ? isArabic
                    ? "وضع الصيانة مفعّل"
                    : "Maintenance mode active"
                  : isArabic
                    ? "المتجر مفتوح ويستقبل الطلبات"
                    : "Store is open for orders"}
              </p>
              <p className="text-xs text-muted-foreground">
                {isMaintenance
                  ? isArabic
                    ? "لن يتمكن العملاء من إتمام الطلبات حالياً."
                    : "Customers currently see the maintenance notice."
                  : isArabic
                    ? "واجهة المتجر متاحة لجميع الزوار."
                    : "Storefront is live to all shoppers."}
              </p>
            </div>
          </div>

          <Button
            type="button"
            variant={isMaintenance ? "default" : "outline"}
            size="sm"
            onClick={handleToggleMode}
            className="h-9 shrink-0 rounded-[10px] text-xs font-semibold"
          >
            {isMaintenance
              ? isArabic
                ? "إعادة فتح المتجر"
                : "Reopen store"
              : isArabic
                ? "تفعيل وضع الصيانة"
                : "Enable maintenance"}
          </Button>
        </div>
      </div>

      <StoreSettingRow
        htmlFor="maint-msg"
        title={isArabic ? "رسالة الصيانة" : "Maintenance message"}
        control={
          <Textarea
            id="maint-msg"
            rows={3}
            value={value.maintenanceMessage}
            onChange={(e) =>
              onChange({ ...value, maintenanceMessage: e.target.value })
            }
            className="w-full resize-none rounded-[10px] sm:w-80"
          />
        }
      />

      <StoreSettingRow
        htmlFor="maint-eta"
        title={isArabic ? "العودة المتوقعة" : "Estimated return"}
        control={
          <Input
            id="maint-eta"
            type="datetime-local"
            dir="ltr"
            value={value.estimatedReturn}
            onChange={(e) =>
              onChange({ ...value, estimatedReturn: e.target.value })
            }
            className="h-9 w-full rounded-[10px] sm:w-56"
          />
        }
      />

      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialogContent className="rounded-2xl">
          <AlertDialogHeader className="text-start">
            <AlertDialogTitle className="flex items-center gap-2">
              <AlertTriangle className="size-4 text-warning" aria-hidden="true" />
              <span>
                {isArabic
                  ? "تفعيل وضع الصيانة؟"
                  : "Enable maintenance mode?"}
              </span>
            </AlertDialogTitle>
            <AlertDialogDescription>
              {isArabic
                ? "سيتم إيقاف استقبال الطلبات الجديدة وعرض رسالة الصيانة للزوار حتى تعيد فتح المتجر."
                : "New checkouts will be paused and shoppers will see your maintenance notice until you reopen the store."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="rounded-[10px]">
              {isArabic ? "إلغاء" : "Cancel"}
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                onChange({ ...value, mode: "maintenance" });
                setConfirmOpen(false);
              }}
              className="rounded-[10px] bg-warning text-warning-foreground hover:bg-warning/90"
            >
              {isArabic ? "نعم، تفعيل الصيانة" : "Switch to maintenance"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
