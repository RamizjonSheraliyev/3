"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronRight, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  ADMIN_SUBSCRIPTION_PROVIDERS,
  adminPlanTypePillClass,
  adminSubscriptionStatusPillClass,
} from "@/lib/mock-admin-subscriptions";
import { cn } from "@/lib/utils";

export function AdminSubscribersPage() {
  return (
    <div className="mx-auto max-w-[1600px] space-y-6 pb-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-[#0052FF] lg:text-4xl">Subscribers</h1>
        <nav className="mt-1 flex flex-wrap items-center gap-1 text-sm text-slate-500">
          <Link href="/admin/dashboard" className="font-medium hover:text-[#0052FF]">Dashboard</Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
          <Link href="/admin/subscriptions" className="font-medium hover:text-[#0052FF]">Subscriptions</Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
          <span className="font-medium text-slate-600">Subscribers</span>
        </nav>
        <p className="mt-2 text-sm text-slate-500">View all subscribers across your subscription plans.</p>
      </div>

      <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm">
        <div className="relative max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input placeholder="Search subscribers..." className="border-slate-200 bg-white pl-9" />
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/90 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <th className="px-4 py-3">Subscriber</th>
                <th className="px-4 py-3">Plan</th>
                <th className="px-4 py-3">Plan Type</th>
                <th className="px-4 py-3">Start Date</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {ADMIN_SUBSCRIPTION_PROVIDERS.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50/80">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 shrink-0 overflow-hidden rounded-md bg-slate-100">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={r.thumbnail} alt="" className="h-full w-full object-cover" /></div>
                      <div><p className="font-semibold text-slate-900">{r.provider}</p><p className="text-xs text-slate-500">{r.email}</p></div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-700">{r.plan}</td>
                  <td className="px-4 py-3"><span className={cn("inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold", adminPlanTypePillClass(r.planType))}>{r.planType}</span></td>
                  <td className="px-4 py-3 text-slate-700">{r.startDate}</td>
                  <td className="px-4 py-3"><span className={cn("inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold", adminSubscriptionStatusPillClass(r.status))}>{r.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}