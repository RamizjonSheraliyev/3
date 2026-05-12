import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function MiniDonut({
  label,
  value,
  sub,
  trend,
  colors,
}: {
  label: string;
  value: string;
  sub: string;
  trend: string;
  colors: string;
}) {
  return (
    <Card className="flex-1">
      <CardHeader className="border-0 pb-0">
        <CardTitle className="text-sm">{label}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center pt-2">
        <div
          className="relative h-28 w-28 rounded-full p-1"
          style={{ background: colors }}
        >
          <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-white text-center">
            <p className="text-lg font-bold text-slate-900">{value}</p>
            <p className="px-2 text-[10px] text-slate-500">{sub}</p>
          </div>
        </div>
        <p className="mt-2 text-xs font-semibold text-emerald-600">{trend}</p>
      </CardContent>
    </Card>
  );
}

export function RevenueBookingsOverview() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <MiniDonut
        label="Revenue Overview"
        value="AED 2.4M"
        sub="This month"
        trend="↑ 15.6% vs last month"
        colors="conic-gradient(#0052FF 0% 72%, #e2e8f0 72% 100%)"
      />
      <MiniDonut
        label="Bookings Overview"
        value="3,842"
        sub="Confirmed"
        trend="↑ 8.2% vs last month"
        colors="conic-gradient(#10b981 0% 65%, #e2e8f0 65% 100%)"
      />
    </div>
  );
}
