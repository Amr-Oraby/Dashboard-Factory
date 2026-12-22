import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import { Eye, EyeOff, Loader2, Lock, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLogin } from "../hooks";
import { loginSchema, type LoginFormValues } from "../schemas";

export function LoginForm() {
  const { t } = useTranslation("auth");
  const [showPassword, setShowPassword] = useState(false);
  const { mutate: login, isPending } = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (values: LoginFormValues) => {
    login(values);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <div className="space-y-2 text-start">
        <Label htmlFor="email" className="block text-xs font-medium text-white/90">
          {t("email", { defaultValue: "Email" })}
        </Label>
        <div className="relative">
          <Mail
            className="pointer-events-none absolute inset-y-0 start-3.5 my-auto size-4 text-white/45"
            aria-hidden="true"
          />
          <Input
            id="email"
            type="email"
            autoComplete="email"
            dir="ltr"
            placeholder={t("emailPlaceholder", {
              defaultValue: "admin@example.com",
            })}
            disabled={isPending}
            aria-invalid={Boolean(errors.email)}
            className="login-dark-input h-10 rounded-xl border-white/15 bg-white/[0.06] ps-10 text-xs text-white placeholder:text-white/40 transition-all hover:border-white/25 hover:bg-white/[0.08] focus-visible:border-[var(--brand-accent)] focus-visible:bg-[var(--brand-dark)] focus-visible:ring-4 focus-visible:ring-[var(--brand-accent)]/25"
            {...register("email")}
          />
        </div>
        {errors.email?.message ? (
          <p className="text-start text-xs font-medium text-destructive">
            {t(errors.email.message, { defaultValue: errors.email.message })}
          </p>
        ) : null}
      </div>

      <div className="space-y-2 text-start">
        <Label
          htmlFor="password"
          className="block text-xs font-medium text-white/90"
        >
          {t("password", { defaultValue: "Password" })}
        </Label>
        <div className="relative">
          <Lock
            className="pointer-events-none absolute inset-y-0 start-3.5 my-auto size-4 text-white/45"
            aria-hidden="true"
          />
          <Input
            id="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            dir="ltr"
            placeholder={t("passwordPlaceholder", {
              defaultValue: "••••••••",
            })}
            disabled={isPending}
            aria-invalid={Boolean(errors.password)}
            className="login-dark-input h-10 rounded-xl border-white/15 bg-white/[0.06] ps-10 pe-10 text-xs text-white placeholder:text-white/40 transition-all hover:border-white/25 hover:bg-white/[0.08] focus-visible:border-[var(--brand-accent)] focus-visible:bg-[var(--brand-dark)] focus-visible:ring-4 focus-visible:ring-[var(--brand-accent)]/25"
            {...register("password")}
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            disabled={isPending}
            aria-label={
              showPassword
                ? t("hidePassword", { defaultValue: "Hide password" })
                : t("showPassword", { defaultValue: "Show password" })
            }
            className="absolute inset-y-0 end-0 flex items-center pe-3 text-white/50 transition-colors hover:text-white"
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" />
            ) : (
              <Eye className="h-4 w-4" />
            )}
          </button>
        </div>
        {errors.password?.message ? (
          <p className="text-start text-xs font-medium text-destructive">
            {t(errors.password.message, {
              defaultValue: errors.password.message,
            })}
          </p>
        ) : null}
      </div>

      <Button
        type="submit"
        className="brand-gradient mt-1 h-10 w-full rounded-xl text-xs font-semibold text-white shadow-lg ring-1 ring-white/15 transition-all hover:brightness-110 active:scale-[0.99]"
        disabled={isPending}
      >
        {isPending ? (
          <>
            <Loader2 className="me-2 h-4 w-4 animate-spin" />
            {t("signingIn", { defaultValue: "Signing in..." })}
          </>
        ) : (
          t("signIn", { defaultValue: "Sign in" })
        )}
      </Button>
    </form>
  );
}
