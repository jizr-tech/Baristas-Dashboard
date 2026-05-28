import {
  LayoutDashboard,
  Coffee,
  ShoppingBag,
  Users,
  Boxes,
  BarChart3,
  Settings,
  Star,
  Wrench,
} from "lucide-react";
import logo from "@/assets/baristas-logo.png";
import { cn } from "@/lib/utils";

export type SectionKey =
  | "overview"
  | "orders"
  | "menu"
  | "inventory"
  | "staff"
  | "customers"
  | "equipment"
  | "reports"
  | "settings";

const items: {
  key: SectionKey;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { key: "overview", label: "Overview", icon: LayoutDashboard },
  { key: "orders", label: "Live Orders", icon: ShoppingBag },
  { key: "menu", label: "Menu & Drinks", icon: Coffee },
  { key: "inventory", label: "Inventory", icon: Boxes },
  { key: "staff", label: "Baristas", icon: Users },
  { key: "customers", label: "Customers", icon: Star },
  { key: "equipment", label: "Equipment", icon: Wrench },
  { key: "reports", label: "Reports", icon: BarChart3 },
  { key: "settings", label: "Settings", icon: Settings },
];

export function SidebarNav({
  active,
  onChange,
}: {
  active: SectionKey;
  onChange: (k: SectionKey) => void;
}) {
  return (
    <aside className="hidden lg:flex w-64 shrink-0 flex-col bg-sidebar text-sidebar-foreground border-r border-sidebar-border grain">
      <div className="px-6 py-6 border-b border-sidebar-border flex items-center gap-3">
        <div className="h-10 w-10 rounded-sm bg-cream flex items-center justify-center p-1">
          <img src={logo} alt="Baristas" className="h-full w-full object-contain" />
        </div>
        <div>
          <div className="font-display text-xl leading-none tracking-tight">Baristas</div>
          <div className="text-[10px] uppercase tracking-[0.2em] text-warm-400 mt-1.5">
            Admin · Roastery
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {items.map((it) => {
          const Icon = it.icon;
          const isActive = active === it.key;
          return (
            <button
              key={it.key}
              onClick={() => onChange(it.key)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-sm text-sm transition-colors",
                isActive
                  ? "bg-sidebar-accent text-sidebar-foreground border-l-2 border-brand"
                  : "text-warm-300 hover:text-cream hover:bg-sidebar-accent/60 border-l-2 border-transparent",
              )}
            >
              <Icon className="h-4 w-4" />
              <span>{it.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="m-3 p-4 rounded-sm bg-sidebar-accent/70 border border-sidebar-border">
        <div className="text-[10px] uppercase tracking-[0.18em] text-warm-400">Today's Roast</div>
        <div className="font-display text-lg mt-1">Ethiopia Yirgacheffe</div>
        <div className="text-xs text-warm-300 mt-1">Floral · Citrus · Honey</div>
        <div className="mt-3 h-1 rounded-full bg-warm-800 overflow-hidden">
          <div className="h-full bg-brand" style={{ width: "62%" }} />
        </div>
        <div className="flex justify-between text-[10px] text-warm-400 mt-1.5">
          <span>62% stock</span>
          <span>3.2kg left</span>
        </div>
      </div>
    </aside>
  );
}
