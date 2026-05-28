import * as React from "react";
import {
  Search,
  Filter,
  Star,
  Crown,
  TrendingUp,
  TrendingDown,
  Users,
  Coffee,
  DollarSign,
  CreditCard,
  Wallet,
  ShoppingCart,
  CalendarDays,
  Mail,
  Phone,
  Award,
  Heart,
  ChevronLeft,
  ChevronRight,
  Save,
  Shield,
  Palette,
  Database,
  KeyRound,
  Sliders,
  Building2,
} from "lucide-react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Legend,
} from "recharts";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import {
  SectionHeader,
  StatCard,
  PremiumButton,
  Pill,
  Sparkline,
  AnimatedCounter,
} from "./primitives";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

/* ====================================================================== */
/* CUSTOMERS                                                              */
/* ====================================================================== */

type Customer = {
  id: string;
  name: string;
  email: string;
  phone: string;
  joined: string;
  visits: number;
  spent: number;
  fav: string;
  loyalty: "VIP" | "Gold" | "Silver" | "New";
  rating: number;
};

const FIRSTS = [
  "Layla",
  "Omar",
  "Nour",
  "Karim",
  "Maya",
  "Yusuf",
  "Salma",
  "Hassan",
  "Jana",
  "Adam",
  "Farida",
  "Tarek",
  "Hana",
  "Ziad",
  "Aisha",
  "Mostafa",
  "Dina",
  "Khaled",
  "Reem",
  "Sami",
];
const LASTS = [
  "Mansour",
  "El-Sayed",
  "Hossam",
  "Fahmy",
  "Rashid",
  "Sabry",
  "Nabil",
  "Selim",
  "Helmy",
  "Ghanem",
  "Maged",
  "Saad",
  "Awad",
  "Tawfik",
  "Zaki",
  "Lotfy",
  "Rifaat",
  "Bahgat",
  "Wahba",
  "Adel",
];
const DRINKS = [
  "Flat White",
  "Spanish Latte",
  "Cappuccino",
  "Mocha Frappe",
  "Macchiato",
  "Iced Latte",
  "Espresso",
  "Latte",
];

function seedCustomers(n: number): Customer[] {
  return Array.from({ length: n }, (_, i) => {
    const name = `${FIRSTS[i % FIRSTS.length]} ${LASTS[(i * 3) % LASTS.length]}`;
    const visits = 6 + ((i * 7) % 140);
    const spent = visits * (70 + ((i * 11) % 90));
    const loyalty: Customer["loyalty"] =
      visits > 100 ? "VIP" : visits > 60 ? "Gold" : visits > 25 ? "Silver" : "New";
    return {
      id: `c${i + 1}`,
      name,
      email: `${name.toLowerCase().replace(/[^a-z]/g, ".")}@mail.com`,
      phone: `+20 1${(i * 137) % 10}${String((i * 7919) % 10000000).padStart(7, "0")}`,
      joined: `2024-${String(((i * 5) % 12) + 1).padStart(2, "0")}-${String(((i * 13) % 27) + 1).padStart(2, "0")}`,
      visits,
      spent,
      fav: DRINKS[i % DRINKS.length],
      loyalty,
      rating: 4 + ((i * 17) % 10) / 10,
    };
  });
}

const customers = seedCustomers(24);

const loyaltyTone: Record<Customer["loyalty"], "amber" | "sage" | "violet" | "default"> = {
  VIP: "amber",
  Gold: "sage",
  Silver: "violet",
  New: "default",
};

