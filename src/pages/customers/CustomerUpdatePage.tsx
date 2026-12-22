import { useEffect, type JSX } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Link, useNavigate, useParams } from "react-router-dom";
import { BilingualFields } from "@/components/crud/BilingualFields";
import { MediaUploadField } from "@/components/crud/MediaUploadField";
import { StatusToggle } from "@/components/crud/StatusToggle";
import { ShowPageSkeleton } from "@/components/dashboard/ShowPageSkeleton";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCustomer, useUpdateCustomer } from "@/features/customers/hooks";
import {
  updateCustomerSchema,
  type UpdateCustomerValues,
} from "@/features/customers/schemas";
import type { CustomerTier } from "@/features/customers/types";

export function CustomerUpdatePage(): JSX.Element {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation("customers");

  const { data: customer, isLoading, isError, refetch } = useCustomer(id);
  const updateCustomer = useUpdateCustomer();

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UpdateCustomerValues>({
    resolver: zodResolver(updateCustomerSchema),
    defaultValues: {
      ar: { name: "" },
      en: { name: "" },
      email: "",
      phone: "",
      tier: "standard",
      is_active: true,
      avatar: undefined,
    },
  });

  useEffect(() => {
    if (!customer) {
      return;
    }
    reset({
      ar: { name: customer.ar.name },
      en: { name: customer.en.name },
      email: customer.email,
      phone: customer.phone,
      tier: customer.tier,
      is_active: customer.is_active,
      avatar: undefined,
    });
  }, [customer, reset]);

  const onSubmit = (values: UpdateCustomerValues): void => {
    if (!id) {
      return;
    }
    updateCustomer.mutate(
      {
        id,
        payload: {
          ar: { name: values.ar.name },
          en: { name: values.en.name },
          email: values.email,
          phone: values.phone,
          tier: values.tier,
          is_active: values.is_active,
          avatar: values.avatar,
        },
      },
      {
        onSuccess: () => {
          navigate("/customers");
        },
      },
    );
  };

  if (isLoading) {
    return <ShowPageSkeleton />;
  }

  if (isError || !customer) {
    return (
      <div className="space-y-6">
        <PageHeader
          title={t("form.updateTitle")}
          breadcrumbs={[
            { label: t("breadcrumbs.home"), to: "/" },
            { label: t("breadcrumbs.customers"), to: "/customers" },
            { label: t("breadcrumbs.edit") },
          ]}
        />
        <Card>
          <CardContent className="flex flex-col items-center justify-center gap-3 py-12 text-center">
            <p className="text-sm font-medium text-destructive">
              {t("show.error")}
            </p>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" asChild>
                <Link to="/customers">{t("actions.backToList")}</Link>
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

  const displayName = i18n.language.startsWith("ar")
    ? customer.ar.name
    : customer.en.name;

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("form.updateTitle")}
        description={t("form.updateDescription")}
        breadcrumbs={[
          { label: t("breadcrumbs.home"), to: "/" },
          { label: t("breadcrumbs.customers"), to: "/customers" },
          { label: displayName, to: `/customers/show/${customer.id}` },
          { label: t("breadcrumbs.edit") },
        ]}
        actions={
          <Button variant="outline" size="sm" asChild>
            <Link to="/customers">{t("actions.backToList")}</Link>
          </Button>
        }
      />

      <Card>
        <CardContent className="p-6">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6"
            noValidate
          >
            <BilingualFields
              title={t("form.localizedSectionTitle")}
              description={t("form.localizedSectionDescription")}
              arabicField={
                <div className="space-y-1.5 text-start">
                  <Label htmlFor="update-customer-name-ar">
                    {t("form.nameAr")}
                  </Label>
                  <Input
                    id="update-customer-name-ar"
                    dir="rtl"
                    placeholder={t("form.nameArPlaceholder")}
                    {...register("ar.name")}
                  />
                  {errors.ar?.name?.message ? (
                    <p className="text-xs font-medium text-destructive">
                      {t(errors.ar.name.message)}
                    </p>
                  ) : null}
                </div>
              }
              englishField={
                <div className="space-y-1.5 text-start">
                  <Label htmlFor="update-customer-name-en">
                    {t("form.nameEn")}
                  </Label>
                  <Input
                    id="update-customer-name-en"
                    dir="ltr"
                    placeholder={t("form.nameEnPlaceholder")}
                    {...register("en.name")}
                  />
                  {errors.en?.name?.message ? (
                    <p className="text-xs font-medium text-destructive">
                      {t(errors.en.name.message)}
                    </p>
                  ) : null}
                </div>
              }
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5 text-start">
                <Label htmlFor="update-customer-email">{t("form.email")}</Label>
                <Input
                  id="update-customer-email"
                  type="email"
                  dir="ltr"
                  placeholder={t("form.emailPlaceholder")}
                  {...register("email")}
                />
                {errors.email?.message ? (
                  <p className="text-xs font-medium text-destructive">
                    {t(errors.email.message)}
                  </p>
                ) : null}
              </div>

              <div className="space-y-1.5 text-start">
                <Label htmlFor="update-customer-phone">{t("form.phone")}</Label>
                <Input
                  id="update-customer-phone"
                  type="tel"
                  dir="ltr"
                  placeholder={t("form.phonePlaceholder")}
                  {...register("phone")}
                />
                {errors.phone?.message ? (
                  <p className="text-xs font-medium text-destructive">
                    {t(errors.phone.message)}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5 text-start">
                <Label htmlFor="update-customer-tier">{t("form.tier")}</Label>
                <Controller
                  name="tier"
                  control={control}
                  render={({ field }) => (
                    <Select
                      value={field.value}
                      onValueChange={(value) =>
                        field.onChange(value as CustomerTier)
                      }
                    >
                      <SelectTrigger id="update-customer-tier">
                        <SelectValue placeholder={t("form.tierPlaceholder")} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="enterprise">
                          {t("tiers.enterprise")}
                        </SelectItem>
                        <SelectItem value="pro">{t("tiers.pro")}</SelectItem>
                        <SelectItem value="standard">
                          {t("tiers.standard")}
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
                {errors.tier?.message ? (
                  <p className="text-xs font-medium text-destructive">
                    {t(errors.tier.message)}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-col justify-end rounded-lg border border-border/70 bg-muted/20 p-3">
                <Controller
                  name="is_active"
                  control={control}
                  render={({ field }) => (
                    <StatusToggle
                      id="update-customer-status"
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      label={t("form.isActive")}
                      ariaLabel={t("status.toggle")}
                    />
                  )}
                />
                <p className="mt-1.5 text-xs text-muted-foreground text-start">
                  {t("form.isActiveHint")}
                </p>
              </div>
            </div>

            <Controller
              name="avatar"
              control={control}
              render={({ field }) => (
                <MediaUploadField
                  mode="file"
                  label={t("form.avatar")}
                  description={t("form.avatarDescription")}
                  value={field.value ?? null}
                  previewUrl={field.value === null ? null : customer.avatar}
                  onChange={(file) => {
                    const singleFile = Array.isArray(file)
                      ? (file[0] ?? null)
                      : file;
                    field.onChange(singleFile);
                  }}
                  error={
                    errors.avatar?.message ? t(errors.avatar.message) : undefined
                  }
                />
              )}
            />

            <div className="flex flex-wrap items-center justify-end gap-2 border-t border-border/60 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate("/customers")}
                disabled={updateCustomer.isPending}
              >
                {t("actions.cancel")}
              </Button>
              <Button type="submit" disabled={updateCustomer.isPending}>
                {updateCustomer.isPending ? (
                  <>
                    <Loader2 className="size-4 me-2 animate-spin" />
                    {t("actions.saving")}
                  </>
                ) : (
                  t("actions.save")
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
