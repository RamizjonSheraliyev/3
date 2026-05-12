"use client";

import * as React from "react";
import {
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  Flag,
  MoreHorizontal,
  Pencil,
  Send,
  XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { SelectNative } from "@/components/ui/select-native";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ListingManageDropdownMenuItem } from "@/components/common/table-row-action-menu-item";
import { ManageMetricCard } from "@/components/common/manage-metric-card";
import { cn } from "@/lib/utils";
import { MOCK_PROVIDERS } from "@/lib/mock-providers";
import {
  bookingStatusPillClass,
  getGlobalBookingsPageCount,
  getGlobalBookingsPageSlice,
  GLOBAL_BOOKINGS_DASHBOARD_STATS,
  GLOBAL_BOOKINGS_TOTAL,
  paymentStatusPillClass,
  type ProviderBookingRow,
} from "@/lib/mock-provider-bookings";
import { BookingDetailsDrawer } from "@/components/features/bookings/booking-details-drawer";

const PAGE_SIZE = 10;

function buildPaginationItems(current: number, total: number): (number | "ellipsis")[] {
  if (total <= 9) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const set = new Set<number>();
  for (let p = 1; p <= Math.min(3, total); p++) set.add(p);
  for (let p = Math.max(1, total - 2); p <= total; p++) set.add(p);
  set.add(current);
  set.add(current - 1);
  set.add(current + 1);
  const sorted = [...set].filter((n) => n >= 1 && n <= total).sort((a, b) => a - b);
  const out: (number | "ellipsis")[] = [];
  for (let i = 0; i < sorted.length; i++) {
    if (i > 0 && sorted[i] - sorted[i - 1] > 1) out.push("ellipsis");
    out.push(sorted[i]);
  }
  return out;
}

