import {
  UserPlus,
  CalendarCheck,
  Star,
  Settings,
  Shield,
} from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const activities = [
  {
    icon: UserPlus,
    color: "bg-blue-100 text-blue-600",
    activity: "New user registered",
    detail: "sara.k@email.com",
    date: "May 10, 2026",
    by: "System",
  },
  {
    icon: CalendarCheck,
    color: "bg-violet-100 text-violet-600",
    activity: "Booking confirmed",
    detail: "Listing: Desert Safari Premium",
    date: "May 10, 2026",
    by: "User",
  },
  {
    icon: Star,
    color: "bg-amber-100 text-amber-600",
    activity: "New review submitted",
    detail: "4 stars — Yacht charter",
    date: "May 9, 2026",
    by: "User",
  },
  {
    icon: Settings,
    color: "bg-slate-200 text-slate-700",
    activity: "Settings updated",
    detail: "Payment gateway keys rotated",
    date: "May 9, 2026",
    by: "Admin",
  },
  {
    icon: Shield,
    color: "bg-emerald-100 text-emerald-600",
    activity: "Provider verified",
    detail: "Luxury Rides LLC",
    date: "May 8, 2026",
    by: "Admin",
  },
];

export function RecentActivities() {
  return (
    <Card className="flex flex-col">
      <CardHeader className="flex-row items-center justify-between border-0 pb-0">
        <CardTitle>Recent Activities</CardTitle>
        <Link
          href="/admin/dashboard"
          className="text-xs font-semibold text-[#0052FF] hover:underline"
        >
          View All
        </Link>
      </CardHeader>
      <CardContent className="flex-1 overflow-x-auto pt-2">
        <table className="w-full min-w-[320px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <th className="pb-2 pr-2">Activity</th>
              <th className="pb-2 pr-2">Details</th>
              <th className="pb-2 pr-2">Date</th>
              <th className="pb-2">By</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {activities.map((row) => {
              const Icon = row.icon;
              return (
                <tr key={row.activity + row.date} className="text-slate-700">
                  <td className="py-3 pr-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${row.color}`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="font-medium text-slate-900">{row.activity}</span>
                    </div>
                  </td>
                  <td className="max-w-[140px] truncate py-3 pr-2 text-xs text-slate-600">
                    {row.detail}
                  </td>
                  <td className="whitespace-nowrap py-3 pr-2 text-xs text-slate-500">
                    {row.date}
                  </td>
                  <td className="py-3">
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700">
                      {row.by}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </CardContent>
    </Card>
  );
}
