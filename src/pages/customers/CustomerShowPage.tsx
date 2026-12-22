import { useMemo, type JSX } from "react";
import {
  ArrowLeft,
  Calendar,
  CreditCard,
  Hash,
  Mail,
  Pencil,
  Phone,
  ShieldCheck,
  ShoppingBag,
  User,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link, useParams } from "react-router-dom";
import { DetailInfoTile } from "@/components/dashboard/DetailInfoTile";
import { ShowPageSkeleton } from "@/components/dashboard/ShowPageSkeleton";
import { PageHeader } from "@/components/layout/PageHeader";
import { PermissionGuard } from "@/components/permissions-provider";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useCustomer } from "@/features/customers/hooks";
import type { CustomerTier } from "@/features/customers/types";
import { cn } from "@/lib/utils";

const TIER_BADGE_CLASSES: Record<CustomerTier, string> = {
  enterprise: "border-primary/25 bg-primary/10 text-primary",
  pro: "border-info/25 bg-info/10 text-info",
  standard: "border-border bg-muted text-muted-foreground",
};

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) {
    return "?";
  }
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return `${parts[0][0] ?? ""}${parts[1][0] ?? ""}`.toUpperCase();
}

export function CustomerShowPage(): JSX.Element {
  const { id } = useParams<{ id: string }>();
  const { t, i18n } = useTranslation("customers");
  const { data: customer, isLoading, isError, refetch } = useCustomer(id);

  const isArabic = i18n.language.startsWith("ar");

  const currencyFormatter = useMemo(
    () =>
      new Intl.NumberFormat(isArabic ? "ar-SA" : "en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
      }),
    [isArabic],
  );

  const dateFormatter = useMemo(
    () =>
      new Intl.DateTimeFormat("en-CA", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      }),
    [],
  );

  if (isLoading) {
    return <ShowPageSkeleton />;
  }

  if (isError || !customer) {
    return (
      <div className="space-y-6">
        <PageHeader
          title={t("breadcrumbs.details")}
          breadcrumbs={[
            { label: t("breadcrumbs.home"), to: "/" },
            { label: t("breadcrumbs.customers"), to: "/customers" },
            { label: t("breadcrumbs.details") },
          ]}
        />
        <Card>
          <CardContent className="flex flex-col items-center justify-center gap-3 py-12 text-center">
            <p className="text-sm font-medium text-destructive">
              {t("show.error")}
            </p>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" asChild>
                <Link to="/customers">
                  <ArrowLeft className="size-4 me-1.5" aria-hidden="true" />
                  {t("actions.backToList")}
                </Link>
              </Button>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => void refetch()}
              >
                {t("actions.retry")}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const displayName = isArabic ? customer.ar.name : customer.en.name;
  const formattedCreatedAt = Number.isNaN(Date.parse(customer.created_at))
    ? customer.created_at
    : dateFormatter.format(new Date(customer.created_at));

  return (
    <div className="space-y-6">
      <PageHeader
        title={displayName}
        description={t("breadcrumbs.details")}
        breadcrumbs={[
          { label: t("breadcrumbs.home"), to: "/" },
          { label: t("breadcrumbs.customers"), to: "/customers" },
          { label: displayName },
        ]}
        badge={
          <div className="flex items-center gap-2">
            <Badge
              variant="outline"
              className={cn(
                "font-medium",
                TIER_BADGE_CLASSES[customer.tier],
              )}
            >
              {t(`tiers.${customer.tier}`)}
            </Badge>
            <Badge
              variant="outline"
              className={cn(
                "font-medium",
                customer.is_active
                  ? "border-success/25 bg-success/10 text-success"
                  : "border-border bg-muted text-muted-foreground",
              )}
            >
              {customer.is_active ? t("status.active") : t("status.inactive")}
            </Badge>
          </div>
        }
        actions={
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" asChild>
              <Link to="/customers">{t("actions.backToList")}</Link>
            </Button>
            <PermissionGuard permission="update-customers" type="element">
              <Button size="sm" asChild>
                <Link to={`/customers/update/${customer.id}`}>
                  <Pencil className="size-4 me-1.5" aria-hidden="true" />
                  {t("actions.edit")}
                </Link>
              </Button>
            </PermissionGuard>
          </div>
        }
      />

      <Card>
        <CardContent className="flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <Avatar className="size-16 border border-border/80">
              {customer.avatar ? (
                <AvatarImage src={customer.avatar} alt={displayName} />
              ) : null}
              <AvatarFallback className="bg-primary/10 text-lg font-semibold text-primary">
                {getInitials(displayName)}
              </AvatarFallback>
            </Avatar>
            <div className="space-y-1 text-start">
              <h2 className="text-lg font-semibold text-foreground">
                {displayName}
              </h2>
              <p
                dir="ltr"
                className="text-sm text-muted-foreground text-start"
              >
                {customer.email}
              </p>
              <p
                dir="ltr"
                className="tabular-nums text-xs text-muted-foreground text-start"
              >
                {customer.phone}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-start">
            <div className="rounded-xl border border-border/60 bg-muted/30 px-4 py-2.5">
              <p className="text-xs text-muted-foreground">
                {t("show.fields.ordersCount")}
              </p>
              <p className="tabular-nums text-lg font-semibold text-foreground">
                {customer.orders_count}
              </p>
            </div>
            <div className="rounded-xl border border-border/60 bg-muted/30 px-4 py-2.5">
              <p className="text-xs text-muted-foreground">
                {t("show.fields.totalSpent")}
              </p>
              <p className="tabular-nums text-lg font-semibold text-foreground">
                {currencyFormatter.format(customer.total_spent)}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">{t("show.tabs.overview")}</TabsTrigger>
          <TabsTrigger value="activity">{t("show.tabs.activity")}</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <Card>
            <CardHeader className="text-start">
              <CardTitle className="text-base">
                {t("show.sections.profile")}
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <DetailInfoTile
                icon={Hash}
                label={t("show.fields.id")}
                value={
                  <span dir="ltr" className="tabular-nums">
                    {customer.id}
                  </span>
                }
                ltr
                tone="muted"
              />
              <DetailInfoTile
                icon={User}
                label={t("show.fields.nameAr")}
                value={customer.ar.name}
                tone="primary"
              />
              <DetailInfoTile
                icon={User}
                label={t("show.fields.nameEn")}
                value={customer.en.name}
                ltr
                tone="primary"
              />
              <DetailInfoTile
                icon={Mail}
                label={t("show.fields.email")}
                value={
                  <span dir="ltr" className="break-all">
                    {customer.email}
                  </span>
                }
                ltr
                tone="accent"
              />
              <DetailInfoTile
                icon={Phone}
                label={t("show.fields.phone")}
                value={
                  <span dir="ltr" className="tabular-nums">
                    {customer.phone}
                  </span>
                }
                ltr
                tone="accent"
              />
              <DetailInfoTile
                icon={Calendar}
                label={t("show.fields.createdAt")}
                value={
                  <span dir="ltr" className="tabular-nums">
                    {formattedCreatedAt}
                  </span>
                }
                ltr
                tone="muted"
              />
              <DetailInfoTile
                icon={ShieldCheck}
                label={t("show.fields.tier")}
                value={t(`tiers.${customer.tier}`)}
                tone="primary"
              />
              <DetailInfoTile
                icon={ShoppingBag}
                label={t("show.fields.ordersCount")}
                value={
                  <span className="tabular-nums">{customer.orders_count}</span>
                }
                tone="accent"
              />
              <DetailInfoTile
                icon={CreditCard}
                label={t("show.fields.totalSpent")}
                value={
                  <span className="tabular-nums">
                    {currencyFormatter.format(customer.total_spent)}
                  </span>
                }
                tone="primary"
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="activity">
          <Card>
            <CardHeader className="text-start">
              <CardTitle className="text-base">
                {t("show.sections.recentActivity")}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3 rounded-xl border border-border/60 bg-muted/20 p-4 text-start">
                <ShieldCheck
                  className="mt-0.5 size-5 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <p className="text-sm font-medium text-foreground">
                    {t("show.activity.statusTitle")}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {customer.is_active
                      ? t("show.activity.statusActive")
                      : t("show.activity.statusInactive")}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-border/60 bg-muted/20 p-4 text-start">
                <ShoppingBag
                  className="mt-0.5 size-5 shrink-0 text-info"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <p className="text-sm font-medium text-foreground">
                    {t("show.activity.lastOrder")}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {t("show.activity.ordersSummary", {
                      count: customer.orders_count,
                    })}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-border/60 bg-muted/20 p-4 text-start">
                <Calendar
                  className="mt-0.5 size-5 shrink-0 text-muted-foreground"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <p className="text-sm font-medium text-foreground">
                    {t("show.activity.accountCreated")}
                  </p>
                  <p
                    dir="ltr"
                    className="tabular-nums text-xs text-muted-foreground text-start"
                  >
                    {formattedCreatedAt}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
