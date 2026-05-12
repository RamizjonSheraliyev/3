import { Mountain, Building2, Waves, Camera, Utensils } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const categories = [
  { name: "Adventure", bookings: 842, icon: Mountain, bg: "bg-orange-100 text-orange-600" },
  { name: "City Tours", bookings: 1204, icon: Building2, bg: "bg-blue-100 text-blue-600" },
  { name: "Water Sports", bookings: 556, icon: Waves, bg: "bg-cyan-100 text-cyan-600" },
  { name: "Photo & Video", bookings: 312, icon: Camera, bg: "bg-pink-100 text-pink-600" },
  { name: "Food Experiences", bookings: 428, icon: Utensils, bg: "bg-amber-100 text-amber-700" },
];

export function TopCategories() {
  return (
    <Card className="h-full">
      <CardHeader className="border-0 pb-0">
        <CardTitle>Top Categories</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 pt-2">
        {categories.map((c) => {
          const Icon = c.icon;
          return (
            <div
              key={c.name}
              className="flex items-center justify-between gap-3 rounded-lg border border-slate-100 px-3 py-2.5"
            >
              <span className="flex items-center gap-3">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ${c.bg}`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <span className="font-medium text-slate-900">{c.name}</span>
              </span>
              <span className="text-sm font-semibold text-slate-600">
                {c.bookings.toLocaleString()}
              </span>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
