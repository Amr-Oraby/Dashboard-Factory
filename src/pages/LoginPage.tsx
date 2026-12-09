import { useTranslation } from "react-i18next";
import { Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { LoginForm } from "@/features/auth/components/LoginForm";

export function LoginPage() {
  const { t, i18n } = useTranslation("auth");
  const isArabic = i18n.language?.startsWith("ar");

  const handleToggleLanguage = () => {
    void i18n.changeLanguage(isArabic ? "en" : "ar");
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="mb-4 flex w-full max-w-md justify-end">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleToggleLanguage}
        >
          <Languages className="h-4 w-4 me-2" />
          {isArabic
            ? t("switchToEnglish", { defaultValue: "English" })
            : t("switchToArabic", { defaultValue: "العربية" })}
        </Button>
      </div>

      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1 text-start">
          <CardTitle className="text-2xl font-semibold">
            {t("loginTitle", { defaultValue: "Sign in" })}
          </CardTitle>
          <CardDescription>
            {t("loginSubtitle", {
              defaultValue: "Enter your credentials to access the dashboard",
            })}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <LoginForm />
        </CardContent>
      </Card>
    </div>
  );
}
