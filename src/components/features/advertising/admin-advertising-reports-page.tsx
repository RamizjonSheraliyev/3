"use client";

import * as React from "react";
import Link from "next/link";
import { CalendarRange, ChevronRight, Download, Eye, Filter, MousePointerClick, PieChart, Receipt, ShoppingCart, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { SelectNative } from "@/components/ui/select-native";
import { ADMIN_ADVERTISING_REPORTS_KPI, ADMIN_TOP_AD_TYPES, MOCK_ADMIN_ADS, adminAdStatusPillClass } from "@/lib/mock-admin-advertising";
import { cn } from "@/lib/utils";

export function AdminAdvertisingReportsPage() {
  return (
    <div className="mx-auto max-w-[1600px] animate-in fade-in-0 duration-300">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-6">
        <div className="min-w-0 flex-1 space-y-6 pb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-[#0052FF] lg:text-4xl">Advertising Reports</h1>
            <nav className="mt-1 flex flex-wrap items-center gap-1 text-sm text-slate-500">
              <Link href="/admin/dashboard" className="font-medium hover:text-[#0052FF]">Dashboard</Link>
              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
              <Link href="/admin/advertising" className="font-medium hover:text-[#0052FF]">Advertising</Link>
              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
              <span className="font-medium text-slate-600">Reports</span>
            </nav>
            <p className="mt-2 text-sm text-slate-500">Track performance, analyze trends, and download detailed reports for your advertising campaigns.</p>
          </div>

          <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm">
            <div className="flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-center">
              <div className="relative min-w-[220px]"><CalendarRange className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><Input readOnly value="May 01, 2025 - May 31, 2025" className="cursor-pointer border-slate-200 bg-white pl-9" /></div>
              <SelectNative className="lg:w-36" defaultValue=""><option value="">All Providers</option></SelectNative>
              <SelectNative className="lg:w-36" defaultValue=""><option value="">All Campaigns</option></SelectNative>
              <SelectNative className="lg:w-36" defaultValue=""><option value="">All Ad Types</option></SelectNative>
              <SelectNative className="lg:w-36" defaultValue=""><option value="">All Placements</option></SelectNative>
              <Button variant="outline" type="button" className="border-slate-200 bg-white"><Filter className="h-4 w-4" />Filters</Button>
              <Button variant="outline" type="button" className="border-slate-200 bg-white">Reset</Button>
              <Button type="button" className="gap-2 lg:ml-auto"><Download className="h-4 w-4" />Export Report</Button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-6">
            <KpiCard title="Total Impressions" value={ADMIN_ADVERTISING_REPORTS_KPI.impressions.value} trend={ADMIN_ADVERTISING_REPORTS_KPI.impressions.trend} trendUp tone="violet" Icon={Eye} />
            <KpiCard title="Total Clicks" value={ADMIN_ADVERTISING_REPORTS_KPI.clicks.value} trend={ADMIN_ADVERTISING_REPORTS_KPI.clicks.trend} trendUp tone="blue" Icon={MousePointerClick} />
            <KpiCard title="CTR" value={ADMIN_ADVERTISING_REPORTS_KPI.ctr.value} trend={ADMIN_ADVERTISING_REPORTS_KPI.ctr.trend} trendUp tone="rose" Icon={TrendingUp} />
            <KpiCard title="Total Spend (AED)" value={ADMIN_ADVERTISING_REPORTS_KPI.spend.value} trend={ADMIN_ADVERTISING_REPORTS_KPI.spend.trend} trendUp tone="amber" Icon={Receipt} />
            <KpiCard title="Conversions" value={ADMIN_ADVERTISING_REPORTS_KPI.conversions.value} trend={ADMIN_ADVERTISING_REPORTS_KPI.conversions.trend} trendUp tone="green" Icon={ShoppingCart} />
            <KpiCard title="Conversion Rate" value={ADMIN_ADVERTISING_REPORTS_KPI.conversionRate.value} trend={ADMIN_ADVERTISING_REPORTS_KPI.conversionRate.trend} trendUp tone="green" Icon={TrendingUp} />
          </div>

          <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
            <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between"><h3 className="text-sm font-bold text-[#0a1628]">Performance Overview</h3><SelectNative className="h-7 w-24 text-xs" defaultValue="daily"><option value="daily">Daily</option><option value="weekly">Weekly</option></SelectNative></div>
              <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-600"><Legend color="bg-violet-500">Impressions</Legend><Legend color="bg-blue-500">Clicks</Legend><Legend color="bg-emerald-500">Conversions</Legend></div>
              <LineChart />
            </div>
            <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between"><h3 className="text-sm font-bold text-[#0a1628]">Spend Overview (AED)</h3><SelectNative className="h-7 w-24 text-xs" defaultValue="daily"><option value="daily">Daily</option><option value="weekly">Weekly</option></SelectNative></div>
              <BarChart />
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm">
            <div className="border-b border-slate-100 px-4 py-3"><h3 className="text-sm font-bold text-[#0a1628]">Performance by Campaign</h3></div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1100px] text-left text-sm">
                <thead><tr className="border-b border-slate-100 bg-slate-50/90 text-xs font-semibold uppercase tracking-wide text-slate-500"><th className="px-4 py-3">Campaign</th><th className="px-4 py-3">Provider</th><th className="px-4 py-3">Impressions</th><th className="px-4 py-3">Clicks</th><th className="px-4 py-3">CTR</th><th className="px-4 py-3">Spend (AED)</th><th className="px-4 py-3">Conversions</th><th className="px-4 py-3">Conversion Rate</th><th className="px-4 py-3">CPC (AED)</th><th className="px-4 py-3">Status</th></tr></thead>
                <tbody className="divide-y divide-slate-100">
                  {MOCK_ADMIN_ADS.slice(0, 8).map((r) => (
                    <tr key={r.id} className="hover:bg-slate-50/80">
                      <td className="px-4 py-3"><div className="flex items-center gap-3"><div className="h-9 w-12 shrink-0 overflow-hidden rounded-md bg-slate-100">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={r.thumbnail} alt="" className="h-full w-full object-cover" /></div><div><p className="font-semibold text-slate-900">{r.campaign}</p><p className="text-xs text-slate-500">{r.type}</p></div></div></td>
                      <td className="px-4 py-3 text-slate-700">{r.provider}</td>
                      <td className="px-4 py-3 text-slate-700">{r.impressions.toLocaleString()}</td>
                      <td className="px-4 py-3 text-slate-700">{r.clicks.toLocaleString()}</td>
                      <td className="px-4 py-3 text-slate-700">{r.ctr}</td>
                      <td className="px-4 py-3 font-semibold text-slate-900">{r.spend.toLocaleString()}</td>
                      <td className="px-4 py-3 text-slate-700">{r.conversions}</td>
                      <td className="px-4 py-3 text-slate-700">{r.conversionRate}</td>
                      <td className="px-4 py-3 text-slate-700">{(r.spend / Math.max(1, r.clicks)).toFixed(2)}</td>
                      <td className="px-4 py-3"><span className={cn("inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold", adminAdStatusPillClass(r.status))}>{r.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3 text-xs text-slate-600"><span>Showing 1 to 8 of 18 results</span><div className="flex items-center gap-1"><Button variant="outline" size="sm" type="button" disabled>‹</Button>{[1, 2, 3].map((n) => (<Button key={n} variant={n === 1 ? "default" : "outline"} size="sm" type="button" className="h-8 w-8 p-0">{n}</Button>))}<Button variant="outline" size="sm" type="button">›</Button></div></div>
          </div>
        </div>

        <aside className="w-full shrink-0 lg:w-[300px]">
          <div className="sticky top-[84px] space-y-4">
            <Card className="bg-white">
              <div className="border-b border-slate-100 px-5 py-4"><h2 className="text-sm font-bold text-[#0a1628]">Report Summary</h2></div>
              <CardContent className="space-y-2 px-5 py-5 text-sm">
                <SummaryRow Icon={PieChart} label="Total Ads" value="256" />
                <SummaryRow Icon={Eye} label="Active Ads" value="198" />
                <SummaryRow Icon={Eye} label="Paused Ads" value="32" />
                <SummaryRow Icon={Eye} label="Completed Ads" value="26" />
                <SummaryRow Icon={Eye} label="Active Campaigns" value="18" />
                <SummaryRow Icon={Eye} label="Total Providers" value="12" />
              </CardContent>
            </Card>
            <Card className="bg-white">
              <div className="border-b border-slate-100 px-5 py-4"><h2 className="text-sm font-bold text-[#0a1628]">Top Performing Ad Type</h2></div>
              <CardContent className="space-y-3 px-5 py-5 text-sm">{ADMIN_TOP_AD_TYPES.map((t) => (<div key={t.label} className="flex items-center justify-between"><div className="flex items-center gap-2"><span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-blue-50 text-[#0052FF]"><TrendingUp className="h-3 w-3" /></span><span className="text-slate-700">{t.label}</span></div><span className="text-xs font-semibold text-slate-700">{t.percent}</span></div>))}</CardContent>
            </Card>
            <Card className="bg-white">
              <div className="border-b border-slate-100 px-5 py-4"><h2 className="text-sm font-bold text-[#0a1628]">Top Performing Placement</h2></div>
              <CardContent className="space-y-3 px-5 py-5 text-sm">
                {[{label:"Home Page - Top Banner",value:"2.95%"},{label:"Listings Page - Top Banner",value:"2.48%"},{label:"Search Results - Top Banner",value:"2.31%"},{label:"Destination Page - Mid Banner",value:"2.12%"},{label:"Mobile App - Home Banner",value:"1.85%"}].map((t) => (<div key={t.label} className="flex items-center justify-between"><div className="flex items-center gap-2"><span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-emerald-50 text-emerald-600"><PieChart className="h-3 w-3" /></span><span className="text-slate-700">{t.label}</span></div><span className="text-xs font-semibold text-slate-700">{t.value}</span></div>))}
              </CardContent>
            </Card>
            <div className="rounded-xl border border-sky-100 bg-sky-50/60 p-4 text-xs text-sky-900/80">
              <p className="font-semibold text-sky-800">Need Help?</p>
              <p className="mt-1 leading-relaxed">Contact our support team for any assistance.</p>
              <Button variant="outline" className="mt-3 w-full border-sky-200 bg-white text-[#0052FF]">Contact Support</Button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function KpiCard({ title, value, trend, trendUp, tone, Icon }: { title: string; value: number | string; trend: string; trendUp: boolean; tone: "blue" | "green" | "amber" | "violet" | "rose"; Icon: React.ComponentType<{ className?: string }>; }) {
  const iconWrap = tone === "blue" ? "bg-blue-100 text-blue-600" : tone === "green" ? "bg-emerald-100 text-emerald-600" : tone === "amber" ? "bg-amber-100 text-amber-700" : tone === "violet" ? "bg-violet-100 text-violet-600" : "bg-rose-100 text-rose-600";
  return (<div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm"><div className="flex items-start justify-between gap-2"><div className="min-w-0"><p className="text-xs font-medium text-slate-500">{title}</p><p className="mt-1 text-xl font-bold tracking-tight text-slate-900">{value}</p><p className={cn("mt-1 text-xs font-medium", trendUp ? "text-emerald-600" : "text-rose-600")}>{trendUp ? "▲" : "▼"} {trend}</p></div><div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-full", iconWrap)}><Icon className="h-4 w-4" /></div></div></div>);
}
function Legend({ color, children }: { color: string; children: React.ReactNode }) { return (<div className="flex items-center gap-1.5"><span className={cn("h-2 w-4 rounded-sm", color)} />{children}</div>); }
function SummaryRow({ Icon, label, value }: { Icon: React.ComponentType<{ className?: string }>; label: string; value: string }) { return (<div className="flex items-center justify-between"><div className="flex items-center gap-2 text-slate-600"><Icon className="h-3.5 w-3.5 text-[#0052FF]" /><span>{label}</span></div><span className="font-semibold text-slate-900">{value}</span></div>); }
function LineChart() { return (<svg viewBox="0 0 600 200" className="mt-4 h-48 w-full"><polyline fill="none" stroke="#8b5cf6" strokeWidth="2" points="0,100 60,80 120,90 180,70 240,60 300,40 360,55 420,45 480,50 540,40 600,45" /><polyline fill="none" stroke="#3b82f6" strokeWidth="2" points="0,140 60,130 120,135 180,120 240,125 300,110 360,130 420,115 480,125 540,115 600,120" /><polyline fill="none" stroke="#10b981" strokeWidth="2" points="0,170 60,165 120,170 180,160 240,165 300,155 360,170 420,165 480,170 540,160 600,165" /></svg>); }
function BarChart() { const bars = Array.from({ length: 22 }, () => Math.random() * 120 + 30); return (<svg viewBox="0 0 600 200" className="mt-4 h-48 w-full">{bars.map((h, i) => (<rect key={i} x={i * 27 + 6} y={200 - h} width="20" height={h} fill="#3b82f6" rx="2" />))}</svg>); }