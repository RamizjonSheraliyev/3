import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

const accents = {
  blue: {
    value: "text-blue-600",
    iconWrap: "bg-blue-100 text-blue-600",
    trendUp: "text-emerald-600",
    trendDown: "text-rose-600",
  },
  green: {
    value: "text-emerald-600",
    iconWrap: "bg-emerald-100 text-emerald-600",
    trendUp: "text-emerald-600",
    trendDown: "text-rose-600",
  },
  orange: {
    value: "text-amber-700",
    iconWrap: "bg-amber-100 text-amber-700",
    trendUp: "text-emerald-600",
    trendDown: "text-rose-600",
  },
  red: {
    value: "text-rose-600",
    iconWrap: "bg-rose-100 text-rose-600",
    trendUp: "text-emerald-600",
    trendDown: "text-rose-600",
  },
  sky: {
    value: "text-sky-700",
    iconWrap: "bg-sky-100 text-sky-700",
    trendUp: "text-emerald-600",
    trendDown: "text-rose-600",
  },
  violet: {
    value: "text-violet-700",
    iconWrap: "bg-violet-100 text-violet-700",
    trendUp: "text-emerald-600",
    trendDown: "text-rose-600",
  },
} as const;

export type ManageMetricAccent = keyof typeof accents;

export function ManageMetricCard({
  label,
  value,
  trend,
  trendUp,
  icon: Icon,
  accent,
}: {
  label: string;
  value: string;
  trend: string;
  trendUp: boolean;
  icon: LucideIcon;
  accent: ManageMetricAccent;
}) {
  const a = accents[accent];
  return (
    <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium text-slate-500">{label}</p>
          <p className={cn("mt-1 text-2xl font-bold tracking-tight", a.value)}>{value}</p>
          <p className={cn("mt-1 text-xs font-semibold", trendUp ? a.trendUp : a.trendDown)}>
            {trend}
          </p>
        </div>
        <div
          className={cn(
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-full",
            a.iconWrap
          )}
        >
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}
