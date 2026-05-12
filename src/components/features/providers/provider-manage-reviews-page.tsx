"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Download,
  Flag,
  MessageSquare,
  MoreHorizontal,
  Pencil,
  Star,
  Trash2,
  XCircle,
  MessageCircle,
  Ban,
  Hourglass,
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
import {
  TableRowActionDeleteShell,
  TableRowActionMenuItem,
} from "@/components/common/table-row-action-menu-item";
import { ManageMetricCard } from "@/components/common/manage-metric-card";
import { AdminRightDrawer } from "@/components/common/admin-right-drawer";
import { cn } from "@/lib/utils";
import { getProviderProfile, type ProviderRow } from "@/lib/mock-providers";
import {
  getProviderReviewRows,
  getReviewStats,
  reviewStatusPillClass,
  type ProviderReviewRow,
  type ReviewAdminStatus,
} from "@/lib/mock-provider-listings-reviews";

export function ProviderManageReviewsPage({ row }: { row: ProviderRow }) {
  const profile = React.useMemo(() => getProviderProfile(row), [row]);
  const rows = React.useMemo(() => getProviderReviewRows(row.id), [row.id]);
  const stats = React.useMemo(() => getReviewStats(rows), [rows]);
  const [selectedIds, setSelectedIds] = React.useState<Set<string>>(new Set());
  const [drawerReview, setDrawerReview] = React.useState<ProviderReviewRow | null>(null);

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
            Manage Reviews
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Reviews for{" "}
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
          label="Total Reviews"
          value={stats.total.toLocaleString()}
          trend="↑ 9.8% vs last month"
          trendUp
          icon={MessageSquare}
          accent="blue"
        />
        <ManageMetricCard
          label="Approved"
          value={stats.approved.toLocaleString()}
          trend="↑ 6.2% vs last month"
          trendUp
          icon={CheckCircle2}
          accent="green"
        />
        <ManageMetricCard
          label="Pending"
          value={stats.pending.toLocaleString()}
          trend="↓ 2.4% vs last month"
          trendUp={false}
          icon={Hourglass}
          accent="orange"
        />
        <ManageMetricCard
          label="Rejected"
          value={stats.rejected.toLocaleString()}
          trend="↑ 0.8% vs last month"
          trendUp={false}
          icon={Ban}
          accent="red"
        />
        <ManageMetricCard
          label="Report"
          value={stats.report.toLocaleString()}
          trend="↓ 5.1% vs last month"
          trendUp={false}
          icon={Flag}
          accent="violet"
        />
      </div>

      <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-center">
          <div className="min-w-[200px] flex-1">
            <Input placeholder="Search reviews..." className="border-slate-200" />
          </div>
          <SelectNative className="lg:w-44" defaultValue="">
            <option value="">Status</option>
            <option value="approved">Approved</option>
            <option value="pending">Pending</option>
            <option value="rejected">Rejected</option>
            <option value="report">Report</option>
          </SelectNative>
          <SelectNative className="lg:w-44" defaultValue="">
            <option value="">Rating</option>
            <option value="5">5 stars</option>
            <option value="4">4 stars</option>
          </SelectNative>
          <SelectNative className="lg:w-44" defaultValue="">
            <option value="">Listing</option>
            <option value="all">All listings</option>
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
                <th className="px-4 py-3">Reviewer</th>
                <th className="px-4 py-3">Listing / Provider</th>
                <th className="px-4 py-3">Rating</th>
                <th className="min-w-[200px] px-4 py-3">Review</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Date</th>
                <th className="w-12 px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((r) => (
                <tr
                  key={r.id}
                  className="cursor-pointer transition hover:bg-slate-50/80"
                  onClick={() => setDrawerReview(r)}
                >
                  <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                    <Checkbox
                      checked={selectedIds.has(r.id)}
                      onCheckedChange={(v) => toggleOne(r.id, v === true)}
                      aria-label={`Select ${r.reviewerName}`}
                    />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-slate-200 to-slate-300 text-xs font-bold text-slate-700 ring-2 ring-white">
                        {r.reviewerInitials}
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-slate-900">{r.reviewerName}</p>
                        <p className="truncate text-xs text-slate-500">{r.reviewerEmail}</p>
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
                  <td className="px-4 py-3">
                    <StarRating value={r.rating} />
                  </td>
                  <td className="max-w-xs px-4 py-3 text-slate-600">
                    <p className="line-clamp-2 text-sm">{r.reviewSnippet}</p>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={cn(
                        "inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1",
                        reviewStatusPillClass(r.status)
                      )}
                    >
                      {r.status}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-slate-600">{r.date}</td>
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
                          className="min-w-[228px]"
                        >
                          <TableRowActionMenuItem
                            icon={Pencil}
                            variant="primary"
                            onSelect={() => setDrawerReview(r)}
                          >
                            Edit Review
                          </TableRowActionMenuItem>
                          <TableRowActionMenuItem icon={MessageCircle} variant="primary">
                            Reply to Review
                          </TableRowActionMenuItem>
                          <TableRowActionMenuItem icon={Clock} variant="warning">
                            Mark as Pending
                          </TableRowActionMenuItem>
                          <TableRowActionMenuItem icon={XCircle} variant="destructive">
                            Reject Review
                          </TableRowActionMenuItem>
                          <TableRowActionDeleteShell>
                            <TableRowActionMenuItem
                              icon={Trash2}
                              variant="destructive"
                              className="w-full border-0 bg-transparent focus:bg-red-100/60 data-[highlighted]:bg-red-100/60"
                            >
                              Delete Review
                            </TableRowActionMenuItem>
                          </TableRowActionDeleteShell>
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

      <ReviewDetailsDrawer review={drawerReview} onClose={() => setDrawerReview(null)} />
    </div>
  );
}

