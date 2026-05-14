"use client";

import * as React from "react";
import Link from "next/link";
import { CalendarRange, ChevronRight, Clock, Download, Filter, Search, TrendingUp, Users, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { SelectNative } from "@/components/ui/select-native";
import {
  ADMIN_SUBSCRIPTIONS_BY_PLAN,
  ADMIN_SUBSCRIPTIONS_BY_STATUS,
  ADMIN_SUBSCRIPTIONS_OVERVIEW_KPI,
  ADMIN_SUBSCRIPTION_RECENT_TRANSACTIONS,
  ADMIN_UPCOMING_RENEWALS,
} from "@/lib/mock-admin-subscriptions";
import { cn } from "@/lib/utils";

export function AdminSubscriptionsOverviewPage() {
  return (
    <div className="mx-auto max-w-[1600px] space-y-6 pb-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-[#0052FF] lg:text-4xl">Subscriptions Overview</h1>
        <nav className="mt-1 flex flex-wrap items-center gap-1 text-sm text-slate-500">
          <Link href="/admin/dashboard" className="font-medium hover:text-[#0052FF]">Dashboard</Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
          <Link href="/admin/subscriptions" className="font-medium hover:text-[#0052FF]">Subscriptions</Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
          <span className="font-medium text-slate-600">Overview</span>
        </nav>
        <p className="mt-2 text-sm text-slate-500">Get a complete overview of your subscription business and key metrics.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <KpiCard title="Total Providers" value={ADMIN_SUBSCRIPTIONS_OVERVIEW_KPI.totalProviders.value} trend={ADMIN_SUBSCRIPTIONS_OVERVIEW_KPI.totalProviders.trend} trendUp tone="blue" Icon={Users} />
        <KpiCard title="Active Subscriptions" value={ADMIN_SUBSCRIPTIONS_OVERVIEW_KPI.activeSubscriptions.value} trend={ADMIN_SUBSCRIPTIONS_OVERVIEW_KPI.activeSubscriptions.trend} trendUp tone="green" Icon={TrendingUp} />
        <KpiCard title="Expiring Soon" value={ADMIN_SUBSCRIPTIONS_OVERVIEW_KPI.expiringSoon.value} trend={ADMIN_SUBSCRIPTIONS_OVERVIEW_KPI.expiringSoon.trend} trendUp={false} tone="amber" Icon={Clock} />
        <KpiCard title="Expired Subscriptions" value={ADMIN_SUBSCRIPTIONS_OVERVIEW_KPI.expiredSubscriptions.value} trend={ADMIN_SUBSCRIPTIONS_OVERVIEW_KPI.expiredSubscriptions.trend} trendUp={false} tone="rose" Icon={XCircle} />
        <KpiCard title="Monthly Recurring Revenue" value={ADMIN_SUBSCRIPTIONS_OVERVIEW_KPI.mrr.value} trend={ADMIN_SUBSCRIPTIONS_OVERVIEW_KPI.mrr.trend} trendUp tone="violet" Icon={TrendingUp} />
      </div>

      <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-center">
          <div className="relative min-w-[260px] flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input placeholder="Search providers..." className="border-slate-200 bg-white pl-9" />
          </div>
          <SelectNative className="lg:w-36" defaultValue=""><option value="">All Plans</option></SelectNative>
          <SelectNative className="lg:w-36" defaultValue=""><option value="">All Status</option></SelectNative>
          <Button variant="outline" type="button" className="border-slate-200 bg-white"><Filter className="h-4 w-4" />Filters</Button>
          <Button type="button" className="gap-2 lg:ml-auto"><Download className="h-4 w-4" />Export</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1fr_360px]">
        <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div><h3 className="text-sm font-bold text-[#0a1628]">Subscription Growth</h3><p className="text-xs text-slate-500">Providers</p></div>
            <SelectNative className="h-7 w-28 text-xs" defaultValue="30"><option value="30">Last 30 Days</option><option value="7">Last 7 Days</option></SelectNative>
          </div>
          <LineChart />
          <div className="mt-2 flex justify-between text-[10px] text-slate-500"><span>May 01</span><span>May 06</span><span>May 11</span><span>May 16</span><span>May 21</span><span>May 26</span><span>May 31</span></div>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div><h3 className="text-sm font-bold text-[#0a1628]">Revenue Overview (AED)</h3><p className="text-lg font-bold text-slate-900">18,560 <span className="text-xs font-medium text-emerald-600">▲ 12.6% vs Apr 01 - Apr 30</span></p></div>
            <SelectNative className="h-7 w-28 text-xs" defaultValue="30"><option value="30">Last 30 Days</option></SelectNative>
          </div>
          <BarChart />
          <div className="mt-2 flex justify-between text-[10px] text-slate-500"><span>May 01</span><span>May 06</span><span>May 11</span><span>May 16</span><span>May 21</span><span>May 26</span><span>May 31</span></div>
        </div>

        <Card className="bg-white">
          <div className="border-b border-slate-100 px-5 py-4"><h2 className="text-sm font-bold text-[#0a1628]">Subscription Summary</h2></div>
          <CardContent className="space-y-3 px-5 py-5 text-sm">
            <SumRow label="Active Subscriptions" value="24" tone="green" />
            <SumRow label="Expiring Soon" value="3" tone="amber" />
            <SumRow label="Expired Subscriptions" value="0" tone="rose" />
            <SumRow label="Total Providers" value="24" tone="blue" />
            <div className="mt-2 flex items-center justify-between border-t border-slate-100 pt-3"><span className="text-xs font-medium text-slate-500">Monthly Recurring Revenue</span><span className="font-bold text-[#0052FF]">AED 18,560</span></div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1fr_360px]">
        <Donutized title="Subscriptions by Plan" data={ADMIN_SUBSCRIPTIONS_BY_PLAN} total={24} centerLabel="Total" />
        <Donutized title="Subscriptions by Status" data={ADMIN_SUBSCRIPTIONS_BY_STATUS} total={24} centerLabel="Total" />

        <Card className="bg-white">
          <div className="border-b border-slate-100 px-5 py-4"><h2 className="text-sm font-bold text-[#0a1628]">Upcoming Renewals</h2></div>
          <CardContent className="space-y-3 px-5 py-5">
            {ADMIN_UPCOMING_RENEWALS.map((r) => (
              <div key={r.id} className="flex items-center gap-3">
                <div className="h-9 w-9 shrink-0 overflow-hidden rounded-md bg-slate-100">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={r.thumbnail} alt="" className="h-full w-full object-cover" /></div>
                <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-slate-900">{r.name}</p><p className="truncate text-xs text-slate-500">{r.date}</p></div>
                <span className="shrink-0 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-800">{r.inDays}</span>
              </div>
            ))}
            <Button variant="outline" className="w-full border-slate-200 bg-white">View All (3)</Button>
          </CardContent>
        </Card>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3"><h3 className="text-sm font-bold text-[#0a1628]">Recent Transactions</h3><Link href="/admin/subscriptions/transactions" className="text-xs font-semibold text-[#0052FF] hover:underline">View All Transactions</Link></div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] text-left text-sm">
            <thead><tr className="border-b border-slate-100 bg-slate-50/90 text-xs font-semibold uppercase tracking-wide text-slate-500"><th className="px-4 py-3">Provider</th><th className="px-4 py-3">Plan</th><th className="px-4 py-3">Amount (AED)</th><th className="px-4 py-3">Transaction ID</th><th className="px-4 py-3">Date</th><th className="px-4 py-3">Status</th></tr></thead>
            <tbody className="divide-y divide-slate-100">
              {ADMIN_SUBSCRIPTION_RECENT_TRANSACTIONS.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50/80">
                  <td className="px-4 py-3"><div className="flex items-center gap-3"><div className="h-9 w-9 shrink-0 overflow-hidden rounded-md bg-slate-100">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={t.thumbnail} alt="" className="h-full w-full object-cover" /></div><span className="font-semibold text-slate-900">{t.provider}</span></div></td>
                  <td className="px-4 py-3 text-slate-700">{t.plan}</td>
                  <td className="px-4 py-3 font-semibold text-slate-900">{t.amount}</td>
                  <td className="px-4 py-3 text-slate-700">{t.txn}</td>
                  <td className="px-4 py-3 text-slate-700">{t.date}</td>
                  <td className="px-4 py-3"><span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">{t.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function KpiCard({ title, value, trend, trendUp, tone, Icon }: { title: string; value: number | string; trend: string; trendUp: boolean; tone: "blue" | "green" | "amber" | "violet" | "rose"; Icon: React.ComponentType<{ className?: string }>; }) {
  const iconWrap = tone === "blue" ? "bg-blue-100 text-blue-600" : tone === "green" ? "bg-emerald-100 text-emerald-600" : tone === "amber" ? "bg-amber-100 text-amber-700" : tone === "violet" ? "bg-violet-100 text-violet-600" : "bg-rose-100 text-rose-600";
  return (<div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm"><div className="flex items-start justify-between gap-2"><div className="min-w-0"><p className="text-xs font-medium text-slate-500">{title}</p><p className="mt-1 text-xl font-bold tracking-tight text-slate-900">{value}</p><p className={cn("mt-1 text-xs font-medium", trendUp ? "text-emerald-600" : "text-rose-600")}>{trendUp ? "▲" : "▼"} {trend}</p></div><div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-full", iconWrap)}><Icon className="h-4 w-4" /></div></div></div>);
}

