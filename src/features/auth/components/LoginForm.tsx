import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import { Eye, EyeOff, Loader2 } from "lucide-react";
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
        <Label htmlFor="email">
          {t("email", { defaultValue: "Email" })}
        </Label>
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
          {...register("email")}
        />
        {errors.email?.message ? (
          <p className="text-xs font-medium text-destructive text-start">
            {t(errors.email.message, { defaultValue: errors.email.message })}
          </p>
        ) : null}
      </div>

      <div className="space-y-2 text-start">
        <Label htmlFor="password">
          {t("password", { defaultValue: "Password" })}
        </Label>
        <div className="relative">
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
            className="pe-10"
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
            className="absolute inset-y-0 end-0 flex items-center pe-3 text-muted-foreground hover:text-foreground"
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" />
            ) : (
              <Eye className="h-4 w-4" />
            )}
          </button>
        </div>
        {errors.password?.message ? (
          <p className="text-xs font-medium text-destructive text-start">
            {t(errors.password.message, {
              defaultValue: errors.password.message,
            })}
          </p>
        ) : null}
      </div>

      <Button type="submit" className="w-full" disabled={isPending}>
        {isPending ? (
          <>
            <Loader2 className="h-4 w-4 me-2 animate-spin" />
            {t("signingIn", { defaultValue: "Signing in..." })}
          </>
        ) : (
          t("signIn", { defaultValue: "Sign in" })
        )}
      </Button>
    </form>
  );
}
