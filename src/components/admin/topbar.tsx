import * as React from "react";
import {
  Bell,
  Search,
  ExternalLink,
  ChevronDown,
  Flame,
  Download,
  FileText,
  FileSpreadsheet,
  FileType2,
  CheckCircle2,
  User,
  Settings,
  LogOut,
  Coffee,
  Sparkles,
  AlertCircle,
  Star,
} from "lucide-react";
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PremiumButton, Pill } from "./primitives";
import { cn } from "@/lib/utils";

/* ─────────────── Shift status chip ─────────────── */

function ShiftStatusChip({ active }: { active: boolean }) {
  if (active) {
    return (
      <span className="relative inline-flex items-center gap-2 h-8 pl-2.5 pr-3.5 rounded-full bg-gradient-to-r from-[oklch(0.92_0.08_150)] to-[oklch(0.88_0.10_165)] text-[oklch(0.32_0.12_150)] shadow-[0_4px_14px_-6px_oklch(0.55_0.14_150/0.5)] ring-1 ring-[oklch(0.55_0.14_150/0.25)]">
        <span className="relative flex h-2 w-2">
          <span className="absolute inset-0 rounded-full bg-[oklch(0.55_0.14_150)] animate-ping opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[oklch(0.55_0.14_150)]" />
        </span>
        <span className="text-[10px] font-semibold uppercase tracking-[0.18em]">On shift</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-2 h-8 pl-2.5 pr-3.5 rounded-full bg-gradient-to-r from-[oklch(0.96_0.015_75)] to-[oklch(0.92_0.025_70)] text-[oklch(0.32_0.025_55)] ring-1 ring-[oklch(0.18_0.025_45/0.08)] shadow-[inset_0_1px_0_oklch(1_0_0/0.6),0_2px_8px_-4px_oklch(0.18_0.025_45/0.15)]">
      <span className="relative flex h-2 w-2">
        <span className="absolute inset-0 rounded-full bg-[oklch(0.55_0.025_55)] opacity-30" />
        <span className="relative h-2 w-2 rounded-full bg-[oklch(0.45_0.025_55)] ring-2 ring-[oklch(0.96_0.015_75)]" />
      </span>
      <span className="text-[10px] font-semibold uppercase tracking-[0.18em]">Off shift</span>
    </span>
  );
}

/* ─────────────── Customer app button ─────────────── */

function CustomerAppButton() {
  return (
    <a
      href="https://github.com/Neutron-png/Baristas-Demo"
      target="_blank"
      rel="noreferrer"
      className="group hidden md:inline-flex relative h-10 items-center gap-2 pl-1 pr-4 rounded-full bg-gradient-to-r from-ink to-roast text-cream shadow-[0_8px_24px_-12px_oklch(0.18_0.025_45/0.6)] hover:-translate-y-0.5 transition-all duration-300 overflow-hidden"
    >
      <span className="h-8 w-8 rounded-full bg-cream/15 flex items-center justify-center backdrop-blur ring-1 ring-cream/20">
        <Coffee className="h-4 w-4" />
      </span>
      <span className="text-[11px] font-semibold uppercase tracking-[0.18em]">Customer app</span>
      <ExternalLink className="h-3.5 w-3.5 opacity-70 group-hover:translate-x-0.5 group-hover:opacity-100 transition" />
      <span
        aria-hidden
        className="absolute inset-y-0 -left-10 w-10 bg-gradient-to-r from-transparent via-cream/25 to-transparent skew-x-12 group-hover:translate-x-[180%] transition-transform duration-700"
      />
    </a>
  );
}

/* ─────────────── Start-Shift modal ─────────────── */

function ShiftModal({
  open,
  onOpenChange,
  onStart,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onStart: () => void;
}) {
  const [barista, setBarista] = React.useState("Marco Bellini");
  const [opening, setOpening] = React.useState("2500");
  const [loading, setLoading] = React.useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!barista.trim()) return toast.error("Please assign a barista");
    if (!opening || Number(opening) < 0) return toast.error("Opening float must be ≥ 0");
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onOpenChange(false);
      onStart();
      toast.success("Shift started", {
        description: `${barista} · opening float ${Number(opening).toLocaleString()} EGP`,
      });
    }, 900);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md rounded-3xl border-0 shadow-[0_30px_80px_-20px_oklch(0.18_0.025_45/0.4)] p-0 overflow-hidden">
        <div className="gradient-mesh p-6 pb-8 relative">
          <div className="h-12 w-12 rounded-2xl gradient-sage flex items-center justify-center text-white shadow-[0_8px_24px_-6px_oklch(0.68_0.17_50/0.5)] anim-float">
            <Flame className="h-6 w-6" />
          </div>
          <DialogHeader className="mt-4 text-left">
            <DialogTitle className="font-display text-3xl leading-none">
              Start a new shift
            </DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground mt-2">
              Assign a barista and confirm the opening cash float to begin tracking the day.
            </DialogDescription>
          </DialogHeader>
        </div>
        <form onSubmit={submit} className="px-6 pb-6 space-y-4 -mt-3">
          <div className="space-y-1.5">
            <Label className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
              Barista
            </Label>
            <Input
              value={barista}
              onChange={(e) => setBarista(e.target.value)}
              placeholder="Full name"
              className="rounded-xl h-11"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
              Opening cash (EGP)
            </Label>
            <Input
              type="number"
              value={opening}
              onChange={(e) => setOpening(e.target.value)}
              className="rounded-xl h-11 tabular"
            />
          </div>
          <DialogFooter className="gap-2 sm:gap-2">
            <PremiumButton type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </PremiumButton>
            <PremiumButton type="submit" loading={loading} icon={!loading && <Flame />}>
              Start shift
            </PremiumButton>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

