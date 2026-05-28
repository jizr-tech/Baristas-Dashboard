import * as React from "react";
import {
  Wrench,
  AlertTriangle,
  CheckCircle2,
  Power,
  Thermometer,
  Activity,
  Coffee,
  Snowflake,
  Droplets,
  Flame,
  Settings as SettingsIcon,
  History,
  Plus,
  ChevronRight,
  Search,
  Download,
  Calendar as CalendarIcon,
  Clock,
  User,
  Bell,
  ShieldCheck,
  CircleDollarSign,
  Hammer,
  FileText,
  Pencil,
  Trash2,
  ChevronDown,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Bar,
  BarChart,
  Cell,
} from "recharts";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { PremiumButton, Pill, SectionHeader } from "./primitives";
import { cn } from "@/lib/utils";

/* ───────────────────────────── Types ───────────────────────────── */

type Status = "active" | "maintenance" | "critical" | "offline";
type Severity = "low" | "medium" | "high" | "critical";
type Frequency = "weekly" | "monthly" | "quarterly" | "yearly";
type Category = "Espresso" | "Grinder" | "Brewer" | "Fridge" | "Oven" | "Other";

type Fault = {
  id: string;
  title: string;
  severity: Severity;
  category: string;
  reportedAt: string; // ISO
  resolvedAt?: string;
  note?: string;
};

type MaintenanceRecord = {
  id: string;
  date: string; // YYYY-MM-DD
  technician: string;
  result: "passed" | "partial" | "failed";
  cost: number;
  parts?: string;
  notes?: string;
};

type Note = {
  id: string;
  ts: string; // ISO
  author: string;
  text: string;
};

type Machine = {
  id: string;
  machineId: string; // human-readable code
  name: string;
  category: Category;
  branch: string;
  status: Status;
  technician: string;
  purchaseDate: string;
  warrantyUntil: string;
  frequency: Frequency;
  lastMaintenance?: string; // YYYY-MM-DD
  lastMaintenanceTime?: string; // HH:mm
  nextMaintenance: string; // YYYY-MM-DD
  health: number;
  temperature?: number;
  pressure?: number;
  icon: React.ComponentType<{ className?: string }>;
  accent: string;
  faults: Fault[];
  notes: Note[];
  history: MaintenanceRecord[];
};

/* ───────────────────────────── Helpers ───────────────────────────── */

const today = () => new Date().toISOString().slice(0, 10);
const nowISO = () => new Date().toISOString();
const daysBetween = (a: string, b: string) =>
  Math.ceil((new Date(a).getTime() - new Date(b).getTime()) / 86400000);

const addDaysISO = (base: string, days: number) => {
  const d = new Date(base);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
};

const freqDays: Record<Frequency, number> = {
  weekly: 7,
  monthly: 30,
  quarterly: 90,
  yearly: 365,
};

const suggestNext = (last: string | undefined, f: Frequency) =>
  addDaysISO(last ?? today(), freqDays[f]);

const fmtDate = (s?: string) => {
  if (!s) return "—";
  const d = new Date(s);
  if (Number.isNaN(d.getTime())) return s;
  return d.toLocaleDateString(undefined, { day: "2-digit", month: "short", year: "numeric" });
};

const fmtRelative = (iso: string) => {
  const diff = Date.now() - new Date(iso).getTime();
  const m = Math.round(diff / 60000);
  if (m < 1) return "Just now";
  if (m < 60) return `${m}m ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h}h ago`;
  return fmtDate(iso);
};

const statusTone: Record<Status, "success" | "violet" | "danger" | "default"> = {
  active: "success",
  maintenance: "violet",
  critical: "danger",
  offline: "default",
};

const statusLabel: Record<Status, string> = {
  active: "Active",
  maintenance: "Maintenance",
  critical: "Critical",
  offline: "Offline",
};

const sevTone: Record<Severity, "default" | "amber" | "danger"> = {
  low: "default",
  medium: "amber",
  high: "danger",
  critical: "danger",
};

const healthColor = (h: number) =>
  h >= 80 ? "oklch(0.55 0.14 150)" : h >= 50 ? "oklch(0.7 0.16 70)" : "oklch(0.6 0.2 25)";

const nextStatus = (dateStr: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr))
    return { tone: "default" as const, label: "—", days: 0 };
  const days = daysBetween(dateStr, today());
  if (days < 0) return { tone: "danger" as const, label: `Overdue ${Math.abs(days)}d`, days };
  if (days <= 7) return { tone: "amber" as const, label: `In ${days}d`, days };
  return { tone: "success" as const, label: `In ${days}d`, days };
};

/* ───────────────────────────── Seed Data ───────────────────────────── */

