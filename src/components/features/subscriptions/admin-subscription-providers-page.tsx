"use client";

import * as React from "react";
import Link from "next/link";
import { Ban, ChevronRight, Download, Edit2, Eye, FileText, Filter, History, MoreVertical, Repeat, Search, Send, Users, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { SelectNative } from "@/components/ui/select-native";
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { TableRowActionMenuItem } from "@/components/common/table-row-action-menu-item";
import {
  ADMIN_SUBSCRIPTIONS_OVERVIEW_KPI,
  ADMIN_SUBSCRIPTION_PROVIDERS,
  adminPlanTypePillClass,
  adminSubscriptionStatusPillClass,
} from "@/lib/mock-admin-subscriptions";
import { cn } from "@/lib/utils";

export function AdminSubscriptionProvidersPage() {
  const rows = ADMIN_SUBSCRIPTION_PROVIDERS;

  return (
    <div className="mx-auto max-w-[1600px] animate-in fade-in-0 duration-300">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-6">
        <div className="min-w-0 flex-1 space-y-6 pb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-[#0052FF] lg:text-4xl">Providers with Active Subscription</h1>
            <nav className="mt-1 flex flex-wrap items-center gap-1 text-sm text-slate-500">
              <Link href="/admin/dashboard" className="font-medium hover:text-[#0052FF]">Dashboard</Link>
              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
              <Link href="/admin/subscriptions" className="font-medium hover:text-[#0052FF]">Subscriptions</Link>
              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
              <span className="font-medium text-slate-600">Providers</span>
            </nav>
            <p className="mt-2 text-sm text-slate-500">View all providers who have purchased a subscription plan from us and their active plans.</p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
            <KpiCard title="Total Providers" value={ADMIN_SUBSCRIPTIONS_OVERVIEW_KPI.totalProviders.value} trend={ADMIN_SUBSCRIPTIONS_OVERVIEW_KPI.totalProviders.trend} trendUp tone="blue" Icon={Users} />
            <KpiCard title="Active Subscriptions" value={ADMIN_SUBSCRIPTIONS_OVERVIEW_KPI.activeSubscriptions.value} trend={ADMIN_SUBSCRIPTIONS_OVERVIEW_KPI.activeSubscriptions.trend} trendUp tone="green" Icon={Users} />
            <KpiCard title="Expiring Soon" value={ADMIN_SUBSCRIPTIONS_OVERVIEW_KPI.expiringSoon.value} trend={ADMIN_SUBSCRIPTIONS_OVERVIEW_KPI.expiringSoon.trend} trendUp={false} tone="amber" Icon={Users} />
            <KpiCard title="Expired Subscriptions" value={ADMIN_SUBSCRIPTIONS_OVERVIEW_KPI.expiredSubscriptions.value} trend={ADMIN_SUBSCRIPTIONS_OVERVIEW_KPI.expiredSubscriptions.trend} trendUp={false} tone="rose" Icon={XCircle} />
            <KpiCard title="Monthly Recurring Revenue" value={ADMIN_SUBSCRIPTIONS_OVERVIEW_KPI.mrr.value} trend={ADMIN_SUBSCRIPTIONS_OVERVIEW_KPI.mrr.trend} trendUp tone="violet" Icon={Users} />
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

          <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm">
            <div className="border-b border-slate-100 px-4 py-3"><h3 className="text-sm font-bold text-[#0a1628]">Providers</h3></div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1280px] text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/90 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    <th className="px-4 py-3">Provider</th>
                    <th className="px-4 py-3">Plan</th>
                    <th className="px-4 py-3">Plan Type</th>
                    <th className="px-4 py-3">Price (AED)</th>
                    <th className="px-4 py-3">Billing Cycle</th>
                    <th className="px-4 py-3">Start Date</th>
                    <th className="px-4 py-3">Next Renewal</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Action</th>
                    <th className="w-12 px-4 py-3 text-right"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {rows.map((r) => (
                    <tr key={r.id} className="hover:bg-slate-50/80">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-slate-100">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={r.thumbnail} alt="" className="h-full w-full object-cover" /></div>
                          <div><p className="font-semibold text-slate-900">{r.provider}</p><p className="text-xs text-slate-500">{r.email}</p></div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-slate-700">{r.plan}</td>
                      <td className="px-4 py-3"><span className={cn("inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold", adminPlanTypePillClass(r.planType))}>{r.planType}</span></td>
                      <td className="px-4 py-3 font-semibold text-slate-900">AED {r.price.toLocaleString()}</td>
                      <td className="px-4 py-3 text-slate-700">{r.billingCycle}</td>
                      <td className="px-4 py-3 text-slate-700">{r.startDate}</td>
                      <td className="px-4 py-3 text-slate-700"><p>{r.nextRenewal}</p><p className="text-xs text-slate-500">({r.renewalNote})</p></td>
                      <td className="px-4 py-3"><span className={cn("inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold", adminSubscriptionStatusPillClass(r.status))}>{r.status}</span></td>
                      <td className="px-4 py-3"><button className="text-xs font-semibold text-[#0052FF] hover:underline">View Details</button></td>
                      <td className="px-4 py-3 text-right">
                        <DropdownMenu modal={false}>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0 border border-slate-200 bg-white text-slate-600 hover:bg-slate-50" type="button" aria-label="More"><MoreVertical className="h-4 w-4" /></Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" sideOffset={4} className="min-w-[200px]">
                            <TableRowActionMenuItem icon={Eye} variant="primary">View Details</TableRowActionMenuItem>
                            <TableRowActionMenuItem icon={Edit2} variant="primary">Edit Plan</TableRowActionMenuItem>
                            <TableRowActionMenuItem icon={Repeat} variant="primary">Change Plan</TableRowActionMenuItem>
                            <TableRowActionMenuItem icon={FileText} variant="primary">View Invoices</TableRowActionMenuItem>
                            <TableRowActionMenuItem icon={History} variant="primary">Payment History</TableRowActionMenuItem>
                            <TableRowActionMenuItem icon={Send} variant="primary">Send Reminder</TableRowActionMenuItem>
                            <TableRowActionMenuItem icon={Ban} variant="destructive">Cancel Subscription</TableRowActionMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3 text-xs text-slate-600">
              <span>Showing 1 to 8 of 24 providers</span>
              <div className="flex items-center gap-1"><Button variant="outline" size="sm" type="button" disabled>‹</Button>{[1, 2, 3].map((n) => (<Button key={n} variant={n === 1 ? "default" : "outline"} size="sm" type="button" className="h-8 w-8 p-0">{n}</Button>))}<Button variant="outline" size="sm" type="button">›</Button></div>
            </div>
          </div>
        </div>

        <aside className="w-full shrink-0 lg:w-[320px]">
          <div className="sticky top-[84px] space-y-4">
            <Card className="bg-white">
              <div className="border-b border-slate-100 px-5 py-4"><h2 className="text-sm font-bold text-[#0a1628]">Subscription Summary</h2></div>
              <CardContent className="space-y-3 px-5 py-5 text-sm">
                <Row label="Active Subscriptions" value="24" />
                <Row label="Expiring Soon" value="3" />
                <Row label="Expired Subscriptions" value="0" />
                <Row label="Total Providers" value="24" />
                <div className="flex items-center justify-between border-t border-slate-100 pt-3"><span className="text-xs font-medium text-slate-500">Monthly Recurring Revenue</span><span className="font-bold text-[#0052FF]">AED 18,560</span></div>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <div className="border-b border-slate-100 px-5 py-4"><h2 className="text-sm font-bold text-[#0a1628]">Popular Plans</h2></div>
              <CardContent className="space-y-3 px-5 py-5 text-sm">
                {[
                  { rank: 1, name: "Premium Listing", subs: 8 },
                  { rank: 2, name: "Business Listing", subs: 8 },
                  { rank: 3, name: "Featured Listing", subs: 5 },
                  { rank: 4, name: "Basic Listing", subs: 3 },
                ].map((p) => (
                  <div key={p.name} className="flex items-center justify-between"><div className="flex items-center gap-2"><span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-blue-50 text-xs font-bold text-[#0052FF]">{p.rank}</span><span className="text-slate-700">{p.name}</span></div><span className="text-xs font-semibold text-slate-700">{p.subs}</span></div>
                ))}
              </CardContent>
            </Card>

            <div className="rounded-xl border border-sky-100 bg-sky-50/60 p-4 text-xs text-sky-900/80">
              <p className="font-semibold text-sky-800">Need Help?</p>
              <p className="mt-1 leading-relaxed">Our support team is here to help you.</p>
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

function Row({ label, value }: { label: string; value: string }) {
  return (<div className="flex items-center justify-between"><span className="text-slate-700">{label}</span><span className="font-semibold text-slate-900">{value}</span></div>);
}