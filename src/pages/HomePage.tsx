import { useMemo, useState, type JSX } from "react";
import {
  Activity,
  ArrowRight,
  DollarSign,
  LayoutDashboard,
  Palette,
  ShoppingBag,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { KpiStatCard } from "@/components/dashboard/KpiStatCard";
import { PageHeader } from "@/components/layout/PageHeader";
import {
  SegmentedControl,
  StaggerGroup,
  StaggerItem,
  type SegmentedOption,
} from "@/components/motion/MotionPrimitives";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

type RangeKey = "7d" | "30d" | "90d" | "1y";

interface ChartPoint {
  label: string;
  revenue: number;
  activity: number;
}

const CHART_DATA: Record<RangeKey, readonly ChartPoint[]> = {
  "7d": [
    { label: "Mon", revenue: 6420, activity: 48 },
    { label: "Tue", revenue: 7180, activity: 56 },
    { label: "Wed", revenue: 6890, activity: 52 },
    { label: "Thu", revenue: 8340, activity: 67 },
    { label: "Fri", revenue: 9120, activity: 74 },
    { label: "Sat", revenue: 8760, activity: 69 },
    { label: "Sun", revenue: 9540, activity: 79 },
  ],
  "30d": [
    { label: "W1", revenue: 28400, activity: 214 },
    { label: "W2", revenue: 32950, activity: 248 },
    { label: "W3", revenue: 31120, activity: 236 },
    { label: "W4", revenue: 38640, activity: 291 },
    { label: "W5", revenue: 41280, activity: 312 },
    { label: "W6", revenue: 45231, activity: 342 },
  ],
  "90d": [
    { label: "Jan", revenue: 84200, activity: 618 },
    { label: "Feb", revenue: 91600, activity: 674 },
    { label: "Mar", revenue: 103450, activity: 749 },
    { label: "Apr", revenue: 98800, activity: 712 },
    { label: "May", revenue: 112900, activity: 824 },
    { label: "Jun", revenue: 124600, activity: 891 },
  ],
  "1y": [
    { label: "Q1", revenue: 279250, activity: 2041 },
    { label: "Q2", revenue: 336300, activity: 2427 },
    { label: "Q3", revenue: 368900, activity: 2684 },
    { label: "Q4", revenue: 421500, activity: 3042 },
  ],
};

type OrderStatus = "completed" | "processing" | "pending" | "shipped";

interface RecentOrderRow {
  id: string;
  customer: string;
  date: string;
  amount: string;
  status: OrderStatus;
}

const RECENT_ORDERS: readonly RecentOrderRow[] = [
  {
    id: "#ORD-4821",
    customer: "Layla Al-Harbi",
    date: "Today, 10:24",
    amount: "$1,240.00",
    status: "completed",
  },
  {
    id: "#ORD-4820",
    customer: "Omar Mansour",
    date: "Today, 09:42",
    amount: "$685.50",
    status: "processing",
  },
  {
    id: "#ORD-4819",
    customer: "Sara Al-Qahtani",
    date: "Yesterday",
    amount: "$2,190.00",
    status: "shipped",
  },
  {
    id: "#ORD-4818",
    customer: "Youssef Nabil",
    date: "Yesterday",
    amount: "$430.00",
    status: "pending",
  },
  {
    id: "#ORD-4817",
    customer: "Nora Al-Sudairi",
    date: "2 days ago",
    amount: "$950.25",
    status: "completed",
  },
];

const STATUS_BADGE_VARIANT: Record<
  OrderStatus,
  "default" | "secondary" | "outline"
> = {
  completed: "default",
  shipped: "secondary",
  processing: "outline",
  pending: "outline",
};

const TEAM_INITIALS = ["LA", "OM", "SQ", "YN", "NS"] as const;

interface ChartTooltipPayloadItem {
  name?: string;
  value?: number;
  dataKey?: string;
  color?: string;
}

interface CustomTooltipProps {
  active?: boolean;
  label?: string;
  payload?: ChartTooltipPayloadItem[];
  revenueLabel: string;
  activityLabel: string;
}

function RevenueChartTooltip({
  active,
  label,
  payload,
  revenueLabel,
  activityLabel,
}: CustomTooltipProps): JSX.Element | null {
  if (!active || !payload || payload.length === 0) {
    return null;
  }

  return (
    <div className="apple-card rounded-xl border border-border/80 px-3.5 py-2.5 shadow-md">
      <p className="mb-1.5 text-xs font-semibold text-foreground">{label}</p>
      <div className="space-y-1">
        {payload.map((entry) => {
          const isRevenue = entry.dataKey === "revenue";
          const formatted = isRevenue
            ? `$${Number(entry.value ?? 0).toLocaleString()}`
            : Number(entry.value ?? 0).toLocaleString();

          return (
            <div
              key={String(entry.dataKey)}
              className="flex items-center justify-between gap-4 text-xs"
            >
              <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                <span
                  className="size-2 rounded-full"
                  style={{ backgroundColor: entry.color }}
                />
                {isRevenue ? revenueLabel : activityLabel}
              </span>
              <span className="font-semibold text-foreground tabular-nums">
                {formatted}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function HomePage(): JSX.Element {
  const { t } = useTranslation("common");
  const [range, setRange] = useState<RangeKey>("30d");

  const rangeOptions = useMemo<readonly SegmentedOption<RangeKey>[]>(
    () => [
      { value: "7d", label: t("home.ranges.7d", { defaultValue: "7d" }) },
      { value: "30d", label: t("home.ranges.30d", { defaultValue: "30d" }) },
      { value: "90d", label: t("home.ranges.90d", { defaultValue: "90d" }) },
      { value: "1y", label: t("home.ranges.1y", { defaultValue: "1y" }) },
    ],
    [t]
  );

  const chartSeries = CHART_DATA[range];

  const goals = [
    {
      label: t("home.goals.revenueGoal", {
        defaultValue: "Quarterly revenue target",
      }),
      value: 82,
    },
    {
      label: t("home.goals.fulfillmentGoal", {
        defaultValue: "On-time fulfillment rate",
      }),
      value: 94,
    },
    {
      label: t("home.goals.satisfactionGoal", {
        defaultValue: "Customer satisfaction score",
      }),
      value: 89,
    },
  ];

  return (
    <StaggerGroup className="min-w-0 space-y-6">
      <StaggerItem>
        <PageHeader
          title={t("dashboard.welcomeTitle", {
            defaultValue: "Welcome to Dashboard",
          })}
          description={t("dashboard.welcomeDescription", {
            defaultValue:
              "Overview of key performance indicators and operational activity.",
          })}
          icon={LayoutDashboard}
          actions={
            <>
              <Button variant="outline" size="sm" asChild>
                <Link to="/customers">
                  <Users className="me-1.5 size-4" aria-hidden="true" />
                  <span>
                    {t("home.quickLinks.customers", {
                      defaultValue: "Customers",
                    })}
                  </span>
                </Link>
              </Button>
              <Button size="sm" asChild>
                <Link to="/orders">
                  <ShoppingBag className="me-1.5 size-4" aria-hidden="true" />
                  <span>
                    {t("home.quickLinks.orders", {
                      defaultValue: "View Orders",
                    })}
                  </span>
                </Link>
              </Button>
            </>
          }
        />
      </StaggerItem>

      {/* 4-Card Apple Bento KPI Strip */}
      <StaggerItem>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <KpiStatCard
            variant="featured"
            label={t("home.kpi.revenue", { defaultValue: "Total Revenue" })}
            value="$45,231"
            trend={t("home.kpi.revenueTrend", { defaultValue: "+12.4%" })}
            trendDirection="up"
            hint={t("home.kpi.revenueHint", {
              defaultValue: "Compared to previous period",
            })}
            icon={DollarSign}
          />
          <KpiStatCard
            tone="warning"
            label={t("home.kpi.orders", { defaultValue: "Active Orders" })}
            value="342"
            trend={t("home.kpi.ordersTrend", { defaultValue: "+6.8%" })}
            trendDirection="up"
            hint={t("home.kpi.ordersHint", {
              defaultValue: "Orders in processing & transit",
            })}
            icon={ShoppingBag}
          />
          <KpiStatCard
            tone="primary"
            label={t("home.kpi.customers", {
              defaultValue: "Total Customers",
            })}
            value="1,284"
            trend={t("home.kpi.customersTrend", { defaultValue: "+9.2%" })}
            trendDirection="up"
            hint={t("home.kpi.customersHint", {
              defaultValue: "New and returning accounts",
            })}
            icon={Users}
          />
          <KpiStatCard
            tone="success"
            label={t("home.kpi.conversion", {
              defaultValue: "Conversion Rate",
            })}
            value="3.6%"
            trend={t("home.kpi.conversionTrend", { defaultValue: "+0.4%" })}
            trendDirection="up"
            hint={t("home.kpi.conversionHint", {
              defaultValue: "Checkout completion average",
            })}
            icon={Activity}
          />
        </div>
      </StaggerItem>

      {/* Interactive Revenue & Activity Chart */}
      <StaggerItem>
        <Card className="apple-card min-w-0 rounded-2xl">
          <CardHeader className="flex flex-col gap-3 text-start sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0 space-y-1">
              <CardTitle className="flex items-center gap-2 text-base">
                <TrendingUp
                  className="size-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span>
                  {t("home.revenue.title", {
                    defaultValue: "Revenue & Activity",
                  })}
                </span>
              </CardTitle>
              <CardDescription className="text-xs">
                {t("home.revenue.description", {
                  defaultValue:
                    "Track revenue momentum and order activity across timeframes.",
                })}
              </CardDescription>
            </div>

            <SegmentedControl
              options={rangeOptions}
              value={range}
              onChange={setRange}
              layoutId="home-revenue-range"
              ariaLabel={t("home.revenue.rangeLabel", {
                defaultValue: "Select chart timeframe",
              })}
              className="w-fit shrink-0"
            />
          </CardHeader>

          <CardContent className="min-w-0 pt-2">
            <div className="h-[260px] w-full min-w-0 sm:h-[310px]" dir="ltr">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={[...chartSeries]}
                  margin={{ top: 8, right: 12, left: 0, bottom: 0 }}
                >
                  <defs>
                    <linearGradient
                      id="homeRevenueGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="5%"
                        stopColor="var(--primary)"
                        stopOpacity={0.28}
                      />
                      <stop
                        offset="95%"
                        stopColor="var(--primary)"
                        stopOpacity={0.02}
                      />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    vertical={false}
                    stroke="var(--border)"
                    strokeDasharray="3 3"
                  />
                  <XAxis
                    dataKey="label"
                    tickLine={false}
                    axisLine={false}
                    tick={{
                      fill: "var(--muted-foreground)",
                      fontSize: 12,
                    }}
                    dy={8}
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    width={52}
                    tick={{
                      fill: "var(--muted-foreground)",
                      fontSize: 12,
                    }}
                    tickFormatter={(value: number) =>
                      value >= 1000 ? `$${Math.round(value / 1000)}k` : `$${value}`
                    }
                  />
                  <Tooltip
                    cursor={{
                      stroke: "var(--border)",
                      strokeWidth: 1,
                    }}
                    content={
                      <RevenueChartTooltip
                        revenueLabel={t("home.revenue.seriesRevenue", {
                          defaultValue: "Revenue",
                        })}
                        activityLabel={t("home.revenue.seriesActivity", {
                          defaultValue: "Activity",
                        })}
                      />
                    }
                  />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="var(--primary)"
                    strokeWidth={2.25}
                    fill="url(#homeRevenueGradient)"
                    activeDot={{ r: 5, strokeWidth: 0, fill: "var(--primary)" }}
                  />
                  <Area
                    type="monotone"
                    dataKey="activity"
                    stroke="var(--info)"
                    strokeWidth={1.75}
                    fillOpacity={0}
                    activeDot={{ r: 4, strokeWidth: 0, fill: "var(--info)" }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </StaggerItem>

      {/* Bottom 2-Column Bento Row */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <StaggerItem className="min-w-0 lg:col-span-7">
          <Card className="apple-card h-full rounded-2xl">
            <CardHeader className="flex flex-row items-start justify-between gap-3 text-start">
              <div className="min-w-0 space-y-1">
                <CardTitle className="flex items-center gap-2 text-base">
                  <ShoppingBag
                    className="size-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>
                    {t("home.recentOrders.title", {
                      defaultValue: "Recent Orders",
                    })}
                  </span>
                </CardTitle>
                <CardDescription className="text-xs">
                  {t("home.recentOrders.description", {
                    defaultValue:
                      "Latest customer purchases and fulfillment status.",
                  })}
                </CardDescription>
              </div>

              <Button
                variant="ghost"
                size="sm"
                className="shrink-0 gap-1 text-xs"
                asChild
              >
                <Link to="/orders">
                  <span>
                    {t("home.recentOrders.viewAll", {
                      defaultValue: "View all",
                    })}
                  </span>
                  <ArrowRight
                    className="size-3.5 rtl:rotate-180"
                    aria-hidden="true"
                  />
                </Link>
              </Button>
            </CardHeader>

            <CardContent className="space-y-2">
              {RECENT_ORDERS.map((order) => (
                <Link
                  key={order.id}
                  to="/orders"
                  className="group flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border/60 bg-muted/20 px-3.5 py-2.5 text-start transition-colors hover:border-primary/35 hover:bg-accent/45"
                >
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-semibold text-foreground tabular-nums">
                        {order.id}
                      </span>
                      <span className="truncate text-sm font-medium text-foreground">
                        {order.customer}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">{order.date}</p>
                  </div>

                  <div className="flex shrink-0 items-center gap-3">
                    <Badge variant={STATUS_BADGE_VARIANT[order.status]}>
                      {t(`home.statuses.${order.status}`, {
                        defaultValue: order.status,
                      })}
                    </Badge>
                    <span className="min-w-[4.5rem] text-end text-sm font-semibold text-foreground tabular-nums">
                      {order.amount}
                    </span>
                  </div>
                </Link>
              ))}
            </CardContent>
          </Card>
        </StaggerItem>

        <StaggerItem className="min-w-0 lg:col-span-5">
          <Card className="apple-card flex h-full flex-col rounded-2xl">
            <CardHeader className="text-start">
              <CardTitle className="flex items-center gap-2 text-base">
                <Target
                  className="size-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span>
                  {t("home.goals.title", {
                    defaultValue: "Performance Goals",
                  })}
                </span>
              </CardTitle>
              <CardDescription className="text-xs">
                {t("home.goals.description", {
                  defaultValue: "Quarterly targets and workspace shortcuts.",
                })}
              </CardDescription>
            </CardHeader>

            <CardContent className="flex flex-1 flex-col justify-between gap-5">
              <div className="space-y-4">
                {goals.map((goal) => (
                  <div key={goal.label} className="space-y-1.5 text-start">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-medium text-foreground">
                        {goal.label}
                      </span>
                      <span className="font-semibold text-muted-foreground tabular-nums">
                        {goal.value}%
                      </span>
                    </div>
                    <Progress value={goal.value} aria-label={goal.label} />
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between gap-3 rounded-xl border border-border/60 bg-muted/20 px-3.5 py-2.5">
                <div className="text-start">
                  <p className="text-xs font-semibold text-foreground">
                    {t("home.goals.teamLabel", {
                      defaultValue: "Active operators",
                    })}
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    {t("home.goals.teamCount", {
                      defaultValue: "14 members online",
                    })}
                  </p>
                </div>

                <div className="flex -space-x-2 rtl:space-x-reverse">
                  {TEAM_INITIALS.map((initials) => (
                    <Avatar
                      key={initials}
                      className="size-8 ring-2 ring-background"
                    >
                      <AvatarFallback className="bg-primary/10 text-[10px] font-semibold text-primary">
                        {initials}
                      </AvatarFallback>
                    </Avatar>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <Link
                  to="/appearance"
                  className="group flex items-center justify-between gap-2 rounded-xl border border-border/70 bg-muted/25 px-3.5 py-2.5 text-start text-xs font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-accent/50"
                >
                  <span className="inline-flex min-w-0 items-center gap-2">
                    <Palette
                      className="size-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span className="truncate">
                      {t("home.goals.customizeTheme", {
                        defaultValue: "Customize theme",
                      })}
                    </span>
                  </span>
                  <ArrowRight
                    className="size-3.5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  to="/customers"
                  className="group flex items-center justify-between gap-2 rounded-xl border border-border/70 bg-muted/25 px-3.5 py-2.5 text-start text-xs font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-accent/50"
                >
                  <span className="inline-flex min-w-0 items-center gap-2">
                    <Users
                      className="size-4 shrink-0 text-info"
                      aria-hidden="true"
                    />
                    <span className="truncate">
                      {t("home.goals.manageCustomers", {
                        defaultValue: "Manage customers",
                      })}
                    </span>
                  </span>
                  <ArrowRight
                    className="size-3.5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </CardContent>
          </Card>
        </StaggerItem>
      </div>
    </StaggerGroup>
  );
}