/* ─────────────── Export menu (PDF / CSV / Excel) ─────────────── */

function ExportMenu() {
  const [exporting, setExporting] = React.useState<string | null>(null);
  const run = (kind: string) => {
    setExporting(kind);
    toast.loading(`Preparing ${kind} export…`, { id: "export" });
    setTimeout(() => {
      setExporting(null);
      toast.success(`${kind} ready`, {
        id: "export",
        description: "Your file is ready to download.",
        icon: <CheckCircle2 className="h-4 w-4 text-[oklch(0.55_0.14_150)]" />,
      });
    }, 1300);
  };
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <PremiumButton variant="glass" icon={<Download />} loading={!!exporting}>
          Export day <ChevronDown className="h-3.5 w-3.5 opacity-60" />
        </PremiumButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56 rounded-2xl p-1.5">
        <DropdownMenuLabel className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground px-3">
          Choose format
        </DropdownMenuLabel>
        <DropdownMenuItem onClick={() => run("PDF")} className="rounded-xl gap-3 py-2.5">
          <span className="h-8 w-8 rounded-lg bg-destructive/10 text-destructive flex items-center justify-center">
            <FileType2 className="h-4 w-4" />
          </span>
          <div className="flex flex-col">
            <span className="text-sm font-medium">PDF report</span>
            <span className="text-[11px] text-muted-foreground">Printable summary</span>
          </div>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => run("Excel")} className="rounded-xl gap-3 py-2.5">
          <span className="h-8 w-8 rounded-lg bg-[oklch(0.95_0.08_150)] text-[oklch(0.42_0.12_150)] flex items-center justify-center">
            <FileSpreadsheet className="h-4 w-4" />
          </span>
          <div className="flex flex-col">
            <span className="text-sm font-medium">Excel (.xlsx)</span>
            <span className="text-[11px] text-muted-foreground">Multi-sheet workbook</span>
          </div>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => run("CSV")} className="rounded-xl gap-3 py-2.5">
          <span className="h-8 w-8 rounded-lg bg-muted text-ink flex items-center justify-center">
            <FileText className="h-4 w-4" />
          </span>
          <div className="flex flex-col">
            <span className="text-sm font-medium">CSV</span>
            <span className="text-[11px] text-muted-foreground">Raw orders, comma-sep.</span>
          </div>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/* ─────────────── Notifications ─────────────── */

type Notif = {
  id: string;
  kind: "order" | "stock" | "review" | "system";
  title: string;
  body: string;
  time: string;
  read: boolean;
};