export function AdminAllBookingsPage() {
  const [page, setPage] = React.useState(1);
  const [selectedIds, setSelectedIds] = React.useState<Set<string>>(new Set());
  const [drawerBooking, setDrawerBooking] = React.useState<ProviderBookingRow | null>(null);

  const stats = GLOBAL_BOOKINGS_DASHBOARD_STATS;
  const pageCount = getGlobalBookingsPageCount(PAGE_SIZE);
  const pageRows = React.useMemo(
    () => getGlobalBookingsPageSlice(page, PAGE_SIZE),
    [page]
  );

  const start = (page - 1) * PAGE_SIZE + 1;
  const end = Math.min(page * PAGE_SIZE, GLOBAL_BOOKINGS_TOTAL);
  const paginationItems = React.useMemo(
    () => buildPaginationItems(page, pageCount),
    [page, pageCount]
  );

  const toggleAll = (checked: boolean) => {
    if (checked) setSelectedIds(new Set(pageRows.map((r) => r.id)));
    else setSelectedIds(new Set());
  };

  const toggleOne = (id: string, checked: boolean) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (checked) next.add(id);
      else next.delete(id);
      return next;
    });
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-6 pb-10">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-[#0052FF] sm:text-[1.75rem] lg:text-4xl">
          Bookings
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          View and manage all platform bookings, payments, and customer trips.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        <ManageMetricCard
          label="Total Bookings"
          value={stats.total.toLocaleString()}
          trend="↑ 12.6% vs last month"
          trendUp
          icon={Calendar}
          accent="blue"
        />
        <ManageMetricCard
          label="Confirmed"
          value={stats.confirmed.toLocaleString()}
          trend="↑ 15.4% vs last month"
          trendUp
          icon={CheckCircle2}
          accent="green"
        />
        <ManageMetricCard
          label="Pending"
          value={stats.pending.toLocaleString()}
          trend="↓ 6.2% vs last month"
          trendUp={false}
          icon={Clock}
          accent="orange"
        />
        <ManageMetricCard
          label="Cancelled"
          value={stats.cancelled.toLocaleString()}
          trend="↑ 8.1% vs last month"
          trendUp
          icon={XCircle}
          accent="red"
        />
        <ManageMetricCard
          label="Completed"
          value={stats.completed.toLocaleString()}
          trend="↑ 4.3% vs last month"
          trendUp
          icon={Flag}
          accent="sky"
        />
      </div>

      <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-center">
          <div className="min-w-[200px] flex-1 lg:min-w-[260px]">
            <Input
              placeholder="Search by booking ID, customer or listing..."
              className="border-slate-200"
            />
          </div>
          <SelectNative className="lg:w-44" defaultValue="">
            <option value="">All Statuses</option>
            <option value="confirmed">Confirmed</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </SelectNative>
          <SelectNative className="lg:w-48" defaultValue="">
            <option value="">All Providers</option>
            {MOCK_PROVIDERS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </SelectNative>
          <SelectNative className="lg:w-48" defaultValue="">
            <option value="">All Listing Types</option>
            <option value="tour">Tours &amp; Experiences</option>
            <option value="activity">Activities</option>
            <option value="rental">Rentals</option>
          </SelectNative>
          <div className="flex w-full flex-col gap-2 sm:flex-row lg:w-auto">
            <Input type="date" className="border-slate-200 lg:w-[9.5rem]" aria-label="Date range start" />
            <Input type="date" className="border-slate-200 lg:w-[9.5rem]" aria-label="Date range end" />
          </div>
          <div className="flex flex-1 flex-wrap gap-2 lg:justify-end">
            <Button variant="outline" type="button" className="border-slate-200">
              <Download className="h-4 w-4" />
              Export
            </Button>
            <Button type="button">Filters</Button>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200/80 bg-white shadow-sm">
        <div className="overflow-x-auto rounded-xl">
          <table className="w-full min-w-[1280px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/90 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <th className="w-10 px-4 py-3">
                  <Checkbox
                    checked={pageRows.length > 0 && pageRows.every((r) => selectedIds.has(r.id))}
                    onCheckedChange={(v) => toggleAll(v === true)}
                    aria-label="Select all"
                  />
                </th>
                <th className="px-4 py-3">Booking ID</th>
                <th className="px-4 py-3">Customer</th>
                <th className="min-w-[200px] px-4 py-3">Listing / Provider</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Guests</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Payment</th>
                <th className="w-12 px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {pageRows.map((r) => (
                <tr
                  key={r.id}
                  className="cursor-pointer transition hover:bg-slate-50/80"
                  onClick={() => setDrawerBooking(r)}
                >
                  <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                    <Checkbox
                      checked={selectedIds.has(r.id)}
                      onCheckedChange={(v) => toggleOne(r.id, v === true)}
                      aria-label={`Select ${r.bookingRef}`}
                    />
                  </td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      className="font-semibold text-[#0052FF] hover:underline"
                      onClick={(e) => {
                        e.stopPropagation();
                        setDrawerBooking(r);
                      }}
                    >
                      {r.bookingRef}
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-slate-200 to-slate-300 text-xs font-bold text-slate-700 ring-2 ring-white">
                        {r.customerInitials}
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-slate-900">{r.customerName}</p>
                        <p className="truncate text-xs text-slate-500">{r.customerEmail}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={cn(
                          "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br text-[10px] font-bold text-white",
                          r.listingThumbClass
                        )}
                      >
                        {r.listingTitle.slice(0, 2).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium text-slate-900">{r.listingTitle}</p>
                        <p className="truncate text-xs text-slate-500">{r.providerName}</p>
                      </div>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-slate-600">{r.dateTimeDisplay}</td>
                  <td className="px-4 py-3 tabular-nums text-slate-700">{r.guestsCount}</td>
                  <td className="px-4 py-3 font-semibold text-slate-900">{r.amountLabel}</td>
                  <td className="px-4 py-3">
                    <span
                      className={cn(
                        "inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1",
                        bookingStatusPillClass(r.status)
                      )}
                    >
                      {r.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={cn(
                        "inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1",
                        paymentStatusPillClass(r.payment)
                      )}
                    >
                      {r.payment}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right" onClick={(e) => e.stopPropagation()}>
                    <div className="flex justify-end">
                      <DropdownMenu modal={false}>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="relative h-9 w-9 shrink-0"
                            type="button"
                            aria-label="Row actions"
                            onPointerDown={(e) => e.stopPropagation()}
                          >
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent
                          side="bottom"
                          align="end"
                          sideOffset={4}
                          alignOffset={0}
                          avoidCollisions={false}
                          sticky="always"
                          updatePositionStrategy="always"
                          collisionPadding={{ top: 8, right: 8, bottom: 8, left: 8 }}
                          className="min-w-[min(calc(100vw-2rem),260px)] max-w-[300px] flex flex-col gap-2 p-2"
                        >
                          <ListingManageDropdownMenuItem
                            icon={Eye}
                            tone="default"
                            onSelect={() => setDrawerBooking(r)}
                          >
                            View Booking
                          </ListingManageDropdownMenuItem>
                          <ListingManageDropdownMenuItem icon={Pencil} tone="default">
                            Edit Booking
                          </ListingManageDropdownMenuItem>
                          <ListingManageDropdownMenuItem icon={XCircle} tone="danger">
                            Cancel Booking
                          </ListingManageDropdownMenuItem>
                          <ListingManageDropdownMenuItem icon={Send} tone="default">
                            Send Invoice
                          </ListingManageDropdownMenuItem>
                          <ListingManageDropdownMenuItem icon={Download} tone="default">
                            Download Receipt
                          </ListingManageDropdownMenuItem>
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
            <span className="font-semibold text-slate-900">{start}</span> to{" "}
            <span className="font-semibold text-slate-900">{end}</span> of{" "}
            <span className="font-semibold text-slate-900">
              {GLOBAL_BOOKINGS_TOTAL.toLocaleString()}
            </span>{" "}
            bookings
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex max-w-full flex-wrap items-center gap-1">
              <Button
                variant="outline"
                size="sm"
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                Previous
              </Button>
              {paginationItems.map((item, idx) =>
                item === "ellipsis" ? (
                  <span key={`e-${idx}`} className="px-1.5 text-slate-400">
                    …
                  </span>
                ) : (
                  <Button
                    key={item}
                    variant={item === page ? "default" : "outline"}
                    size="sm"
                    type="button"
                    className="h-9 min-w-[2.25rem] px-2"
                    onClick={() => setPage(item)}
                  >
                    {item}
                  </Button>
                )
              )}
              <Button
                variant="outline"
                size="sm"
                type="button"
                disabled={page >= pageCount}
                onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
              >
                Next
              </Button>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-600">
              <span className="whitespace-nowrap">Rows per page:</span>
              <SelectNative className="h-9 w-[4.5rem]" defaultValue="10">
                <option value="10">10</option>
                <option value="25">25</option>
                <option value="50">50</option>
              </SelectNative>
            </div>
          </div>
        </div>
      </div>

      <BookingDetailsDrawer booking={drawerBooking} onClose={() => setDrawerBooking(null)} />
    </div>
  );
}
