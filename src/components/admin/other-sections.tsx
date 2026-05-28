import {
  Coffee,
  Plus,
  Search,
  AlertTriangle,
  Star,
  Pencil,
  Trash2,
  Tag,
  Percent,
  Calendar,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

/* ============= ORDERS ============= */
const orderRows = [
  {
    id: "#A-238",
    time: "09:14",
    items: "Flat White ×2",
    total: "170 EGP",
    status: "Pulling",
    channel: "Counter",
  },
  {
    id: "#A-237",
    time: "09:13",
    items: "Iced Latte",
    total: "110 EGP",
    status: "Queued",
    channel: "App",
  },
  {
    id: "#A-236",
    time: "09:12",
    items: "Cappuccino, Croissant",
    total: "150 EGP",
    status: "Queued",
    channel: "Counter",
  },
  {
    id: "#A-235",
    time: "09:10",
    items: "Macchiato",
    total: "70 EGP",
    status: "Ready",
    channel: "App",
  },
  {
    id: "#A-234",
    time: "09:08",
    items: "Spanish Latte",
    total: "115 EGP",
    status: "Picked up",
    channel: "Counter",
  },
  {
    id: "#A-233",
    time: "09:05",
    items: "Latte, Cheese Sandwich",
    total: "180 EGP",
    status: "Picked up",
    channel: "App",
  },
  {
    id: "#A-232",
    time: "09:02",
    items: "Espresso ×3",
    total: "195 EGP",
    status: "Picked up",
    channel: "Counter",
  },
];

export function Orders() {
  return (
    <SectionShell
      eyebrow="Service · Live"
      title="Orders flowing through the bar"
      desc="Track every cup from the moment it hits the queue until it leaves the counter."
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            className="w-full h-10 pl-9 pr-3 rounded-sm border border-border bg-card text-sm"
            placeholder="Search order or guest…"
          />
        </div>
        <div className="flex gap-1 text-xs">
          {["All", "Pulling", "Queued", "Ready", "Picked up"].map((t, i) => (
            <button
              key={t}
              className={cn(
                "px-3 h-10 rounded-sm border",
                i === 0
                  ? "bg-ink text-cream border-ink"
                  : "border-border text-muted-foreground hover:text-ink",
              )}
            >
              {t}
            </button>
          ))}
        </div>
        <button className="h-10 px-4 rounded-sm bg-brand text-ink text-sm font-medium flex items-center gap-2 ml-auto">
          <Plus className="h-4 w-4" /> New order
        </button>
      </div>

      <div className="rounded-sm border border-border bg-card overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground border-b border-border">
              <th className="text-left font-medium px-5 py-3">Order</th>
              <th className="text-left font-medium py-3">Time</th>
              <th className="text-left font-medium py-3">Items</th>
              <th className="text-left font-medium py-3">Channel</th>
              <th className="text-left font-medium py-3">Status</th>
              <th className="text-right font-medium px-5 py-3">Total</th>
            </tr>
          </thead>
          <tbody>
            {orderRows.map((r) => (
              <tr key={r.id} className="border-b border-border last:border-0 hover:bg-warm-50">
                <td className="px-5 py-3.5 font-medium">{r.id}</td>
                <td className="py-3.5 text-muted-foreground">{r.time}</td>
                <td className="py-3.5">{r.items}</td>
                <td className="py-3.5 text-muted-foreground">{r.channel}</td>
                <td className="py-3.5">
                  <span
                    className={cn(
                      "text-[10px] uppercase tracking-[0.14em] px-2 py-1 rounded-sm",
                      r.status === "Pulling" && "bg-brand text-ink",
                      r.status === "Queued" && "bg-warm-100 text-warm-600",
                      r.status === "Ready" && "bg-ink text-cream",
                      r.status === "Picked up" && "bg-brand-soft text-ink",
                    )}
                  >
                    {r.status}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-right font-medium">{r.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SectionShell>
  );
}

/* ============= MENU ============= */
type MenuItem = { id: string; name: string; price: number; cat: string; note: string };
type Offer = {
  id: string;
  title: string;
  code: string;
  discount: number;
  scope: string;
  expires: string;
  active: boolean;
};

const CATEGORIES = ["Coffee", "Iced Coffee", "Frappe", "Sandwich", "Pastry"];

const initialMenu: MenuItem[] = [
  { id: "m1", name: "Espresso", price: 65, cat: "Coffee", note: "Single 18g, 30s" },
  { id: "m2", name: "Latte", price: 95, cat: "Coffee", note: "Double + steamed milk" },
  { id: "m3", name: "Flat White", price: 85, cat: "Coffee", note: "Velvet microfoam" },
  { id: "m4", name: "Cappuccino", price: 95, cat: "Coffee", note: "Classic, dry foam" },
  { id: "m5", name: "Macchiato", price: 70, cat: "Coffee", note: "Espresso · milk dot" },
  { id: "m6", name: "Iced Latte", price: 110, cat: "Iced Coffee", note: "Cold milk, slow pour" },
  { id: "m7", name: "Mocha Frappe", price: 130, cat: "Frappe", note: "Blended, dark chocolate" },
  { id: "m8", name: "Cheese Sandwich", price: 120, cat: "Sandwich", note: "Sourdough, gruyère" },
];

const initialOffers: Offer[] = [
  {
    id: "o1",
    title: "Morning Brew",
    code: "MORNING20",
    discount: 20,
    scope: "Coffee",
    expires: "2026-06-30",
    active: true,
  },
  {
    id: "o2",
    title: "Frappe Friday",
    code: "FRAPFRI",
    discount: 15,
    scope: "Frappe",
    expires: "2026-07-15",
    active: true,
  },
  {
    id: "o3",
    title: "Student Combo",
    code: "STUDENT10",
    discount: 10,
    scope: "All",
    expires: "2026-09-01",
    active: false,
  },
];

export function Menu() {
  const [items, setItems] = useState<MenuItem[]>(initialMenu);
  const [offers, setOffers] = useState<Offer[]>(initialOffers);
  const [filter, setFilter] = useState<string>("All");
  const [editing, setEditing] = useState<MenuItem | null>(null);
  const [addOpen, setAddOpen] = useState(false);
  const [offerOpen, setOfferOpen] = useState(false);

  const filtered = items.filter((i) => filter === "All" || i.cat === filter);

  return (
    <SectionShell
      eyebrow="Menu · Drinks & bakery"
      title="Today's menu, dialed in"
      desc="Add items, retune prices, and launch limited-time offers. Changes go live to the counter app instantly."
    >
      {/* Filters & actions */}
      <div className="flex flex-wrap gap-2 mb-4">
        {["All", ...CATEGORIES].map((t) => (
          <button
            key={t}
            onClick={() => setFilter(t)}
            className={cn(
              "px-4 h-9 rounded-sm text-xs uppercase tracking-[0.14em] border transition-colors",
              filter === t
                ? "bg-ink text-cream border-ink"
                : "border-border text-muted-foreground hover:text-ink",
            )}
          >
            {t}
          </button>
        ))}
        <button
          onClick={() => setAddOpen(true)}
          className="ml-auto h-9 px-4 rounded-sm bg-brand text-ink text-sm font-medium flex items-center gap-2 hover:opacity-90 transition"
        >
          <Plus className="h-4 w-4" /> Add item
        </button>
      </div>

      {/* Menu grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {filtered.map((m) => (
          <div
            key={m.id}
            className="group rounded-sm border border-border bg-card p-5 hover:shadow-md transition relative"
          >
            <div className="flex items-start justify-between">
              <Coffee className="h-5 w-5 text-brand" />
              <span className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                {m.cat}
              </span>
            </div>
            <div className="font-display text-xl mt-6">{m.name}</div>
            <div className="text-xs text-muted-foreground mt-1 line-clamp-2">{m.note}</div>
            <div className="flex items-center justify-between mt-5 pt-4 border-t border-border">
              <span className="font-display text-lg text-ink">{m.price} EGP</span>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition">
                <button
                  onClick={() => setEditing(m)}
                  className="h-8 w-8 inline-flex items-center justify-center rounded-sm hover:bg-warm-100 text-ink"
                  aria-label="Edit item"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => {
                    setItems((prev) => prev.filter((x) => x.id !== m.id));
                    toast.success(`${m.name} removed`);
                  }}
                  className="h-8 w-8 inline-flex items-center justify-center rounded-sm hover:bg-destructive/10 text-destructive"
                  aria-label="Delete item"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full text-center py-16 text-sm text-muted-foreground border border-dashed border-border rounded-sm">
            No items in this category yet.
          </div>
        )}
      </div>

      {/* Offers */}
      <div className="mt-12">
        <div className="flex items-end justify-between mb-4">
          <div>
            <div className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
              Promotions
            </div>
            <h2 className="font-display text-3xl mt-1">Offers & loyalty</h2>
          </div>
          <button
            onClick={() => setOfferOpen(true)}
            className="h-9 px-4 rounded-sm bg-ink text-cream text-sm font-medium flex items-center gap-2 hover:opacity-90 transition"
          >
            <Plus className="h-4 w-4" /> New offer
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {offers.map((o) => (
            <div
              key={o.id}
              className={cn(
                "rounded-sm border p-5 transition relative overflow-hidden",
                o.active ? "border-brand bg-brand-soft/40" : "border-border bg-card",
              )}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <Tag
                    className={cn("h-4 w-4", o.active ? "text-brand" : "text-muted-foreground")}
                  />
                  <span className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                    {o.scope}
                  </span>
                </div>
                <Switch
                  checked={o.active}
                  onCheckedChange={(v) => {
                    setOffers((prev) => prev.map((x) => (x.id === o.id ? { ...x, active: v } : x)));
                    toast.success(`${o.title} ${v ? "activated" : "paused"}`);
                  }}
                />
              </div>
              <div className="font-display text-2xl mt-4">{o.title}</div>
              <div className="flex items-baseline gap-2 mt-2">
                <Percent className="h-4 w-4 text-brand" />
                <span className="font-display text-3xl text-ink">{o.discount}</span>
                <span className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
                  off
                </span>
              </div>
              <div className="mt-4 pt-4 border-t border-border/70 flex items-center justify-between text-xs">
                <code className="px-2 py-1 rounded-sm bg-ink text-cream font-mono tracking-wider">
                  {o.code}
                </code>
                <span className="text-muted-foreground flex items-center gap-1">
                  <Calendar className="h-3 w-3" /> {o.expires}
                </span>
              </div>
              <button
                onClick={() => {
                  setOffers((prev) => prev.filter((x) => x.id !== o.id));
                  toast.success(`${o.title} deleted`);
                }}
                className="absolute top-2 right-12 h-7 w-7 inline-flex items-center justify-center rounded-sm text-destructive opacity-0 hover:opacity-100 focus:opacity-100 transition"
                aria-label="Delete offer"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Add item dialog */}
      <ItemDialog
        open={addOpen}
        onOpenChange={setAddOpen}
        title="Add menu item"
        onSubmit={(data) => {
          const newItem: MenuItem = { id: `m${Date.now()}`, ...data };
          setItems((prev) => [newItem, ...prev]);
          toast.success(`${data.name} added to menu`);
        }}
      />

      {/* Edit dialog */}
      <ItemDialog
        open={!!editing}
        onOpenChange={(o) => !o && setEditing(null)}
        title="Edit menu item"
        initial={editing ?? undefined}
        onSubmit={(data) => {
          if (!editing) return;
          setItems((prev) => prev.map((x) => (x.id === editing.id ? { ...editing, ...data } : x)));
          toast.success(`${data.name} updated`);
        }}
      />

      {/* Offer dialog */}
      <OfferDialog
        open={offerOpen}
        onOpenChange={setOfferOpen}
        onSubmit={(data) => {
          const newOffer: Offer = { id: `o${Date.now()}`, active: true, ...data };
          setOffers((prev) => [newOffer, ...prev]);
          toast.success(`Offer "${data.title}" launched`);
        }}
      />
    </SectionShell>
  );
}

/* ============= MENU ITEM DIALOG ============= */
function ItemDialog({
  open,
  onOpenChange,
  title,
  initial,
  onSubmit,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  title: string;
  initial?: { name: string; price: number; cat: string; note: string };
  onSubmit: (data: { name: string; price: number; cat: string; note: string }) => void;
}) {
  const [name, setName] = useState(initial?.name ?? "");
  const [price, setPrice] = useState<string>(initial?.price?.toString() ?? "");
  const [cat, setCat] = useState(initial?.cat ?? CATEGORIES[0]);
  const [note, setNote] = useState(initial?.note ?? "");

  // sync when initial changes
  useStateSync(open, () => {
    setName(initial?.name ?? "");
    setPrice(initial?.price?.toString() ?? "");
    setCat(initial?.cat ?? CATEGORIES[0]);
    setNote(initial?.note ?? "");
  });

  const submit = () => {
    const p = parseFloat(price);
    if (!name.trim() || isNaN(p) || p <= 0) {
      toast.error("Add a name and a valid price");
      return;
    }
    onSubmit({ name: name.trim(), price: Math.round(p), cat, note: note.trim() });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">{title}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Spanish Latte"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="price">Price (EGP)</Label>
              <Input
                id="price"
                type="number"
                min="0"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="95"
              />
            </div>
            <div className="space-y-2">
              <Label>Category</Label>
              <Select value={cat} onValueChange={setCat}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="note">Tasting note</Label>
            <Input
              id="note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Velvet microfoam"
            />
          </div>
        </div>
        <DialogFooter>
          <button
            onClick={() => onOpenChange(false)}
            className="h-9 px-4 rounded-sm border border-border text-sm text-muted-foreground hover:text-ink"
          >
            Cancel
          </button>
          <button
            onClick={submit}
            className="h-9 px-4 rounded-sm bg-brand text-ink text-sm font-medium"
          >
            Save
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/* ============= OFFER DIALOG ============= */
function OfferDialog({
  open,
  onOpenChange,
  onSubmit,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  onSubmit: (data: {
    title: string;
    code: string;
    discount: number;
    scope: string;
    expires: string;
  }) => void;
}) {
  const [title, setTitle] = useState("");
  const [code, setCode] = useState("");
  const [discount, setDiscount] = useState("10");
  const [scope, setScope] = useState("All");
  const [expires, setExpires] = useState("");

  useStateSync(open, () => {
    setTitle("");
    setCode("");
    setDiscount("10");
    setScope("All");
    setExpires("");
  });

  const submit = () => {
    const d = parseFloat(discount);
    if (!title.trim() || !code.trim() || isNaN(d) || d <= 0 || d > 100 || !expires) {
      toast.error("Fill in all fields with a valid discount (1–100)");
      return;
    }
    onSubmit({
      title: title.trim(),
      code: code.trim().toUpperCase(),
      discount: Math.round(d),
      scope,
      expires,
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">Launch a new offer</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div className="space-y-2">
            <Label htmlFor="otitle">Title</Label>
            <Input
              id="otitle"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Happy Hour"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="ocode">Promo code</Label>
              <Input
                id="ocode"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="HAPPY15"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="odisc">Discount %</Label>
              <Input
                id="odisc"
                type="number"
                min="1"
                max="100"
                value={discount}
                onChange={(e) => setDiscount(e.target.value)}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label>Applies to</Label>
              <Select value={scope} onValueChange={setScope}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All items</SelectItem>
                  {CATEGORIES.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="oexp">Expires</Label>
              <Input
                id="oexp"
                type="date"
                value={expires}
                onChange={(e) => setExpires(e.target.value)}
              />
            </div>
          </div>
        </div>
        <DialogFooter>
          <button
            onClick={() => onOpenChange(false)}
            className="h-9 px-4 rounded-sm border border-border text-sm text-muted-foreground hover:text-ink"
          >
            Cancel
          </button>
          <button
            onClick={submit}
            className="h-9 px-4 rounded-sm bg-ink text-cream text-sm font-medium"
          >
            Launch offer
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/* Re-init form state when dialog opens */
function useStateSync(open: boolean, fn: () => void) {
  const [last, setLast] = useState(false);
  if (open !== last) {
    setLast(open);
    if (open) fn();
  }
}

/* ============= INVENTORY ============= */
type InvItem = { id: string; item: string; stock: number; unit: string };

const initialInv: InvItem[] = [
  { id: "i1", item: "Ethiopia Yirgacheffe", stock: 62, unit: "3.2 kg" },
  { id: "i2", item: "Colombia Huila", stock: 38, unit: "1.9 kg" },
  { id: "i3", item: "Whole milk", stock: 18, unit: "9 L" },
  { id: "i4", item: "Oat milk (Barista)", stock: 74, unit: "22 L" },
  { id: "i5", item: "Almond milk", stock: 12, unit: "3 L" },
  { id: "i6", item: "Espresso cups", stock: 88, unit: "120 pcs" },
  { id: "i7", item: "Takeaway lids 12oz", stock: 24, unit: "180 pcs" },
  { id: "i8", item: "Brown sugar", stock: 56, unit: "2.4 kg" },
];

export function Inventory() {
  const [inv, setInv] = useState<InvItem[]>(initialInv);
  const [addOpen, setAddOpen] = useState(false);
  const [editing, setEditing] = useState<InvItem | null>(null);

  return (
    <SectionShell
      eyebrow="Stock · Pantry"
      title="Inventory at a glance"
      desc="Beans, milks, paper goods. We flag anything dipping under 25% so you can reorder before the morning rush."
    >
      <div className="flex justify-end mb-4">
        <button
          onClick={() => setAddOpen(true)}
          className="h-9 px-4 rounded-sm bg-brand text-ink text-sm font-medium flex items-center gap-2 hover:opacity-90 transition"
        >
          <Plus className="h-4 w-4" /> Add stock item
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {inv.map((i) => {
          const low = i.stock < 25;
          return (
            <div key={i.id} className="group rounded-sm border border-border bg-card p-5">
              <div className="flex items-start justify-between">
                <div>
                  <div className="font-medium">{i.item}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{i.unit} on hand</div>
                </div>
                <div className="flex items-center gap-2">
                  {low && (
                    <span className="flex items-center gap-1 text-[10px] uppercase tracking-[0.14em] text-destructive bg-destructive/10 px-2 py-1 rounded-sm">
                      <AlertTriangle className="h-3 w-3" /> Low
                    </span>
                  )}
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition">
                    <button
                      onClick={() => setEditing(i)}
                      className="h-7 w-7 inline-flex items-center justify-center rounded-sm hover:bg-warm-100 text-ink"
                      aria-label="Edit"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() => {
                        setInv((prev) => prev.filter((x) => x.id !== i.id));
                        toast.success(`${i.item} removed`);
                      }}
                      className="h-7 w-7 inline-flex items-center justify-center rounded-sm hover:bg-destructive/10 text-destructive"
                      aria-label="Delete"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
              <div className="mt-4 h-2 bg-warm-100 rounded-sm overflow-hidden">
                <div
                  className={cn(
                    "h-full rounded-sm transition-all",
                    low ? "bg-destructive" : "bg-brand",
                  )}
                  style={{ width: `${i.stock}%` }}
                />
              </div>
              <div className="flex justify-between text-[11px] text-muted-foreground mt-1.5">
                <span>{i.stock}%</span>
                <button
                  onClick={() => {
                    setInv((prev) => prev.map((x) => (x.id === i.id ? { ...x, stock: 100 } : x)));
                    toast.success(`${i.item} restocked`);
                  }}
                  className="text-ink hover:text-brand"
                >
                  Reorder
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <InvDialog
        open={addOpen}
        onOpenChange={setAddOpen}
        title="Add stock item"
        onSubmit={(data) => {
          setInv((prev) => [{ id: `i${Date.now()}`, ...data }, ...prev]);
          toast.success(`${data.item} added to inventory`);
        }}
      />
      <InvDialog
        open={!!editing}
        onOpenChange={(o) => !o && setEditing(null)}
        title="Edit stock item"
        initial={editing ?? undefined}
        onSubmit={(data) => {
          if (!editing) return;
          setInv((prev) => prev.map((x) => (x.id === editing.id ? { ...editing, ...data } : x)));
          toast.success(`${data.item} updated`);
        }}
      />
    </SectionShell>
  );
}

function InvDialog({
  open,
  onOpenChange,
  title,
  initial,
  onSubmit,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  title: string;
  initial?: { item: string; stock: number; unit: string };
  onSubmit: (data: { item: string; stock: number; unit: string }) => void;
}) {
  const [item, setItem] = useState("");
  const [stock, setStock] = useState("100");
  const [unit, setUnit] = useState("");

  useStateSync(open, () => {
    setItem(initial?.item ?? "");
    setStock(initial?.stock?.toString() ?? "100");
    setUnit(initial?.unit ?? "");
  });

  const submit = () => {
    const s = parseFloat(stock);
    if (!item.trim() || !unit.trim() || isNaN(s) || s < 0 || s > 100) {
      toast.error("Fill in name, unit and stock 0–100");
      return;
    }
    onSubmit({ item: item.trim(), unit: unit.trim(), stock: Math.round(s) });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">{title}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div className="space-y-2">
            <Label htmlFor="invitem">Item</Label>
            <Input
              id="invitem"
              value={item}
              onChange={(e) => setItem(e.target.value)}
              placeholder="Oat milk"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="invunit">Unit on hand</Label>
              <Input
                id="invunit"
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                placeholder="22 L"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="invstock">Stock %</Label>
              <Input
                id="invstock"
                type="number"
                min="0"
                max="100"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
              />
            </div>
          </div>
        </div>
        <DialogFooter>
          <button
            onClick={() => onOpenChange(false)}
            className="h-9 px-4 rounded-sm border border-border text-sm text-muted-foreground hover:text-ink"
          >
            Cancel
          </button>
          <button
            onClick={submit}
            className="h-9 px-4 rounded-sm bg-brand text-ink text-sm font-medium"
          >
            Save
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/* ============= STAFF ============= */
const staff = [
  { name: "Marco Bellini", role: "Head barista", shift: "06:00 – 14:00", cups: 142, rating: 4.9 },
  { name: "Sara Köhler", role: "Barista", shift: "07:00 – 15:00", cups: 118, rating: 4.8 },
  { name: "Tom Brennan", role: "Barista", shift: "10:00 – 18:00", cups: 64, rating: 4.7 },
  { name: "Liu Wen", role: "Trainee", shift: "12:00 – 18:00", cups: 28, rating: 4.5 },
];

export function Staff() {
  return (
    <SectionShell
      eyebrow="Team · On shift"
      title="The crew behind the bar"
      desc="Today's roster, cups pulled, and guest ratings. Click a barista to drill into their session."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {staff.map((s) => (
          <div key={s.name} className="rounded-sm border border-border bg-card p-5 flex gap-4">
            <div className="h-14 w-14 rounded-sm bg-ink text-cream flex items-center justify-center font-display text-2xl">
              {s.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">{s.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {s.role} · {s.shift}
                  </div>
                </div>
                <span className="flex items-center gap-1 text-xs">
                  <Star className="h-3 w-3 fill-brand text-brand" />
                  {s.rating}
                </span>
              </div>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="font-display text-3xl">{s.cups}</span>
                <span className="text-xs text-muted-foreground uppercase tracking-[0.14em]">
                  cups today
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}

/* ============= GENERIC ============= */
export function Placeholder({ title, eyebrow }: { title: string; eyebrow: string }) {
  return (
    <SectionShell
      eyebrow={eyebrow}
      title={title}
      desc="This section is wired into the design system. Drop your data in here to bring it to life."
    >
      <div className="rounded-sm border border-dashed border-border bg-card p-16 text-center">
        <Coffee className="h-10 w-10 text-brand mx-auto" />
        <div className="font-display text-2xl mt-4">Coming soon</div>
        <div className="text-sm text-muted-foreground mt-1">Brewing this view next.</div>
      </div>
    </SectionShell>
  );
}

/* ============= SHELL ============= */
function SectionShell({
  eyebrow,
  title,
  desc,
  children,
}: {
  eyebrow: string;
  title: string;
  desc: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-6">
        <div className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
          {eyebrow}
        </div>
        <h1 className="font-display text-4xl md:text-5xl mt-2 leading-[0.95]">{title}</h1>
        <p className="text-sm text-muted-foreground mt-3 max-w-xl">{desc}</p>
      </div>
      {children}
    </div>
  );
}
