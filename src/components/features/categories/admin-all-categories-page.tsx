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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { TableRowActionMenuItem } from "@/components/common/table-row-action-menu-item";
import { cn } from "@/lib/utils";
import {
  ADMIN_CATEGORIES_TOTAL,
  ADMIN_CATEGORY_KPI,
  MOCK_ADMIN_CATEGORIES,
  adminCategoryStatusPillClass,
  type AdminCategoryRow,
} from "@/lib/mock-admin-categories";
import { AdminCategoryDetailsDrawer } from "@/components/features/categories/admin-category-details-drawer";

const PAGE_SIZE = 10;

export function AdminAllCategoriesPage() {
  const total = ADMIN_CATEGORIES_TOTAL;
  const [page, setPage] = React.useState(1);
  const [selected, setSelected] = React.useState<Set<string>>(new Set());
  const [drawerCategory, setDrawerCategory] = React.useState<AdminCategoryRow | null>(null);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const start = (page - 1) * PAGE_SIZE + 1;
  const end = Math.min(page * PAGE_SIZE, total);
  const rows = React.useMemo(() => MOCK_ADMIN_CATEGORIES.slice(0, PAGE_SIZE), []);

  const toggleAll = (checked: boolean) => {
    if (checked) setSelected(new Set(rows.map((r) => r.id)));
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
            <span className="font-medium text-slate-600">Categories</span>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
            <span className="font-semibold text-[#0052FF]">All Categories</span>
          </nav>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#0a1628] lg:text-4xl">
            Categories
          </h1>
        </div>
        <Button asChild type="button" className="shrink-0">
          <Link href="/admin/categories/add">
            <Plus className="h-4 w-4" />
            Add Category
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <KpiCard
          title="Total Categories"
          value={ADMIN_CATEGORY_KPI.total.value}
          trend={ADMIN_CATEGORY_KPI.total.trend}
          trendUp={ADMIN_CATEGORY_KPI.total.trendUp}
          tone="blue"
        />
        <KpiCard
          title="Active Categories"
          value={ADMIN_CATEGORY_KPI.active.value}
          trend={ADMIN_CATEGORY_KPI.active.trend}
          trendUp={ADMIN_CATEGORY_KPI.active.trendUp}
          tone="green"
        />
        <KpiCard
          title="Inactive Categories"
          value={ADMIN_CATEGORY_KPI.inactive.value}
          trend={ADMIN_CATEGORY_KPI.inactive.trend}
          trendUp={ADMIN_CATEGORY_KPI.inactive.trendUp}
          tone="orange"
        />
        <KpiCard
          title="Featured Categories"
          value={ADMIN_CATEGORY_KPI.featured.value}
          trend={ADMIN_CATEGORY_KPI.featured.trend}
          trendUp={ADMIN_CATEGORY_KPI.featured.trendUp}
          tone="violet"
        />
        <KpiCard
          title="Category Requests"
          value={ADMIN_CATEGORY_KPI.requests.value}
          trend={ADMIN_CATEGORY_KPI.requests.trend}
          trendUp={ADMIN_CATEGORY_KPI.requests.trendUp}
          tone="rose"
        />
      </div>

      <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-center">
          <div className="min-w-[220px] flex-1">
            <Input placeholder="Search by category name..." className="border-slate-200 bg-white" />
          </div>
          <SelectNative className="lg:w-44" defaultValue="">
            <option value="">All Statuses</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </SelectNative>
          <SelectNative className="lg:w-52" defaultValue="">
            <option value="">All Parent Categories</option>
            <option value="adventure">Adventure</option>
            <option value="city">City Tour</option>
            <option value="family">Family</option>
          </SelectNative>
          <SelectNative className="lg:w-40" defaultValue="">
            <option value="">Select Icon</option>
            <option value="mountain">Mountain</option>
            <option value="city">City</option>
            <option value="ship">Ship</option>
          </SelectNative>
          <div className="relative min-w-[190px] lg:w-56">
            <CalendarRange className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input readOnly placeholder="Select Date Range" className="cursor-pointer pl-9" />
          </div>
          <div className="flex flex-1 flex-wrap gap-2 lg:justify-end">
            <Button variant="outline" type="button" className="border-slate-200 bg-white">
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

      <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/90 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <th className="w-10 px-4 py-3">
                  <Checkbox
                    checked={rows.length > 0 && selected.size === rows.length}
                    onCheckedChange={(v) => toggleAll(v === true)}
                    aria-label="Select all"
                  />
                </th>
                <th className="whitespace-nowrap px-4 py-3">Category ID</th>
                <th className="px-4 py-3">Category Name</th>
                <th className="px-4 py-3">Parent Category</th>
                <th className="px-4 py-3">Icon</th>
                <th className="px-4 py-3">Listings</th>
                <th className="px-4 py-3">Status</th>
                <th className="whitespace-nowrap px-4 py-3">Created Date</th>
                <th className="w-12 px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((row) => (
                <tr
                  key={row.id}
                  className="cursor-pointer transition hover:bg-slate-50/80"
                  onClick={() => setDrawerCategory(row)}
                >
                  <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                    <Checkbox
                      checked={selected.has(row.id)}
                      onCheckedChange={(v) => toggleOne(row.id, v === true)}
                      aria-label={`Select ${row.name}`}
                    />
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 font-semibold text-slate-800">
                    {row.id}
                  </td>
                  <td className="px-4 py-3 font-semibold text-slate-900">{row.name}</td>
                  <td className="px-4 py-3 text-slate-600">{row.parentCategory}</td>
                  <td className="px-4 py-3">
                    {(() => {
                      const Icon = row.icon;
                      return <Icon className={cn("h-5 w-5", row.iconClassName)} />;
                    })()}
                  </td>
                  <td className="px-4 py-3 text-slate-700">{row.listings}</td>
                  <td className="px-4 py-3">
                    <span
                      className={cn(
                        "inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold",
                        adminCategoryStatusPillClass(row.status)
                      )}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-slate-600">
                    <div className="flex flex-col leading-tight">
                      <span>{row.createdDate}</span>
                      <span className="text-xs text-slate-500">{row.createdTime}</span>
                    </div>
                  </td>
                  <td
                    className="px-4 py-3 text-right"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex justify-end">
                      <DropdownMenu modal={false}>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-9 w-9 shrink-0 text-slate-600"
                            type="button"
                            aria-label="Row actions"
                            onPointerDown={(e) => e.stopPropagation()}
                          >
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" sideOffset={4} className="min-w-[200px]">
                          <TableRowActionMenuItem
                            icon={Eye}
                            variant="primary"
                            onSelect={() => setDrawerCategory(row)}
                          >
                            Category details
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

        <div className="flex flex-col gap-3 border-t border-slate-100 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-600">
            Showing{" "}
            <span className="font-semibold text-slate-900">
              {start} to {end}
            </span>{" "}
            of <span className="font-semibold text-slate-900">{total}</span> categories
          </p>
          <div className="flex items-center gap-1">
            <Button
              variant="outline"
              size="sm"
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              Previous
            </Button>
            {[1, 2, 3].map((n) => (
              <Button
                key={n}
                variant={n === page ? "default" : "outline"}
                size="sm"
                type="button"
                className="hidden h-9 w-9 sm:inline-flex"
                onClick={() => setPage(n)}
              >
                {n}
              </Button>
            ))}
            <Button
              variant="outline"
              size="sm"
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            >
              Next
            </Button>
          </div>
        </div>
      </div>

      <AdminCategoryDetailsDrawer category={drawerCategory} onClose={() => setDrawerCategory(null)} />
    </div>
  );
}

function KpiCard({
  title,
  value,
  trend,
  trendUp,
  tone,
}: {
  title: string;
  value: number;
  trend: string;
  trendUp: boolean;
  tone: "blue" | "green" | "orange" | "violet" | "rose";
}) {
  const iconWrap =
    tone === "blue"
      ? "bg-blue-100 text-blue-600"
      : tone === "green"
        ? "bg-emerald-100 text-emerald-600"
        : tone === "orange"
          ? "bg-amber-100 text-amber-700"
          : tone === "violet"
            ? "bg-violet-100 text-violet-700"
            : "bg-rose-100 text-rose-600";

  const TrendIcon =
    tone === "blue"
      ? CalendarRange
      : tone === "green"
        ? CalendarRange
        : tone === "orange"
          ? CalendarRange
          : tone === "violet"
            ? CalendarRange
            : CalendarRange;

  return (
    <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs font-medium text-slate-500">{title}</p>
          <p className="mt-1 text-2xl font-bold tracking-tight text-slate-900">{value}</p>
          <p className={cn("mt-1 text-xs font-medium", trendUp ? "text-emerald-600" : "text-rose-600")}>
            {trend}
          </p>
        </div>
        <div className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-full", iconWrap)}>
          <TrendIcon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}

