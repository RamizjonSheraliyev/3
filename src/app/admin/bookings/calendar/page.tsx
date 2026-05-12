import Link from "next/link";
import { ArrowLeft, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function BookingsCalendarPage() {
  return (
    <div className="mx-auto max-w-[1600px] space-y-6 pb-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-[#0052FF] sm:text-[1.75rem] lg:text-4xl">
            Booking Calendar
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Calendar scheduling view is coming soon. Use All Bookings for full data.
          </p>
        </div>
        <Button variant="outline" size="sm" className="shrink-0 gap-2 border-slate-200" asChild>
          <Link href="/admin/bookings">
            <ArrowLeft className="h-4 w-4" />
            All Bookings
          </Link>
        </Button>
      </div>
      <div className="flex min-h-[320px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-white p-12 text-center shadow-sm">
        <CalendarDays className="h-14 w-14 text-slate-300" aria-hidden />
        <p className="mt-4 text-sm font-medium text-slate-700">Calendar view</p>
        <p className="mt-1 max-w-sm text-xs text-slate-500">
          Connect your booking data source to enable month, week, and agenda layouts.
        </p>
      </div>
    </div>
  );
}
