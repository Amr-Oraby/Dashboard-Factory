import { useMemo, useState, type JSX } from "react";
import {
  Activity,
  ArrowRight,
  CalendarCheck2,
  Clock,
  DollarSign,
  Gauge,
  LayoutDashboard,
  Layers,
  PieChart as PieChartIcon,
  Radio,
  ShoppingBag,
  TrendingUp,
  Users,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import {
  ChartCard,
  DonutChart,
  GradientAreaChart,
  HorizontalBarChart,
  PillBarChart,
  RadialGaugeChart,
  SparklineCard,
  StackedBarChart,
  type ChartDatum,
  type ChartSeriesConfig,
  type HorizontalBarItem,
  type PieChartDatum,
  type RadialGaugeItem,
  type SparklinePoint,
} from "@/components/charts";
import { KpiStatCard } from "@/components/dashboard/KpiStatCard";
import { PageHeader } from "@/components/layout/PageHeader";
import {
  SegmentedControl,
  StaggerGroup,
  StaggerItem,
  type SegmentedOption,
} from "@/components/motion/MotionPrimitives";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type RangeKey = "7d" | "30d" | "90d" | "1y";

const CHART_DATA: Record<RangeKey, readonly ChartDatum[]> = {
  "7d": [
    { label: "Mon", revenue: 6420, activity: 4800 },
    { label: "Tue", revenue: 7180, activity: 5600 },
    { label: "Wed", revenue: 6890, activity: 5200 },
    { label: "Thu", revenue: 8340, activity: 6700 },
    { label: "Fri", revenue: 9120, activity: 7400 },
    { label: "Sat", revenue: 8760, activity: 6900 },
    { label: "Sun", revenue: 9540, activity: 7900 },
  ],
  "30d": [
    { label: "W1", revenue: 28400, activity: 21400 },
    { label: "W2", revenue: 32950, activity: 24800 },
    { label: "W3", revenue: 31120, activity: 23600 },
    { label: "W4", revenue: 38640, activity: 29100 },
    { label: "W5", revenue: 41280, activity: 31200 },
    { label: "W6", revenue: 45231, activity: 34200 },
  ],
  "90d": [
    { label: "Jan", revenue: 84200, activity: 61800 },
    { label: "Feb", revenue: 91600, activity: 67400 },
    { label: "Mar", revenue: 103450, activity: 74900 },
    { label: "Apr", revenue: 98800, activity: 71200 },
    { label: "May", revenue: 112900, activity: 82400 },
    { label: "Jun", revenue: 124600, activity: 89100 },
  ],
  "1y": [
    { label: "Q1", revenue: 279250, activity: 204100 },
    { label: "Q2", revenue: 336300, activity: 242700 },
    { label: "Q3", revenue: 368900, activity: 268400 },
    { label: "Q4", revenue: 421500, activity: 304200 },
  ],
};

const BOOKINGS_BY_DAY: readonly ChartDatum[] = [
  { label: "Sat", confirmed: 68, cancelled: 12 },
  { label: "Sun", confirmed: 82, cancelled: 14 },
  { label: "Mon", confirmed: 59, cancelled: 9 },
  { label: "Tue", confirmed: 74, cancelled: 11 },
  { label: "Wed", confirmed: 91, cancelled: 16 },
  { label: "Thu", confirmed: 96, cancelled: 13 },
  { label: "Fri", confirmed: 85, cancelled: 10 },
];

const STACKED_VOLUME_DATA: readonly ChartDatum[] = [
  { label: "W1", completed: 140, inProgress: 42, pending: 18 },
  { label: "W2", completed: 168, inProgress: 38, pending: 22 },
  { label: "W3", completed: 155, inProgress: 51, pending: 14 },
  { label: "W4", completed: 192, inProgress: 44, pending: 19 },
  { label: "W5", completed: 210, inProgress: 39, pending: 16 },
  { label: "W6", completed: 228, inProgress: 46, pending: 12 },
];

const SPARK_AOV: readonly SparklinePoint[] = [
  { label: "Mon", value: 112 },
  { label: "Tue", value: 124 },
  { label: "Wed", value: 118 },
  { label: "Thu", value: 136 },
  { label: "Fri", value: 142 },
  { label: "Sat", value: 139 },
  { label: "Sun", value: 148 },
];

const SPARK_LIVE: readonly SparklinePoint[] = [
  { label: "10:00", value: 240 },
  { label: "10:15", value: 318 },
  { label: "10:30", value: 295 },
  { label: "10:45", value: 412 },
  { label: "11:00", value: 386 },
  { label: "11:15", value: 458 },
  { label: "11:30", value: 482 },
];

const SPARK_BOOKINGS: readonly SparklinePoint[] = [
  { label: "W1", value: 68 },
  { label: "W2", value: 74 },
  { label: "W3", value: 72 },
  { label: "W4", value: 81 },
  { label: "W5", value: 85 },
  { label: "W6", value: 89 },
];

const SPARK_SLA: readonly SparklinePoint[] = [
  { label: "Mon", value: 24 },
  { label: "Tue", value: 21 },
  { label: "Wed", value: 22 },
  { label: "Thu", value: 19 },
  { label: "Fri", value: 17 },
  { label: "Sat", value: 16 },
  { label: "Sun", value: 14 },
];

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

  const revenueSeries = useMemo<readonly ChartSeriesConfig[]>(
    () => [
      {
        key: "revenue",
        label: t("home.revenue.seriesRevenue", { defaultValue: "Revenue" }),
        tone: "primary",
        fillOpacity: 0.28,
      },
      {
        key: "activity",
        label: t("home.revenue.seriesActivity", { defaultValue: "Activity" }),
        tone: "info",
        fillOpacity: 0.1,
        strokeWidth: 2,
      },
    ],
    [t]
  );

  const categoryData = useMemo<readonly PieChartDatum[]>(
    () => [
      {
        name: t("home.charts.categories.electronics", {
          defaultValue: "Electronics",
        }),
        value: 4200,
        tone: "primary",
      },
      {
        name: t("home.charts.categories.fashion", { defaultValue: "Fashion" }),
        value: 2850,
        tone: "accent",
      },
      {
        name: t("home.charts.categories.home", {
          defaultValue: "Home & Living",
        }),
        value: 1940,
        tone: "info",
      },
      {
        name: t("home.charts.categories.services", {
          defaultValue: "Services",
        }),
        value: 1520,
        tone: "success",
      },
    ],
    [t]
  );

  const bookingSeries = useMemo<readonly ChartSeriesConfig[]>(
    () => [
      {
        key: "confirmed",
        label: t("home.charts.bookingsPeak.confirmed", {
          defaultValue: "Confirmed",
        }),
        tone: "primary",
      },
      {
        key: "cancelled",
        label: t("home.charts.bookingsPeak.cancelled", {
          defaultValue: "Cancelled",
        }),
        tone: "warning",
      },
    ],
    [t]
  );

  const slaData = useMemo<readonly RadialGaugeItem[]>(
    () => [
      {
        name: t("home.charts.sla.onTime", { defaultValue: "On-Time Delivery" }),
        value: 94,
        tone: "primary",
      },
      {
        name: t("home.charts.sla.firstResponse", {
          defaultValue: "First Response",
        }),
        value: 89,
        tone: "accent",
      },
      {
        name: t("home.charts.sla.resolution", {
          defaultValue: "First-Call Fix",
        }),
        value: 78,
        tone: "info",
      },
      {
        name: t("home.charts.sla.satisfaction", {
          defaultValue: "Customer CSAT",
        }),
        value: 96,
        tone: "success",
      },
    ],
    [t]
  );

  const topChannelsData = useMemo<readonly HorizontalBarItem[]>(
    () => [
      {
        label: t("home.charts.topItems.mobileApp", {
          defaultValue: "Mobile App Store",
        }),
        value: 88,
        displayValue: "$19,420",
        tone: "primary",
      },
      {
        label: t("home.charts.topItems.webStore", {
          defaultValue: "Web Checkout",
        }),
        value: 74,
        displayValue: "$14,880",
        tone: "accent",
      },
      {
        label: t("home.charts.topItems.directBooking", {
          defaultValue: "Direct Bookings",
        }),
        value: 62,
        displayValue: "$9,640",
        tone: "info",
      },
      {
        label: t("home.charts.topItems.marketplace", {
          defaultValue: "Partner Marketplace",
        }),
        value: 46,
        displayValue: "$6,210",
        tone: "success",
      },
      {
        label: t("home.charts.topItems.subscriptions", {
          defaultValue: "Service Plans",
        }),
        value: 34,
        displayValue: "$4,380",
        tone: "warning",
      },
    ],
    [t]
  );

  const bookingsByDayData = useMemo<readonly ChartDatum[]>(
    () =>
      BOOKINGS_BY_DAY.map((item) => ({
        ...item,
        label: t(`home.charts.labels.days.${item.label.toLowerCase()}`, {
          defaultValue: item.label,
        }),
      })),
    [t]
  );

  const stackedVolumeData = useMemo<readonly ChartDatum[]>(
    () =>
      STACKED_VOLUME_DATA.map((item) => {
        const weekNum = item.label.replace(/^W/i, "");
        return {
          ...item,
          label: `${t("home.charts.labels.weekPrefix", { defaultValue: "W" })}${weekNum}`,
        };
      }),
    [t]
  );

  const stackedVolumeSeries = useMemo<readonly ChartSeriesConfig[]>(
    () => [
      {
        key: "completed",
        label: t("home.charts.tickets.completed", {
          defaultValue: "Completed",
        }),
        tone: "success",
      },
      {
        key: "inProgress",
        label: t("home.charts.tickets.inProgress", {
          defaultValue: "In Progress",
        }),
        tone: "info",
      },
      {
        key: "pending",
        label: t("home.charts.tickets.pending", { defaultValue: "Pending" }),
        tone: "warning",
      },
    ],
    [t]
  );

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

      {/* Primary Gradient Area Chart (Reusable ChartCard + GradientAreaChart) */}
      <StaggerItem>
        <ChartCard
          title={t("home.revenue.title", {
            defaultValue: "Revenue & Activity",
          })}
          description={t("home.revenue.description", {
            defaultValue:
              "Track revenue momentum and order activity across timeframes.",
          })}
          icon={TrendingUp}
          legend={revenueSeries.map((s) => ({
            label: s.label,
            color:
              s.tone === "info" ? "var(--info)" : "var(--primary)",
          }))}
          action={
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
          }
        >
          <GradientAreaChart
            data={CHART_DATA[range]}
            series={revenueSeries}
            height={295}
            yAxisFormatter={(value) =>
              value >= 1000 ? `$${Math.round(value / 1000)}k` : `$${value}`
            }
            valueFormatter={(value) => `$${value.toLocaleString()}`}
          />
        </ChartCard>
      </StaggerItem>

      {/* 4-Up Sparkline Cards (E-commerce, Realtime, Bookings, Services) */}
      <StaggerItem>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <SparklineCard
            title={t("home.charts.spark.aovTitle", {
              defaultValue: "Avg. Order Value",
            })}
            value="$148"
            delta="+14.2%"
            trendDirection="up"
            subtitle={t("home.charts.spark.aovSubtitle", {
              defaultValue: "E-commerce checkout average",
            })}
            icon={ShoppingBag}
            tone="primary"
            data={SPARK_AOV}
            valueFormatter={(v) => `$${v}`}
          />
          <SparklineCard
            title={t("home.charts.spark.liveTitle", {
              defaultValue: "Active Sessions",
            })}
            value="482"
            delta="+23.5%"
            trendDirection="up"
            subtitle={t("home.charts.spark.liveSubtitle", {
              defaultValue: "Realtime visitors right now",
            })}
            icon={Radio}
            tone="info"
            data={SPARK_LIVE}
          />
          <SparklineCard
            title={t("home.charts.spark.bookingsTitle", {
              defaultValue: "Booking Fill Rate",
            })}
            value="89%"
            delta="+6.4%"
            trendDirection="up"
            subtitle={t("home.charts.spark.bookingsSubtitle", {
              defaultValue: "Available slots reserved",
            })}
            icon={CalendarCheck2}
            tone="success"
            data={SPARK_BOOKINGS}
            valueFormatter={(v) => `${v}%`}
          />
          <SparklineCard
            title={t("home.charts.spark.slaTitle", {
              defaultValue: "Avg. Response Time",
            })}
            value="14m"
            delta="-18%"
            trendDirection="up"
            subtitle={t("home.charts.spark.slaSubtitle", {
              defaultValue: "Service support SLA",
            })}
            icon={Clock}
            tone="accent"
            data={SPARK_SLA}
            valueFormatter={(v) => `${v}m`}
          />
        </div>
      </StaggerItem>

      {/* Sales by Category Donut */}
      <StaggerItem className="min-w-0">
        <ChartCard
          title={t("home.charts.categories.title", {
            defaultValue: "Sales by Category",
          })}
          description={t("home.charts.categories.description", {
            defaultValue: "Share of total revenue across product lines.",
          })}
          icon={PieChartIcon}
        >
          <DonutChart
            data={categoryData}
            centerValue="$10.5K"
            centerLabel={t("home.charts.categories.centerLabel", {
              defaultValue: "Total Sales",
            })}
            valueFormatter={(v) => `$${v.toLocaleString()}`}
            height={200}
          />
        </ChartCard>
      </StaggerItem>

      {/* 3-Column Bento: Bookings Pill Bars + Service SLA Radial Rings + Top Channels */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        <StaggerItem className="min-w-0">
          <ChartCard
            title={t("home.charts.bookingsPeak.title", {
              defaultValue: "Bookings by Day",
            })}
            description={t("home.charts.bookingsPeak.description", {
              defaultValue: "Confirmed vs cancelled appointments this week.",
            })}
            icon={CalendarCheck2}
            legend={[
              {
                label: t("home.charts.bookingsPeak.confirmed", {
                  defaultValue: "Confirmed",
                }),
                color: "var(--primary)",
              },
              {
                label: t("home.charts.bookingsPeak.cancelled", {
                  defaultValue: "Cancelled",
                }),
                color: "var(--warning)",
              },
            ]}
          >
            <PillBarChart
              data={bookingsByDayData}
              series={bookingSeries}
              barSize={10}
              height={240}
            />
          </ChartCard>
        </StaggerItem>

        <StaggerItem className="min-w-0">
          <ChartCard
            title={t("home.charts.sla.title", {
              defaultValue: "Service SLA Health",
            })}
            description={t("home.charts.sla.description", {
              defaultValue: "On-time completion, response, and CSAT rates.",
            })}
            icon={Gauge}
          >
            <RadialGaugeChart
              data={slaData}
              centerValue="92%"
              height={195}
            />
          </ChartCard>
        </StaggerItem>

        <StaggerItem className="min-w-0 md:col-span-2 xl:col-span-1">
          <ChartCard
            title={t("home.charts.topItems.title", {
              defaultValue: "Top Performing Channels",
            })}
            description={t("home.charts.topItems.description", {
              defaultValue: "Highest converting storefronts and service lines.",
            })}
            icon={TrendingUp}
          >
            <HorizontalBarChart data={topChannelsData} heightClass="h-3.5" />
          </ChartCard>
        </StaggerItem>
      </div>

      {/* Bottom 2-Column Bento Row: Recent Orders & Stacked Volume */}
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
                        <span dir="ltr">{order.id}</span>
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
                      <span dir="ltr">{order.amount}</span>
                    </span>
                  </div>
                </Link>
              ))}
            </CardContent>
          </Card>
        </StaggerItem>

        <StaggerItem className="min-w-0 lg:col-span-5">
          <ChartCard
            title={t("home.charts.tickets.title", {
              defaultValue: "Orders & Tickets Volume",
            })}
            description={t("home.charts.tickets.description", {
              defaultValue: "Stacked weekly breakdown by completion status.",
            })}
            icon={Layers}
            legend={stackedVolumeSeries.map((s) => ({
              label: s.label,
              color:
                s.tone === "success"
                  ? "var(--success)"
                  : s.tone === "info"
                    ? "var(--info)"
                    : "var(--warning)",
            }))}
          >
            <StackedBarChart
              data={stackedVolumeData}
              series={stackedVolumeSeries}
              barSize={22}
              height={265}
            />
          </ChartCard>
        </StaggerItem>
      </div>
    </StaggerGroup>
  );
}
