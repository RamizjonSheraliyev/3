"use client";

import * as React from "react";
import Link from "next/link";
import { Check, ChevronRight, Crown, Edit2, MoreVertical, Plus, Search, Trash2, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { TableRowActionMenuItem } from "@/components/common/table-row-action-menu-item";
import { ADMIN_PLANS, ADMIN_PLANS_KPI } from "@/lib/mock-admin-subscriptions";
import { cn } from "@/lib/utils";

export function AdminSubscriptionPlansPage() {
  return (
    <div className="mx-auto max-w-[1600px] animate-in fade-in-0 duration-300">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-6">
        <div className="min-w-0 flex-1 space-y-6 pb-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-[#0052FF] lg:text-4xl">Plans & Packages</h1>
              <nav className="mt-1 flex flex-wrap items-center gap-1 text-sm text-slate-500">
                <Link href="/admin/dashboard" className="font-medium hover:text-[#0052FF]">Dashboard</Link>
                <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
                <Link href="/admin/subscriptions" className="font-medium hover:text-[#0052FF]">Subscriptions</Link>
                <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
                <span className="font-medium text-slate-600">Plans & Packages</span>
              </nav>
              <p className="mt-2 text-sm text-slate-500">Create and manage subscription plans and packages for providers.</p>
            </div>
            <Button asChild type="button" className="shrink-0 gap-2"><Link href="/admin/subscriptions/plans/create"><Plus className="h-4 w-4" />Create New Plan</Link></Button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
            <KpiCard title="Total Plans" value={ADMIN_PLANS_KPI.totalPlans.value} trend={ADMIN_PLANS_KPI.totalPlans.trend} tone="blue" Icon={Crown} />
            <KpiCard title="Active Plans" value={ADMIN_PLANS_KPI.activePlans.value} trend={ADMIN_PLANS_KPI.activePlans.trend} tone="green" Icon={Crown} />
            <KpiCard title="Total Providers" value={ADMIN_PLANS_KPI.totalProviders.value} trend={ADMIN_PLANS_KPI.totalProviders.trend} tone="violet" Icon={Users} />
            <KpiCard title="Total Subscribers" value={ADMIN_PLANS_KPI.totalSubscribers.value.toLocaleString()} trend={ADMIN_PLANS_KPI.totalSubscribers.trend} tone="amber" Icon={Users} />
            <KpiCard title="Monthly Recurring Revenue" value={ADMIN_PLANS_KPI.mrr.value} trend={ADMIN_PLANS_KPI.mrr.trend} tone="rose" Icon={Crown} />
          </div>

          <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm">
            <div className="relative max-w-md">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <Input placeholder="Search plans..." className="border-slate-200 bg-white pl-9" />
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1180px] text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/90 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    <th className="px-4 py-3">Plan Details</th>
                    <th className="px-4 py-3">Features</th>
                    <th className="px-4 py-3">Pricing</th>
                    <th className="px-4 py-3">Providers</th>
                    <th className="px-4 py-3">Subscribers</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="w-16 px-4 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {ADMIN_PLANS.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-50/80">
                      <td className="px-4 py-3 align-top">
                        <div className="flex items-start gap-3">
                          <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-lg", p.iconBg)}><Crown className={cn("h-5 w-5", p.iconColor)} /></div>
                          <div>
                            <p className="font-semibold text-slate-900">{p.name}</p>
                            <p className="mt-0.5 text-xs leading-relaxed text-slate-500">{p.description}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 align-top">
                        <ul className="space-y-1 text-xs text-slate-700">
                          {p.features.map((f) => (<li key={f} className="flex items-center gap-1.5"><Check className="h-3 w-3 text-emerald-600" />{f}</li>))}
                        </ul>
                      </td>
                      <td className="px-4 py-3 align-top"><p className="font-bold text-slate-900">AED {p.price.toLocaleString()}</p><p className="text-xs text-slate-500">/ {p.cycle}</p></td>
                      <td className="px-4 py-3 align-top">{p.providers}<p className="text-xs text-slate-500">Providers</p></td>
                      <td className="px-4 py-3 align-top">{p.subscribers}<p className="text-xs text-slate-500">Subscribers</p></td>
                      <td className="px-4 py-3 align-top"><span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">{p.status}</span></td>
                      <td className="px-4 py-3 text-right align-top">
                        <DropdownMenu modal={false}>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0 border border-slate-200 bg-white text-slate-600 hover:bg-slate-50" type="button" aria-label="More"><MoreVertical className="h-4 w-4" /></Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" sideOffset={4} className="min-w-[180px]">
                            <TableRowActionMenuItem icon={Edit2} variant="primary">Edit plan</TableRowActionMenuItem>
                            <TableRowActionMenuItem icon={Trash2} variant="destructive">Delete plan</TableRowActionMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <aside className="w-full shrink-0 lg:w-[320px]">
          <div className="sticky top-[84px] space-y-4">
            <Card className="bg-white">
              <div className="border-b border-slate-100 px-5 py-4"><h2 className="text-sm font-bold text-[#0a1628]">Plan Summary</h2></div>
              <CardContent className="space-y-3 px-5 py-5 text-sm">
                <Row label="Active Plans" value="4" />
                <Row label="Inactive Plans" value="0" />
                <Row label="Total Providers" value="24" />
                <Row label="Total Subscribers" value="1,245" />
                <div className="flex items-center justify-between border-t border-slate-100 pt-3"><span className="text-xs font-medium text-slate-500">Monthly Recurring Revenue</span><span className="font-bold text-[#0052FF]">AED 18,560</span></div>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <div className="border-b border-slate-100 px-5 py-4"><h2 className="text-sm font-bold text-[#0a1628]">Popular Plan</h2></div>
              <CardContent className="space-y-3 px-5 py-5 text-sm">
                {ADMIN_PLANS.map((p, i) => (<div key={p.id} className="flex items-center justify-between"><div className="flex items-center gap-2"><span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-blue-50 text-xs font-bold text-[#0052FF]">{i + 1}</span><span className="text-slate-700">{p.name}</span></div><span className="text-xs font-semibold text-slate-700">{p.subscribers}</span></div>))}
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

function KpiCard({ title, value, trend, tone, Icon }: { title: string; value: number | string; trend: string; tone: "blue" | "green" | "amber" | "violet" | "rose"; Icon: React.ComponentType<{ className?: string }>; }) {
  const iconWrap = tone === "blue" ? "bg-blue-100 text-blue-600" : tone === "green" ? "bg-emerald-100 text-emerald-600" : tone === "amber" ? "bg-amber-100 text-amber-700" : tone === "violet" ? "bg-violet-100 text-violet-600" : "bg-rose-100 text-rose-600";
  return (<div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm"><div className="flex items-start justify-between gap-2"><div className="min-w-0"><p className="text-xs font-medium text-slate-500">{title}</p><p className="mt-1 text-xl font-bold tracking-tight text-slate-900">{value}</p><p className="mt-1 text-xs font-medium text-slate-500">{trend}</p></div><div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-full", iconWrap)}><Icon className="h-4 w-4" /></div></div></div>);
}

function Row({ label, value }: { label: string; value: string }) {
  return (<div className="flex items-center justify-between"><span className="text-slate-700">{label}</span><span className="font-semibold text-slate-900">{value}</span></div>);
}