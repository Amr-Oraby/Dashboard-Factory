import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { Activity, DollarSign, ShoppingBag, Users } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface KpiStatCard {
  key: string;
  label: string;
  value: string;
  change: string;
  icon: ReactNode;
}

export function HomePage() {
  const { t } = useTranslation("common");

  const stats: KpiStatCard[] = [
    {
      key: "totalUsers",
      label: t("dashboard.kpi.users", { defaultValue: "Total Users" }),
      value: "1,284",
      change: t("dashboard.kpi.usersChange", {
        defaultValue: "+12.5% from last month",
      }),
      icon: <Users className="h-4 w-4 text-muted-foreground" />,
    },
    {
      key: "revenue",
      label: t("dashboard.kpi.revenue", { defaultValue: "Total Revenue" }),
      value: "$45,231",
      change: t("dashboard.kpi.revenueChange", {
        defaultValue: "+8.2% from last month",
      }),
      icon: <DollarSign className="h-4 w-4 text-muted-foreground" />,
    },
    {
      key: "orders",
      label: t("dashboard.kpi.orders", { defaultValue: "Active Orders" }),
      value: "342",
      change: t("dashboard.kpi.ordersChange", {
        defaultValue: "+4.1% from last month",
      }),
      icon: <ShoppingBag className="h-4 w-4 text-muted-foreground" />,
    },
    {
      key: "activity",
      label: t("dashboard.kpi.activity", { defaultValue: "Conversion Rate" }),
      value: "3.6%",
      change: t("dashboard.kpi.activityChange", {
        defaultValue: "+0.4% from last month",
      }),
      icon: <Activity className="h-4 w-4 text-muted-foreground" />,
    },
  ];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="text-start">
          <CardTitle className="text-2xl font-semibold">
            {t("dashboard.welcomeTitle", {
              defaultValue: "Welcome to Dashboard",
            })}
          </CardTitle>
          <CardDescription>
            {t("dashboard.welcomeDescription", {
              defaultValue:
                "Overview of key performance indicators and operational activity.",
            })}
          </CardDescription>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.key}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 text-start">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.label}
              </CardTitle>
              <div className="ms-2 shrink-0">{stat.icon}</div>
            </CardHeader>
            <CardContent className="text-start">
              <div className="text-2xl font-bold text-foreground">
                {stat.value}
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                {stat.change}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
