"use client";

import * as React from "react";
import Link from "next/link";
import { CheckCircle2, ChevronRight, Lightbulb, Monitor, Smartphone, Tablet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { ADMIN_AD_PLACEMENTS } from "@/lib/mock-admin-advertising";
import { cn } from "@/lib/utils";

export function AdminAdvertisingPlacementsPage() {
  const rows = ADMIN_AD_PLACEMENTS;
  const [selected, setSelected] = React.useState<Set<string>>(new Set(["1", "2", "3", "5", "6", "7", "8"]));
  const toggle = (id: string, c: boolean) => setSelected((prev) => { const n = new Set(prev); if (c) n.add(id); else n.delete(id); return n; });

  const summary = {
    total: rows.length,
    selected: selected.size,
    active: rows.filter((r) => selected.has(r.id) && r.status === "Active").length,
    inactive: rows.filter((r) => selected.has(r.id) && r.status === "Inactive").length,
  };

  return (
    <div className="mx-auto max-w-[1600px] animate-in fade-in-0 duration-300">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-6">
        <div className="min-w-0 flex-1 space-y-6 pb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-[#0052FF] lg:text-4xl">Ad Placements</h1>
            <nav className="mt-1 flex flex-wrap items-center gap-1 text-sm text-slate-500">
              <Link href="/admin/dashboard" className="font-medium hover:text-[#0052FF]">Dashboard</Link>
              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
              <Link href="/admin/advertising" className="font-medium hover:text-[#0052FF]">Advertising</Link>
              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
              <Link href="/admin/advertising/ads" className="font-medium hover:text-[#0052FF]">Ads</Link>
              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
              <span className="font-medium text-slate-600">Ad Placements</span>
            </nav>
            <p className="mt-2 text-sm text-slate-500">Choose where your ad will appear across the platform. You can select multiple placements.</p>
          </div>

          <Card className="bg-white">
            <CardContent className="px-6 py-5">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div><p className="text-xs font-medium text-slate-500">Ad Name</p><p className="mt-1 font-semibold text-slate-900">Summer Getaway Promo</p></div>
                <div><p className="text-xs font-medium text-slate-500">Ad Type</p><p className="mt-1 inline-flex rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700">Promotion Ad</p></div>
                <div><p className="text-xs font-medium text-slate-500">Campaign</p><p className="mt-1 font-semibold text-slate-900">Summer Campaign</p></div>
              </div>
            </CardContent>
          </Card>

          <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3"><h3 className="text-sm font-bold text-[#0a1628]">Select Ad Placements</h3><span className="text-xs font-semibold text-slate-600">{summary.selected} of {summary.total} selected</span></div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1100px] text-left text-sm">
                <thead><tr className="border-b border-slate-100 bg-slate-50/90 text-xs font-semibold uppercase tracking-wide text-slate-500"><th className="w-10 px-4 py-3"></th><th className="px-4 py-3">Placement</th><th className="px-4 py-3">Description</th><th className="px-4 py-3">Preview</th><th className="px-4 py-3">Devices</th><th className="px-4 py-3">Status</th></tr></thead>
                <tbody className="divide-y divide-slate-100">
                  {rows.map((r) => (
                    <tr key={r.id} className="hover:bg-slate-50/80">
                      <td className="px-4 py-3"><Checkbox checked={selected.has(r.id)} onCheckedChange={(v) => toggle(r.id, v === true)} /></td>
                      <td className="px-4 py-3"><p className="font-semibold text-slate-900">{r.name}</p><p className="text-xs text-slate-500">{r.pageGroup}</p></td>
                      <td className="px-4 py-3 text-slate-600">{r.description}</td>
                      <td className="px-4 py-3"><div className="h-10 w-24 overflow-hidden rounded-md bg-slate-100">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={r.thumbnail} alt="" className="h-full w-full object-cover" /></div></td>
                      <td className="px-4 py-3"><div className="flex items-center gap-2 text-slate-500">{r.device.includes("Desktop") ? <Monitor className="h-4 w-4" /> : null}{r.device.includes("Mobile") ? <Smartphone className="h-4 w-4" /> : null}{r.device.includes("Tablet") ? <Tablet className="h-4 w-4" /> : null}</div></td>
                      <td className="px-4 py-3"><span className={cn("inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold", r.status === "Active" ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700")}>{r.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Button variant="outline" type="button" className="border-slate-200 bg-white text-slate-700">Cancel</Button>
            <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
              <Button variant="outline" type="button" className="border-slate-200 bg-white">Back</Button>
              <Button type="button">Save & Continue →</Button>
            </div>
          </div>
        </div>

        <aside className="w-full shrink-0 lg:w-[320px]">
          <div className="sticky top-[84px] space-y-4">
            <Card className="bg-white">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4"><h2 className="text-sm font-bold text-[#0a1628]">Placement Tips</h2><Lightbulb className="h-4 w-4 text-amber-500" /></div>
              <CardContent className="space-y-3 px-5 py-5 text-xs text-slate-600">
                <Tip>Selecting multiple placements increases your ad visibility.</Tip>
                <Tip>Top banners usually get the most impressions and clicks.</Tip>
                <Tip>Make sure your ad content fits the selected placements.</Tip>
                <Tip>You can change placements anytime after publishing.</Tip>
              </CardContent>
            </Card>
            <Card className="bg-white">
              <div className="border-b border-slate-100 px-5 py-4"><h2 className="text-sm font-bold text-[#0a1628]">Placement Summary</h2></div>
              <CardContent className="space-y-2 px-5 py-5 text-sm">
                <Row label="Total Placements" value={summary.total.toString()} />
                <Row label="Selected" value={summary.selected.toString()} />
                <Row label="Active" value={summary.active.toString()} />
                <Row label="Inactive" value={summary.inactive.toString()} />
              </CardContent>
            </Card>
            <Card className="bg-white">
              <div className="border-b border-slate-100 px-5 py-4"><h2 className="text-sm font-bold text-[#0a1628]">Selected Placements</h2></div>
              <CardContent className="space-y-2 px-5 py-5 text-xs">
                {rows.filter((r) => selected.has(r.id)).slice(0, 6).map((r) => (<div key={r.id} className="flex items-center justify-between gap-2 rounded-md border border-slate-100 bg-slate-50/50 px-2 py-1.5"><span className="truncate text-slate-700">{r.name}</span><span className={cn("inline-flex shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold", r.status === "Active" ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700")}>{r.status}</span></div>))}
              </CardContent>
            </Card>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Tip({ children }: { children: React.ReactNode }) { return (<div className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" /><span className="leading-relaxed">{children}</span></div>); }
function Row({ label, value }: { label: string; value: string }) { return (<div className="flex items-center justify-between"><span className="text-xs font-medium text-slate-500">{label}</span><span className="text-sm font-semibold text-slate-900">{value}</span></div>); }