const seedNotifs: Notif[] = [
  {
    id: "n1",
    kind: "order",
    title: "Large pre-order",
    body: "12 lattes for Zamalek Co. at 11:30.",
    time: "2m",
    read: false,
  },
  {
    id: "n2",
    kind: "stock",
    title: "Whole milk low",
    body: "Only 9 L left — reorder before noon.",
    time: "14m",
    read: false,
  },
  {
    id: "n3",
    kind: "review",
    title: "5★ from Layla M.",
    body: "“Best flat white in Zamalek.”",
    time: "1h",
    read: false,
  },
  {
    id: "n4",
    kind: "system",
    title: "Daily backup completed",
    body: "All POS data synced to cloud.",
    time: "3h",
    read: true,
  },
  {
    id: "n5",
    kind: "order",
    title: "Order #A-218 refunded",
    body: "By Marco · 95 EGP.",
    time: "Yesterday",
    read: true,
  },
];

const kindIcon: Record<Notif["kind"], React.ReactNode> = {
  order: <Coffee className="h-4 w-4 text-ink" />,
  stock: <AlertCircle className="h-4 w-4 text-destructive" />,
  review: <Star className="h-4 w-4 text-[oklch(0.7_0.16_70)] fill-[oklch(0.78_0.15_70)]" />,
  system: <Sparkles className="h-4 w-4 text-[oklch(0.62_0.14_290)]" />,
};

