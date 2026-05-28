import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2, ArrowDownRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

/* ====================================================================== */
/* PremiumButton — pill, gradient, hover lift, loading/success/danger     */
/* ====================================================================== */

const buttonVariants = cva(
  "relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium tracking-tight " +
    "transition-all duration-300 ease-out outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background " +
    "disabled:pointer-events-none disabled:opacity-50 active:scale-[0.97] [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "gradient-sage text-white ring-glow hover:shadow-[0_14px_36px_-10px_oklch(0.68_0.17_50/0.6)] hover:-translate-y-0.5",
        ink: "bg-ink text-cream hover:bg-roast hover:-translate-y-0.5 shadow-[0_8px_24px_-12px_oklch(0.18_0.025_45/0.5)]",
        glass:
          "glass text-ink hover:bg-white hover:-translate-y-0.5 shadow-[0_4px_18px_-8px_oklch(0.18_0.025_45/0.18)]",
        outline:
          "border border-border bg-background/60 text-ink hover:border-ink/40 hover:bg-card hover:-translate-y-0.5",
        ghost: "text-muted-foreground hover:text-ink hover:bg-muted/60",
        danger:
          "bg-destructive text-destructive-foreground hover:-translate-y-0.5 shadow-[0_10px_24px_-10px_oklch(0.6_0.2_25/0.5)]",
        success:
          "bg-[oklch(0.68_0.14_150)] text-white hover:-translate-y-0.5 shadow-[0_10px_24px_-10px_oklch(0.68_0.14_150/0.5)]",
        link: "text-sage underline-offset-4 hover:underline rounded-md",
      },
      size: {
        sm: "h-8 px-3 text-xs",
        md: "h-10 px-5",
        lg: "h-12 px-7 text-base",
        icon: "h-10 w-10 p-0",
        "icon-sm": "h-8 w-8 p-0",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export type PremiumButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
    loading?: boolean;
    icon?: React.ReactNode;
  };

export const PremiumButton = React.forwardRef<HTMLButtonElement, PremiumButtonProps>(
  ({ className, variant, size, asChild, loading, icon, children, disabled, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        disabled={disabled || loading}
        {...props}
      >
        {loading ? <Loader2 className="animate-spin" /> : icon}
        {children}
      </Comp>
    );
  },
);
PremiumButton.displayName = "PremiumButton";

/* ====================================================================== */
/* AnimatedCounter — eases a number from 0 to value                       */
/* ====================================================================== */

export function AnimatedCounter({
  value,
  duration = 1100,
  prefix = "",
  suffix = "",
  decimals = 0,
  className,
}: {
  value: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
}) {
  const [n, setN] = React.useState(0);
  React.useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const from = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - p, 3);
      setN(from + (value - from) * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, duration]);
  const formatted = n.toLocaleString(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return (
    <span className={cn("tabular", className)}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

/* ====================================================================== */
/* Sparkline — pure SVG, with optional area fill & glow                   */
/* ====================================================================== */

export function Sparkline({
  data,
  width = 120,
  height = 36,
  stroke = "oklch(0.68 0.17 50)",
  fill = true,
  className,
}: {
  data: number[];
  width?: number;
  height?: number;
  stroke?: string;
  fill?: boolean;
  className?: string;
}) {
  const id = React.useId().replace(/:/g, "");
  if (!data.length) return null;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const stepX = width / (data.length - 1 || 1);
  const pts = data.map((v, i) => {
    const x = i * stepX;
    const y = height - ((v - min) / range) * (height - 4) - 2;
    return [x, y] as const;
  });
  const linePath = pts
    .map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x.toFixed(2)} ${y.toFixed(2)}`)
    .join(" ");
  const areaPath = `${linePath} L ${width} ${height} L 0 ${height} Z`;
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className={className}>
      <defs>
        <linearGradient id={`spark-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={stroke} stopOpacity={0.45} />
          <stop offset="100%" stopColor={stroke} stopOpacity={0} />
        </linearGradient>
      </defs>
      {fill && <path d={areaPath} fill={`url(#spark-${id})`} />}
      <path
        d={linePath}
        fill="none"
        stroke={stroke}
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={pts[pts.length - 1][0]} cy={pts[pts.length - 1][1]} r={2.5} fill={stroke} />
    </svg>
  );
}

/* ====================================================================== */
/* StatCard — premium KPI tile with counter + sparkline + delta badge     */
/* ====================================================================== */

export function StatCard({
  label,
  value,
  prefix,
  suffix,
  decimals,
  delta,
  positive = true,
  spark,
  icon: Icon,
  accent = "oklch(0.68 0.17 50)",
  className,
}: {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  delta: string;
  positive?: boolean;
  spark: number[];
  icon?: React.ComponentType<{ className?: string }>;
  accent?: string;
  className?: string;
}) {
  return (
    <div className={cn("premium-card p-5 anim-fade-up overflow-hidden relative", className)}>
      <div
        aria-hidden
        className="absolute -right-12 -top-12 h-32 w-32 rounded-full opacity-[0.08] blur-2xl"
        style={{ background: accent }}
      />
      <div className="flex items-center justify-between relative">
        <div className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">{label}</div>
        {Icon && (
          <div
            className="h-8 w-8 rounded-xl flex items-center justify-center text-white"
            style={{ background: accent }}
          >
            <Icon className="h-4 w-4" />
          </div>
        )}
      </div>
      <div className="mt-4 flex items-end justify-between gap-3 relative">
        <div className="font-display text-4xl text-ink leading-none">
          <AnimatedCounter value={value} prefix={prefix} suffix={suffix} decimals={decimals} />
        </div>
        <Sparkline data={spark} stroke={accent} width={86} height={34} />
      </div>
      <div
        className={cn(
          "mt-3 inline-flex items-center gap-1 text-[11px] font-medium rounded-full px-2 py-1",
          positive
            ? "bg-[oklch(0.68_0.14_150/0.12)] text-[oklch(0.42_0.12_150)]"
            : "bg-destructive/10 text-destructive",
        )}
      >
        {positive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
        {delta}
      </div>
    </div>
  );
}

/* ====================================================================== */
/* SectionHeader                                                          */
/* ====================================================================== */

export function SectionHeader({
  eyebrow,
  title,
  desc,
  actions,
}: {
  eyebrow: string;
  title: React.ReactNode;
  desc?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6 anim-fade-up">
      <div>
        <div className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
          {eyebrow}
        </div>
        <h1 className="font-display text-4xl md:text-5xl mt-2 leading-none">{title}</h1>
        {desc && <p className="text-sm text-muted-foreground mt-3 max-w-xl">{desc}</p>}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
}

/* ====================================================================== */
/* Pill — small status badge                                              */
/* ====================================================================== */

export function Pill({
  children,
  tone = "default",
  className,
}: {
  children: React.ReactNode;
  tone?: "default" | "sage" | "amber" | "ink" | "danger" | "success" | "violet";
  className?: string;
}) {
  const tones: Record<string, string> = {
    default: "bg-muted text-muted-foreground",
    sage: "bg-[oklch(0.92_0.04_65)] text-[oklch(0.36_0.08_55)]",
    amber: "bg-[oklch(0.95_0.06_75)] text-[oklch(0.45_0.12_70)]",
    ink: "bg-ink text-cream",
    danger: "bg-destructive/10 text-destructive",
    success: "bg-[oklch(0.92_0.08_150)] text-[oklch(0.38_0.12_150)]",
    violet: "bg-[oklch(0.94_0.04_290)] text-[oklch(0.42_0.14_290)]",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.14em] px-2 py-1 rounded-full font-medium",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
