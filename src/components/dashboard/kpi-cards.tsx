import {
  Users,
  Calendar,
  Star,
  MapPin,
  CreditCard,
  Phone,
  MessageCircle,
  Mail,
  Megaphone,
  Monitor,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const kpis = [
  {
    title: "Total Users",
    value: "12,458",
    trend: "↑ 12.8% vs last month",
    trendUp: true,
    icon: Users,
    iconBg: "bg-blue-100 text-blue-600",
  },
  {
    title: "Total Bookings",
    value: "3,842",
    trend: "↑ 8.2% vs last month",
    trendUp: true,
    icon: Calendar,
    iconBg: "bg-violet-100 text-violet-600",
  },
  {
    title: "Avg. Rating",
    value: "4.8",
    trend: "↑ 0.3 vs last month",
    trendUp: true,
    icon: Star,
    iconBg: "bg-amber-100 text-amber-600",
  },
  {
    title: "Active Listings",
    value: "1,204",
    trend: "↑ 4.1% vs last month",
    trendUp: true,
    icon: MapPin,
    iconBg: "bg-emerald-100 text-emerald-600",
  },
  {
    title: "Revenue (AED)",
    value: "2.4M",
    trend: "↑ 15.6% vs last month",
    trendUp: true,
    icon: CreditCard,
    iconBg: "bg-cyan-100 text-cyan-600",
  },
  {
    title: "Phone Leads",
    value: "892",
    trend: "↓ 2.1% vs last month",
    trendUp: false,
    icon: Phone,
    iconBg: "bg-rose-100 text-rose-600",
  },
  {
    title: "WhatsApp",
    value: "2,156",
    trend: "↑ 9.4% vs last month",
    trendUp: true,
    icon: MessageCircle,
    iconBg: "bg-green-100 text-green-600",
  },
  {
    title: "Email Inquiries",
    value: "634",
    trend: "↑ 3.0% vs last month",
    trendUp: true,
    icon: Mail,
    iconBg: "bg-indigo-100 text-indigo-600",
  },
  {
    title: "Campaigns",
    value: "18",
    trend: "↑ 2 new",
    trendUp: true,
    icon: Megaphone,
    iconBg: "bg-orange-100 text-orange-600",
  },
  {
    title: "Site Sessions",
    value: "48.2K",
    trend: "↑ 11.2% vs last month",
    trendUp: true,
    icon: Monitor,
    iconBg: "bg-slate-200 text-slate-700",
  },
];

export function KpiCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5 2xl:grid-cols-5">
      {kpis.map((k) => {
        const Icon = k.icon;
        return (
          <Card key={k.title} className="overflow-hidden">
            <CardContent className={cn("p-4")}>
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-500">{k.title}</p>
                  <p className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
                    {k.value}
                  </p>
                  <p
                    className={cn(
                      "mt-1 text-xs font-medium",
                      k.trendUp ? "text-emerald-600" : "text-rose-600"
                    )}
                  >
                    {k.trend}
                  </p>
                </div>
                <div
                  className={cn(
                    "flex h-11 w-11 shrink-0 items-center justify-center rounded-full",
                    k.iconBg
                  )}
                >
                  <Icon className="h-5 w-5" />
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
