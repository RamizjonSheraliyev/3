import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function AdminPromotionsPage() {
  return (
    <div className="mx-auto max-w-[1200px] pb-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <nav className="flex flex-wrap items-center gap-1 text-sm text-slate-500">
            <Link href="/admin/dashboard" className="font-medium hover:text-[#0052FF]">
              Dashboard
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
            <Link href="/admin/coupons" className="font-medium hover:text-[#0052FF]">
              Coupons & Promotions
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
            <span className="font-semibold text-[#0052FF]">Promotions</span>
          </nav>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#0a1628] lg:text-4xl">Promotions</h1>
        </div>
        <Button type="button" className="shrink-0">
          Refresh
        </Button>
      </div>
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <p className="text-slate-700">
          Management tools for promotion campaigns are coming soon. Use this space to configure ongoing promotions, provider incentives, and seasonal offers.
        </p>
      </div>
    </div>
  );
}