function Notifications() {
  const [items, setItems] = React.useState(seedNotifs);
  const unread = items.filter((i) => !i.read).length;
  const markAll = () => setItems((xs) => xs.map((x) => ({ ...x, read: true })));
  const clear = () => setItems([]);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="h-10 w-10 rounded-full border border-border bg-background/60 hover:bg-card hover:border-ink/30 transition flex items-center justify-center relative">
          <Bell className="h-4 w-4" />
          {unread > 0 && (
            <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full gradient-sage text-white text-[9px] font-semibold flex items-center justify-center ring-2 ring-background anim-pulse-glow">
              {unread}
            </span>
          )}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-[360px] p-0 rounded-2xl overflow-hidden border-border shadow-[0_30px_80px_-20px_oklch(0.18_0.025_45/0.35)]"
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-card">
          <div>
            <div className="text-sm font-semibold">Notifications</div>
            <div className="text-[11px] text-muted-foreground">
              {unread > 0 ? `${unread} unread` : "All caught up"}
            </div>
          </div>
          <div className="flex gap-1">
            <button
              onClick={markAll}
              className="text-[11px] text-muted-foreground hover:text-ink px-2 py-1 rounded-md"
            >
              Mark read
            </button>
            <button
              onClick={clear}
              className="text-[11px] text-muted-foreground hover:text-destructive px-2 py-1 rounded-md"
            >
              Clear
            </button>
          </div>
        </div>
        <div className="max-h-[380px] overflow-y-auto scrollbar-none">
          {items.length === 0 ? (
            <div className="p-10 text-center">
              <CheckCircle2 className="h-8 w-8 mx-auto text-muted-foreground" />
              <div className="text-sm mt-2">You're all clear.</div>
            </div>
          ) : (
            items.map((n) => (
              <div
                key={n.id}
                className={cn(
                  "px-4 py-3 border-b border-border last:border-0 flex gap-3 hover:bg-muted/40 transition cursor-pointer",
                  !n.read && "bg-[oklch(0.96_0.03_65/0.5)]",
                )}
                onClick={() =>
                  setItems((xs) => xs.map((x) => (x.id === n.id ? { ...x, read: true } : x)))
                }
              >
                <div className="h-9 w-9 rounded-xl bg-card border border-border flex items-center justify-center shrink-0">
                  {kindIcon[n.kind]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-sm font-medium truncate">{n.title}</div>
                    <div className="text-[10px] text-muted-foreground shrink-0">{n.time}</div>
                  </div>
                  <div className="text-xs text-muted-foreground truncate">{n.body}</div>
                </div>
                {!n.read && <span className="h-2 w-2 rounded-full bg-sage self-center shrink-0" />}
              </div>
            ))
          )}
        </div>
        <div className="px-4 py-2.5 border-t border-border bg-muted/30">
          <button className="text-xs text-sage hover:underline">View all activity</button>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/* ─────────────── Profile menu ─────────────── */

function ProfileMenu() {
  const [profileOpen, setProfileOpen] = React.useState(false);
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="group flex items-center gap-2 pl-1 pr-3 h-10 rounded-full border border-border bg-background/60 hover:bg-card hover:border-ink/30 transition">
            <span className="h-8 w-8 rounded-full gradient-ink text-cream flex items-center justify-center text-xs font-semibold">
              MB
            </span>
            <span className="text-sm font-medium hidden md:inline">Marco</span>
            <ChevronDown className="h-3.5 w-3.5 text-muted-foreground group-data-[state=open]:rotate-180 transition" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-64 rounded-2xl p-1.5">
          <div className="px-3 py-3 flex items-center gap-3">
            <span className="h-10 w-10 rounded-full gradient-ink text-cream flex items-center justify-center text-sm font-semibold">
              MB
            </span>
            <div className="min-w-0">
              <div className="text-sm font-semibold truncate">Marco Bellini</div>
              <div className="text-xs text-muted-foreground truncate">marco@baristas.app</div>
            </div>
          </div>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onSelect={() => setProfileOpen(true)}
            className="rounded-xl gap-2.5 py-2"
          >
            <User className="h-4 w-4" /> Edit profile
          </DropdownMenuItem>
          <DropdownMenuItem className="rounded-xl gap-2.5 py-2">
            <Settings className="h-4 w-4" /> Account settings
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            className="rounded-xl gap-2.5 py-2 text-destructive focus:text-destructive"
            onClick={() => toast("Signed out", { description: "See you at the bar." })}
          >
            <LogOut className="h-4 w-4" /> Sign out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <Dialog open={profileOpen} onOpenChange={setProfileOpen}>
        <DialogContent className="sm:max-w-md rounded-3xl border-0 p-0 overflow-hidden">
          <div className="gradient-mesh p-6">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="h-16 w-16 rounded-full gradient-ink text-cream flex items-center justify-center text-xl font-display ring-4 ring-white">
                  MB
                </div>
                <label className="absolute -bottom-1 -right-1 h-7 w-7 rounded-full bg-sage text-white flex items-center justify-center cursor-pointer hover:scale-110 transition shadow-md">
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={() => toast.success("Photo updated")}
                  />
                  <Sparkles className="h-3.5 w-3.5" />
                </label>
              </div>
              <div>
                <DialogTitle className="font-display text-2xl leading-none">
                  Marco Bellini
                </DialogTitle>
                <DialogDescription className="text-xs mt-1.5">
                  Head barista · Cairo Zamalek
                </DialogDescription>
              </div>
            </div>
          </div>
          <div className="p-6 space-y-3">
            <div className="space-y-1.5">
              <Label className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
                Display name
              </Label>
              <Input defaultValue="Marco Bellini" className="rounded-xl h-11" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
                Email
              </Label>
              <Input defaultValue="marco@baristas.app" className="rounded-xl h-11" />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <PremiumButton variant="outline" onClick={() => setProfileOpen(false)}>
                Cancel
              </PremiumButton>
              <PremiumButton
                onClick={() => {
                  setProfileOpen(false);
                  toast.success("Profile saved");
                }}
                icon={<CheckCircle2 />}
              >
                Save changes
              </PremiumButton>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

/* ─────────────── Topbar ─────────────── */

export function Topbar({
  onStartShift,
  shiftActive,
}: {
  onStartShift: () => void;
  shiftActive: boolean;
}) {
  const [shiftOpen, setShiftOpen] = React.useState(false);

  return (
    <header className="h-16 border-b border-border glass sticky top-0 z-30 flex items-center px-4 md:px-6 gap-3">
      <div className="hidden md:flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
        <span>Roastery</span>
        <span className="text-muted-foreground/40">/</span>
        <span className="text-ink">Bar 01 · Cairo Zamalek</span>
        <ShiftStatusChip active={shiftActive} />
      </div>

      <div className="relative ml-auto w-72 max-w-full">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input
          className="w-full h-10 pl-10 pr-3 rounded-full border border-border bg-background/60 text-sm placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-ring/50 focus:border-transparent transition"
          placeholder="Search orders, guests, items…"
        />
      </div>

      <PremiumButton
        onClick={() => setShiftOpen(true)}
        icon={<Flame />}
        className="hidden sm:inline-flex"
      >
        {shiftActive ? "Manage shift" : "Start shift"}
      </PremiumButton>

      <div className="hidden lg:block">
        <ExportMenu />
      </div>

      <CustomerAppButton />

      <Notifications />
      <ProfileMenu />

      <ShiftModal open={shiftOpen} onOpenChange={setShiftOpen} onStart={onStartShift} />
    </header>
  );
}
