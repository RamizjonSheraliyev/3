import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const destinations = [
  { name: "Dubai", bookings: 1240, swatch: "from-amber-400 to-orange-500" },
  { name: "Abu Dhabi", bookings: 682, swatch: "from-sky-400 to-blue-600" },
  { name: "Sharjah", bookings: 314, swatch: "from-emerald-400 to-teal-600" },
  { name: "Ras Al Khaimah", bookings: 198, swatch: "from-violet-400 to-purple-600" },
];

export function TopDestinations() {
  return (
    <Card className="h-full">
      <CardHeader className="border-0 pb-0">
        <CardTitle>Top Destinations</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 pt-2">
        {destinations.map((d) => (
          <div
            key={d.name}
            className="flex items-center gap-3 rounded-lg border border-slate-100 bg-slate-50/50 p-2"
          >
            <div
              className={`h-12 w-12 shrink-0 rounded-lg bg-gradient-to-br ${d.swatch} shadow-inner`}
            />
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-slate-900">{d.name}</p>
              <p className="text-xs text-slate-500">{d.bookings.toLocaleString()} bookings</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
