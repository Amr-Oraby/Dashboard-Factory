import { type ChangeEvent, useRef, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Camera,
  Eye,
  EyeOff,
  KeyRound,
  Moon,
  RotateCcw,
  Save,
  ShieldCheck,
  Sun,
  Trash2,
  User as UserIcon,
  UserCircle,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useTheme } from "@/lib/theme";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { z } from "zod";
import { PageHeader } from "@/components/layout/PageHeader";
import { StaggerGroup, StaggerItem } from "@/components/motion/MotionPrimitives";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/lib/toast";

const PROFILE_STORAGE_KEY = "dashboard_factory_profile_v1";

interface StoredProfile {
  name: string;
  email: string;
  phoneCode: string;
  phone: string;
  avatarUrl: string | null;
}

const DEFAULT_PROFILE: StoredProfile = {
  name: "Admin User",
  email: "admin@example.com",
  phoneCode: "+966",
  phone: "501234567",
  avatarUrl: null,
};

const profileInfoSchema = z.object({
  name: z.string().trim().min(2, "profile.validation.nameMin"),
  email: z
    .string()
    .trim()
    .min(1, "profile.validation.emailRequired")
    .email("profile.validation.emailInvalid"),
  phoneCode: z.string().trim().optional(),
  phone: z.string().trim().optional(),
});

type ProfileInfoFormValues = z.infer<typeof profileInfoSchema>;

const changePasswordSchema = z
  .object({
    currentPassword: z
      .string()
      .min(1, "profile.validation.currentPasswordRequired"),
    newPassword: z
      .string()
      .min(8, "profile.validation.newPasswordMin"),
    confirmPassword: z
      .string()
      .min(1, "profile.validation.confirmPasswordRequired"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "profile.validation.passwordsMismatch",
  });

type ChangePasswordFormValues = z.infer<typeof changePasswordSchema>;

function loadInitialProfile(): StoredProfile {
  try {
    const raw = window.localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) return DEFAULT_PROFILE;
    const parsed = JSON.parse(raw) as Partial<StoredProfile>;
    return {
      name:
        typeof parsed.name === "string" && parsed.name.trim()
          ? parsed.name
          : DEFAULT_PROFILE.name,
      email:
        typeof parsed.email === "string" && parsed.email.trim()
          ? parsed.email
          : DEFAULT_PROFILE.email,
      phoneCode:
        typeof parsed.phoneCode === "string"
          ? parsed.phoneCode
          : DEFAULT_PROFILE.phoneCode,
      phone:
        typeof parsed.phone === "string"
          ? parsed.phone
          : DEFAULT_PROFILE.phone,
      avatarUrl:
        typeof parsed.avatarUrl === "string" ? parsed.avatarUrl : null,
    };
  } catch {
    return DEFAULT_PROFILE;
  }
}

function persistProfile(profile: StoredProfile): void {
  try {
    window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
    window.dispatchEvent(new Event("profile-updated"));
  } catch {
    // Ignore storage quota errors in restricted browsing contexts.
  }
}

