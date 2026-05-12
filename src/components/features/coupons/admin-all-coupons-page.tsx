"use client";

import * as React from "react";
import Link from "next/link";
import {
  CalendarRange,
  ChevronRight,
  Download,
  Eye,
  Filter,
  MoreVertical,
  Plus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { SelectNative } from "@/components/ui/select-native";
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { TableRowActionMenuItem } from "@/components/common/table-row-action-menu-item";
import { AdminCouponDetailsDrawer } from "@/components/features/coupons/admin-coupon-details-drawer";
import {
  ADMIN_COUPON_KPI,
  MOCK_ADMIN_COUPONS,
  adminCouponStatusPillClass,
  type AdminCouponRow,
} from "@/lib/mock-admin-coupons";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 10;
const tabs = ["All Coupons", "Provider Coupons", "Platform Coupons"] as const;

export function AdminAllCouponsPage() {
  const total = 128;
  const [page, setPage] = React.useState(1);
  const [selected, setSelected] = React.useState<Set<string>>(new Set());
  const [drawerCoupon, setDrawerCoupon] = React.useState<AdminCouponRow | null>(null);
  const [activeTab, setActiveTab] = React.useState<typeof tabs[number]>("All Coupons");

  const rows = React.useMemo(() => {
    switch (activeTab) {
      case "Provider Coupons":
        return MOCK_ADMIN_COUPONS.filter((row) => row.scope === "Provider");
      case "Platform Coupons":
        return MOCK_ADMIN_COUPONS.filter((row) => row.scope === "Platform");
      default:
        return MOCK_ADMIN_COUPONS;
    }
  }, [activeTab]);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const start = (page - 1) * PAGE_SIZE + 1;
  const end = Math.min(page * PAGE_SIZE, total);

  const pageRows = rows.slice(0, PAGE_SIZE);

  const toggleAll = (checked: boolean) => {
    if (checked) setSelected(new Set(pageRows.map((r) => r.id)));
    else setSelected(new Set());
  };

  const toggleOne = (id: string, checked: boolean) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (checked) next.add(id);
      else next.delete(id);
      return next;
    });
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-6 pb-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <nav className="flex flex-wrap items-center gap-1 text-sm text-slate-500">
            <Link href="/admin/dashboard" className="font-medium hover:text-[#0052FF]">
              Dashboard
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
            <span className="font-medium text-slate-600">Coupons & Promotions</span>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
            <span className="font-semibold text-[#0052FF]">All Coupons</span>
          </nav>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#0a1628] lg:text-4xl">
            Coupons & Promotions
          </h1>
        </div>
        <Button asChild type="button" className="shrink-0 gap-2">
          <Link href="/admin/coupons/add">
            <Plus className="h-4 w-4" />
            Add Coupon
          </Link>
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {ADMIN_COUPON_KPI.map((metric) => (
          <div key={metric.title} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold text-slate-500">{metric.title}</p>
            <p className="mt-3 text-2xl font-semibold text-slate-900">{metric.value}</p>
            <p className="mt-2 text-sm text-slate-500">{metric.detail}</p>
          </div>
        ))}
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-3 border-b border-slate-200/80 pb-4">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm transition",
                activeTab === tab
                  ? "border-[#0052FF] bg-[#F0F5FF] text-[#0052FF]"
                  : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-800"
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="mt-4 grid gap-3 lg:grid-cols-[minmax(220px,1fr)_240px_240px] xl:grid-cols-[minmax(320px,1fr)_240px_240px]">
          <Input placeholder="Search by coupon name or code..." className="border-slate-200 bg-slate-50" />
          <SelectNative defaultValue="" placeholder="All Providers" className="w-full">
            <option value="">All Providers</option>
            <option value="desert">Desert Safari Adventures</option>
            <option value="oceanic">Oceanic Travels</option>
            <option value="mountain">Mountain Explorers</option>
            <option value="city">City Lights Tours</option>
            <option value="adventure">Adventure Seekers</option>
          </SelectNative>
          <SelectNative defaultValue="" placeholder="All Types" className="w-full">
            <option value="">All Types</option>
            <option value="percentage">Percentage</option>
            <option value="fixed">Fixed Amount</option>
          </SelectNative>
          <SelectNative defaultValue="" placeholder="All Statuses" className="w-full">
            <option value="">All Statuses</option>
            <option value="active">Active</option>
            <option value="expired">Expired</option>
            <option value="scheduled">Scheduled</option>
          </SelectNative>
          <div className="relative min-w-[220px] lg:col-span-2 xl:col-span-1">
            <CalendarRange className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input readOnly placeholder="Select Date Range" className="cursor-pointer pl-9 border-slate-200 bg-slate-50" />
          </div>
          <div className="flex flex-wrap gap-2 justify-end">
            <Button variant="outline" type="button" className="border-slate-200 bg-white text-slate-700">
              <Download className="h-4 w-4" />
              Export
            </Button>
            <Button type="button" className="gap-2">
              <Filter className="h-4 w-4" />
              Filters
            </Button>
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1260px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/90 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <th className="w-12 px-4 py-3 text-left">
                  <Checkbox
                    checked={pageRows.length > 0 && selected.size === pageRows.length}
                    onCheckedChange={(value) => toggleAll(value === true)}
                    aria-label="Select all"
                  />
                </th>
                <th className="px-4 py-3">Coupon Code</th>
                <th className="px-4 py-3">Coupon Name</th>
                <th className="px-4 py-3">Provider</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Discount</th>
                <th className="px-4 py-3">Usage</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Valid Period</th>
                <th className="px-4 py-3">Created At</th>
                <th className="w-16 px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {pageRows.map((row) => (
                <tr
                  key={row.id}
                  className="cursor-pointer transition hover:bg-slate-50"
                  onClick={() => setDrawerCoupon(row)}
                >
                  <td className="px-4 py-3" onClick={(event) => event.stopPropagation()}>
                    <Checkbox
                      checked={selected.has(row.id)}
                      onCheckedChange={(value) => toggleOne(row.id, value === true)}
                      aria-label={`Select ${row.code}`}
                    />
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 font-semibold text-slate-900">{row.code}</td>
                  <td className="px-4 py-3 text-slate-800">{row.name}</td>
                  <td className="px-4 py-3 text-slate-700">{row.provider}</td>
                  <td className="px-4 py-3 text-slate-700">{row.type}</td>
                  <td className="px-4 py-3 text-slate-700">{row.discount}</td>
                  <td className="px-4 py-3">
                    <div className="max-w-[200px]">
                      <div className="mb-2 flex items-center justify-between text-xs text-slate-500">
                        <span>{row.usageUsed} / {row.usageTotal}</span>
                        <span>{row.usagePercent}% used</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                        <div className="h-full rounded-full bg-[#0052FF]" style={{ width: `${row.usagePercent}%` }} />
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={cn("inline-flex rounded-full px-2.5 py-1 text-xs font-semibold", adminCouponStatusPillClass(row.status))}>
                      {row.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-700">
                    <div className="flex flex-col gap-1">
                      <span>{row.validFrom}</span>
                      <span>{row.validTo}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-700">{row.createdDate}<span className="block text-xs text-slate-500">{row.createdTime}</span></td>
                  <td className="px-4 py-3 text-right" onClick={(event) => event.stopPropagation()}>
                    <div className="flex justify-end">
                      <DropdownMenu modal={false}>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-9 w-9 shrink-0 text-slate-600"
                            type="button"
                            aria-label="Row actions"
                            onPointerDown={(event) => event.stopPropagation()}
                          >
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" sideOffset={4} className="min-w-[180px]">
                          <TableRowActionMenuItem
                            icon={Eye}
                            variant="primary"
                            onSelect={() => setDrawerCoupon(row)}
                          >
                            View details
                          </TableRowActionMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-3 border-t border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-600">
            Showing {start} to {end} of {total} coupons
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              type="button"
              size="sm"
              onClick={() => setPage((prev) => Math.max(1, prev - 1))}
              disabled={page === 1}
            >
              Previous
            </Button>
            <span className="text-sm text-slate-700">{page} / {totalPages}</span>
            <Button
              variant="outline"
              type="button"
              size="sm"
              onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
              disabled={page === totalPages}
            >
              Next
            </Button>
          </div>
        </div>
      </div>

      <AdminCouponDetailsDrawer coupon={drawerCoupon} onClose={() => setDrawerCoupon(null)} />
    </div>
  );
}