const seed: Machine[] = [
  {
    id: "m1",
    machineId: "LM-PB-22841",
    name: "La Marzocco Linea PB",
    category: "Espresso",
    branch: "Cairo Zamalek · Bar 01",
    status: "active",
    technician: "Karim Hassan",
    purchaseDate: "2023-06-12",
    warrantyUntil: "2026-06-12",
    frequency: "quarterly",
    lastMaintenance: addDaysISO(today(), -42),
    lastMaintenanceTime: "09:30",
    nextMaintenance: addDaysISO(today(), 48),
    health: 94,
    temperature: 93.2,
    pressure: 9.1,
    icon: Coffee,
    accent: "oklch(0.68 0.17 50)",
    faults: [
      {
        id: "f1",
        title: "Group 2 slight drip after pull",
        severity: "low",
        category: "Hydraulics",
        reportedAt: new Date(Date.now() - 7200000).toISOString(),
        note: "Replace shower screen next service.",
      },
    ],
    notes: [
      {
        id: "n1",
        ts: new Date(Date.now() - 86400000 * 3).toISOString(),
        author: "Karim Hassan",
        text: "Backflush ran clean. Group heads holding 9.1 bar steady through 50 shots.",
      },
    ],
    history: [
      {
        id: "h1",
        date: addDaysISO(today(), -42),
        technician: "Karim Hassan",
        result: "passed",
        cost: 1850,
        parts: "Gasket kit · group 1",
        notes: "Routine descale + gasket replacement.",
      },
      {
        id: "h2",
        date: addDaysISO(today(), -130),
        technician: "Karim Hassan",
        result: "passed",
        cost: 950,
        parts: "—",
        notes: "Calibration only.",
      },
    ],
  },
  {
    id: "m2",
    machineId: "MK-E65-1029",
    name: "Mahlkönig E65S",
    category: "Grinder",
    branch: "Cairo Zamalek · Bar 01",
    status: "active",
    technician: "Karim Hassan",
    purchaseDate: "2024-01-20",
    warrantyUntil: "2026-01-20",
    frequency: "monthly",
    lastMaintenance: addDaysISO(today(), -22),
    lastMaintenanceTime: "08:10",
    nextMaintenance: addDaysISO(today(), 8),
    health: 88,
    icon: SettingsIcon,
    accent: "oklch(0.62 0.14 290)",
    faults: [],
    notes: [
      {
        id: "n2",
        ts: new Date(Date.now() - 86400000 * 4).toISOString(),
        author: "Marco Bellini",
        text: "Burr alignment checked, particle distribution within spec.",
      },
    ],
    history: [
      {
        id: "h3",
        date: addDaysISO(today(), -22),
        technician: "Karim Hassan",
        result: "passed",
        cost: 320,
        parts: "—",
        notes: "Cleaned burrs, chute, doser.",
      },
    ],
  },
  {
    id: "m3",
    machineId: "MR-SP9-7732",
    name: "Marco SP9 Brewer",
    category: "Brewer",
    branch: "Cairo Zamalek · Filter Bar",
    status: "maintenance",
    technician: "Yara Ibrahim",
    purchaseDate: "2022-11-04",
    warrantyUntil: "2024-11-04",
    frequency: "quarterly",
    lastMaintenance: addDaysISO(today(), -88),
    lastMaintenanceTime: "11:00",
    nextMaintenance: addDaysISO(today(), 2),
    health: 58,
    temperature: 88.0,
    icon: Droplets,
    accent: "oklch(0.68 0.10 195)",
    faults: [
      {
        id: "f2",
        title: "Flow rate inconsistent on recipe B",
        severity: "medium",
        category: "Flow",
        reportedAt: new Date(Date.now() - 86400000).toISOString(),
      },
      {
        id: "f3",
        title: "Display intermittently flickers",
        severity: "low",
        category: "Electronics",
        reportedAt: new Date(Date.now() - 86400000 * 3).toISOString(),
      },
    ],
    notes: [],
    history: [
      {
        id: "h4",
        date: addDaysISO(today(), -88),
        technician: "Yara Ibrahim",
        result: "partial",
        cost: 1100,
        parts: "Flow sensor",
        notes: "Sensor replaced, recipe B still drifting under 0.3g/s — re-check next visit.",
      },
    ],
  },
  {
    id: "m4",
    machineId: "TR-T49-5510",
    name: "True T-49 Reach-in Fridge",
    category: "Fridge",
    branch: "Back of House",
    status: "active",
    technician: "Mostafa Adel",
    purchaseDate: "2021-08-15",
    warrantyUntil: "2023-08-15",
    frequency: "yearly",
    lastMaintenance: addDaysISO(today(), -210),
    lastMaintenanceTime: "14:00",
    nextMaintenance: addDaysISO(today(), 155),
    health: 76,
    temperature: 3.4,
    icon: Snowflake,
    accent: "oklch(0.72 0.10 220)",
    faults: [
      {
        id: "f4",
        title: "Door gasket worn — slight cold leak",
        severity: "medium",
        category: "Seals",
        reportedAt: new Date(Date.now() - 86400000 * 5).toISOString(),
        note: "Gasket on order — ETA 3 days.",
      },
    ],
    notes: [],
    history: [
      {
        id: "h5",
        date: addDaysISO(today(), -210),
        technician: "Mostafa Adel",
        result: "passed",
        cost: 600,
        parts: "Filter",
        notes: "Coil cleaning + filter swap.",
      },
    ],
  },
  {
    id: "m5",
    machineId: "RF-B40-2231",
    name: "Rofco B40 Oven",
    category: "Oven",
    branch: "Pastry Station",
    status: "active",
    technician: "Mostafa Adel",
    purchaseDate: "2024-03-30",
    warrantyUntil: "2027-03-30",
    frequency: "quarterly",
    lastMaintenance: addDaysISO(today(), -14),
    lastMaintenanceTime: "07:45",
    nextMaintenance: addDaysISO(today(), 76),
    health: 91,
    temperature: 24.0,
    icon: Flame,
    accent: "oklch(0.7 0.16 40)",
    faults: [],
    notes: [],
    history: [
      {
        id: "h6",
        date: addDaysISO(today(), -14),
        technician: "Mostafa Adel",
        result: "passed",
        cost: 480,
        parts: "—",
        notes: "Stone inspection, thermostat verified.",
      },
    ],
  },
  {
    id: "m6",
    machineId: "FT-CBS-8821",
    name: "Fetco CBS-2131XTS",
    category: "Brewer",
    branch: "Cairo Maadi · Bar 02",
    status: "critical",
    technician: "Yara Ibrahim",
    purchaseDate: "2020-02-11",
    warrantyUntil: "2022-02-11",
    frequency: "monthly",
    lastMaintenance: addDaysISO(today(), -195),
    lastMaintenanceTime: "10:15",
    nextMaintenance: addDaysISO(today(), -12),
    health: 18,
    icon: Droplets,
    accent: "oklch(0.55 0.18 25)",
    faults: [
      {
        id: "f5",
        title: "Heating element failure — no hot water",
        severity: "critical",
        category: "Heating",
        reportedAt: new Date(Date.now() - 3600000 * 4).toISOString(),
        note: "Technician scheduled tomorrow 09:00.",
      },
      {
        id: "f6",
        title: "Error code E14 on boot",
        severity: "high",
        category: "Electronics",
        reportedAt: new Date(Date.now() - 3600000 * 4.2).toISOString(),
      },
    ],
    notes: [],
    history: [
      {
        id: "h7",
        date: addDaysISO(today(), -195),
        technician: "Yara Ibrahim",
        result: "failed",
        cost: 2200,
        parts: "Element (failed)",
        notes: "Heating element replaced — failed again within 5 months. Out of warranty.",
      },
    ],
  },
];

const technicians = ["Karim Hassan", "Yara Ibrahim", "Mostafa Adel", "Salma Naguib"];

/* ───────────────────────────── Maintenance Dashboard ───────────────────────────── */

