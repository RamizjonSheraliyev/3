"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronRight, CreditCard, Edit2, Eye, Filter, History, MoreVertical, Pause, PieChart, Plus, Power, Receipt, Search, Trash2, Users } from "lucide-react";
import { AdminRightDrawer } from "@/components/common/admin-right-drawer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SelectNative } from "@/components/ui/select-native";
import {
  ADMIN_AD_PROVIDERS,
  ADMIN_AD_PROVIDERS_KPI,
  adminAdProviderPlanPillClass,
  adminAdProviderStatusPillClass,
  type AdminAdProvider,
} from "@/lib/mock-admin-advertising";
import { cn } from "@/lib/utils";

export function AdminAdvertisingProvidersPage() {
  const rows = ADMIN_AD_PROVIDERS;
  const [drawer, setDrawer] = React.useState<AdminAdProvider | null>(null);

  return (
    <div className="mx-auto max-w-[1600px] space-y-6 pb-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-[#0052FF] lg:text-4xl">Advertising Providers</h1>
        <nav className="mt-1 flex flex-wrap items-center gap-1 text-sm text-slate-500">
          <Link href="/admin/dashboard" className="font-medium hover:text-[#0052FF]">Dashboard</Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
          <Link href="/admin/advertising" className="font-medium hover:text-[#0052FF]">Advertising</Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
          <span className="font-medium text-slate-600">Providers</span>
        </nav>
        <p className="mt-2 text-sm text-slate-500">Manage all advertising providers on the platform. View their ad performance, status, and account details.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <KpiCard title="Total Providers" value={ADMIN_AD_PROVIDERS_KPI.total.value} trend={ADMIN_AD_PROVIDERS_KPI.total.trend} trendUp tone="blue" Icon={Users} />
        <KpiCard title="Active Providers" value={ADMIN_AD_PROVIDERS_KPI.active.value} trend={ADMIN_AD_PROVIDERS_KPI.active.trend} trendUp tone="green" Icon={Power} />
        <KpiCard title="Total Ads" value={ADMIN_AD_PROVIDERS_KPI.totalAds.value} trend={ADMIN_AD_PROVIDERS_KPI.totalAds.trend} trendUp tone="violet" Icon={PieChart} />
        <KpiCard title="Total Spend (AED)" value={ADMIN_AD_PROVIDERS_KPI.spend.value} trend={ADMIN_AD_PROVIDERS_KPI.spend.trend} trendUp tone="amber" Icon={Receipt} />
        <KpiCard title="Avg. CTR" value={ADMIN_AD_PROVIDERS_KPI.avgCtr.value} trend={ADMIN_AD_PROVIDERS_KPI.avgCtr.trend} trendUp tone="rose" Icon={PieChart} />
      </div>

      <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-center">
          <div className="relative min-w-[260px] flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input placeholder="Search providers by name, email or phone..." className="border-slate-200 bg-white pl-9" />
          </div>
          <SelectNative className="lg:w-36" defaultValue=""><option value="">All Status</option><option value="active">Active</option><option value="paused">Paused</option><option value="inactive">Inactive</option></SelectNative>
          <SelectNative className="lg:w-36" defaultValue=""><option value="">All Plans</option><option value="premium">Premium</option><option value="standard">Standard</option><option value="basic">Basic</option></SelectNative>
          <SelectNative className="lg:w-40" defaultValue=""><option value="">All Countries</option><option value="uae">UAE</option></SelectNative>
          <Button variant="outline" type="button" className="border-slate-200 bg-white"><Filter className="h-4 w-4" />Filters</Button>
          <Button type="button" className="gap-2 lg:ml-auto"><Plus className="h-4 w-4" />Add Provider</Button>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1180px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/90 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <th className="px-4 py-3">Provider</th>
                <th className="px-4 py-3">Contact</th>
                <th className="px-4 py-3">Plan</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Total Ads</th>
                <th className="px-4 py-3">Total Spend (AED)</th>
                <th className="px-4 py-3">Avg. CTR</th>
                <th className="whitespace-nowrap px-4 py-3">Joined On</th>
                <th className="w-24 px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((row) => (
                <tr key={row.id} className="cursor-pointer transition hover:bg-slate-50/80" onClick={() => setDrawer(row)}>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-slate-100">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={row.thumbnail} alt="" className="h-full w-full object-cover" />
                      </div>
                      <div><p className="font-semibold text-slate-900">{row.name}</p><p className="text-xs text-slate-500">{row.location}</p></div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-700"><div className="text-xs">{row.email}</div><div className="text-xs text-slate-500">{row.phone}</div></td>
                  <td className="px-4 py-3"><span className={cn("inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold", adminAdProviderPlanPillClass(row.plan))}>{row.plan}</span></td>
                  <td className="px-4 py-3"><span className={cn("inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold", adminAdProviderStatusPillClass(row.status))}>{row.status}</span></td>
                  <td className="px-4 py-3 font-semibold text-slate-700">{row.totalAds}</td>
                  <td className="px-4 py-3 font-semibold text-slate-900">{row.totalSpend.toLocaleString()}</td>
                  <td className="px-4 py-3 text-slate-700">{row.avgCtr}</td>
                  <td className="px-4 py-3 text-slate-600">{row.joinedOn}</td>
                  <td className="px-4 py-3 text-right" onClick={(e) => e.stopPropagation()}>
                    <div className="flex justify-end gap-1">
                      <button
                        className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-[#0052FF] hover:bg-sky-50"
                        aria-label="View"
                        onClick={() => setDrawer(row)}
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                        aria-label="More"
                        onClick={() => setDrawer(row)}
                      >
                        <MoreVertical className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3 text-xs text-slate-600">
          <span>Showing 1 to 8 of 124 results</span>
          <div className="flex items-center gap-1">
            <Button variant="outline" size="sm" type="button" disabled>‹</Button>
            {[1, 2, 3].map((n) => (<Button key={n} variant={n === 1 ? "default" : "outline"} size="sm" type="button" className="h-8 w-8 p-0">{n}</Button>))}
            <span>...</span>
            <Button variant="outline" size="sm" type="button" className="h-8 w-8 p-0">16</Button>
            <Button variant="outline" size="sm" type="button">Next ›</Button>
          </div>
        </div>
      </div>

      <ProviderActionsDrawer provider={drawer} onClose={() => setDrawer(null)} />
    </div>
  );
}

function ProviderActionsDrawer({ provider, onClose }: { provider: AdminAdProvider | null; onClose: () => void }) {
  if (!provider) return null;
  return (
    <AdminRightDrawer open={!!provider} onClose={onClose} title="Provider Actions">
      <div className="space-y-5">
        <div className="flex items-center gap-3 rounded-lg border border-slate-100 bg-slate-50/60 p-3">
          <div className="h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-slate-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={provider.thumbnail} alt="" className="h-full w-full object-cover" />
          </div>
          <div className="min-w-0"><p className="truncate font-semibold text-slate-900">{provider.name}</p><p className="truncate text-xs text-slate-500">{provider.location}</p></div>
          <span className={cn("ml-auto inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold", adminAdProviderStatusPillClass(provider.status))}>{provider.status}</span>
        </div>

        <Section title="View & Manage">
          <ActionItem Icon={Eye} title="View Profile" desc="View provider details and account information" />
          <ActionItem Icon={PieChart} title="View Ads" desc="View all ads created by this provider" />
          <ActionItem Icon={Receipt} title="Performance Report" desc="See detailed performance and analytics" />
        </Section>

        <Section title="Account Management">
          <ActionItem Icon={Edit2} title="Edit Provider" desc="Update provider information" />
          <ActionItem Icon={CreditCard} title="Plan & Billing" desc="View plan details and billing history" />
          <ActionItem Icon={History} title="Payment History" desc="View all transactions and payments" />
        </Section>

        <Section title="Status Management">
          <ActionItem Icon={Pause} title="Pause Provider" desc="Temporarily pause all ads by this provider" tone="amber" />
          <ActionItem Icon={Power} title="Deactivate Provider" desc="Deactivate provider account and ads" tone="rose" />
          <ActionItem Icon={Trash2} title="Delete Provider" desc="Permanently remove provider and all data" tone="danger" />
        </Section>
      </div>
    </AdminRightDrawer>
  );
}

function KpiCard({ title, value, trend, trendUp, tone, Icon }: { title: string; value: number | string; trend: string; trendUp: boolean; tone: "blue" | "green" | "amber" | "violet" | "rose"; Icon: React.ComponentType<{ className?: string }>; }) {
  const iconWrap = tone === "blue" ? "bg-blue-100 text-blue-600" : tone === "green" ? "bg-emerald-100 text-emerald-600" : tone === "amber" ? "bg-amber-100 text-amber-700" : tone === "violet" ? "bg-violet-100 text-violet-600" : "bg-rose-100 text-rose-600";
  return (
    <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs font-medium text-slate-500">{title}</p>
          <p className="mt-1 text-2xl font-bold tracking-tight text-slate-900">{value}</p>
          <p className={cn("mt-1 text-xs font-medium", trendUp ? "text-emerald-600" : "text-rose-600")}>{trendUp ? "▲" : "▼"} {trend}</p>
        </div>
        <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-full", iconWrap)}><Icon className="h-4 w-4" /></div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (<section><h4 className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500">{title}</h4><div className="space-y-2">{children}</div></section>);
}

function ActionItem({ Icon, title, desc, tone = "primary" }: { Icon: React.ComponentType<{ className?: string }>; title: string; desc: string; tone?: "primary" | "amber" | "rose" | "danger" }) {
  return (
    <button type="button" className={cn("flex w-full items-start gap-3 rounded-lg border px-3 py-2.5 text-left text-sm transition", tone === "primary" && "border-slate-200 bg-white hover:bg-sky-50/40", tone === "amber" && "border-amber-200 bg-amber-50/60 hover:bg-amber-50", tone === "rose" && "border-rose-200 bg-rose-50/60 hover:bg-rose-50", tone === "danger" && "border-red-200 bg-red-50/60 hover:bg-red-50")}>
      <Icon className={cn("mt-0.5 h-4 w-4 shrink-0", tone === "primary" ? "text-[#0052FF]" : tone === "amber" ? "text-amber-600" : tone === "rose" ? "text-rose-600" : "text-red-600")} />
      <div className="min-w-0 flex-1"><p className={cn("text-sm font-semibold", tone === "danger" ? "text-red-700" : tone === "rose" ? "text-rose-700" : tone === "amber" ? "text-amber-800" : "text-slate-800")}>{title}</p><p className="mt-0.5 text-xs text-slate-500">{desc}</p></div>
    </button>
  );
}