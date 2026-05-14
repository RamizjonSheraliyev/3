"use client";

import * as React from "react";
import Link from "next/link";
import { CheckCircle2, ChevronRight, Eye, Filter, MegaphoneIcon, MoreVertical, Pause, PieChart, Plus, Receipt, Search, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { SelectNative } from "@/components/ui/select-native";
import { AdminAdDetailsDrawer } from "@/components/features/advertising/admin-ad-details-drawer";
import { ADMIN_ADS_DONUT, ADMIN_ADS_KPI, ADMIN_ADS_TOTAL, ADMIN_TOP_AD_TYPES, ADMIN_TOP_PROVIDERS_BY_SPEND, MOCK_ADMIN_ADS, adminAdStatusPillClass, type AdminAdRow } from "@/lib/mock-admin-advertising";
import { cn } from "@/lib/utils";

export function AdminAdvertisingAdsPage() {
  const rows = MOCK_ADMIN_ADS;
  const [selected, setSelected] = React.useState<Set<string>>(new Set());
  const [drawer, setDrawer] = React.useState<AdminAdRow | null>(null);
  const toggleAll = (c: boolean) => { if (c) setSelected(new Set(rows.map((r) => r.id))); else setSelected(new Set()); };
  const toggleOne = (id: string, c: boolean) => setSelected((prev) => { const n = new Set(prev); if (c) n.add(id); else n.delete(id); return n; });

  return (
    <div className="mx-auto max-w-[1600px] animate-in fade-in-0 duration-300">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-6">
        <div className="min-w-0 flex-1 space-y-6 pb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-[#0052FF] lg:text-4xl">Advertising Ads</h1>
            <nav className="mt-1 flex flex-wrap items-center gap-1 text-sm text-slate-500">
              <Link href="/admin/dashboard" className="font-medium hover:text-[#0052FF]">Dashboard</Link>
              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
              <Link href="/admin/advertising" className="font-medium hover:text-[#0052FF]">Advertising</Link>
              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
              <span className="font-medium text-slate-600">Ads</span>
            </nav>
            <p className="mt-2 text-sm text-slate-500">View, manage, and analyze all ads running on the platform. Monitor performance and optimize for better results.</p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
            <KpiCard title="Total Ads" value={ADMIN_ADS_KPI.total.value} trend={ADMIN_ADS_KPI.total.trend} trendUp tone="blue" Icon={MegaphoneIcon} />
            <KpiCard title="Active Ads" value={ADMIN_ADS_KPI.active.value} trend={ADMIN_ADS_KPI.active.trend} trendUp tone="green" Icon={CheckCircle2} />
            <KpiCard title="Paused Ads" value={ADMIN_ADS_KPI.paused.value} trend={ADMIN_ADS_KPI.paused.trend} trendUp={false} tone="amber" Icon={Pause} />
            <KpiCard title="Completed Ads" value={ADMIN_ADS_KPI.completed.value} trend={ADMIN_ADS_KPI.completed.trend} trendUp tone="violet" Icon={CheckCircle2} />
            <KpiCard title="Total Spend (AED)" value={ADMIN_ADS_KPI.spend.value} trend={ADMIN_ADS_KPI.spend.trend} trendUp tone="rose" Icon={Receipt} />
          </div>

          <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm">
            <div className="flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-center">
              <div className="relative min-w-[240px] flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input placeholder="Search ads by name, provider or campaign..." className="border-slate-200 bg-white pl-9" />
              </div>
              <SelectNative className="lg:w-36" defaultValue=""><option value="">All Providers</option></SelectNative>
              <SelectNative className="lg:w-36" defaultValue=""><option value="">All Ad Types</option></SelectNative>
              <SelectNative className="lg:w-36" defaultValue=""><option value="">All Status</option></SelectNative>
              <SelectNative className="lg:w-40" defaultValue=""><option value="">All Placements</option></SelectNative>
              <Button variant="outline" type="button" className="border-slate-200 bg-white"><Filter className="h-4 w-4" />Filters</Button>
              <Button variant="outline" type="button" className="border-slate-200 bg-white">Reset</Button>
              <Button asChild type="button" className="gap-2 lg:ml-auto"><Link href="/admin/advertising/ads/add"><Plus className="h-4 w-4" />Add Ad</Link></Button>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1380px] text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/90 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    <th className="w-10 px-4 py-3"><Checkbox checked={rows.length > 0 && selected.size === rows.length} onCheckedChange={(v) => toggleAll(v === true)} /></th>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Provider / Campaign</th>
                    <th className="px-4 py-3">Type</th>
                    <th className="px-4 py-3">Placement</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Impressions</th>
                    <th className="px-4 py-3">Clicks</th>
                    <th className="px-4 py-3">CTR</th>
                    <th className="px-4 py-3">Spend (AED)</th>
                    <th className="w-12 px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {rows.map((r) => (
                    <tr key={r.id} className="cursor-pointer transition hover:bg-slate-50/80" onClick={() => setDrawer(r)}>
                      <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}><Checkbox checked={selected.has(r.id)} onCheckedChange={(v) => toggleOne(r.id, v === true)} /></td>
                      <td className="px-4 py-3"><div className="flex items-center gap-3"><div className="h-10 w-14 shrink-0 overflow-hidden rounded-md bg-slate-100">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={r.thumbnail} alt="" className="h-full w-full object-cover" /></div><div><p className="font-semibold text-slate-900">{r.name}</p><p className="text-xs text-slate-500">{r.campaign}</p></div></div></td>
                      <td className="px-4 py-3"><p className="text-slate-700">{r.provider}</p><p className="text-xs text-slate-500">{r.campaign}</p></td>
                      <td className="px-4 py-3 text-slate-700">{r.type}</td>
                      <td className="px-4 py-3 text-slate-700"><p>{r.placement.split(" – ")[0] || r.placement}</p>{r.placement.includes(" – ") ? <p className="text-xs text-slate-500">{r.placement.split(" – ")[1]}</p> : null}</td>
                      <td className="px-4 py-3"><span className={cn("inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold", adminAdStatusPillClass(r.status))}>{r.status}</span></td>
                      <td className="px-4 py-3 text-slate-700">{r.impressions.toLocaleString()}</td>
                      <td className="px-4 py-3 text-slate-700">{r.clicks.toLocaleString()}</td>
                      <td className="px-4 py-3 text-slate-700">{r.ctr}</td>
                      <td className="px-4 py-3 font-semibold text-slate-900">{r.spend.toLocaleString()}</td>
                      <td className="px-4 py-3 text-right" onClick={(e) => e.stopPropagation()}><div className="flex justify-end gap-1"><button className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-[#0052FF] hover:bg-sky-50" onClick={() => setDrawer(r)}><Eye className="h-4 w-4" /></button><button className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"><MoreVertical className="h-4 w-4" /></button></div></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3 text-xs text-slate-600">
              <span>Showing 1 to 10 of {ADMIN_ADS_TOTAL} results</span>
              <div className="flex items-center gap-1"><Button variant="outline" size="sm" type="button" disabled>‹</Button>{[1, 2, 3].map((n) => (<Button key={n} variant={n === 1 ? "default" : "outline"} size="sm" type="button" className="h-8 w-8 p-0">{n}</Button>))}<Button variant="outline" size="sm" type="button" className="h-8 w-8 p-0">26</Button><Button variant="outline" size="sm" type="button">Next ›</Button></div>
            </div>
          </div>
        </div>

        <aside className="w-full shrink-0 lg:w-[320px]">
          <div className="sticky top-[84px] space-y-4">
            <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm">
              <h3 className="text-sm font-bold text-[#0a1628]">Ad Performance Overview</h3>
              <div className="mt-4 flex flex-col items-center"><Donut total={256} segments={ADMIN_ADS_DONUT.map((s) => ({ value: s.value, color: s.color }))} centerLabel="Total Ads" centerValue="256" /></div>
              <div className="mt-4 space-y-2 text-sm">
                {ADMIN_ADS_DONUT.map((s) => (<div key={s.label} className="flex items-center justify-between"><div className="flex items-center gap-2"><span className={cn("h-2.5 w-2.5 rounded-full", s.color)} /><span className="text-slate-700">{s.label}</span></div><span className="font-semibold text-slate-900">{s.value}</span></div>))}
              </div>
            </div>
            <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between"><h3 className="text-sm font-bold text-[#0a1628]">Top Ad Types</h3><Link href="/admin/advertising/reports" className="text-xs font-semibold text-[#0052FF] hover:underline">View All</Link></div>
              <div className="mt-3 space-y-3 text-sm">{ADMIN_TOP_AD_TYPES.map((t) => (<div key={t.label} className="flex items-center justify-between"><div className="flex items-center gap-2"><span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-blue-50 text-[#0052FF]"><TrendingUp className="h-3.5 w-3.5" /></span><span className="text-slate-700">{t.label}</span></div><span className="text-xs font-semibold text-slate-700">{t.value} ({t.percent})</span></div>))}</div>
            </div>
            <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between"><h3 className="text-sm font-bold text-[#0a1628]">Top Providers by Spend</h3><Link href="/admin/advertising/providers" className="text-xs font-semibold text-[#0052FF] hover:underline">View All</Link></div>
              <div className="mt-3 space-y-3 text-sm">{ADMIN_TOP_PROVIDERS_BY_SPEND.map((t) => (<div key={t.label} className="flex items-center justify-between"><div className="flex items-center gap-2"><span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-emerald-50 text-emerald-600"><PieChart className="h-3.5 w-3.5" /></span><span className="text-slate-700">{t.label}</span></div><span className="text-xs font-semibold text-slate-700">{t.value}</span></div>))}</div>
            </div>
            <div className="rounded-xl border border-sky-100 bg-sky-50/60 p-4 text-xs text-sky-900/80">
              <p className="font-semibold text-sky-800">Need Help?</p>
              <p className="mt-1 leading-relaxed">Our support team is here to help you.</p>
              <Button variant="outline" className="mt-3 w-full border-sky-200 bg-white text-[#0052FF]">Contact Support</Button>
            </div>
          </div>
        </aside>
      </div>
      <AdminAdDetailsDrawer ad={drawer} onClose={() => setDrawer(null)} />
    </div>
  );
}

function KpiCard({ title, value, trend, trendUp, tone, Icon }: { title: string; value: number | string; trend: string; trendUp: boolean; tone: "blue" | "green" | "amber" | "violet" | "rose"; Icon: React.ComponentType<{ className?: string }>; }) {
  const iconWrap = tone === "blue" ? "bg-blue-100 text-blue-600" : tone === "green" ? "bg-emerald-100 text-emerald-600" : tone === "amber" ? "bg-amber-100 text-amber-700" : tone === "violet" ? "bg-violet-100 text-violet-600" : "bg-rose-100 text-rose-600";
  return (<div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm"><div className="flex items-start justify-between gap-2"><div className="min-w-0"><p className="text-xs font-medium text-slate-500">{title}</p><p className="mt-1 text-xl font-bold tracking-tight text-slate-900">{value}</p><p className={cn("mt-1 text-xs font-medium", trendUp ? "text-emerald-600" : "text-rose-600")}>{trendUp ? "▲" : "▼"} {trend}</p></div><div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-full", iconWrap)}><Icon className="h-4 w-4" /></div></div></div>);
}

function Donut({ total, segments, centerValue, centerLabel }: { total: number; segments: { value: number; color: string }[]; centerValue: string; centerLabel: string }) {
  const circumference = 2 * Math.PI * 50;
  let offset = 0;
  return (<div className="relative"><svg viewBox="0 0 140 140" className="h-32 w-32 -rotate-90"><circle cx="70" cy="70" r="50" fill="none" stroke="#f1f5f9" strokeWidth="16" />{segments.map((s, i) => { const len = (s.value / total) * circumference; const seg = <circle key={i} cx="70" cy="70" r="50" fill="none" stroke="currentColor" strokeWidth="16" strokeDasharray={`${len} ${circumference - len}`} strokeDashoffset={-offset} className={s.color.replace("bg-", "text-")} />; offset += len; return seg; })}</svg><div className="absolute inset-0 flex flex-col items-center justify-center"><span className="text-xl font-bold text-slate-900">{centerValue}</span><span className="text-[10px] uppercase tracking-wide text-slate-500">{centerLabel}</span></div></div>);
}