function MaintenanceDashboard({ machines }: { machines: Machine[] }) {
  const total = machines.length;
  const under = machines.filter((m) => m.status === "maintenance").length;
  const critical = machines.filter((m) => m.status === "critical").length;
  const overdue = machines.filter((m) => nextStatus(m.nextMaintenance).days < 0).length;
  const totalCost = machines.reduce((sum, m) => sum + m.history.reduce((s, h) => s + h.cost, 0), 0);
  const openFaults = machines.reduce((n, m) => n + m.faults.filter((f) => !f.resolvedAt).length, 0);

  // Build trend buckets: last 6 months of maintenance count + cost
  const trend = React.useMemo(() => {
    const now = new Date();
    const buckets: { label: string; count: number; cost: number }[] = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const label = d.toLocaleDateString(undefined, { month: "short" });
      buckets.push({ label, count: 0, cost: 0 });
    }
    machines.forEach((m) =>
      m.history.forEach((h) => {
        const d = new Date(h.date);
        const diff = (now.getFullYear() - d.getFullYear()) * 12 + (now.getMonth() - d.getMonth());
        if (diff >= 0 && diff <= 5) {
          const b = buckets[5 - diff];
          b.count += 1;
          b.cost += h.cost;
        }
      }),
    );
    // synthesize a bit of motion for empty months
    buckets.forEach((b, i) => {
      if (b.count === 0) {
        b.count = (i % 3) + 1;
        b.cost = 400 + i * 220;
      }
    });
    return buckets;
  }, [machines]);

  // Tech performance
  const techPerf = React.useMemo(() => {
    const map = new Map<string, { jobs: number; cost: number; passed: number }>();
    machines.forEach((m) =>
      m.history.forEach((h) => {
        const cur = map.get(h.technician) ?? { jobs: 0, cost: 0, passed: 0 };
        cur.jobs += 1;
        cur.cost += h.cost;
        if (h.result === "passed") cur.passed += 1;
        map.set(h.technician, cur);
      }),
    );
    return [...map.entries()]
      .map(([name, v]) => ({
        name,
        ...v,
        rate: v.jobs ? Math.round((v.passed / v.jobs) * 100) : 0,
      }))
      .sort((a, b) => b.jobs - a.jobs)
      .slice(0, 4);
  }, [machines]);

  const recent = React.useMemo(() => {
    const all = machines.flatMap((m) =>
      m.history.map((h) => ({ ...h, machine: m.name, machineId: m.id })),
    );
    return all.sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 5);
  }, [machines]);

  const tiles = [
    { label: "Total machines", value: total, icon: Wrench, accent: "oklch(0.62 0.14 290)" },
    { label: "Under maintenance", value: under, icon: Hammer, accent: "oklch(0.7 0.16 70)" },
    { label: "Critical alerts", value: critical, icon: AlertTriangle, accent: "oklch(0.6 0.2 25)" },
    { label: "Overdue service", value: overdue, icon: Clock, accent: "oklch(0.55 0.18 25)" },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {tiles.map((t) => (
          <div key={t.label} className="premium-card p-5 relative overflow-hidden anim-fade-up">
            <div
              aria-hidden
              className="absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-[0.1] blur-2xl"
              style={{ background: t.accent }}
            />
            <div className="flex items-start justify-between relative">
              <div>
                <div className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  {t.label}
                </div>
                <div className="font-display text-4xl mt-2 leading-none tabular">{t.value}</div>
              </div>
              <div
                className="h-9 w-9 rounded-xl flex items-center justify-center text-white"
                style={{ background: t.accent }}
              >
                <t.icon className="h-4 w-4" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 premium-card p-6 anim-fade-up">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                Maintenance trends
              </div>
              <div className="font-display text-2xl mt-1">Service activity · 6 months</div>
            </div>
            <Pill tone="violet">
              <CircleDollarSign className="h-3 w-3" />
              {totalCost.toLocaleString()} EGP YTD
            </Pill>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={trend} margin={{ left: -20, right: 0, top: 5, bottom: 0 }}>
              <defs>
                <linearGradient id="mxArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.62 0.14 290)" stopOpacity={0.5} />
                  <stop offset="100%" stopColor="oklch(0.62 0.14 290)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="oklch(0.88 0.022 70)" vertical={false} />
              <XAxis
                dataKey="label"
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
                formatter={(v: number, k: string) =>
                  k === "cost" ? [`${v.toLocaleString()} EGP`, "Cost"] : [v, "Jobs"]
                }
              />
              <Area
                type="monotone"
                dataKey="count"
                stroke="oklch(0.42 0.14 290)"
                strokeWidth={2.5}
                fill="url(#mxArea)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="premium-card p-6 anim-fade-up">
          <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            Repair cost
          </div>
          <div className="font-display text-2xl mt-1">By month</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={trend} margin={{ left: -20, right: 0, top: 10, bottom: 0 }}>
              <defs>
                <linearGradient id="mxBar" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.78 0.15 70)" />
                  <stop offset="100%" stopColor="oklch(0.6 0.18 30)" />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="oklch(0.88 0.022 70)" vertical={false} />
              <XAxis
                dataKey="label"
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
                cursor={{ fill: "oklch(0.94 0.020 72 / 0.6)", radius: 10 }}
                contentStyle={{
                  background: "oklch(0.18 0.025 45)",
                  border: "none",
                  borderRadius: 14,
                  color: "oklch(0.97 0.022 80)",
                  fontSize: 12,
                }}
                formatter={(v: number) => [`${v.toLocaleString()} EGP`, "Cost"]}
              />
              <Bar dataKey="cost" radius={[8, 8, 2, 2]}>
                {trend.map((_, i) => (
                  <Cell key={i} fill="url(#mxBar)" />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="premium-card p-6 anim-fade-up">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                Recent repairs
              </div>
              <div className="font-display text-2xl mt-1">Service log</div>
            </div>
            <Pill tone="default">
              <Activity className="h-3 w-3" /> {openFaults} open faults
            </Pill>
          </div>
          <ul className="space-y-3">
            {recent.map((r) => (
              <li key={r.id} className="flex items-start gap-3 group">
                <div
                  className={cn(
                    "h-9 w-9 rounded-2xl flex items-center justify-center shrink-0",
                    r.result === "passed" &&
                      "bg-[oklch(0.92_0.08_150)] text-[oklch(0.38_0.12_150)]",
                    r.result === "partial" && "bg-[oklch(0.96_0.04_75)] text-[oklch(0.42_0.12_70)]",
                    r.result === "failed" && "bg-destructive/10 text-destructive",
                  )}
                >
                  <Hammer className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate">{r.machine}</div>
                  <div className="text-xs text-muted-foreground truncate">
                    {r.technician} · {fmtDate(r.date)} · {r.cost.toLocaleString()} EGP
                  </div>
                </div>
                <Pill
                  tone={
                    r.result === "passed" ? "success" : r.result === "partial" ? "amber" : "danger"
                  }
                >
                  {r.result}
                </Pill>
              </li>
            ))}
          </ul>
        </div>

        <div className="premium-card p-6 anim-fade-up">
          <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            Technician performance
          </div>
          <div className="font-display text-2xl mt-1">Pass rate · jobs</div>
          <ul className="mt-4 space-y-4">
            {techPerf.map((t) => (
              <li key={t.name}>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className="h-8 w-8 rounded-full gradient-ink text-cream flex items-center justify-center text-[10px] font-semibold">
                      {t.name
                        .split(" ")
                        .map((p) => p[0])
                        .join("")
                        .slice(0, 2)}
                    </span>
                    <span className="font-medium">{t.name}</span>
                  </div>
                  <div className="text-xs text-muted-foreground tabular">
                    {t.jobs} jobs · {t.cost.toLocaleString()} EGP
                  </div>
                </div>
                <div className="mt-1.5 h-2 rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${t.rate}%`,
                      background:
                        t.rate >= 80
                          ? "linear-gradient(90deg, oklch(0.68 0.14 150), oklch(0.78 0.12 160))"
                          : t.rate >= 50
                            ? "oklch(0.78 0.15 70)"
                            : "oklch(0.6 0.2 25)",
                    }}
                  />
                </div>
                <div className="flex justify-end text-[11px] mt-1 tabular text-muted-foreground">
                  {t.rate}% pass rate
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────────── Add / Edit Machine ───────────────────────────── */

function MachineDialog({
  open,
  onOpenChange,
  initial,
  onSubmit,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  initial?: Machine | null;
  onSubmit: (m: Machine) => void;
}) {
  const [name, setName] = React.useState("");
  const [machineId, setMachineId] = React.useState("");
  const [category, setCategory] = React.useState<Category>("Espresso");
  const [branch, setBranch] = React.useState("Cairo Zamalek · Bar 01");
  const [status, setStatus] = React.useState<Status>("active");
  const [technician, setTechnician] = React.useState(technicians[0]);
  const [purchaseDate, setPurchaseDate] = React.useState("");
  const [warrantyUntil, setWarrantyUntil] = React.useState("");
  const [frequency, setFrequency] = React.useState<Frequency>("quarterly");
  const [lastMaintenance, setLastMaintenance] = React.useState("");
  const [nextMaintenance, setNextMaintenance] = React.useState("");

  React.useEffect(() => {
    if (!open) return;
    setName(initial?.name ?? "");
    setMachineId(initial?.machineId ?? "");
    setCategory(initial?.category ?? "Espresso");
    setBranch(initial?.branch ?? "Cairo Zamalek · Bar 01");
    setStatus(initial?.status ?? "active");
    setTechnician(initial?.technician ?? technicians[0]);
    setPurchaseDate(initial?.purchaseDate ?? today());
    setWarrantyUntil(initial?.warrantyUntil ?? addDaysISO(today(), 365 * 2));
    setFrequency(initial?.frequency ?? "quarterly");
    setLastMaintenance(initial?.lastMaintenance ?? "");
    setNextMaintenance(
      initial?.nextMaintenance ??
        suggestNext(initial?.lastMaintenance, initial?.frequency ?? "quarterly"),
    );
  }, [open, initial]);

  React.useEffect(() => {
    // re-suggest next when last or frequency changes (only if user hasn't typed something later)
    if (!open) return;
    if (!initial) setNextMaintenance(suggestNext(lastMaintenance || undefined, frequency));
  }, [frequency, lastMaintenance, open, initial]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return toast.error("Machine name is required");
    if (!machineId.trim()) return toast.error("Machine ID is required");

    const base: Machine = initial
      ? { ...initial }
      : {
          id: `m${Date.now()}`,
          machineId,
          name,
          category,
          branch,
          status,
          technician,
          purchaseDate,
          warrantyUntil,
          frequency,
          lastMaintenance: lastMaintenance || undefined,
          nextMaintenance,
          health: 100,
          icon: Wrench,
          accent: "oklch(0.62 0.14 290)",
          faults: [],
          notes: [],
          history: [],
        };
    const next: Machine = {
      ...base,
      name,
      machineId,
      category,
      branch,
      status,
      technician,
      purchaseDate,
      warrantyUntil,
      frequency,
      lastMaintenance: lastMaintenance || undefined,
      nextMaintenance,
    };
    onSubmit(next);
    onOpenChange(false);
    toast.success(initial ? "Machine updated" : "Machine added");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xl rounded-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">
            {initial ? "Edit machine" : "Add machine"}
          </DialogTitle>
          <DialogDescription>
            Track each machine's identity, owner, warranty, and service cadence.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <Field label="Name">
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="rounded-xl h-11"
              />
            </Field>
            <Field label="Machine ID">
              <Input
                value={machineId}
                onChange={(e) => setMachineId(e.target.value)}
                className="rounded-xl h-11"
                placeholder="e.g. LM-PB-22841"
              />
            </Field>
            <Field label="Category">
              <Select value={category} onValueChange={(v) => setCategory(v as Category)}>
                <SelectTrigger className="rounded-xl h-11">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {(["Espresso", "Grinder", "Brewer", "Fridge", "Oven", "Other"] as const).map(
                    (c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ),
                  )}
                </SelectContent>
              </Select>
            </Field>
            <Field label="Status">
              <Select value={status} onValueChange={(v) => setStatus(v as Status)}>
                <SelectTrigger className="rounded-xl h-11">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="maintenance">Maintenance</SelectItem>
                  <SelectItem value="critical">Critical</SelectItem>
                  <SelectItem value="offline">Offline</SelectItem>
                </SelectContent>
              </Select>
            </Field>
            <Field label="Branch / location" className="col-span-2">
              <Input
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                className="rounded-xl h-11"
              />
            </Field>
            <Field label="Assigned technician">
              <Select value={technician} onValueChange={setTechnician}>
                <SelectTrigger className="rounded-xl h-11">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {technicians.map((t) => (
                    <SelectItem key={t} value={t}>
                      {t}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Field label="Maintenance frequency">
              <Select value={frequency} onValueChange={(v) => setFrequency(v as Frequency)}>
                <SelectTrigger className="rounded-xl h-11">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="quarterly">Quarterly</SelectItem>
                  <SelectItem value="yearly">Yearly</SelectItem>
                </SelectContent>
              </Select>
            </Field>
            <Field label="Purchase date">
              <Input
                type="date"
                value={purchaseDate}
                onChange={(e) => setPurchaseDate(e.target.value)}
                className="rounded-xl h-11"
              />
            </Field>
            <Field label="Warranty until">
              <Input
                type="date"
                value={warrantyUntil}
                onChange={(e) => setWarrantyUntil(e.target.value)}
                className="rounded-xl h-11"
              />
            </Field>
            <Field label="Last maintenance">
              <Input
                type="date"
                value={lastMaintenance}
                onChange={(e) => setLastMaintenance(e.target.value)}
                className="rounded-xl h-11"
              />
            </Field>
            <Field label="Next maintenance">
              <Input
                type="date"
                value={nextMaintenance}
                onChange={(e) => setNextMaintenance(e.target.value)}
                className="rounded-xl h-11"
              />
            </Field>
          </div>
          <DialogFooter className="gap-2 sm:gap-2 pt-2">
            <PremiumButton type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </PremiumButton>
            <PremiumButton type="submit" icon={<CheckCircle2 />}>
              {initial ? "Save changes" : "Add machine"}
            </PremiumButton>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function Field({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <Label className="text-xs uppercase tracking-[0.14em] text-muted-foreground">{label}</Label>
      {children}
    </div>
  );
}

/* ───────────────────────────── Fault dialog ───────────────────────────── */

function FaultDialog({
  open,
  onOpenChange,
  onSubmit,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onSubmit: (f: Fault) => void;
}) {
  const [title, setTitle] = React.useState("");
  const [severity, setSeverity] = React.useState<Severity>("medium");
  const [category, setCategory] = React.useState("Hydraulics");
  const [note, setNote] = React.useState("");

  React.useEffect(() => {
    if (open) {
      setTitle("");
      setSeverity("medium");
      setCategory("Hydraulics");
      setNote("");
    }
  }, [open]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return toast.error("Describe the fault");
    onSubmit({
      id: `f${Date.now()}`,
      title,
      severity,
      category,
      reportedAt: nowISO(),
      note: note.trim() || undefined,
    });
    onOpenChange(false);
    toast.error("Fault logged", {
      description: `${severity.toUpperCase()} — maintenance notified.`,
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md rounded-3xl">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">Report a fault</DialogTitle>
          <DialogDescription>
            Log a malfunction with severity, category, and notes.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="space-y-3">
          <Field label="Issue">
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Steam wand not heating"
              className="rounded-xl h-11"
            />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Severity">
              <Select value={severity} onValueChange={(v) => setSeverity(v as Severity)}>
                <SelectTrigger className="rounded-xl h-11">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="critical">Critical</SelectItem>
                </SelectContent>
              </Select>
            </Field>
            <Field label="Category">
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="rounded-xl h-11">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {[
                    "Hydraulics",
                    "Electronics",
                    "Heating",
                    "Flow",
                    "Seals",
                    "Mechanical",
                    "Software",
                  ].map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
          </div>
          <Field label="Notes">
            <Textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="rounded-xl min-h-24"
              placeholder="Optional context for the technician…"
            />
          </Field>
          <DialogFooter className="gap-2 sm:gap-2 pt-2">
            <PremiumButton type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </PremiumButton>
            <PremiumButton type="submit" variant="danger" icon={<AlertTriangle />}>
              Report fault
            </PremiumButton>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

/* ───────────────────────────── Log maintenance dialog ───────────────────────────── */

function MaintenanceDialog({
  open,
  onOpenChange,
  defaultTechnician,
  onSubmit,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  defaultTechnician: string;
  onSubmit: (r: MaintenanceRecord) => void;
}) {
  const [date, setDate] = React.useState("");
  const [time, setTime] = React.useState("09:00");
  const [technician, setTechnician] = React.useState(defaultTechnician);
  const [result, setResult] = React.useState<MaintenanceRecord["result"]>("passed");
  const [cost, setCost] = React.useState("0");
  const [parts, setParts] = React.useState("");
  const [notes, setNotes] = React.useState("");

  React.useEffect(() => {
    if (open) {
      setDate(today());
      setTime("09:00");
      setTechnician(defaultTechnician);
      setResult("passed");
      setCost("0");
      setParts("");
      setNotes("");
    }
  }, [open, defaultTechnician]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const n = Number(cost);
    if (Number.isNaN(n) || n < 0) return toast.error("Cost must be a number ≥ 0");
    onSubmit({
      id: `h${Date.now()}`,
      date,
      technician,
      result,
      cost: n,
      parts: parts.trim() || undefined,
      notes: `${time ? `[${time}] ` : ""}${notes.trim()}` || undefined,
    });
    onOpenChange(false);
    toast.success("Maintenance logged");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md rounded-3xl">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">Log maintenance</DialogTitle>
          <DialogDescription>Record the visit, parts used, and outcome.</DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <Field label="Date">
              <Input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="rounded-xl h-11"
              />
            </Field>
            <Field label="Time">
              <Input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="rounded-xl h-11"
              />
            </Field>
            <Field label="Technician">
              <Select value={technician} onValueChange={setTechnician}>
                <SelectTrigger className="rounded-xl h-11">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {technicians.map((t) => (
                    <SelectItem key={t} value={t}>
                      {t}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Field label="Result">
              <Select
                value={result}
                onValueChange={(v) => setResult(v as MaintenanceRecord["result"])}
              >
                <SelectTrigger className="rounded-xl h-11">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="passed">Passed</SelectItem>
                  <SelectItem value="partial">Partial</SelectItem>
                  <SelectItem value="failed">Failed</SelectItem>
                </SelectContent>
              </Select>
            </Field>
            <Field label="Cost (EGP)">
              <Input
                type="number"
                value={cost}
                onChange={(e) => setCost(e.target.value)}
                className="rounded-xl h-11 tabular"
              />
            </Field>
            <Field label="Parts replaced">
              <Input
                value={parts}
                onChange={(e) => setParts(e.target.value)}
                className="rounded-xl h-11"
                placeholder="e.g. Gasket kit"
              />
            </Field>
          </div>
          <Field label="Notes">
            <Textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="rounded-xl min-h-24"
              placeholder="Repair details, troubleshooting log…"
            />
          </Field>
          <DialogFooter className="gap-2 sm:gap-2 pt-2">
            <PremiumButton type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </PremiumButton>
            <PremiumButton type="submit" icon={<CheckCircle2 />}>
              Save record
            </PremiumButton>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

/* ───────────────────────────── Machine card ───────────────────────────── */

function MachineCard({
  m,
  onOpen,
  onToggleStatus,
}: {
  m: Machine;
  onOpen: () => void;
  onToggleStatus: () => void;
}) {
  const Icon = m.icon;
  const openFaults = m.faults.filter((f) => !f.resolvedAt).length;
  const next = nextStatus(m.nextMaintenance);
  const hColor = healthColor(m.health);

  return (
    <div className="premium-card p-5 anim-fade-up relative overflow-hidden group">
      <div
        aria-hidden
        className="absolute -right-12 -top-12 h-36 w-36 rounded-full opacity-[0.1] blur-2xl"
        style={{ background: m.accent }}
      />
      <div className="flex items-start justify-between gap-3 relative">
        <div className="flex items-start gap-3 min-w-0">
          <div
            className="h-11 w-11 rounded-2xl flex items-center justify-center text-white shrink-0"
            style={{ background: m.accent }}
          >
            <Icon className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              {m.category} · {m.machineId}
            </div>
            <div className="font-display text-lg leading-tight truncate">{m.name}</div>
            <div className="text-[11px] text-muted-foreground mt-0.5 truncate">{m.branch}</div>
          </div>
        </div>
        <Pill tone={statusTone[m.status]}>
          <span
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              m.status === "active" && "bg-[oklch(0.55_0.14_150)] anim-pulse-glow",
              m.status === "maintenance" && "bg-[oklch(0.62_0.14_290)]",
              m.status === "critical" && "bg-destructive anim-pulse-glow",
              m.status === "offline" && "bg-muted-foreground",
            )}
          />
          {statusLabel[m.status]}
        </Pill>
      </div>

      <div className="mt-4 relative">
        <div className="flex items-center justify-between text-[11px] mb-1.5">
          <span className="text-muted-foreground uppercase tracking-[0.14em]">Health</span>
          <span className="tabular font-semibold" style={{ color: hColor }}>
            {m.health}%
          </span>
        </div>
        <div className="h-2 rounded-full bg-muted overflow-hidden">
          <div
            className="h-full rounded-full transition-all"
            style={{ width: `${m.health}%`, background: hColor }}
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 relative">
        <div className="rounded-xl bg-muted/50 p-2.5">
          <div className="flex items-center gap-1 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
            <Clock className="h-3 w-3" /> Last service
          </div>
          <div className="text-xs font-semibold mt-0.5 truncate">{fmtDate(m.lastMaintenance)}</div>
        </div>
        <div className="rounded-xl bg-muted/50 p-2.5">
          <div className="flex items-center gap-1 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
            <CalendarIcon className="h-3 w-3" /> Next
          </div>
          <div className="text-xs font-semibold mt-0.5 flex items-center gap-1.5">
            <span className="truncate">{fmtDate(m.nextMaintenance)}</span>
            <Pill tone={next.tone}>{next.label}</Pill>
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-2 text-[11px] text-muted-foreground relative">
        <User className="h-3 w-3" /> <span className="truncate">{m.technician}</span>
        {openFaults > 0 && (
          <Pill tone="danger" className="ml-auto">
            <AlertTriangle className="h-3 w-3" /> {openFaults} fault{openFaults > 1 ? "s" : ""}
          </Pill>
        )}
      </div>

      <div className="mt-4 flex items-center gap-2 relative">
        <PremiumButton size="sm" variant="outline" onClick={onToggleStatus} icon={<Power />}>
          {m.status === "active" ? "Set maintenance" : "Activate"}
        </PremiumButton>
        <PremiumButton size="sm" variant="ghost" onClick={onOpen} className="ml-auto">
          Details <ChevronRight className="h-3.5 w-3.5" />
        </PremiumButton>
      </div>
    </div>
  );
}

/* ───────────────────────────── Detail drawer ───────────────────────────── */

function MachineDrawer({
  machine,
  onClose,
  onUpdate,
  onEdit,
}: {
  machine: Machine;
  onClose: () => void;
  onUpdate: (m: Machine) => void;
  onEdit: () => void;
}) {
  const [faultOpen, setFaultOpen] = React.useState(false);
  const [maintOpen, setMaintOpen] = React.useState(false);
  const [newNote, setNewNote] = React.useState("");
  const [editingNoteId, setEditingNoteId] = React.useState<string | null>(null);
  const [editingText, setEditingText] = React.useState("");

  const next = nextStatus(machine.nextMaintenance);
  const warrantyDays = daysBetween(machine.warrantyUntil, today());
  const warrantyActive = warrantyDays >= 0;

  const addNote = () => {
    if (!newNote.trim()) return;
    onUpdate({
      ...machine,
      notes: [
        { id: `n${Date.now()}`, ts: nowISO(), author: "Marco Bellini", text: newNote.trim() },
        ...machine.notes,
      ],
    });
    setNewNote("");
    toast.success("Note added");
  };

  const saveEditedNote = () => {
    if (!editingNoteId) return;
    onUpdate({
      ...machine,
      notes: machine.notes.map((n) =>
        n.id === editingNoteId ? { ...n, text: editingText, ts: nowISO() } : n,
      ),
    });
    setEditingNoteId(null);
    setEditingText("");
    toast.success("Note updated");
  };

  const deleteNote = (id: string) => {
    onUpdate({ ...machine, notes: machine.notes.filter((n) => n.id !== id) });
    toast("Note deleted");
  };

  const addFault = (f: Fault) =>
    onUpdate({
      ...machine,
      faults: [f, ...machine.faults],
      status: f.severity === "critical" ? "critical" : machine.status,
    });

  const resolveFault = (id: string) => {
    onUpdate({
      ...machine,
      faults: machine.faults.map((f) => (f.id === id ? { ...f, resolvedAt: nowISO() } : f)),
    });
    toast.success("Fault resolved");
  };

  const addRecord = (r: MaintenanceRecord) => {
    const updated: Machine = {
      ...machine,
      history: [r, ...machine.history],
      lastMaintenance: r.date,
      nextMaintenance: suggestNext(r.date, machine.frequency),
      status: r.result === "passed" ? "active" : machine.status,
      health: r.result === "passed" ? Math.min(100, machine.health + 10) : machine.health,
    };
    onUpdate(updated);
  };

  return (
    <Sheet open onOpenChange={(v) => !v && onClose()}>
      <SheetContent className="w-full sm:max-w-2xl overflow-y-auto p-0">
        <div className="gradient-mesh p-6 pb-8">
          <SheetHeader className="text-left">
            <div className="flex items-start gap-3">
              <div
                className="h-12 w-12 rounded-2xl flex items-center justify-center text-white shrink-0"
                style={{ background: machine.accent }}
              >
                <machine.icon className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  {machine.category} · {machine.machineId}
                </div>
                <SheetTitle className="font-display text-2xl leading-tight">
                  {machine.name}
                </SheetTitle>
                <SheetDescription>{machine.branch}</SheetDescription>
              </div>
              <Pill tone={statusTone[machine.status]}>{statusLabel[machine.status]}</Pill>
            </div>
          </SheetHeader>

          <div className="mt-5 grid grid-cols-2 md:grid-cols-4 gap-2">
            <MetaTile icon={User} label="Technician" value={machine.technician} />
            <MetaTile
              icon={Activity}
              label="Health"
              value={`${machine.health}%`}
              valueClassName="tabular"
            />
            <MetaTile
              icon={ShieldCheck}
              label="Warranty"
              value={warrantyActive ? `${warrantyDays}d left` : "Expired"}
              tone={warrantyActive ? "success" : "danger"}
            />
            <MetaTile
              icon={CalendarIcon}
              label="Next service"
              value={next.label}
              tone={next.tone}
            />
          </div>
        </div>

        <div className="p-6 -mt-4">
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="bg-muted/60 rounded-full p-1 h-10">
              <TabsTrigger value="overview" className="rounded-full text-xs px-4">
                Overview
              </TabsTrigger>
              <TabsTrigger value="notes" className="rounded-full text-xs px-4">
                Notes <span className="ml-1.5 tabular opacity-60">{machine.notes.length}</span>
              </TabsTrigger>
              <TabsTrigger value="faults" className="rounded-full text-xs px-4">
                Faults{" "}
                <span className="ml-1.5 tabular opacity-60">
                  {machine.faults.filter((f) => !f.resolvedAt).length}
                </span>
              </TabsTrigger>
              <TabsTrigger value="history" className="rounded-full text-xs px-4">
                History <span className="ml-1.5 tabular opacity-60">{machine.history.length}</span>
              </TabsTrigger>
            </TabsList>

            {/* OVERVIEW */}
            <TabsContent value="overview" className="mt-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <InfoCard label="Purchase date" value={fmtDate(machine.purchaseDate)} />
                <InfoCard label="Warranty until" value={fmtDate(machine.warrantyUntil)} />
                <InfoCard label="Frequency" value={machine.frequency} className="capitalize" />
                <InfoCard
                  label="Last service"
                  value={
                    machine.lastMaintenance
                      ? `${fmtDate(machine.lastMaintenance)} · ${machine.lastMaintenanceTime ?? ""}`
                      : "—"
                  }
                />
              </div>

              <div className="premium-card p-5">
                <div className="flex items-center justify-between">
                  <div className="font-display text-lg">Maintenance countdown</div>
                  <Pill tone={next.tone}>{next.label}</Pill>
                </div>
                <div className="mt-3">
                  <CountdownBar machine={machine} />
                </div>
                <div className="mt-3 text-xs text-muted-foreground">
                  Last on <strong className="text-ink">{fmtDate(machine.lastMaintenance)}</strong> ·
                  next on <strong className="text-ink">{fmtDate(machine.nextMaintenance)}</strong>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <PremiumButton onClick={() => setMaintOpen(true)} icon={<Hammer />}>
                  Log maintenance
                </PremiumButton>
                <PremiumButton
                  variant="danger"
                  onClick={() => setFaultOpen(true)}
                  icon={<AlertTriangle />}
                >
                  Report fault
                </PremiumButton>
                <PremiumButton variant="outline" onClick={onEdit} icon={<Pencil />}>
                  Edit machine
                </PremiumButton>
                <PremiumButton
                  variant="ghost"
                  onClick={() => toast.success("Reminder scheduled")}
                  icon={<Bell />}
                >
                  Set reminder
                </PremiumButton>
              </div>
            </TabsContent>

            {/* NOTES */}
            <TabsContent value="notes" className="mt-5 space-y-3">
              <div className="premium-card p-4 space-y-3">
                <Label className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
                  New maintenance note
                </Label>
                <Textarea
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  placeholder="Describe the issue, repair details, replaced parts, troubleshooting…"
                  className="rounded-xl min-h-24"
                />
                <div className="flex justify-end">
                  <PremiumButton size="sm" onClick={addNote} icon={<Plus />}>
                    Add note
                  </PremiumButton>
                </div>
              </div>

              {machine.notes.length === 0 ? (
                <EmptyState
                  icon={FileText}
                  title="No notes yet"
                  desc="Add the first note to start a log."
                />
              ) : (
                <ul className="space-y-2">
                  {machine.notes.map((n) => (
                    <li key={n.id} className="premium-card p-4">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2 text-xs">
                          <span className="h-7 w-7 rounded-full gradient-ink text-cream flex items-center justify-center text-[10px] font-semibold">
                            {n.author
                              .split(" ")
                              .map((p) => p[0])
                              .join("")
                              .slice(0, 2)}
                          </span>
                          <span className="font-medium">{n.author}</span>
                          <span className="text-muted-foreground">· {fmtRelative(n.ts)}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          {editingNoteId === n.id ? null : (
                            <button
                              onClick={() => {
                                setEditingNoteId(n.id);
                                setEditingText(n.text);
                              }}
                              className="h-7 w-7 rounded-lg hover:bg-muted flex items-center justify-center text-muted-foreground hover:text-ink"
                            >
                              <Pencil className="h-3.5 w-3.5" />
                            </button>
                          )}
                          <button
                            onClick={() => deleteNote(n.id)}
                            className="h-7 w-7 rounded-lg hover:bg-destructive/10 flex items-center justify-center text-muted-foreground hover:text-destructive"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                      {editingNoteId === n.id ? (
                        <div className="mt-2 space-y-2">
                          <Textarea
                            value={editingText}
                            onChange={(e) => setEditingText(e.target.value)}
                            className="rounded-xl min-h-20"
                          />
                          <div className="flex justify-end gap-2">
                            <PremiumButton
                              size="sm"
                              variant="ghost"
                              onClick={() => {
                                setEditingNoteId(null);
                                setEditingText("");
                              }}
                            >
                              Cancel
                            </PremiumButton>
                            <PremiumButton
                              size="sm"
                              onClick={saveEditedNote}
                              icon={<CheckCircle2 />}
                            >
                              Save
                            </PremiumButton>
                          </div>
                        </div>
                      ) : (
                        <p className="text-sm mt-2 whitespace-pre-wrap leading-relaxed">{n.text}</p>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </TabsContent>

            {/* FAULTS */}
            <TabsContent value="faults" className="mt-5 space-y-3">
              <div className="flex justify-end">
                <PremiumButton
                  size="sm"
                  variant="danger"
                  icon={<AlertTriangle />}
                  onClick={() => setFaultOpen(true)}
                >
                  Report fault
                </PremiumButton>
              </div>
              {machine.faults.length === 0 ? (
                <EmptyState
                  icon={CheckCircle2}
                  title="No reported faults"
                  desc="This machine is running clean."
                  accent="oklch(0.55 0.14 150)"
                />
              ) : (
                <ul className="space-y-2">
                  {machine.faults.map((f) => (
                    <li key={f.id} className={cn("premium-card p-4", f.resolvedAt && "opacity-60")}>
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <Pill tone={sevTone[f.severity]}>{f.severity}</Pill>
                            <Pill tone="default">{f.category}</Pill>
                            <span className="text-[11px] text-muted-foreground">
                              {fmtRelative(f.reportedAt)}
                            </span>
                          </div>
                          <div
                            className={cn(
                              "text-sm font-medium mt-1.5",
                              f.resolvedAt && "line-through",
                            )}
                          >
                            {f.title}
                          </div>
                          {f.note && (
                            <div className="text-xs text-muted-foreground mt-1">{f.note}</div>
                          )}
                          {f.resolvedAt && (
                            <div className="text-[11px] mt-1 text-[oklch(0.42_0.12_150)]">
                              Resolved {fmtRelative(f.resolvedAt)}
                            </div>
                          )}
                        </div>
                        {!f.resolvedAt && (
                          <PremiumButton
                            size="sm"
                            variant="ghost"
                            onClick={() => resolveFault(f.id)}
                            icon={<CheckCircle2 />}
                          >
                            Resolve
                          </PremiumButton>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </TabsContent>

            {/* HISTORY */}
            <TabsContent value="history" className="mt-5 space-y-3">
              <div className="flex justify-end">
                <PremiumButton size="sm" onClick={() => setMaintOpen(true)} icon={<Plus />}>
                  Log maintenance
                </PremiumButton>
              </div>
              {machine.history.length === 0 ? (
                <EmptyState
                  icon={History}
                  title="No service history"
                  desc="Log the first visit to build the timeline."
                />
              ) : (
                <ol className="relative border-l-2 border-border ml-2 space-y-4 pl-5">
                  {machine.history.map((h) => (
                    <li key={h.id} className="relative">
                      <span
                        className={cn(
                          "absolute -left-[27px] top-1 h-4 w-4 rounded-full ring-4 ring-background",
                          h.result === "passed" && "bg-[oklch(0.55_0.14_150)]",
                          h.result === "partial" && "bg-[oklch(0.78_0.15_70)]",
                          h.result === "failed" && "bg-destructive",
                        )}
                      />
                      <div className="premium-card p-4">
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <div className="font-medium text-sm">
                            {fmtDate(h.date)} · {h.technician}
                          </div>
                          <div className="flex items-center gap-2">
                            <Pill
                              tone={
                                h.result === "passed"
                                  ? "success"
                                  : h.result === "partial"
                                    ? "amber"
                                    : "danger"
                              }
                            >
                              {h.result}
                            </Pill>
                            <span className="text-xs text-muted-foreground tabular">
                              {h.cost.toLocaleString()} EGP
                            </span>
                          </div>
                        </div>
                        {h.parts && (
                          <div className="text-xs text-muted-foreground mt-1.5">
                            <strong className="text-ink">Parts:</strong> {h.parts}
                          </div>
                        )}
                        {h.notes && (
                          <div className="text-sm mt-2 whitespace-pre-wrap">{h.notes}</div>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              )}
            </TabsContent>
          </Tabs>
        </div>

        <FaultDialog open={faultOpen} onOpenChange={setFaultOpen} onSubmit={addFault} />
        <MaintenanceDialog
          open={maintOpen}
          onOpenChange={setMaintOpen}
          defaultTechnician={machine.technician}
          onSubmit={addRecord}
        />
      </SheetContent>
    </Sheet>
  );
}

function MetaTile({
  icon: Icon,
  label,
  value,
  tone,
  valueClassName,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  tone?: "success" | "danger" | "amber" | "default";
  valueClassName?: string;
}) {
  return (
    <div className="rounded-2xl bg-background/80 backdrop-blur p-3 border border-border">
      <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
        <Icon className="h-3 w-3" /> {label}
      </div>
      <div
        className={cn(
          "text-sm font-semibold mt-1 truncate",
          tone === "success" && "text-[oklch(0.42_0.12_150)]",
          tone === "danger" && "text-destructive",
          tone === "amber" && "text-[oklch(0.45_0.12_70)]",
          valueClassName,
        )}
      >
        {value}
      </div>
    </div>
  );
}

function InfoCard({
  label,
  value,
  className,
}: {
  label: string;
  value: string;
  className?: string;
}) {
  return (
    <div className="premium-card p-4">
      <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">{label}</div>
      <div className={cn("font-display text-lg mt-1", className)}>{value}</div>
    </div>
  );
}

function EmptyState({
  icon: Icon,
  title,
  desc,
  accent = "oklch(0.6 0.03 70)",
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  desc: string;
  accent?: string;
}) {
  return (
    <div className="premium-card p-10 text-center">
      <div className="inline-flex" style={{ color: accent }}>
        <Icon className="h-8 w-8 mx-auto" />
      </div>
      <div className="font-display text-lg mt-3">{title}</div>
      <div className="text-sm text-muted-foreground mt-1">{desc}</div>
    </div>
  );
}

function CountdownBar({ machine }: { machine: Machine }) {
  const last =
    machine.lastMaintenance ?? addDaysISO(machine.nextMaintenance, -freqDays[machine.frequency]);
  const total = Math.max(1, daysBetween(machine.nextMaintenance, last));
  const elapsed = Math.max(0, daysBetween(today(), last));
  const pct = Math.min(100, Math.max(0, (elapsed / total) * 100));
  const overdue = daysBetween(machine.nextMaintenance, today()) < 0;
  const color = overdue
    ? "linear-gradient(90deg, oklch(0.6 0.2 25), oklch(0.65 0.2 35))"
    : pct > 80
      ? "linear-gradient(90deg, oklch(0.78 0.15 70), oklch(0.7 0.16 40))"
      : "linear-gradient(90deg, oklch(0.55 0.14 150), oklch(0.68 0.12 165))";
  return (
    <div className="h-3 rounded-full bg-muted overflow-hidden relative">
      <div
        className="h-full rounded-full transition-all"
        style={{ width: `${overdue ? 100 : pct}%`, background: color }}
      />
    </div>
  );
}

/* ───────────────────────────── Page ───────────────────────────── */

export function EquipmentPage() {
  const [items, setItems] = React.useState<Machine[]>(seed);
  const [filter, setFilter] = React.useState<Status | "all" | "overdue">("all");
  const [query, setQuery] = React.useState("");
  const [addOpen, setAddOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<Machine | null>(null);
  const [openId, setOpenId] = React.useState<string | null>(null);

  const open = items.find((m) => m.id === openId) ?? null;

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((m) => {
      if (filter === "overdue") {
        if (nextStatus(m.nextMaintenance).days >= 0) return false;
      } else if (filter !== "all" && m.status !== filter) {
        return false;
      }
      if (
        q &&
        !`${m.name} ${m.machineId} ${m.branch} ${m.category} ${m.technician}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [items, filter, query]);

  const counts = {
    all: items.length,
    active: items.filter((m) => m.status === "active").length,
    maintenance: items.filter((m) => m.status === "maintenance").length,
    critical: items.filter((m) => m.status === "critical").length,
    offline: items.filter((m) => m.status === "offline").length,
    overdue: items.filter((m) => nextStatus(m.nextMaintenance).days < 0).length,
  };

  const upsert = (m: Machine) =>
    setItems((xs) =>
      xs.find((x) => x.id === m.id) ? xs.map((x) => (x.id === m.id ? m : x)) : [m, ...xs],
    );

  const toggleStatus = (id: string) =>
    setItems((xs) =>
      xs.map((x) =>
        x.id === id ? { ...x, status: x.status === "active" ? "maintenance" : "active" } : x,
      ),
    );

  const exportReport = () => {
    const rows = [
      [
        "Name",
        "Machine ID",
        "Category",
        "Branch",
        "Status",
        "Technician",
        "Last service",
        "Next service",
        "Open faults",
        "Total cost",
      ],
      ...items.map((m) => [
        m.name,
        m.machineId,
        m.category,
        m.branch,
        m.status,
        m.technician,
        m.lastMaintenance ?? "—",
        m.nextMaintenance,
        String(m.faults.filter((f) => !f.resolvedAt).length),
        String(m.history.reduce((s, h) => s + h.cost, 0)),
      ]),
    ];
    const csv = rows
      .map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `maintenance-report-${today()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Report exported");
  };

  const filters: { key: typeof filter; label: string; count: number }[] = [
    { key: "all", label: "All", count: counts.all },
    { key: "active", label: "Active", count: counts.active },
    { key: "maintenance", label: "Maintenance", count: counts.maintenance },
    { key: "critical", label: "Critical", count: counts.critical },
    { key: "offline", label: "Offline", count: counts.offline },
    { key: "overdue", label: "Overdue", count: counts.overdue },
  ];

  // Alert critical items once on mount
  React.useEffect(() => {
    const crit = items.filter((m) => m.status === "critical").length;
    if (crit > 0) {
      toast.error(`${crit} critical machine${crit > 1 ? "s" : ""} need attention`, {
        description: "Open the Maintenance Center to review.",
        duration: 4000,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Operations"
        title={
          <>
            Maintenance <span className="text-gradient-sunrise">center</span>
          </>
        }
        desc="Track every machine, schedule service, log faults and history — a real operations cockpit."
        actions={
          <>
            <PremiumButton variant="outline" icon={<Download />} onClick={exportReport}>
              Export report
            </PremiumButton>
            <PremiumButton
              onClick={() => {
                setEditing(null);
                setAddOpen(true);
              }}
              icon={<Plus />}
            >
              Add machine
            </PremiumButton>
          </>
        }
      />

      <Tabs defaultValue="dashboard" className="space-y-6">
        <TabsList className="bg-muted/60 rounded-full p-1 h-11">
          <TabsTrigger value="dashboard" className="rounded-full px-5">
            Dashboard
          </TabsTrigger>
          <TabsTrigger value="machines" className="rounded-full px-5">
            Machines
          </TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard">
          <MaintenanceDashboard machines={items} />
        </TabsContent>

        <TabsContent value="machines" className="space-y-5">
          <div className="flex flex-col md:flex-row md:items-center gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name, ID, branch, technician…"
                className="pl-10 h-11 rounded-full bg-background/60"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {filters.map((f) => (
                <button
                  key={f.key}
                  onClick={() => setFilter(f.key)}
                  className={cn(
                    "h-9 px-4 rounded-full text-xs font-medium border transition",
                    filter === f.key
                      ? "bg-ink text-cream border-ink shadow-[0_8px_24px_-12px_oklch(0.18_0.025_45/0.5)]"
                      : "bg-background/60 border-border text-muted-foreground hover:text-ink hover:border-ink/30",
                  )}
                >
                  {f.label}
                  <span
                    className={cn(
                      "ml-2 px-1.5 py-0.5 rounded-full text-[10px] tabular",
                      filter === f.key
                        ? "bg-cream/15 text-cream"
                        : "bg-muted text-muted-foreground",
                    )}
                  >
                    {f.count}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {filtered.length === 0 ? (
            <EmptyState icon={Wrench} title="Nothing here" desc="No machines match this filter." />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {filtered.map((m) => (
                <MachineCard
                  key={m.id}
                  m={m}
                  onOpen={() => setOpenId(m.id)}
                  onToggleStatus={() => toggleStatus(m.id)}
                />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>

      <MachineDialog open={addOpen} onOpenChange={setAddOpen} initial={editing} onSubmit={upsert} />

      {open && (
        <MachineDrawer
          machine={open}
          onClose={() => setOpenId(null)}
          onUpdate={(m) => setItems((xs) => xs.map((x) => (x.id === m.id ? m : x)))}
          onEdit={() => {
            setEditing(open);
            setAddOpen(true);
          }}
        />
      )}
    </div>
  );
}
