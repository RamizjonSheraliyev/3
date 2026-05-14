"use client";

import * as React from "react";
import Link from "next/link";
import { CalendarRange, ChevronRight, Download, Eye, MoreVertical, MousePointerClick, ShoppingCart, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ADMIN_ADVERTISING_OVERVIEW_DONUT,
  ADMIN_ADVERTISING_OVERVIEW_KPI,
  ADMIN_TOP_AD_TYPES,
  MOCK_ADMIN_ADS,
  adminAdStatusPillClass,
  type AdminAdRow,
} from "@/lib/mock-admin-advertising";
import { AdminAdDetailsDrawer } from "@/components/features/advertising/admin-ad-details-drawer";
import { cn } from "@/lib/utils";

export function AdminAdvertisingOverviewPage() {
  const topAds = MOCK_ADMIN_ADS.slice(0, 5);
  const [drawer, setDrawer] = React.useState<AdminAdRow | null>(null);

  return (
    <div className="mx-auto max-w-[1600px] space-y-6 pb-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-3xl font-bold tracking-tight text-[#0052FF] lg:text-4xl">Advertising Overview</h1>
          <nav className="mt-1 flex flex-wrap items-center gap-1 text-sm text-slate-500">
            <Link href="/admin/dashboard" className="font-medium hover:text-[#0052FF]">Dashboard</Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
            <Link href="/admin/advertising" className="font-medium hover:text-[#0052FF]">Advertising</Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
            <span className="font-medium text-slate-600">Overview</span>
          </nav>
          <p className="mt-2 text-sm text-slate-500">Track all active ads and promotions across providers. Monitor performance, reach, clicks, and conversions in real time.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative w-[220px]">
            <CalendarRange className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input readOnly value="May 01, 2025 - May 31, 2025" className="cursor-pointer border-slate-200 bg-white pl-9" />
          </div>
          <Button variant="outline" type="button" className="gap-2 border-slate-200 bg-white"><Download className="h-4 w-4" />Export Report</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-6">
        <KpiCard title="Total Active Ads" value={ADMIN_ADVERTISING_OVERVIEW_KPI.totalActive.value} trend={ADMIN_ADVERTISING_OVERVIEW_KPI.totalActive.trend} trendUp tone="green" Icon={TrendingUp} />
        <KpiCard title="Total Impressions" value={ADMIN_ADVERTISING_OVERVIEW_KPI.impressions.value} trend={ADMIN_ADVERTISING_OVERVIEW_KPI.impressions.trend} trendUp tone="blue" Icon={Eye} />
        <KpiCard title="Total Clicks" value={ADMIN_ADVERTISING_OVERVIEW_KPI.clicks.value} trend={ADMIN_ADVERTISING_OVERVIEW_KPI.clicks.trend} trendUp tone="violet" Icon={MousePointerClick} />
        <KpiCard title="Total Conversions" value={ADMIN_ADVERTISING_OVERVIEW_KPI.conversions.value} trend={ADMIN_ADVERTISING_OVERVIEW_KPI.conversions.trend} trendUp tone="rose" Icon={ShoppingCart} />
        <KpiCard title="Total Spend (AED)" value={ADMIN_ADVERTISING_OVERVIEW_KPI.spend.value} trend={ADMIN_ADVERTISING_OVERVIEW_KPI.spend.trend} trendUp tone="amber" Icon={TrendingUp} />
        <KpiCard title="Avg. CTR" value={ADMIN_ADVERTISING_OVERVIEW_KPI.ctr.value} trend={ADMIN_ADVERTISING_OVERVIEW_KPI.ctr.trend} trendUp tone="green" Icon={TrendingUp} />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_0.8fr_0.8fr]">
        <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#0a1628]">Performance Overview</h3>
            <select className="rounded-md border border-slate-200 bg-white px-2 py-1 text-xs font-semibold text-slate-600"><option>This Month</option><option>Last Month</option></select>
          </div>
          <ChartPlaceholder />
          <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-slate-600">
            <Legend color="bg-blue-500">Impressions</Legend>
            <Legend color="bg-emerald-500">Clicks</Legend>
            <Legend color="bg-violet-500">Conversions</Legend>
            <Legend color="bg-amber-500">Spend (AED)</Legend>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm">
          <h3 className="text-sm font-bold text-[#0a1628]">Ads by Status</h3>
          <div className="mt-4 flex flex-col items-center">
            <Donut total={89} segments={ADMIN_ADVERTISING_OVERVIEW_DONUT.map((s) => ({ value: s.value, color: s.color }))} centerLabel="Total Ads" centerValue="89" />
          </div>
          <div className="mt-4 space-y-2 text-sm">
            {ADMIN_ADVERTISING_OVERVIEW_DONUT.map((s) => (
              <div key={s.label} className="flex items-center justify-between"><div className="flex items-center gap-2"><span className={cn("h-2.5 w-2.5 rounded-full", s.color)} /><span className="text-slate-700">{s.label}</span></div><span className="font-semibold text-slate-900">{s.value} ({s.percent})</span></div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between"><h3 className="text-sm font-bold text-[#0a1628]">Top Ad Types</h3><Link href="/admin/advertising/ads" className="text-xs font-semibold text-[#0052FF] hover:underline">View All</Link></div>
          <div className="mt-4 space-y-3 text-sm">
            {ADMIN_TOP_AD_TYPES.map((t) => (
              <div key={t.label} className="flex items-center justify-between"><div className="flex items-center gap-2"><span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-blue-50 text-[#0052FF]"><TrendingUp className="h-3.5 w-3.5" /></span><span className="text-slate-700">{t.label}</span></div><span className="text-xs font-semibold text-slate-700">{t.value} ({t.percent})</span></div>
            ))}
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3"><h3 className="text-sm font-bold text-[#0a1628]">Top Performing Ads</h3><Link href="/admin/advertising/ads" className="text-xs font-semibold text-[#0052FF] hover:underline">View All</Link></div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] text-left text-sm">
            <thead><tr className="border-b border-slate-100 bg-slate-50/90 text-xs font-semibold uppercase tracking-wide text-slate-500"><th className="px-4 py-3">Ad Name</th><th className="px-4 py-3">Provider</th><th className="px-4 py-3">Type</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Impressions</th><th className="px-4 py-3">Clicks</th><th className="px-4 py-3">CTR</th><th className="px-4 py-3">Conversions</th><th className="px-4 py-3">Spend (AED)</th><th className="px-4 py-3">ROAS</th><th className="w-12 px-4 py-3 text-right">Actions</th></tr></thead>
            <tbody className="divide-y divide-slate-100">
              {topAds.map((a) => (
                <tr key={a.id} className="cursor-pointer transition hover:bg-slate-50/80" onClick={() => setDrawer(a)}>
                  <td className="px-4 py-3"><div className="flex items-center gap-3"><div className="h-9 w-12 shrink-0 overflow-hidden rounded-md bg-slate-100">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={a.thumbnail} alt="" className="h-full w-full object-cover" /></div><span className="font-semibold text-slate-900">{a.name}</span></div></td>
                  <td className="px-4 py-3 text-slate-700">{a.provider}</td>
                  <td className="px-4 py-3 text-slate-700">{a.type}</td>
                  <td className="px-4 py-3"><span className={cn("inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold", adminAdStatusPillClass(a.status))}>{a.status}</span></td>
                  <td className="px-4 py-3 text-slate-700">{a.impressions.toLocaleString()}</td>
                  <td className="px-4 py-3 text-slate-700">{a.clicks.toLocaleString()}</td>
                  <td className="px-4 py-3 text-slate-700">{a.ctr}</td>
                  <td className="px-4 py-3 text-slate-700">{a.conversions.toLocaleString()}</td>
                  <td className="px-4 py-3 font-semibold text-slate-900">{a.spend.toLocaleString()}</td>
                  <td className="px-4 py-3 font-semibold text-emerald-700">{(a.conversions / Math.max(1, a.clicks) * 100).toFixed(2)}%</td>
                  <td className="px-4 py-3 text-right" onClick={(e) => e.stopPropagation()}>
                    <div className="flex justify-end gap-1">
                      <button className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-[#0052FF] hover:bg-sky-50" aria-label="View" onClick={() => setDrawer(a)}><Eye className="h-4 w-4" /></button>
                      <button className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 hover:bg-slate-50" aria-label="More" onClick={() => setDrawer(a)}><MoreVertical className="h-4 w-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3 text-xs text-slate-600">
          <span>Showing 1 to 5 of 89 results</span>
          <div className="flex items-center gap-1"><Button variant="outline" size="sm" type="button" disabled>‹</Button>{[1, 2, 3].map((n) => (<Button key={n} variant={n === 1 ? "default" : "outline"} size="sm" type="button" className="h-8 w-8 p-0">{n}</Button>))}<span>...</span><Button variant="outline" size="sm" type="button" className="h-8 w-8 p-0">18</Button><Button variant="outline" size="sm" type="button">Next ›</Button></div>
        </div>
      </div>

      <AdminAdDetailsDrawer ad={drawer} onClose={() => setDrawer(null)} />
    </div>
  );
}

function KpiCard({ title, value, trend, trendUp, tone, Icon }: { title: string; value: number | string; trend: string; trendUp: boolean; tone: "blue" | "green" | "amber" | "violet" | "rose"; Icon: React.ComponentType<{ className?: string }>; }) {
  const iconWrap = tone === "blue" ? "bg-blue-100 text-blue-600" : tone === "green" ? "bg-emerald-100 text-emerald-600" : tone === "amber" ? "bg-amber-100 text-amber-700" : tone === "violet" ? "bg-violet-100 text-violet-600" : "bg-rose-100 text-rose-600";
  return (<div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm"><div className="flex items-start justify-between gap-2"><div className="min-w-0"><p className="text-xs font-medium text-slate-500">{title}</p><p className="mt-1 text-xl font-bold tracking-tight text-slate-900">{value}</p><p className={cn("mt-1 text-xs font-medium", trendUp ? "text-emerald-600" : "text-rose-600")}>{trendUp ? "▲" : "▼"} {trend}</p></div><div className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-full", iconWrap)}><Icon className="h-4 w-4" /></div></div></div>);
}

function Legend({ color, children }: { color: string; children: React.ReactNode }) { return (<div className="flex items-center gap-1.5"><span className={cn("h-2 w-4 rounded-sm", color)} />{children}</div>); }

function ChartPlaceholder() {
  return (<svg viewBox="0 0 600 200" className="mt-4 h-48 w-full">
    <polyline fill="none" stroke="#0052FF" strokeWidth="2" points="0,170 60,150 120,140 180,120 240,100 300,130 360,90 420,80 480,60 540,40 600,30" />
    <polyline fill="none" stroke="#10b981" strokeWidth="2" points="0,150 60,140 120,150 180,130 240,140 300,120 360,135 420,110 480,120 540,100 600,90" />
    <polyline fill="none" stroke="#8b5cf6" strokeWidth="2" points="0,160 60,155 120,160 180,150 240,155 300,145 360,150 420,140 480,150 540,140 600,135" />
    <polyline fill="none" stroke="#f59e0b" strokeWidth="2" points="0,175 60,170 120,175 180,165 240,170 300,160 360,170 420,165 480,170 540,165 600,170" />
  </svg>);
}

function Donut({ total, segments, centerValue, centerLabel }: { total: number; segments: { value: number; color: string }[]; centerValue: string; centerLabel: string }) {
  const circumference = 2 * Math.PI * 50;
  let offset = 0;
  return (<div className="relative"><svg viewBox="0 0 140 140" className="h-32 w-32 -rotate-90"><circle cx="70" cy="70" r="50" fill="none" stroke="#f1f5f9" strokeWidth="16" />{segments.map((s, i) => { const len = (s.value / total) * circumference; const seg = <circle key={i} cx="70" cy="70" r="50" fill="none" stroke="currentColor" strokeWidth="16" strokeDasharray={`${len} ${circumference - len}`} strokeDashoffset={-offset} className={s.color.replace("bg-", "text-")} />; offset += len; return seg; })}</svg><div className="absolute inset-0 flex flex-col items-center justify-center"><span className="text-xl font-bold text-slate-900">{centerValue}</span><span className="text-[10px] uppercase tracking-wide text-slate-500">{centerLabel}</span></div></div>);
}