export function CustomersPage() {
  const [q, setQ] = React.useState("");
  const [tier, setTier] = React.useState<"all" | Customer["loyalty"]>("all");
  const [page, setPage] = React.useState(1);
  const [sel, setSel] = React.useState<Customer | null>(null);
  const perPage = 8;

  const filtered = customers.filter(
    (c) =>
      (tier === "all" || c.loyalty === tier) &&
      (q === "" ||
        c.name.toLowerCase().includes(q.toLowerCase()) ||
        c.email.includes(q.toLowerCase())),
  );
  const pages = Math.max(1, Math.ceil(filtered.length / perPage));
  const pageItems = filtered.slice((page - 1) * perPage, page * perPage);

  const totalSpent = customers.reduce((a, b) => a + b.spent, 0);
  const vipCount = customers.filter((c) => c.loyalty === "VIP").length;

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Guests · Loyalty"
        title={
          <>
            Your <span className="text-gradient-sage">regulars</span>
          </>
        }
        desc="The faces behind the cups — track loyalty, lifetime value, and what they love."
        actions={
          <>
            <PremiumButton variant="glass" icon={<Filter />}>
              Filters
            </PremiumButton>
            <PremiumButton icon={<Users />}>Invite guest</PremiumButton>
          </>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Active guests"
          value={customers.length}
          delta="+12 this week"
          spark={[8, 12, 14, 18, 20, 22, 24]}
          icon={Users}
          accent="oklch(0.68 0.17 50)"
        />
        <StatCard
          label="VIP members"
          value={vipCount}
          delta={`+${Math.max(1, Math.floor(vipCount / 6))} this month`}
          spark={[1, 2, 3, 3, 4, 5, vipCount]}
          icon={Crown}
          accent="oklch(0.78 0.15 70)"
        />
        <StatCard
          label="Lifetime spend"
          value={totalSpent}
          suffix=" EGP"
          delta="+18.4%"
          spark={[20, 28, 36, 42, 50, 62, 74]}
          icon={Wallet}
          accent="oklch(0.62 0.14 290)"
        />
        <StatCard
          label="Avg. rating"
          value={4.8}
          decimals={1}
          suffix=" ★"
          delta="+0.2"
          spark={[4.4, 4.5, 4.5, 4.6, 4.7, 4.8, 4.8]}
          icon={Star}
          accent="oklch(0.7 0.17 30)"
        />
      </div>

      <div className="premium-card p-5 anim-fade-up">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <div className="relative flex-1 min-w-[220px] max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setPage(1);
              }}
              className="w-full h-10 pl-10 pr-3 rounded-full border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring/30"
              placeholder="Search by name or email…"
            />
          </div>
          <div className="flex gap-1">
            {(["all", "VIP", "Gold", "Silver", "New"] as const).map((t) => (
              <button
                key={t}
                onClick={() => {
                  setTier(t);
                  setPage(1);
                }}
                className={cn(
                  "px-4 h-10 rounded-full text-xs font-medium transition-all",
                  tier === t
                    ? "bg-ink text-cream shadow-[0_8px_20px_-10px_oklch(0.18_0.025_45/0.6)]"
                    : "text-muted-foreground hover:text-ink hover:bg-muted/60",
                )}
              >
                {t === "all" ? "All" : t}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-border overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground border-b border-border bg-muted/30">
                <th className="text-left font-medium px-5 py-3">Guest</th>
                <th className="text-left font-medium py-3">Loyalty</th>
                <th className="text-left font-medium py-3">Favorite</th>
                <th className="text-right font-medium py-3">Visits</th>
                <th className="text-right font-medium px-5 py-3">Spent</th>
              </tr>
            </thead>
            <tbody>
              {pageItems.map((c) => (
                <tr
                  key={c.id}
                  onClick={() => setSel(c)}
                  className="border-b border-border last:border-0 hover:bg-muted/40 cursor-pointer transition-colors"
                >
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-full gradient-ink text-cream flex items-center justify-center text-[11px] font-semibold">
                        {c.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                      <div>
                        <div className="font-medium">{c.name}</div>
                        <div className="text-[11px] text-muted-foreground">{c.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5">
                    <Pill tone={loyaltyTone[c.loyalty]}>
                      {c.loyalty === "VIP" && <Crown className="h-3 w-3" />}
                      {c.loyalty}
                    </Pill>
                  </td>
                  <td className="py-3.5 text-muted-foreground">{c.fav}</td>
                  <td className="py-3.5 text-right tabular">{c.visits}</td>
                  <td className="px-5 py-3.5 text-right font-medium tabular">
                    {c.spent.toLocaleString()} EGP
                  </td>
                </tr>
              ))}
              {pageItems.length === 0 && (
                <tr>
                  <td colSpan={5} className="text-center py-12 text-sm text-muted-foreground">
                    No guests match your filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between mt-4 text-xs text-muted-foreground">
          <div>
            Showing {pageItems.length} of {filtered.length}
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="h-8 w-8 rounded-full hover:bg-muted flex items-center justify-center disabled:opacity-30"
              disabled={page === 1}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="px-2 tabular">
              {page} / {pages}
            </span>
            <button
              onClick={() => setPage((p) => Math.min(pages, p + 1))}
              className="h-8 w-8 rounded-full hover:bg-muted flex items-center justify-center disabled:opacity-30"
              disabled={page === pages}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <CustomerDrawer customer={sel} onClose={() => setSel(null)} />
    </div>
  );
}

function CustomerDrawer({ customer, onClose }: { customer: Customer | null; onClose: () => void }) {
  return (
    <Sheet open={!!customer} onOpenChange={(o) => !o && onClose()}>
      <SheetContent className="w-full sm:max-w-md p-0 overflow-y-auto">
        {customer && (
          <>
            <div className="gradient-mesh p-6 border-b border-border">
              <SheetHeader className="text-left">
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 rounded-full gradient-ink text-cream flex items-center justify-center font-display text-2xl ring-4 ring-white shadow-lg">
                    {customer.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <SheetTitle className="font-display text-2xl leading-none">
                      {customer.name}
                    </SheetTitle>
                    <div className="flex items-center gap-2 mt-2">
                      <Pill tone={loyaltyTone[customer.loyalty]}>
                        {customer.loyalty === "VIP" && <Crown className="h-3 w-3" />}
                        {customer.loyalty} member
                      </Pill>
                      <Pill tone="amber">
                        <Star className="h-3 w-3 fill-current" /> {customer.rating.toFixed(1)}
                      </Pill>
                    </div>
                  </div>
                </div>
              </SheetHeader>
            </div>
            <div className="p-6 space-y-5">
              <div className="grid grid-cols-3 gap-3">
                <MiniStat label="Visits" value={customer.visits} />
                <MiniStat label="Spent" value={customer.spent} suffix=" EGP" />
                <MiniStat
                  label="AOV"
                  value={Math.round(customer.spent / customer.visits)}
                  suffix=" EGP"
                />
              </div>
              <div className="premium-card p-4">
                <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground mb-2">
                  Last 8 weeks
                </div>
                <Sparkline
                  data={[3, 5, 4, 6, 4, 7, 8, 6]}
                  width={300}
                  height={60}
                  stroke="oklch(0.68 0.17 50)"
                />
              </div>
              <div className="space-y-2.5 text-sm">
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Mail className="h-4 w-4 text-sage" /> {customer.email}
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Phone className="h-4 w-4 text-sage" /> {customer.phone}
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <CalendarDays className="h-4 w-4 text-sage" /> Joined {customer.joined}
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Heart className="h-4 w-4 text-sage" /> Loves {customer.fav}
                </div>
              </div>
              <div className="flex gap-2 pt-2">
                <PremiumButton variant="outline" className="flex-1" icon={<Mail />}>
                  Email
                </PremiumButton>
                <PremiumButton
                  className="flex-1"
                  icon={<Award />}
                  onClick={() => toast.success(`${customer.name} sent a reward`)}
                >
                  Reward
                </PremiumButton>
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

function MiniStat({ label, value, suffix }: { label: string; value: number; suffix?: string }) {
  return (
    <div className="rounded-2xl bg-muted/40 p-3">
      <div className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">{label}</div>
      <div className="font-display text-xl mt-1 tabular">
        <AnimatedCounter value={value} suffix={suffix} />
      </div>
    </div>
  );
}

/* ====================================================================== */
/* REPORTS                                                                */
/* ====================================================================== */

const dailyRevenue = Array.from({ length: 14 }, (_, i) => ({
  d: `Nov ${14 + i}`,
  rev: 32000 + Math.round(Math.sin(i / 1.7) * 6000 + i * 800 + Math.random() * 3000),
  prev: 28000 + Math.round(Math.cos(i / 1.9) * 5500 + i * 600 + Math.random() * 2500),
}));

const channels = [
  { name: "Counter", value: 48 },
  { name: "App", value: 31 },
  { name: "Delivery", value: 14 },
  { name: "Catering", value: 7 },
];
const channelColors = [
  "oklch(0.68 0.17 50)",
  "oklch(0.62 0.14 290)",
  "oklch(0.78 0.15 70)",
  "oklch(0.68 0.10 195)",
];

const topProducts = [
  { name: "Spanish Latte", sold: 642, rev: 73830, trend: 12.4 },
  { name: "Flat White", sold: 528, rev: 44880, trend: 8.7 },
  { name: "Mocha Frappe", sold: 401, rev: 52130, trend: 22.1 },
  { name: "Cappuccino", sold: 386, rev: 36670, trend: 4.1 },
  { name: "Iced Latte", sold: 312, rev: 34320, trend: -3.2 },
  { name: "Cheese Sandwich", sold: 198, rev: 23760, trend: 16.5 },
];

const payments = [
  { name: "Card", value: 58, color: "oklch(0.62 0.14 290)" },
  { name: "Cash", value: 24, color: "oklch(0.78 0.15 70)" },
  { name: "Wallet", value: 12, color: "oklch(0.68 0.17 50)" },
  { name: "Voucher", value: 6, color: "oklch(0.68 0.10 195)" },
];

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const HOURS = ["7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18"];
const heatmap = DAYS.map((d, di) =>
  HOURS.map((_h, hi) => {
    const peak = hi >= 1 && hi <= 3;
    const base = peak ? 70 : 35;
    return Math.max(4, Math.round(base + Math.sin(di + hi) * 18 + (di === 5 ? 18 : 0)));
  }),
);

export function ReportsPage() {
  const [range, setRange] = React.useState<"7d" | "30d" | "90d" | "1y">("30d");

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Insights · Business intelligence"
        title={
          <>
            Numbers that <span className="text-gradient-sunrise">brew strategy</span>
          </>
        }
        desc="Live, comparison-ready analytics across revenue, products, channels, and guest behavior."
        actions={
          <>
            <div className="flex p-1 rounded-full bg-muted/60 border border-border">
              {(["7d", "30d", "90d", "1y"] as const).map((r) => (
                <button
                  key={r}
                  onClick={() => setRange(r)}
                  className={cn(
                    "px-3 h-8 text-xs rounded-full transition-all font-medium",
                    range === r
                      ? "bg-card text-ink shadow-sm"
                      : "text-muted-foreground hover:text-ink",
                  )}
                >
                  {r}
                </button>
              ))}
            </div>
            <PremiumButton variant="ink" icon={<DollarSign />}>
              Export report
            </PremiumButton>
          </>
        }
      />

      {/* KPI row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Net revenue"
          value={462380}
          suffix=" EGP"
          delta="+18.4% vs prev."
          spark={[20, 24, 28, 26, 32, 38, 42, 46]}
          icon={DollarSign}
          accent="oklch(0.68 0.17 50)"
        />
        <StatCard
          label="Orders"
          value={4128}
          delta="+12.1%"
          spark={[200, 220, 240, 260, 280, 320, 360, 412]}
          icon={ShoppingCart}
          accent="oklch(0.62 0.14 290)"
        />
        <StatCard
          label="Avg. ticket"
          value={112}
          suffix=" EGP"
          delta="+5.7%"
          spark={[88, 92, 96, 98, 102, 106, 110, 112]}
          icon={CreditCard}
          accent="oklch(0.78 0.15 70)"
        />
        <StatCard
          label="Profit margin"
          value={38.4}
          decimals={1}
          suffix="%"
          delta="+2.1pp"
          spark={[32, 33, 34, 35, 36, 37, 38, 38.4]}
          icon={TrendingUp}
          accent="oklch(0.68 0.10 195)"
        />
      </div>

      {/* AI summary */}
      <div className="premium-card p-6 anim-fade-up relative overflow-hidden">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full gradient-sunrise opacity-20 blur-3xl pointer-events-none" />
        <div className="flex items-start gap-4 relative">
          <div className="h-12 w-12 rounded-2xl gradient-sage text-white flex items-center justify-center shrink-0 ring-glow">
            <Sparkline data={[3, 5, 4, 7, 6, 8]} width={28} height={18} stroke="white" />
          </div>
          <div className="flex-1">
            <div className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              AI summary · This {range}
            </div>
            <p className="font-display text-2xl mt-1.5 leading-snug text-ink max-w-3xl">
              Revenue is <span className="text-gradient-sage">up 18.4%</span> driven by{" "}
              <span className="text-gradient-sunrise">Spanish Latte</span> and Frappe Friday. Peak
              rush shifted earlier — staff the bar by{" "}
              <span className="text-gradient-sage">07:30</span> next week.
            </p>
            <div className="flex flex-wrap gap-2 mt-4">
              <Pill tone="success">
                <TrendingUp className="h-3 w-3" /> Spanish Latte +22%
              </Pill>
              <Pill tone="amber">Earlier peak detected</Pill>
              <Pill tone="violet">3 loyalty milestones</Pill>
              <Pill tone="danger">
                <TrendingDown className="h-3 w-3" /> Iced Latte −3%
              </Pill>
            </div>
          </div>
        </div>
      </div>

      {/* Revenue trend + channel mix */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 premium-card p-6 anim-fade-up">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                Revenue trend
              </div>
              <div className="font-display text-2xl mt-1">This period vs previous</div>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[oklch(0.68_0.17_50)]" /> Current
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-warm-300" /> Previous
              </span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={dailyRevenue} margin={{ left: -20, right: 0, top: 5, bottom: 0 }}>
              <defs>
                <linearGradient id="rev-now" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.68 0.17 50)" stopOpacity={0.5} />
                  <stop offset="100%" stopColor="oklch(0.68 0.17 50)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="rev-prev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.76 0.025 65)" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="oklch(0.76 0.025 65)" stopOpacity={0} />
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
                contentStyle={{
                  background: "oklch(0.18 0.025 45)",
                  border: "none",
                  borderRadius: 14,
                  color: "oklch(0.97 0.022 80)",
                  fontSize: 12,
                }}
              />
              <Area
                type="monotone"
                dataKey="prev"
                stroke="oklch(0.76 0.025 65)"
                strokeWidth={2}
                strokeDasharray="4 4"
                fill="url(#rev-prev)"
              />
              <Area
                type="monotone"
                dataKey="rev"
                stroke="oklch(0.68 0.17 50)"
                strokeWidth={3}
                fill="url(#rev-now)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="premium-card p-6 anim-fade-up">
          <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            Sales channels
          </div>
          <div className="font-display text-2xl mt-1">Where they buy</div>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={channels}
                dataKey="value"
                innerRadius={56}
                outerRadius={84}
                paddingAngle={3}
                stroke="none"
              >
                {channels.map((_, i) => (
                  <Cell key={i} fill={channelColors[i]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: "oklch(0.18 0.025 45)",
                  border: "none",
                  borderRadius: 14,
                  color: "oklch(0.97 0.022 80)",
                  fontSize: 12,
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {channels.map((c, i) => (
              <div key={c.name} className="flex items-center gap-3 text-xs">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ background: channelColors[i] }}
                />
                <span className="text-muted-foreground flex-1">{c.name}</span>
                <span className="tabular font-medium">{c.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top products + payment + heatmap */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 premium-card p-6 anim-fade-up">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                Best sellers
              </div>
              <div className="font-display text-2xl mt-1">Top products</div>
            </div>
          </div>
          <div className="space-y-3">
            {topProducts.map((p, i) => {
              const max = Math.max(...topProducts.map((x) => x.rev));
              const pct = (p.rev / max) * 100;
              const up = p.trend > 0;
              return (
                <div key={p.name} className="group">
                  <div className="flex items-center justify-between text-sm mb-1.5">
                    <div className="flex items-center gap-3">
                      <span className="h-7 w-7 rounded-full bg-muted text-ink flex items-center justify-center text-[11px] font-semibold tabular">
                        {i + 1}
                      </span>
                      <span className="font-medium">{p.name}</span>
                      <span
                        className={cn(
                          "inline-flex items-center gap-0.5 text-[11px] font-medium",
                          up ? "text-[oklch(0.42_0.12_150)]" : "text-destructive",
                        )}
                      >
                        {up ? (
                          <TrendingUp className="h-3 w-3" />
                        ) : (
                          <TrendingDown className="h-3 w-3" />
                        )}
                        {Math.abs(p.trend)}%
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-xs">
                      <span className="text-muted-foreground tabular">{p.sold} sold</span>
                      <span className="font-semibold tabular">{p.rev.toLocaleString()} EGP</span>
                    </div>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full rounded-full gradient-sage transition-all duration-700"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="premium-card p-6 anim-fade-up">
          <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            Payment methods
          </div>
          <div className="font-display text-2xl mt-1">How they pay</div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart
              data={payments}
              layout="vertical"
              margin={{ left: -10, right: 10, top: 5, bottom: 0 }}
            >
              <CartesianGrid stroke="oklch(0.88 0.022 70)" horizontal={false} />
              <XAxis
                type="number"
                stroke="oklch(0.50 0.028 55)"
                fontSize={11}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                type="category"
                dataKey="name"
                stroke="oklch(0.50 0.028 55)"
                fontSize={11}
                tickLine={false}
                axisLine={false}
                width={62}
              />
              <Tooltip
                contentStyle={{
                  background: "oklch(0.18 0.025 45)",
                  border: "none",
                  borderRadius: 14,
                  color: "oklch(0.97 0.022 80)",
                  fontSize: 12,
                }}
                cursor={{ fill: "oklch(0.94 0.020 72 / 0.5)" }}
              />
              <Bar dataKey="value" radius={[8, 8, 8, 8]}>
                {payments.map((p, i) => (
                  <Cell key={i} fill={p.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Activity heatmap */}
      <div className="premium-card p-6 anim-fade-up overflow-x-auto">
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              Activity heatmap
            </div>
            <div className="font-display text-2xl mt-1">When the bar runs hot</div>
          </div>
          <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
            <span>Low</span>
            <div className="flex gap-0.5">
              {[0.15, 0.35, 0.55, 0.75, 0.95].map((o) => (
                <span
                  key={o}
                  className="h-3 w-3 rounded"
                  style={{ background: `oklch(0.68 0.17 50 / ${o})` }}
                />
              ))}
            </div>
            <span>High</span>
          </div>
        </div>
        <div className="min-w-[640px]">
          <div
            className="grid gap-1.5"
            style={{ gridTemplateColumns: `48px repeat(${HOURS.length}, 1fr)` }}
          >
            <div />
            {HOURS.map((h) => (
              <div key={h} className="text-[10px] text-center text-muted-foreground tabular">
                {h}
              </div>
            ))}
            {DAYS.map((d, di) => (
              <React.Fragment key={d}>
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground self-center">
                  {d}
                </div>
                {heatmap[di].map((v, hi) => {
                  const intensity = Math.min(1, v / 100);
                  return (
                    <div
                      key={hi}
                      title={`${d} ${HOURS[hi]}:00 — ${v} cups`}
                      className="aspect-square rounded-md transition-transform hover:scale-110 cursor-default"
                      style={{ background: `oklch(0.68 0.17 50 / ${0.08 + intensity * 0.85})` }}
                    />
                  );
                })}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* Profit vs expenses */}
      <div className="premium-card p-6 anim-fade-up">
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              Profit & expenses
            </div>
            <div className="font-display text-2xl mt-1">Bottom-line trend</div>
          </div>
          <div className="text-xs text-muted-foreground">Last 8 weeks</div>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart
            data={Array.from({ length: 8 }, (_, i) => ({
              w: `W${i + 1}`,
              profit: 22000 + i * 1800 + Math.round(Math.sin(i) * 1500),
              expense: 12000 + i * 600 + Math.round(Math.cos(i) * 900),
            }))}
            margin={{ left: -20, right: 0, top: 5, bottom: 0 }}
          >
            <CartesianGrid stroke="oklch(0.88 0.022 70)" vertical={false} />
            <XAxis
              dataKey="w"
              stroke="oklch(0.50 0.028 55)"
              fontSize={11}
              tickLine={false}
              axisLine={false}
            />
            <YAxis stroke="oklch(0.50 0.028 55)" fontSize={11} tickLine={false} axisLine={false} />
            <Tooltip
              contentStyle={{
                background: "oklch(0.18 0.025 45)",
                border: "none",
                borderRadius: 14,
                color: "oklch(0.97 0.022 80)",
                fontSize: 12,
              }}
            />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <Line
              type="monotone"
              dataKey="profit"
              stroke="oklch(0.68 0.17 50)"
              strokeWidth={3}
              dot={{ r: 4, fill: "oklch(0.68 0.17 50)" }}
              activeDot={{ r: 6 }}
            />
            <Line
              type="monotone"
              dataKey="expense"
              stroke="oklch(0.62 0.14 290)"
              strokeWidth={2.5}
              strokeDasharray="6 4"
              dot={{ r: 3 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/* ====================================================================== */
/* SETTINGS                                                               */
/* ====================================================================== */

export function SettingsPage() {
  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Configuration"
        title={
          <>
            Tune your <span className="text-gradient-sage">bar</span>
          </>
        }
        desc="Everything from POS preferences to backups and security — wired to live in seconds."
      />

      <Tabs defaultValue="general" className="anim-fade-up">
        <TabsList className="bg-muted/60 p-1 rounded-full h-auto border border-border">
          {[
            { v: "general", label: "General", icon: Sliders },
            { v: "pos", label: "POS", icon: CreditCard },
            { v: "theme", label: "Theme", icon: Palette },
            { v: "users", label: "Users", icon: Users },
            { v: "security", label: "Security", icon: Shield },
            { v: "backups", label: "Backups", icon: Database },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <TabsTrigger
                key={t.v}
                value={t.v}
                className="rounded-full px-4 py-2 text-xs data-[state=active]:bg-card data-[state=active]:shadow-sm data-[state=active]:text-ink gap-2"
              >
                <Icon className="h-3.5 w-3.5" /> {t.label}
              </TabsTrigger>
            );
          })}
        </TabsList>

        <TabsContent value="general" className="mt-6">
          <SettingsCard
            icon={Building2}
            title="Business profile"
            desc="Branding and core details used across receipts and the customer app."
          >
            <Field label="Business name" defaultValue="Baristas · Zamalek" />
            <Field label="Owner email" defaultValue="marco@baristas.app" />
            <Field label="Currency" defaultValue="EGP" />
            <ToggleRow label="Show prices with tax" defaultChecked />
            <ToggleRow label="Multi-location mode" />
          </SettingsCard>
        </TabsContent>

        <TabsContent value="pos" className="mt-6">
          <SettingsCard
            icon={CreditCard}
            title="POS preferences"
            desc="How orders and the till behave during a shift."
          >
            <SliderRow
              label="Order ready timeout"
              min={1}
              max={15}
              defaultValue={5}
              suffix=" min"
            />
            <SliderRow label="Auto-print receipt copies" min={0} max={3} defaultValue={1} />
            <ToggleRow label="Allow split payments" defaultChecked />
            <ToggleRow label="Round totals to nearest EGP" defaultChecked />
            <ToggleRow label="Require manager PIN for refunds" defaultChecked />
          </SettingsCard>
        </TabsContent>

        <TabsContent value="theme" className="mt-6">
          <SettingsCard
            icon={Palette}
            title="Appearance"
            desc="Personalize the admin look — applies to the whole dashboard."
          >
            <div className="space-y-1.5">
              <Label className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
                Accent color
              </Label>
              <div className="flex gap-3 pt-2">
                {[
                  "oklch(0.68 0.17 50)",
                  "oklch(0.62 0.14 290)",
                  "oklch(0.78 0.15 70)",
                  "oklch(0.68 0.10 195)",
                  "oklch(0.7 0.17 30)",
                ].map((c, i) => (
                  <button
                    key={c}
                    onClick={() => toast.success("Accent updated")}
                    className={cn(
                      "h-10 w-10 rounded-full ring-2 ring-offset-2 ring-offset-background transition-transform hover:scale-110",
                      i === 0 ? "ring-ink" : "ring-transparent",
                    )}
                    style={{ background: c }}
                  />
                ))}
              </div>
            </div>
            <ToggleRow label="Reduce motion" />
            <ToggleRow label="Glass surfaces" defaultChecked />
            <ToggleRow label="High-contrast mode" />
          </SettingsCard>
        </TabsContent>

        <TabsContent value="users" className="mt-6">
          <SettingsCard
            icon={Users}
            title="Users & permissions"
            desc="Who can do what behind the bar."
          >
            {[
              { name: "Marco Bellini", role: "Owner", scope: "Full access" },
              { name: "Sara Köhler", role: "Manager", scope: "Orders · Menu · Reports" },
              { name: "Tom Brennan", role: "Barista", scope: "Orders only" },
              { name: "Liu Wen", role: "Trainee", scope: "Orders (supervised)" },
            ].map((u) => (
              <div
                key={u.name}
                className="flex items-center justify-between py-3 border-b border-border last:border-0"
              >
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full gradient-ink text-cream flex items-center justify-center text-[11px] font-semibold">
                    {u.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <div className="text-sm font-medium">{u.name}</div>
                    <div className="text-[11px] text-muted-foreground">{u.scope}</div>
                  </div>
                </div>
                <Pill
                  tone={u.role === "Owner" ? "amber" : u.role === "Manager" ? "sage" : "default"}
                >
                  {u.role}
                </Pill>
              </div>
            ))}
            <PremiumButton variant="outline" icon={<Users />} className="mt-3">
              Invite teammate
            </PremiumButton>
          </SettingsCard>
        </TabsContent>

        <TabsContent value="security" className="mt-6">
          <SettingsCard
            icon={Shield}
            title="Security"
            desc="Protect access to the dashboard and the till."
          >
            <ToggleRow label="Two-factor authentication" defaultChecked />
            <ToggleRow label="Require PIN every 15 min on POS" defaultChecked />
            <ToggleRow label="Lock dashboard on inactivity" />
            <SliderRow label="Session timeout" min={5} max={60} defaultValue={30} suffix=" min" />
            <div className="flex gap-2 pt-2">
              <PremiumButton variant="outline" icon={<KeyRound />}>
                Change password
              </PremiumButton>
              <PremiumButton variant="danger">Revoke all sessions</PremiumButton>
            </div>
          </SettingsCard>
        </TabsContent>

        <TabsContent value="backups" className="mt-6">
          <SettingsCard
            icon={Database}
            title="Backups & sync"
            desc="All your POS data, safely off-site."
          >
            <ToggleRow label="Auto-backup to cloud (nightly)" defaultChecked />
            <ToggleRow label="Sync with Baristas customer app" defaultChecked />
            <ToggleRow label="Email weekly summary" />
            <div className="rounded-2xl bg-muted/40 p-4 mt-2">
              <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                Last backup
              </div>
              <div className="font-display text-xl mt-1">Today · 03:14 GMT+2</div>
              <div className="text-[11px] text-muted-foreground mt-1">
                All 12,408 orders · 248 MB
              </div>
            </div>
            <div className="flex gap-2 pt-2">
              <PremiumButton variant="outline" icon={<Database />}>
                Backup now
              </PremiumButton>
              <PremiumButton icon={<Save />} onClick={() => toast.success("All preferences saved")}>
                Save changes
              </PremiumButton>
            </div>
          </SettingsCard>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function SettingsCard({
  icon: Icon,
  title,
  desc,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  desc: string;
  children: React.ReactNode;
}) {
  return (
    <div className="premium-card p-6 md:p-8 anim-fade-up">
      <div className="flex items-start gap-4 mb-6">
        <div className="h-11 w-11 rounded-2xl gradient-sage text-white flex items-center justify-center ring-glow shrink-0">
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <div className="font-display text-2xl leading-none">{title}</div>
          <div className="text-sm text-muted-foreground mt-1.5">{desc}</div>
        </div>
      </div>
      <div className="space-y-4 max-w-2xl">{children}</div>
    </div>
  );
}

function Field({ label, defaultValue }: { label: string; defaultValue?: string }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs uppercase tracking-[0.14em] text-muted-foreground">{label}</Label>
      <Input defaultValue={defaultValue} className="rounded-xl h-11" />
    </div>
  );
}

function ToggleRow({ label, defaultChecked }: { label: string; defaultChecked?: boolean }) {
  return (
    <div className="flex items-center justify-between py-2.5 border-b border-border last:border-0">
      <div className="text-sm">{label}</div>
      <Switch
        defaultChecked={defaultChecked}
        onCheckedChange={(v) => toast(`${label}: ${v ? "on" : "off"}`)}
      />
    </div>
  );
}

function SliderRow({
  label,
  min,
  max,
  defaultValue,
  suffix = "",
}: {
  label: string;
  min: number;
  max: number;
  defaultValue: number;
  suffix?: string;
}) {
  const [v, setV] = React.useState(defaultValue);
  return (
    <div className="space-y-2 py-2.5 border-b border-border last:border-0">
      <div className="flex items-center justify-between">
        <Label className="text-sm">{label}</Label>
        <span className="text-sm font-medium tabular text-ink">
          {v}
          {suffix}
        </span>
      </div>
      <Slider min={min} max={max} step={1} value={[v]} onValueChange={(val) => setV(val[0])} />
    </div>
  );
}