function StarRating({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={cn(
            "h-4 w-4",
            i <= value ? "fill-amber-400 text-amber-400" : "fill-slate-100 text-slate-200"
          )}
        />
      ))}
    </div>
  );
}

function ReviewDetailsDrawer({
  review,
  onClose,
}: {
  review: ProviderReviewRow | null;
  onClose: () => void;
}) {
  const [status, setStatus] = React.useState<ReviewAdminStatus>("Approved");

  React.useEffect(() => {
    if (review) setStatus(review.status);
  }, [review]);

  if (!review) return null;

  return (
    <AdminRightDrawer
      open
      onClose={onClose}
      title="Review Details"
      headerAside={
        <p className="text-xs text-slate-500">
          Submitted <span className="font-medium text-slate-700">{review.dateDetailed}</span>
        </p>
      }
      footer={
        <div className="flex flex-col gap-2">
          <Button variant="outline" className="w-full justify-start gap-2 border-slate-200" type="button">
            <Pencil className="h-4 w-4" />
            Edit Review
          </Button>
          <Button variant="outline" className="w-full justify-start gap-2 border-slate-200" type="button">
            <MessageCircle className="h-4 w-4" />
            Reply to Review
          </Button>
          <Button variant="outline" className="w-full justify-start gap-2 border-slate-200" type="button">
            <Clock className="h-4 w-4" />
            Mark as Pending
          </Button>
          <Button variant="outline" className="w-full justify-start gap-2 border-slate-200" type="button">
            <XCircle className="h-4 w-4" />
            Reject Review
          </Button>
          <Button
            variant="outline"
            className="w-full justify-start gap-2 border-red-200 bg-red-50 text-red-700 hover:bg-red-100"
            type="button"
          >
            <Trash2 className="h-4 w-4" />
            Delete Review
          </Button>
        </div>
      }
    >
      <section className="rounded-xl border border-slate-100 bg-slate-50/60 p-4">
        <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500">Reviewer</h3>
        <div className="mt-3 flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-slate-200 to-slate-300 text-sm font-bold text-slate-700">
            {review.reviewerInitials}
          </div>
          <div>
            <p className="font-bold text-slate-900">{review.reviewerName}</p>
            <p className="text-sm text-slate-600">{review.reviewerEmail}</p>
          </div>
        </div>
      </section>

      <section className="mt-6">
        <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500">Listing</h3>
        <div className="mt-3 flex items-center gap-3 rounded-xl border border-slate-100 bg-white p-3 shadow-sm">
          <div
            className={cn(
              "flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br text-xs font-bold text-white",
              review.listingThumbClass
            )}
          >
            {review.listingTitle.slice(0, 2).toUpperCase()}
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-semibold text-slate-900">{review.listingTitle}</p>
            <p className="text-sm text-slate-600">{review.providerName}</p>
            <span
              className={cn(
                "mt-1 inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1",
                review.listingStatus === "Published"
                  ? "bg-emerald-50 text-emerald-800 ring-emerald-100"
                  : "bg-amber-50 text-amber-900 ring-amber-100"
              )}
            >
              {review.listingStatus}
            </span>
          </div>
        </div>
      </section>

      <section className="mt-6">
        <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500">Rating</h3>
        <div className="mt-2">
          <StarRating value={review.rating} />
        </div>
      </section>

      <section className="mt-6">
        <h3 className="text-sm font-bold text-slate-900">Review</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{review.reviewFull}</p>
      </section>

      {review.providerResponse ? (
        <section className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <h3 className="text-sm font-bold text-slate-900">Provider Response</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{review.providerResponse}</p>
        </section>
      ) : null}

      <section className="mt-6">
        <label className="text-xs font-bold uppercase tracking-wide text-slate-500" htmlFor="review-status">
          Status
        </label>
        <SelectNative
          id="review-status"
          className="mt-2 w-full border-slate-200"
          value={status}
          onChange={(e) => setStatus(e.target.value as ReviewAdminStatus)}
        >
          <option value="Approved">Approved</option>
          <option value="Pending">Pending</option>
          <option value="Rejected">Rejected</option>
          <option value="Report">Report</option>
        </SelectNative>
      </section>
    </AdminRightDrawer>
  );
}
