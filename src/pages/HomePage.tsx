import {
  Activity,
  ArrowRight,
  CheckCircle2,
  DollarSign,
  LayoutDashboard,
  Palette,
  ShoppingBag,
  Sparkles,
  UserCircle,
  Users,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { DateRangePresetBar } from "@/components/crud/DateRangePresetBar";
import { KpiStatCard } from "@/components/dashboard/KpiStatCard";
import { PageHeader } from "@/components/layout/PageHeader";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function HomePage() {
  const { t } = useTranslation("common");

  const checklistItems = [
    t("dashboard.starterGuide.items.theme", {
      defaultValue: "Pick a brand preset and sidebar style in Appearance.",
    }),
    t("dashboard.starterGuide.items.loginBg", {
      defaultValue: "Replace public/login-bg.svg with your own hero artwork.",
    }),
    t("dashboard.starterGuide.items.env", {
      defaultValue: "Set VITE_API_URL and optional VITE_WEBSITE_URL in .env.",
    }),
    t("dashboard.starterGuide.items.modules", {
      defaultValue: "Add domain modules under src/features/ and register routes.",
    }),
  ];

  return (
    <div className="min-w-0 space-y-6 animate-in fade-in slide-in-from-bottom-1 duration-200">
      <PageHeader
        title={t("dashboard.welcomeTitle", {
          defaultValue: "Welcome to Dashboard",
        })}
        description={t("dashboard.welcomeDescription", {
          defaultValue:
            "Overview of key performance indicators and operational activity.",
        })}
        icon={LayoutDashboard}
        actions={<DateRangePresetBar />}
      />

      {/* 4-Card Bento KPI Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiStatCard
          variant="featured"
          label={t("dashboard.kpi.users", { defaultValue: "Total Users" })}
          value="1,284"
          hint={t("dashboard.kpi.usersChange", {
            defaultValue: "+12.5% from last month",
          })}
          icon={Users}
        />
        <KpiStatCard
          tone="success"
          label={t("dashboard.kpi.revenue", { defaultValue: "Total Revenue" })}
          value="$45,231"
          hint={t("dashboard.kpi.revenueChange", {
            defaultValue: "+8.2% from last month",
          })}
          icon={DollarSign}
        />
        <KpiStatCard
          tone="warning"
          label={t("dashboard.kpi.orders", { defaultValue: "Active Orders" })}
          value="342"
          hint={t("dashboard.kpi.ordersChange", {
            defaultValue: "+4.1% from last month",
          })}
          icon={ShoppingBag}
        />
        <KpiStatCard
          tone="info"
          label={t("dashboard.kpi.activity", {
            defaultValue: "Conversion Rate",
          })}
          value="3.6%"
          hint={t("dashboard.kpi.activityChange", {
            defaultValue: "+0.4% from last month",
          })}
          icon={Activity}
        />
      </div>

      {/* Quick Actions & Starter Guide */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Card className="rounded-2xl border-border/80 shadow-xs">
          <CardHeader className="text-start">
            <CardTitle className="flex items-center gap-2 text-base">
              <Sparkles className="size-4 text-primary" aria-hidden="true" />
              <span>
                {t("dashboard.quickActions.title", {
                  defaultValue: "Quick Actions",
                })}
              </span>
            </CardTitle>
            <CardDescription className="text-xs">
              {t("dashboard.quickActions.description", {
                defaultValue:
                  "Jump directly to workspace branding and account configuration.",
              })}
            </CardDescription>
          </CardHeader>

          <CardContent className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Link
              to="/appearance"
              className="group flex flex-col justify-between gap-4 rounded-xl border border-border/80 bg-muted/25 p-4 text-start transition-all hover:border-primary/40 hover:bg-accent/50"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Palette className="size-5" aria-hidden="true" />
                </span>
                <ArrowRight
                  className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-semibold text-foreground">
                  {t("dashboard.quickActions.appearanceTitle", {
                    defaultValue: "Theme & Style Studio",
                  })}
                </p>
                <p className="text-xs text-muted-foreground">
                  {t("dashboard.quickActions.appearanceDescription", {
                    defaultValue:
                      "Customize colors, presets, density, and sidebar style.",
                  })}
                </p>
              </div>
            </Link>

            <Link
              to="/profile"
              className="group flex flex-col justify-between gap-4 rounded-xl border border-border/80 bg-muted/25 p-4 text-start transition-all hover:border-primary/40 hover:bg-accent/50"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-info/10 text-info">
                  <UserCircle className="size-5" aria-hidden="true" />
                </span>
                <ArrowRight
                  className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-semibold text-foreground">
                  {t("dashboard.quickActions.profileTitle", {
                    defaultValue: "Account & Profile",
                  })}
                </p>
                <p className="text-xs text-muted-foreground">
                  {t("dashboard.quickActions.profileDescription", {
                    defaultValue:
                      "Update personal information, avatar, and password.",
                  })}
                </p>
              </div>
            </Link>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-border/80 shadow-xs">
          <CardHeader className="text-start">
            <CardTitle className="flex items-center gap-2 text-base">
              <CheckCircle2 className="size-4 text-success" aria-hidden="true" />
              <span>
                {t("dashboard.starterGuide.title", {
                  defaultValue: "Starter Guide",
                })}
              </span>
            </CardTitle>
            <CardDescription className="text-xs">
              {t("dashboard.starterGuide.description", {
                defaultValue:
                  "Recommended steps when launching a new client dashboard.",
              })}
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-2.5">
            {checklistItems.map((item, index) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-xl border border-border/70 bg-muted/20 px-3.5 py-2.5 text-start"
              >
                <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[11px] font-bold text-primary tabular-nums">
                  {index + 1}
                </span>
                <p className="text-xs leading-relaxed text-foreground">
                  {item}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
