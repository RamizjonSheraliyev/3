"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  Layers2,
  LayoutGrid,
  MoreHorizontal,
  Pencil,
  Trash2,
  XCircle,
  FilePenLine,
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
import { AdminRightDrawer } from "@/components/common/admin-right-drawer";
import { cn } from "@/lib/utils";
import { getProviderProfile, type ProviderRow } from "@/lib/mock-providers";
import {
  getListingStats,
  getProviderListingRows,
  listingStatusPillClass,
  type ProviderListingRow,
} from "@/lib/mock-provider-listings-reviews";

export function ProviderManageListingsPage({ row }: { row: ProviderRow }) {
  const profile = React.useMemo(() => getProviderProfile(row), [row]);
  const rows = React.useMemo(() => getProviderListingRows(row.id), [row.id]);
  const stats = React.useMemo(() => getListingStats(rows), [rows]);
  const [selectedIds, setSelectedIds] = React.useState<Set<string>>(new Set());
  const [drawerListing, setDrawerListing] = React.useState<ProviderListingRow | null>(null);

  const toggleAll = (checked: boolean) => {
    if (checked) setSelectedIds(new Set(rows.map((r) => r.id)));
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
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-[#0052FF] sm:text-[1.75rem] lg:text-4xl">
            Manage Listings
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Listings for{" "}
            <span className="font-semibold text-slate-800">{profile.businessName}</span>
          </p>
        </div>
        <Button variant="outline" size="sm" className="shrink-0 gap-2 border-slate-200" asChild>
          <Link href={`/admin/providers/${row.id}`}>
            <ArrowLeft className="h-4 w-4" />
            Back to Profile
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        <ManageMetricCard
          label="Total Listings"
          value={stats.total.toLocaleString()}
          trend="↑ 12.4% vs last month"
          trendUp
          icon={LayoutGrid}
          accent="blue"
        />
        <ManageMetricCard
          label="Published"
          value={stats.published.toLocaleString()}
          trend="↑ 8.1% vs last month"
          trendUp
          icon={CheckCircle2}
          accent="green"
        />
        <ManageMetricCard
          label="Pending Review"
          value={stats.pendingReview.toLocaleString()}
          trend="↓ 3.2% vs last month"
          trendUp={false}
          icon={Clock}
          accent="orange"
        />
        <ManageMetricCard
          label="Rejected"
          value={stats.rejected.toLocaleString()}
          trend="↑ 1.1% vs last month"
          trendUp={false}
          icon={XCircle}
          accent="red"
        />
        <ManageMetricCard
          label="Draft"
          value={stats.draft.toLocaleString()}
          trend="↑ 4.0% vs last month"
          trendUp
          icon={FilePenLine}
          accent="sky"
        />
      </div>

      <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-center">
          <div className="min-w-[200px] flex-1">
            <Input placeholder="Search listings..." className="border-slate-200" />
          </div>
          <SelectNative className="lg:w-44" defaultValue="">
            <option value="">Status</option>
            <option value="published">Published</option>
            <option value="pending">Pending Review</option>
            <option value="rejected">Rejected</option>
            <option value="draft">Draft</option>
          </SelectNative>
          <SelectNative className="lg:w-44" defaultValue="">
            <option value="">Category</option>
            <option value="all">All categories</option>
          </SelectNative>
          <SelectNative className="lg:w-44" defaultValue="">
            <option value="">Location</option>
            <option value="dubai">Dubai</option>
            <option value="abu">Abu Dhabi</option>
          </SelectNative>
          <Input type="date" className="lg:w-40 border-slate-200" />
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
          <table className="w-full min-w-[1180px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/90 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <th className="w-10 px-4 py-3">
                  <Checkbox
                    checked={rows.length > 0 && selectedIds.size === rows.length}
                    onCheckedChange={(v) => toggleAll(v === true)}
                    aria-label="Select all"
                  />
                </th>
                <th className="px-4 py-3">Listing</th>
                <th className="px-4 py-3">Provider</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Location</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Views</th>
                <th className="px-4 py-3">Created Date</th>
                <th className="w-12 px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((r) => (
                <tr
                  key={r.id}
                  className="cursor-pointer transition hover:bg-slate-50/80"
                  onClick={() => setDrawerListing(r)}
                >
                  <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                    <Checkbox
                      checked={selectedIds.has(r.id)}
                      onCheckedChange={(v) => toggleOne(r.id, v === true)}
                      aria-label={`Select ${r.title}`}
                    />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={cn(
                          "flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br text-xs font-bold text-white shadow-sm",
                          r.thumbClass
                        )}
                      >
                        {r.title.slice(0, 2).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-slate-900">{r.title}</p>
                        <p className="truncate text-xs text-slate-500">{r.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-700">{r.providerName}</td>
                  <td className="px-4 py-3 text-slate-700">{r.category}</td>
                  <td className="px-4 py-3 text-slate-700">{r.location}</td>
                  <td className="px-4 py-3">
                    <span
                      className={cn(
                        "inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1",
                        listingStatusPillClass(r.status)
                      )}
                    >
                      {r.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-700">{r.type}</td>
                  <td className="px-4 py-3 tabular-nums text-slate-700">
                    {r.views.toLocaleString()}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-slate-600">{r.createdDate}</td>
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
                          className="min-w-[min(calc(100vw-2rem),288px)] max-w-[320px] flex flex-col gap-2 p-2"
                        >
                          <ListingManageDropdownMenuItem
                            icon={Eye}
                            tone="default"
                            onSelect={() => setDrawerListing(r)}
                          >
                            View Listing
                          </ListingManageDropdownMenuItem>
                          <ListingManageDropdownMenuItem icon={Pencil} tone="default">
                            Edit Listing
                          </ListingManageDropdownMenuItem>
                          <ListingManageDropdownMenuItem icon={Layers2} tone="default">
                            Duplicate Listing
                          </ListingManageDropdownMenuItem>
                          <ListingManageDropdownMenuItem icon={Trash2} tone="danger">
                            Delete Listing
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
      </div>

      <ListingDetailsDrawer
        listing={drawerListing}
        onClose={() => setDrawerListing(null)}
      />
    </div>
  );
}

function ListingDetailsDrawer({
  listing,
  onClose,
}: {
  listing: ProviderListingRow | null;
  onClose: () => void;
}) {
  if (!listing) return null;

  return (
    <AdminRightDrawer
      open
      onClose={onClose}
      title="Listing Details"
      headerAside={
        <div className="flex items-start gap-3">
          <div
            className={cn(
              "flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-sm font-bold text-white shadow-md",
              listing.thumbClass
            )}
          >
            {listing.title.slice(0, 2).toUpperCase()}
          </div>
          <div className="min-w-0 pt-0.5">
            <p className="font-bold text-[#0a1628]">{listing.title}</p>
            <p className="mt-0.5 text-sm font-medium text-[#0052FF]">
              by {listing.providerName}
            </p>
            <span
              className={cn(
                "mt-2 inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold",
                listing.status === "Published"
                  ? "bg-emerald-600 text-white shadow-sm"
                  : listingStatusPillClass(listing.status)
              )}
            >
              {listing.status}
            </span>
          </div>
        </div>
      }
      footer={
        <div className="flex flex-col gap-2">
          <Button
            variant="outline"
            className="h-auto w-full justify-start gap-2 rounded-lg border-sky-200 bg-white py-2.5 font-semibold text-[#0052FF] shadow-sm hover:bg-sky-50"
            type="button"
          >
            <Eye className="h-4 w-4" />
            View Listing
          </Button>
          <Button
            variant="outline"
            className="h-auto w-full justify-start gap-2 rounded-lg border-sky-200 bg-white py-2.5 font-semibold text-[#0052FF] shadow-sm hover:bg-sky-50"
            type="button"
          >
            <Pencil className="h-4 w-4" />
            Edit Listing
          </Button>
          <Button
            variant="outline"
            className="h-auto w-full justify-start gap-2 rounded-lg border-sky-200 bg-white py-2.5 font-semibold text-[#0052FF] shadow-sm hover:bg-sky-50"
            type="button"
          >
            <Layers2 className="h-4 w-4" />
            Duplicate Listing
          </Button>
          <Button
            variant="outline"
            className="h-auto w-full justify-start gap-2 rounded-lg border-red-200 bg-red-50 py-2.5 font-semibold text-red-600 shadow-sm hover:bg-red-100"
            type="button"
          >
            <Trash2 className="h-4 w-4" />
            Delete Listing
          </Button>
        </div>
      }
    >
      <section>
        <h3 className="text-sm font-bold text-[#0052FF]">Overview</h3>
        <div className="mt-3 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
          <DetailKV label="Listing Type" value={listing.type} />
          <DetailKV label="Category" value={listing.category} />
          <DetailKV label="Location" value={listing.location} />
          <DetailKV label="Created Date" value={listing.createdDate} />
          <DetailKV label="Last Updated" value={listing.lastUpdated} />
          <DetailKV label="Views" value={listing.views.toLocaleString()} />
          <DetailKV label="Bookings" value={listing.bookings.toLocaleString()} />
        </div>
      </section>

      <section className="mt-8">
        <h3 className="text-sm font-bold text-[#0052FF]">Description</h3>
        <p className="mt-3 text-sm leading-relaxed text-[#0a1628]">{listing.description}</p>
      </section>
    </AdminRightDrawer>
  );
}

function DetailKV({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-1 gap-0.5 rounded-lg border border-slate-100 bg-slate-50/50 px-3 py-2.5 sm:grid-cols-2">
      <p className="text-xs font-medium text-sky-600/90">{label}</p>
      <p className="font-semibold text-[#0a1628] sm:text-right">{value}</p>
    </div>
  );
}
