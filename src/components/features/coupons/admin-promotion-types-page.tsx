"use client";

import * as React from "react";
import Link from "next/link";
import { CheckCircle2, ChevronRight, Edit2, Info, Lightbulb, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ADMIN_PROMOTION_TYPES, adminPromotionTypeStatusPillClass } from "@/lib/mock-admin-promotions";
import { cn } from "@/lib/utils";

export function AdminPromotionTypesPage() {
  const rows = ADMIN_PROMOTION_TYPES;

  return (
    <div className="mx-auto max-w-[1600px] animate-in fade-in-0 duration-300">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
        <div className="min-w-0 flex-1">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <nav className="flex flex-wrap items-center gap-1 text-sm text-slate-500">
                <Link href="/admin/dashboard" className="font-medium hover:text-[#0052FF]">Dashboard</Link>
                <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
                <Link href="/admin/coupons" className="font-medium hover:text-[#0052FF]">Coupons & Promotions</Link>
                <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
                <span className="font-semibold text-[#0052FF]">Promotion Types</span>
              </nav>
              <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#0a1628] lg:text-4xl">Promotion Types</h1>
              <p className="mt-1 text-sm text-slate-500">Promotion types help you create different kinds of offers and campaigns to attract and engage your customers.</p>
            </div>
            <Button asChild type="button" className="shrink-0 gap-2">
              <Link href="/admin/coupons/promotion-types/add"><Plus className="h-4 w-4" />Add Promotion Type</Link>
            </Button>
          </div>

          <div className="mt-6 overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/90 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    <th className="px-4 py-3">Type Name</th>
                    <th className="px-4 py-3">Description</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="w-32 px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {rows.map((row) => {
                    const Icon = row.icon;
                    return (
                      <tr key={row.id} className="transition hover:bg-slate-50/80">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className={cn("flex h-9 w-9 items-center justify-center rounded-lg", row.iconBg)}>
                              <Icon className={cn("h-4 w-4", row.iconColor)} />
                            </div>
                            <span className="font-semibold text-slate-900">{row.name}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-slate-600">{row.description}</td>
                        <td className="px-4 py-3">
                          <span className={cn("inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold", adminPromotionTypeStatusPillClass(row.status))}>{row.status}</span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="flex justify-end gap-1">
                            <button type="button" className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-[#0052FF] transition hover:bg-sky-50" aria-label="Edit">
                              <Edit2 className="h-4 w-4" />
                            </button>
                            <button type="button" className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-red-200 bg-red-50 text-red-600 transition hover:bg-red-100" aria-label="Delete">
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="flex flex-col gap-3 border-t border-slate-100 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-slate-600">Showing 1 to {rows.length} of {rows.length} results</p>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" type="button" disabled>Previous</Button>
                <Button size="sm" type="button" className="h-8 w-8 p-0">1</Button>
                <Button variant="outline" size="sm" type="button" disabled>Next</Button>
              </div>
            </div>
          </div>
        </div>

        <aside className="w-full shrink-0 lg:w-[340px]">
          <div className="sticky top-[84px] space-y-4">
            <Card className="bg-white">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                <h2 className="text-sm font-bold text-[#0a1628]">About Promotion Types</h2>
                <Info className="h-4 w-4 text-[#0052FF]" />
              </div>
              <CardContent className="px-5 py-5 text-sm leading-relaxed text-slate-600">
                Promotion types define the nature of your offers. You can use them while creating promotions to organize and manage campaigns better.
              </CardContent>
            </Card>

            <Card className="bg-white">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                <h2 className="text-sm font-bold text-[#0a1628]">Best Practices</h2>
                <Lightbulb className="h-4 w-4 text-amber-500" />
              </div>
              <CardContent className="space-y-3 px-5 py-5 text-sm text-slate-600">
                <Tip>Choose clear and relevant type names.</Tip>
                <Tip>Use the right type for your campaign to track performance accurately.</Tip>
                <Tip>Keep the list organized and up to date.</Tip>
                <Tip>Review and update types as your business grows.</Tip>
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

function Tip({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-2">
      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
      <span className="leading-relaxed">{children}</span>
    </div>
  );
}