import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Cell,
  PieChart,
  Pie,
} from "recharts";
import { Coffee, Clock, Leaf, TrendingUp, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { StatCard, Pill } from "./primitives";

const hourly = [
  { h: "7a", cups: 32 },
  { h: "8a", cups: 78 },
  { h: "9a", cups: 64 },
  { h: "10a", cups: 41 },
  { h: "11a", cups: 36 },
  { h: "12p", cups: 58 },
  { h: "1p", cups: 49 },
  { h: "2p", cups: 38 },
  { h: "3p", cups: 44 },
  { h: "4p", cups: 29 },
  { h: "5p", cups: 22 },
  { h: "6p", cups: 14 },
];

const drinkMix = [
  { name: "Espresso", value: 28 },
  { name: "Latte", value: 42 },
  { name: "Cappuccino", value: 18 },
  { name: "Filter", value: 12 },
];

const weekly = [
  { d: "Mon", r: 1240 },
  { d: "Tue", r: 1380 },
  { d: "Wed", r: 1620 },
  { d: "Thu", r: 1510 },
  { d: "Fri", r: 2010 },
  { d: "Sat", r: 2480 },
  { d: "Sun", r: 1980 },
];

const stats = [
  {
    label: "Cups today",
    value: 468,
    suffix: "",
    delta: "+12.4%",
    up: true,
    icon: Coffee,
    accent: "oklch(0.68 0.17 50)",
    spark: [22, 31, 28, 36, 41, 52, 48, 56, 62],
  },
  {
    label: "Revenue",
    value: 42480,
    prefix: "",
    suffix: " EGP",
    delta: "+8.1%",
    up: true,
    icon: TrendingUp,
    accent: "oklch(0.62 0.14 290)",
    spark: [12, 18, 16, 22, 26, 24, 30, 34, 42],
  },
  {
    label: "Avg. wait",
    value: 3.7,
    suffix: "m",
    decimals: 1,
    delta: "-22s",
    up: true,
    icon: Clock,
    accent: "oklch(0.78 0.15 70)",
    spark: [6, 5.4, 5, 4.6, 4.4, 4.1, 3.9, 3.8, 3.7],
  },
  {
    label: "New regulars",
    value: 27,
    delta: "+5",
    up: true,
    icon: Users,
    accent: "oklch(0.68 0.10 195)",
    spark: [4, 6, 5, 8, 10, 14, 18, 22, 27],
  },
];

const pieColors = [
  "oklch(0.52 0.095 55)",
  "oklch(0.22 0.025 45)",
  "oklch(0.62 0.08 60)",
  "oklch(0.78 0.05 75)",
];

export function Overview() {
  return (
    <div className="space-y-6">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-3xl gradient-ink text-cream p-8 md:p-10 anim-fade-up">
        <div className="absolute inset-0 gradient-mesh opacity-60 pointer-events-none" />
        <div
          className="absolute inset-0 opacity-[0.08] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, var(--cream) 1px, transparent 0)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="relative flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <Pill tone="sage" className="bg-white/10 text-cream backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-[oklch(0.78_0.15_70)] anim-pulse-glow" />
              Live · 09:14
            </Pill>
            <h1 className="font-display text-5xl md:text-6xl mt-4 leading-[0.95]">
              The bar is <span className="text-gradient-sunrise">humming</span>.
            </h1>
            <p className="text-warm-300 text-sm mt-3 max-w-md">
              468 cups pulled, 27 new regulars, and the Yirgacheffe is on its second batch — synced
              live with the Baristas customer app.
            </p>
          </div>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <StatCard
            key={s.label}
            label={s.label}
            value={s.value}
            prefix={s.prefix}
            suffix={s.suffix}
            decimals={s.decimals}
            delta={s.delta}
            positive={s.up}
            spark={s.spark}
            icon={s.icon}
            accent={s.accent}
            className={cn(`[animation-delay:${i * 80}ms]`)}
          />
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 premium-card p-6 anim-fade-up">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                Cups by hour
              </div>
              <div className="font-display text-2xl mt-1">Today's flow</div>
            </div>
            <div className="flex gap-1 text-xs">
              {["Today", "Week", "Month"].map((t, i) => (
                <button
                  key={t}
                  className={cn(
                    "px-3 py-1.5 rounded-full border transition-all",
                    i === 0
                      ? "bg-ink text-cream border-ink"
                      : "border-border text-muted-foreground hover:text-ink",
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={hourly} margin={{ left: -20, right: 0, top: 5, bottom: 0 }}>
              <defs>
                <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.68 0.17 50)" stopOpacity={0.55} />
                  <stop offset="100%" stopColor="oklch(0.68 0.17 50)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="g1Stroke" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="oklch(0.56 0.115 55)" />
                  <stop offset="100%" stopColor="oklch(0.78 0.15 70)" />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="oklch(0.88 0.022 70)" vertical={false} />
              <XAxis
                dataKey="h"
                stroke="oklch(0.50 0.028 55)"
                fontSize={11}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="oklch(0.50 0.028 55)"
                fontSize={11}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                contentStyle={{
                  background: "oklch(0.18 0.025 45)",
                  border: "none",
                  borderRadius: 14,
                  color: "oklch(0.97 0.022 80)",
                  fontSize: 12,
                  boxShadow: "0 20px 50px -20px rgba(0,0,0,0.4)",
                }}
              />
              <Area
                type="monotone"
                dataKey="cups"
                stroke="url(#g1Stroke)"
                strokeWidth={3}
                fill="url(#g1)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="premium-card p-6 anim-fade-up">
          <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            Drink mix
          </div>
          <div className="font-display text-2xl mt-1">What they ordered</div>
          <div className="mt-2">
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie
                  data={drinkMix}
                  dataKey="value"
                  innerRadius={48}
                  outerRadius={75}
                  paddingAngle={2}
                  stroke="none"
                >
                  {drinkMix.map((_, i) => (
                    <Cell key={i} fill={pieColors[i]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-2">
            {drinkMix.map((d, i) => (
              <div key={d.name} className="flex items-center gap-2 text-xs">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: pieColors[i] }} />
                <span className="text-muted-foreground">{d.name}</span>
                <span className="ml-auto font-medium tabular">{d.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Weekly + live feed */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 premium-card p-6 anim-fade-up">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                Weekly revenue
              </div>
              <div className="font-display text-2xl mt-1 tabular">
                228,400 EGP{" "}
                <Pill tone="success" className="ml-2 align-middle">
                  +14.8%
                </Pill>
              </div>
            </div>
            <Leaf className="h-5 w-5 text-brand" />
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={weekly} margin={{ left: -20, right: 0, top: 5, bottom: 0 }}>
              <defs>
                <linearGradient id="bar1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.78 0.15 70)" />
                  <stop offset="100%" stopColor="oklch(0.68 0.17 50)" />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="oklch(0.88 0.022 70)" vertical={false} />
              <XAxis
                dataKey="d"
                stroke="oklch(0.50 0.028 55)"
                fontSize={11}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="oklch(0.50 0.028 55)"
                fontSize={11}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                cursor={{ fill: "oklch(0.94 0.020 72 / 0.6)", radius: 12 }}
                contentStyle={{
                  background: "oklch(0.18 0.025 45)",
                  border: "none",
                  borderRadius: 14,
                  color: "oklch(0.97 0.022 80)",
                  fontSize: 12,
                }}
              />
              <Bar dataKey="r" radius={[10, 10, 4, 4]}>
                {weekly.map((_, i) => (
                  <Cell key={i} fill={i === 5 ? "url(#bar1)" : "oklch(0.32 0.04 50)"} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <LiveQueue />
      </div>
    </div>
  );
}

function LiveQueue() {
  const orders = [
    { id: "#A-238", drink: "Double Flat White", who: "Sara K.", min: 0, status: "pulling" },
    { id: "#A-237", drink: "Iced Latte, no sugar", who: "Tom B.", min: 1, status: "queued" },
    { id: "#A-236", drink: "Cappuccino + Croissant", who: "Liu W.", min: 2, status: "queued" },
    { id: "#A-235", drink: "Espresso Macchiato", who: "Maya R.", min: 4, status: "ready" },
    { id: "#A-234", drink: "Spanish Latte", who: "Jonas P.", min: 5, status: "ready" },
  ];
  return (
    <div className="premium-card p-6 anim-fade-up">
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            Live queue
          </div>
          <div className="font-display text-2xl mt-1">At the bar</div>
        </div>
        <Pill tone="success">
          <span className="h-1.5 w-1.5 rounded-full bg-[oklch(0.55_0.14_150)] anim-pulse-glow" />{" "}
          Live
        </Pill>
      </div>
      <ul className="space-y-3">
        {orders.map((o) => (
          <li key={o.id} className="flex items-center gap-3">
            <div
              className={cn(
                "h-10 w-10 rounded-2xl flex items-center justify-center text-[10px] font-semibold tabular",
                o.status === "pulling" && "bg-brand text-ink",
                o.status === "queued" && "bg-warm-100 text-ink",
                o.status === "ready" && "bg-ink text-cream",
              )}
            >
              {o.id.slice(1)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium truncate">{o.drink}</div>
              <div className="text-xs text-muted-foreground">
                {o.who} · {o.min === 0 ? "now" : `${o.min}m ago`}
              </div>
            </div>
            <Pill
              tone={o.status === "pulling" ? "amber" : o.status === "queued" ? "default" : "ink"}
            >
              {o.status}
            </Pill>
          </li>
        ))}
      </ul>
    </div>
  );
}