function ProfileInfoCard() {
  const { t } = useTranslation("auth");
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [savedProfile, setSavedProfile] = useState<StoredProfile>(() =>
    loadInitialProfile()
  );
  const [avatarDraft, setAvatarDraft] = useState<string | null>(
    savedProfile.avatarUrl
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<ProfileInfoFormValues>({
    resolver: zodResolver(profileInfoSchema),
    defaultValues: {
      name: savedProfile.name,
      email: savedProfile.email,
      phoneCode: savedProfile.phoneCode,
      phone: savedProfile.phone,
    },
  });

  const hasAvatarChanges = avatarDraft !== savedProfile.avatarUrl;
  const hasChanges = isDirty || hasAvatarChanges;

  function handleAvatarFileChange(event: ChangeEvent<HTMLInputElement>): void {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    // Hook point: upload `file` to your backend attachment endpoint here
    // and store the returned URL/ID instead of a local data URL preview.
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setAvatarDraft(reader.result);
      }
    };
    reader.readAsDataURL(file);
  }

  function handleRemoveAvatar(): void {
    setAvatarDraft(null);
  }

  function handleReset(): void {
    setAvatarDraft(savedProfile.avatarUrl);
    reset({
      name: savedProfile.name,
      email: savedProfile.email,
      phoneCode: savedProfile.phoneCode,
      phone: savedProfile.phone,
    });
  }

  function onSubmit(values: ProfileInfoFormValues): void {
    const nextProfile: StoredProfile = {
      name: values.name,
      email: values.email,
      phoneCode: values.phoneCode ?? "",
      phone: values.phone ?? "",
      avatarUrl: avatarDraft,
    };

    // Hook point: send `nextProfile` to your backend profile update endpoint.
    persistProfile(nextProfile);
    setSavedProfile(nextProfile);
    reset({
      name: nextProfile.name,
      email: nextProfile.email,
      phoneCode: nextProfile.phoneCode,
      phone: nextProfile.phone,
    });

    toast.success(
      t("profile.saveSuccess", {
        defaultValue: "Profile updated successfully",
      })
    );
  }

  return (
    <Card className="apple-card overflow-hidden rounded-2xl lg:col-span-7">
      <CardHeader className="flex flex-row items-center justify-between gap-3 border-b border-border/60 bg-muted/25 px-5 py-3.5">
        <div className="flex min-w-0 items-center gap-3 text-start">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
            <UserIcon className="size-4" aria-hidden="true" />
          </span>
          <div className="min-w-0 space-y-0.5">
            <CardTitle className="text-base">
              {t("profile.infoTitle", { defaultValue: "Profile Information" })}
            </CardTitle>
            <CardDescription className="truncate text-xs">
              {t("profile.infoDescription", {
                defaultValue: "Update your account details and profile photo.",
              })}
            </CardDescription>
          </div>
        </div>

        <Badge variant="secondary" className="w-fit shrink-0 gap-1.5 text-xs">
          <ShieldCheck className="size-3.5" aria-hidden="true" />
          <span>{t("profile.roleBadge", { defaultValue: "Admin" })}</span>
        </Badge>
      </CardHeader>

      <CardContent className="p-5">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          {/* Compact Circular Avatar Row */}
          <div className="flex flex-wrap items-center gap-4 rounded-xl border border-border/70 bg-muted/20 p-3">
            <div className="relative size-14 shrink-0 overflow-hidden rounded-full border border-border bg-primary/10 ring-2 ring-primary/15">
              {avatarDraft ? (
                <img
                  src={avatarDraft}
                  alt={savedProfile.name}
                  className="size-full object-cover"
                />
              ) : (
                <div className="flex size-full items-center justify-center text-primary">
                  <UserIcon className="size-6" aria-hidden="true" />
                </div>
              )}
            </div>

            <div className="min-w-0 flex-1 space-y-0.5 text-start">
              <p className="truncate text-sm font-semibold text-foreground">
                {savedProfile.name}
              </p>
              <p className="text-xs text-muted-foreground">
                {t("profile.avatarHint", {
                  defaultValue: "PNG, JPG, or WEBP image.",
                })}
              </p>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="hidden"
              onChange={handleAvatarFileChange}
            />

            <div className="flex items-center gap-1.5">
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="h-8 gap-1.5 text-xs"
                onClick={() => fileInputRef.current?.click()}
              >
                <Camera className="size-3.5" aria-hidden="true" />
                <span>
                  {t("profile.changeAvatar", { defaultValue: "Upload" })}
                </span>
              </Button>

              {avatarDraft ? (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="size-8 text-muted-foreground hover:text-destructive"
                  onClick={handleRemoveAvatar}
                  aria-label={t("profile.removeAvatar", {
                    defaultValue: "Remove avatar",
                  })}
                >
                  <Trash2 className="size-3.5" aria-hidden="true" />
                </Button>
              ) : null}
            </div>
          </div>

          {/* Fields Grid */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div className="space-y-1.5 text-start">
              <Label htmlFor="profile-name" className="block text-xs">
                {t("profile.fullName", { defaultValue: "Full name" })}
              </Label>
              <Input
                id="profile-name"
                type="text"
                autoComplete="name"
                className="h-9"
                aria-invalid={Boolean(errors.name)}
                {...register("name")}
              />
              {errors.name?.message ? (
                <p className="text-start text-xs font-medium text-destructive">
                  {t(errors.name.message, {
                    defaultValue: errors.name.message,
                  })}
                </p>
              ) : null}
            </div>

            <div className="space-y-1.5 text-start">
              <Label htmlFor="profile-email" className="block text-xs">
                {t("email", { defaultValue: "Email" })}
              </Label>
              <Input
                id="profile-email"
                type="email"
                autoComplete="email"
                dir="ltr"
                className="h-9 text-start"
                aria-invalid={Boolean(errors.email)}
                {...register("email")}
              />
              {errors.email?.message ? (
                <p className="text-start text-xs font-medium text-destructive">
                  {t(errors.email.message, {
                    defaultValue: errors.email.message,
                  })}
                </p>
              ) : null}
            </div>

            <div className="space-y-1.5 text-start sm:col-span-2">
              <Label htmlFor="profile-phone" className="block text-xs">
                {t("profile.phone", { defaultValue: "Phone number" })}
              </Label>
              <div className="flex gap-2 rtl:flex-row-reverse">
                <Input
                  id="profile-phone-code"
                  type="text"
                  dir="ltr"
                  placeholder="+966"
                  aria-label={t("profile.phoneCode", {
                    defaultValue: "Country code",
                  })}
                  className="h-9 w-24 shrink-0 text-center font-mono"
                  aria-invalid={Boolean(errors.phoneCode)}
                  {...register("phoneCode")}
                />
                <Input
                  id="profile-phone"
                  type="tel"
                  dir="ltr"
                  placeholder="501234567"
                  className="h-9 flex-1 text-start font-mono"
                  aria-invalid={Boolean(errors.phone)}
                  {...register("phone")}
                />
              </div>
              {errors.phoneCode?.message || errors.phone?.message ? (
                <p className="text-start text-xs font-medium text-destructive">
                  {t(
                    errors.phone?.message ?? errors.phoneCode?.message ?? "",
                    {
                      defaultValue:
                        errors.phone?.message ??
                        errors.phoneCode?.message ??
                        "",
                    }
                  )}
                </p>
              ) : null}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2 border-t border-border/60 pt-3.5">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={!hasChanges}
              onClick={handleReset}
            >
              <RotateCcw className="me-1.5 size-3.5" aria-hidden="true" />
              {t("profile.cancel", { defaultValue: "Cancel" })}
            </Button>
            <Button type="submit" size="sm" disabled={!hasChanges}>
              <Save className="me-1.5 size-3.5" aria-hidden="true" />
              {t("profile.saveChanges", { defaultValue: "Save changes" })}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

function ChangePasswordCard() {
  const { t } = useTranslation("auth");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ChangePasswordFormValues>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  function onSubmit(): void {
    // Hook point: call your backend change-password endpoint here.
    reset();
    toast.success(
      t("profile.passwordSuccess", {
        defaultValue: "Password updated successfully",
      })
    );
  }

  return (
    <Card className="apple-card overflow-hidden rounded-2xl lg:col-span-5">
      <CardHeader className="flex flex-row items-center gap-3 border-b border-border/60 bg-muted/25 px-5 py-3.5 text-start">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <KeyRound className="size-4" aria-hidden="true" />
        </span>
        <div className="min-w-0 space-y-0.5">
          <CardTitle className="text-base">
            {t("profile.passwordTitle", { defaultValue: "Change Password" })}
          </CardTitle>
          <CardDescription className="truncate text-xs">
            {t("profile.passwordDescription", {
              defaultValue: "Use a strong password with at least 8 characters.",
            })}
          </CardDescription>
        </div>
      </CardHeader>

      <CardContent className="p-5">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3.5" noValidate>
          <div className="space-y-1.5 text-start">
            <Label htmlFor="current-password" className="block text-xs">
              {t("profile.currentPassword", {
                defaultValue: "Current password",
              })}
            </Label>
            <div className="relative">
              <Input
                id="current-password"
                type={showCurrent ? "text" : "password"}
                autoComplete="current-password"
                dir="ltr"
                placeholder={t("passwordPlaceholder", {
                  defaultValue: "••••••••",
                })}
                aria-invalid={Boolean(errors.currentPassword)}
                className="h-9 pe-9"
                {...register("currentPassword")}
              />
              <button
                type="button"
                onClick={() => setShowCurrent((prev) => !prev)}
                aria-label={
                  showCurrent
                    ? t("hidePassword", { defaultValue: "Hide password" })
                    : t("showPassword", { defaultValue: "Show password" })
                }
                className="absolute inset-y-0 end-0 flex items-center pe-3 text-muted-foreground hover:text-foreground"
              >
                {showCurrent ? (
                  <EyeOff className="size-4" />
                ) : (
                  <Eye className="size-4" />
                )}
              </button>
            </div>
            {errors.currentPassword?.message ? (
              <p className="text-start text-xs font-medium text-destructive">
                {t(errors.currentPassword.message, {
                  defaultValue: errors.currentPassword.message,
                })}
              </p>
            ) : null}
          </div>

          <div className="space-y-1.5 text-start">
            <Label htmlFor="new-password" className="block text-xs">
              {t("profile.newPassword", { defaultValue: "New password" })}
            </Label>
            <div className="relative">
              <Input
                id="new-password"
                type={showNew ? "text" : "password"}
                autoComplete="new-password"
                dir="ltr"
                placeholder={t("passwordPlaceholder", {
                  defaultValue: "••••••••",
                })}
                aria-invalid={Boolean(errors.newPassword)}
                className="h-9 pe-9"
                {...register("newPassword")}
              />
              <button
                type="button"
                onClick={() => setShowNew((prev) => !prev)}
                aria-label={
                  showNew
                    ? t("hidePassword", { defaultValue: "Hide password" })
                    : t("showPassword", { defaultValue: "Show password" })
                }
                className="absolute inset-y-0 end-0 flex items-center pe-3 text-muted-foreground hover:text-foreground"
              >
                {showNew ? (
                  <EyeOff className="size-4" />
                ) : (
                  <Eye className="size-4" />
                )}
              </button>
            </div>
            {errors.newPassword?.message ? (
              <p className="text-start text-xs font-medium text-destructive">
                {t(errors.newPassword.message, {
                  defaultValue: errors.newPassword.message,
                })}
              </p>
            ) : null}
          </div>

          <div className="space-y-1.5 text-start">
            <Label htmlFor="confirm-password" className="block text-xs">
              {t("profile.confirmPassword", {
                defaultValue: "Confirm password",
              })}
            </Label>
            <div className="relative">
              <Input
                id="confirm-password"
                type={showConfirm ? "text" : "password"}
                autoComplete="new-password"
                dir="ltr"
                placeholder={t("passwordPlaceholder", {
                  defaultValue: "••••••••",
                })}
                aria-invalid={Boolean(errors.confirmPassword)}
                className="h-9 pe-9"
                {...register("confirmPassword")}
              />
              <button
                type="button"
                onClick={() => setShowConfirm((prev) => !prev)}
                aria-label={
                  showConfirm
                    ? t("hidePassword", { defaultValue: "Hide password" })
                    : t("showPassword", { defaultValue: "Show password" })
                }
                className="absolute inset-y-0 end-0 flex items-center pe-3 text-muted-foreground hover:text-foreground"
              >
                {showConfirm ? (
                  <EyeOff className="size-4" />
                ) : (
                  <Eye className="size-4" />
                )}
              </button>
            </div>
            {errors.confirmPassword?.message ? (
              <p className="text-start text-xs font-medium text-destructive">
                {t(errors.confirmPassword.message, {
                  defaultValue: errors.confirmPassword.message,
                })}
              </p>
            ) : null}
          </div>

          <div className="flex justify-end border-t border-border/60 pt-3.5">
            <Button type="submit" size="sm">
              <Save className="me-1.5 size-3.5" aria-hidden="true" />
              {t("profile.updatePasswordButton", {
                defaultValue: "Update password",
              })}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

function DashboardPreferencesCard() {
  const { i18n } = useTranslation("auth");
  const { resolvedMode, toggleMode } = useTheme();
  const isArabic = (i18n.resolvedLanguage ?? i18n.language ?? "ar").startsWith(
    "ar",
  );

  return (
    <Card className="rounded-2xl border-border/80 bg-card shadow-[0_1px_2px_rgba(15,23,42,0.04)] lg:col-span-12">
      <CardHeader className="pb-3 text-start">
        <CardTitle className="flex items-center gap-2 text-base font-semibold">
          <ShieldCheck className="size-4 text-primary" aria-hidden="true" />
          <span>
            {isArabic
              ? "تفضيلات لوحة التحكم والأمان"
              : "Dashboard Preferences & Security"}
          </span>
        </CardTitle>
        <CardDescription className="text-xs">
          {isArabic
            ? "إعدادات حسابك الشخصي في لوحة التحكم (منفصلة عن إعدادات المتجر)."
            : "Your personal dashboard preferences (separate from online store settings)."}
        </CardDescription>
      </CardHeader>
      <CardContent className="divide-y divide-border/60">
        <div className="flex items-center justify-between gap-4 py-3.5">
          <div className="flex items-center gap-3 text-start">
            <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              {resolvedMode === "dark" ? (
                <Moon className="size-4" aria-hidden="true" />
              ) : (
                <Sun className="size-4" aria-hidden="true" />
              )}
            </span>
            <div>
              <p className="text-sm font-medium text-foreground">
                {isArabic ? "الوضع الليلي" : "Dark Mode"}
              </p>
              <p className="text-xs text-muted-foreground">
                {isArabic
                  ? "تبديل مظهر لوحة التحكم فقط."
                  : "Applies to the admin dashboard only."}
              </p>
            </div>
          </div>
          <Switch
            checked={resolvedMode === "dark"}
            onCheckedChange={toggleMode}
            aria-label={isArabic ? "تبديل الوضع الليلي" : "Toggle dark mode"}
          />
        </div>

        <div className="flex flex-col gap-3 py-3.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-start">
            <p className="text-sm font-medium text-foreground">
              {isArabic ? "لغة لوحة التحكم" : "Dashboard Language"}
            </p>
            <p className="text-xs text-muted-foreground">
              {isArabic
                ? "لغة الواجهة الإدارية واتجاه العرض."
                : "Admin UI language and RTL/LTR direction."}
            </p>
          </div>
          <Select
            value={isArabic ? "ar" : "en"}
            onValueChange={(lang) => void i18n.changeLanguage(lang)}
          >
            <SelectTrigger className="h-9 w-full rounded-[10px] sm:w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="rounded-[10px]">
              <SelectItem value="ar">العربية</SelectItem>
              <SelectItem value="en">English</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-2 py-3.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-start">
            <p className="text-sm font-medium text-foreground">
              {isArabic
                ? "المصادقة الثنائية (2FA)"
                : "Two-factor authentication (2FA)"}
            </p>
            <p className="text-xs text-muted-foreground">
              {isArabic
                ? "يتطلب ربط نقطة نهاية 2FA من الخادم."
                : "Requires a backend 2FA API endpoint."}
            </p>
          </div>
          <span className="inline-flex w-fit items-center rounded-full border border-border bg-muted/60 px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
            {isArabic ? "يتطلب ربط الخادم" : "Backend required"}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}

export function ProfilePage() {
  const { t } = useTranslation("auth");

  return (
    <StaggerGroup className="min-w-0 space-y-5">
      <StaggerItem>
        <PageHeader
          title={t("profile.pageTitle", { defaultValue: "Profile" })}
          description={t("profile.pageSubtitle", {
            defaultValue: "Manage your personal information and security settings.",
          })}
          icon={UserCircle}
        />
      </StaggerItem>

      <StaggerItem>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <ProfileInfoCard />
          <ChangePasswordCard />
          <DashboardPreferencesCard />
        </div>
      </StaggerItem>
    </StaggerGroup>
  );
}
