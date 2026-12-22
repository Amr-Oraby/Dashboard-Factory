import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MOCK_CREDENTIALS } from "../api";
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
      email: MOCK_CREDENTIALS.email,
      password: MOCK_CREDENTIALS.password,
    },
  });

  const onSubmit = (values: LoginFormValues) => {
    login(values);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <div className="space-y-1.5 text-start">
        <Label htmlFor="email" className="sr-only">
          {t("email", { defaultValue: "Email" })}
        </Label>
        <Input
          id="email"
          type="email"
          autoComplete="email"
          placeholder={t("email", { defaultValue: "Email" })}
          disabled={isPending}
          aria-invalid={Boolean(errors.email)}
          className="h-11 rounded-lg border-input bg-background px-4 text-start text-sm text-foreground shadow-none placeholder:text-start placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
          {...register("email")}
        />
        {errors.email?.message ? (
          <p className="text-start text-xs font-medium text-destructive">
            {t(errors.email.message, { defaultValue: errors.email.message })}
          </p>
        ) : null}
      </div>

      <div className="space-y-1.5 text-start">
        <Label htmlFor="password" className="sr-only">
          {t("password", { defaultValue: "Password" })}
        </Label>
        <div className="relative">
          <Input
            id="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder={t("password", { defaultValue: "Password" })}
            disabled={isPending}
            aria-invalid={Boolean(errors.password)}
            className="h-11 rounded-lg border-input bg-background ps-4 pe-11 text-start text-sm text-foreground shadow-none placeholder:text-start placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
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
            className="absolute inset-y-0 end-0 flex items-center pe-3.5 text-muted-foreground transition-colors hover:text-foreground"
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
        className="mt-2 h-11 w-full rounded-full bg-primary text-sm font-semibold text-primary-foreground shadow-md shadow-primary/20 transition-all hover:brightness-110 active:scale-[0.99]"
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
