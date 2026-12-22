import { useState, type JSX } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Plus } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { BilingualFields } from "@/components/crud/BilingualFields";
import { MediaUploadField } from "@/components/crud/MediaUploadField";
import { StatusToggle } from "@/components/crud/StatusToggle";
import { PermissionGuard } from "@/components/permissions-provider";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCreateCustomer } from "../hooks";
import {
  createCustomerSchema,
  type CreateCustomerValues,
} from "../schemas";
import type { CustomerTier } from "../types";

const DEFAULT_VALUES: CreateCustomerValues = {
  ar: { name: "" },
  en: { name: "" },
  email: "",
  phone: "",
  tier: "standard",
  is_active: true,
  avatar: null,
};

export function CreateCustomerModal(): JSX.Element {
  const { t } = useTranslation("customers");
  const [open, setOpen] = useState(false);
  const createCustomer = useCreateCustomer();

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateCustomerValues>({
    resolver: zodResolver(createCustomerSchema),
    defaultValues: DEFAULT_VALUES,
  });

  const handleOpenChange = (nextOpen: boolean): void => {
    setOpen(nextOpen);
    if (!nextOpen) {
      reset(DEFAULT_VALUES);
    }
  };

  const onSubmit = (values: CreateCustomerValues): void => {
    createCustomer.mutate(
      {
        ar: { name: values.ar.name },
        en: { name: values.en.name },
        email: values.email,
        phone: values.phone,
        tier: values.tier,
        is_active: values.is_active,
        avatar: values.avatar ?? null,
      },
      {
        onSuccess: () => {
          reset(DEFAULT_VALUES);
          setOpen(false);
        },
      },
    );
  };

  return (
    <PermissionGuard permission="create-customers" type="element">
      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogTrigger asChild>
          <Button type="button" size="sm" className="gap-1.5">
            <Plus className="size-4" aria-hidden="true" />
            <span>{t("actions.create")}</span>
          </Button>
        </DialogTrigger>

        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader className="text-start">
            <DialogTitle>{t("form.createTitle")}</DialogTitle>
            <DialogDescription>{t("form.createDescription")}</DialogDescription>
          </DialogHeader>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-5 pt-2"
            noValidate
          >
            <BilingualFields
              title={t("form.localizedSectionTitle")}
              description={t("form.localizedSectionDescription")}
              arabicField={
                <div className="space-y-1.5 text-start">
                  <Label htmlFor="create-customer-name-ar">
                    {t("form.nameAr")}
                  </Label>
                  <Input
                    id="create-customer-name-ar"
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
                  <Label htmlFor="create-customer-name-en">
                    {t("form.nameEn")}
                  </Label>
                  <Input
                    id="create-customer-name-en"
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
                <Label htmlFor="create-customer-email">{t("form.email")}</Label>
                <Input
                  id="create-customer-email"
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
                <Label htmlFor="create-customer-phone">{t("form.phone")}</Label>
                <Input
                  id="create-customer-phone"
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
                <Label htmlFor="create-customer-tier">{t("form.tier")}</Label>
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
                      <SelectTrigger id="create-customer-tier">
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
                      id="create-customer-status"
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

            <DialogFooter className="gap-2 pt-2 sm:justify-end">
              <Button
                type="button"
                variant="outline"
                onClick={() => handleOpenChange(false)}
                disabled={createCustomer.isPending}
              >
                {t("actions.cancel")}
              </Button>
              <Button type="submit" disabled={createCustomer.isPending}>
                {createCustomer.isPending ? (
                  <>
                    <Loader2 className="size-4 me-2 animate-spin" />
                    {t("form.submitting")}
                  </>
                ) : (
                  t("form.submitCreate")
                )}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </PermissionGuard>
  );
}