function SumRow({ label, value, tone }: { label: string; value: string; tone: "green" | "amber" | "rose" | "blue" }) {
  const cls = tone === "green" ? "text-emerald-700" : tone === "amber" ? "text-amber-800" : tone === "rose" ? "text-rose-700" : "text-blue-700";
  return (<div className="flex items-center justify-between"><span className="text-slate-700">{label}</span><span className={cn("font-semibold", cls)}>{value}</span></div>);
}

function LineChart() {
  return (<svg viewBox="0 0 600 200" className="mt-4 h-44 w-full"><polyline fill="none" stroke="#0052FF" strokeWidth="2" points="0,170 60,150 120,160 180,130 240,110 300,90 360,80 420,70 480,60 540,50 600,40" /></svg>);
}

function BarChart() {
  const bars = Array.from({ length: 22 }, () => Math.random() * 110 + 40);
  return (<svg viewBox="0 0 600 200" className="mt-4 h-44 w-full">{bars.map((h, i) => (<rect key={i} x={i * 27 + 6} y={200 - h} width="20" height={h} fill="#3b82f6" rx="2" />))}</svg>);
}

function Donutized({ title, data, total, centerLabel }: { title: string; data: { label: string; value: number; percent: string; color: string }[]; total: number; centerLabel: string }) {
  const circumference = 2 * Math.PI * 50;
  let offset = 0;
  return (
    <Card className="bg-white">
      <div className="border-b border-slate-100 px-5 py-4"><h2 className="text-sm font-bold text-[#0a1628]">{title}</h2></div>
      <CardContent className="px-5 py-5">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
          <div className="relative">
            <svg viewBox="0 0 140 140" className="h-32 w-32 -rotate-90">
              <circle cx="70" cy="70" r="50" fill="none" stroke="#f1f5f9" strokeWidth="16" />
              {data.map((s, i) => {
                const len = (s.value / total) * circumference;
                const seg = <circle key={i} cx="70" cy="70" r="50" fill="none" stroke="currentColor" strokeWidth="16" strokeDasharray={`${len} ${circumference - len}`} strokeDashoffset={-offset} className={s.color.replace("bg-", "text-")} />;
                offset += len;
                return seg;
              })}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center"><span className="text-xl font-bold text-slate-900">{total}</span><span className="text-[10px] uppercase tracking-wide text-slate-500">{centerLabel}</span></div>
          </div>
          <div className="flex-1 space-y-2 text-sm">
            {data.map((s) => (<div key={s.label} className="flex items-center justify-between"><div className="flex items-center gap-2"><span className={cn("h-2.5 w-2.5 rounded-full", s.color)} /><span className="text-slate-700">{s.label}</span></div><span className="font-semibold text-slate-900">{s.value} ({s.percent})</span></div>))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}