"use client";

import * as React from "react";
import Link from "next/link";
import {
  CalendarRange,
  CheckCircle2,
  ChevronRight,
  Clock,
  Download,
  Eye,
  Filter,
  Flag,
  MessageSquare,
  MoreVertical,
  Star,
  XCircle,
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
  ADMIN_REPORTED_REVIEWS_TOTAL,
  ADMIN_REVIEWS_TOTAL,
  ADMIN_REVIEW_KPI,
  adminReviewStatusPillClass,
  adminReviewsForPage,
  type AdminReviewRow,
} from "@/lib/mock-admin-reviews";
import { AdminReviewDetailsDrawer } from "@/components/features/reviews/admin-review-details-drawer";
import type { LucideIcon } from "lucide-react";

type Variant = "all" | "reported";

export function AdminAllReviewsPage({ variant }: { variant: Variant }) {
  const total = variant === "reported" ? ADMIN_REPORTED_REVIEWS_TOTAL : ADMIN_REVIEWS_TOTAL;
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(10);
  const [selected, setSelected] = React.useState<Set<string>>(new Set());
  const [drawerReview, setDrawerReview] = React.useState<AdminReviewRow | null>(null);

  const rows = React.useMemo(
    () => adminReviewsForPage(page, pageSize, { reportedOnly: variant === "reported" }),
    [page, pageSize, variant]
  );

  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const start = (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, total);

  React.useEffect(() => {
    setPage(1);
  }, [variant, pageSize]);

  React.useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  const toggleAll = (checked: boolean) => {
    if (checked) setSelected(new Set(rows.map((r) => r.reviewRef)));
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

  const crumbCurrent = variant === "reported" ? "Reported Reviews" : "All Reviews";
  const label = variant === "reported" ? "reported reviews" : "reviews";

  return (
    <div className="mx-auto max-w-[1600px] space-y-6 pb-8">
      <nav className="flex flex-wrap items-center gap-1 text-sm text-slate-500">
        <Link href="/admin/dashboard" className="font-medium hover:text-[#0052FF]">
          Dashboard
        </Link>
        <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
        <span className="font-medium text-slate-600">Reviews</span>
        <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
        <span className="font-semibold text-[#0052FF]">{crumbCurrent}</span>
      </nav>

      <h1 className="text-3xl font-bold tracking-tight text-[#0a1628] lg:text-4xl">Reviews</h1>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <ReviewKpiCard
          title="Total Reviews"
          value={ADMIN_REVIEW_KPI.total.value}
          trend={ADMIN_REVIEW_KPI.total.trend}
          trendClassName={ADMIN_REVIEW_KPI.total.trendClass}
          icon={MessageSquare}
          iconWrapClass="bg-blue-100 text-blue-600"
        />
        <ReviewKpiCard
          title="Published"
          value={ADMIN_REVIEW_KPI.published.value}
          trend={ADMIN_REVIEW_KPI.published.trend}
          trendClassName={ADMIN_REVIEW_KPI.published.trendClass}
          icon={CheckCircle2}
          iconWrapClass="bg-emerald-100 text-emerald-600"
        />
        <ReviewKpiCard
          title="Pending"
          value={ADMIN_REVIEW_KPI.pending.value}
          trend={ADMIN_REVIEW_KPI.pending.trend}
          trendClassName={ADMIN_REVIEW_KPI.pending.trendClass}
          icon={Clock}
          iconWrapClass="bg-amber-100 text-amber-700"
        />
        <ReviewKpiCard
          title="Rejected"
          value={ADMIN_REVIEW_KPI.rejected.value}
          trend={ADMIN_REVIEW_KPI.rejected.trend}
          trendClassName={ADMIN_REVIEW_KPI.rejected.trendClass}
          icon={XCircle}
          iconWrapClass="bg-rose-100 text-rose-600"
        />
        <ReviewKpiCard
          title="Reported"
          value={ADMIN_REVIEW_KPI.reported.value}
          trend={ADMIN_REVIEW_KPI.reported.trend}
          trendClassName={ADMIN_REVIEW_KPI.reported.trendClass}
          icon={Flag}
          iconWrapClass="bg-violet-100 text-violet-700"
        />
      </div>

      <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-center">
          <div className="min-w-[220px] flex-1">
            <Input
              placeholder="Search review by keyword, customer or listing..."
              className="border-slate-200 bg-white"
            />
          </div>
          <SelectNative className="lg:w-44" defaultValue="">
            <option value="">All Statuses</option>
            <option value="published">Published</option>
            <option value="pending">Pending</option>
            <option value="rejected">Rejected</option>
          </SelectNative>
          <SelectNative className="lg:w-44" defaultValue="">
            <option value="">All Providers</option>
            <option value="ds">Desert Safari UAE</option>
            <option value="ant">Arabian Nights Tours</option>
          </SelectNative>
          <SelectNative className="lg:w-44" defaultValue="">
            <option value="">All Ratings</option>
            <option value="5">5 stars</option>
            <option value="4">4 stars</option>
            <option value="3">3 stars</option>
          </SelectNative>
          <SelectNative className="lg:w-48" defaultValue="">
            <option value="">All Listing Types</option>
            <option value="adventure">Adventure</option>
            <option value="tour">Tour</option>
            <option value="experience">Experience</option>
          </SelectNative>
          <div className="relative min-w-[200px] lg:w-56">
            <CalendarRange className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input
              readOnly
              placeholder="Select Date Range"
              className="cursor-pointer border-slate-200 bg-white pl-9"
            />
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
          <table className="w-full min-w-[1180px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/90 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <th className="w-10 px-4 py-3">
                  <Checkbox
                    checked={rows.length > 0 && selected.size === rows.length}
                    onCheckedChange={(v) => toggleAll(v === true)}
                    aria-label="Select all"
                  />
                </th>
                <th className="whitespace-nowrap px-4 py-3">Review ID</th>
                <th className="px-4 py-3">Reviewer</th>
                <th className="min-w-[200px] px-4 py-3">Listing / Provider</th>
                <th className="px-4 py-3">Rating</th>
                <th className="min-w-[220px] px-4 py-3">Review</th>
                <th className="px-4 py-3">Status</th>
                <th className="whitespace-nowrap px-4 py-3">Date</th>
                <th className="w-12 px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((row) => (
                <tr key={row.reviewRef} className="transition hover:bg-slate-50/80">
                  <td className="px-4 py-3">
                    <Checkbox
                      checked={selected.has(row.reviewRef)}
                      onCheckedChange={(v) => toggleOne(row.reviewRef, v === true)}
                      aria-label={`Select ${row.reviewerName}`}
                    />
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 font-semibold text-slate-800">
                    {row.reviewRef}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-slate-200 to-slate-300 text-xs font-bold text-slate-700 ring-2 ring-white">
                        {row.reviewerInitials}
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-slate-900">{row.reviewerName}</p>
                        <p className="truncate text-xs text-slate-500">{row.reviewerEmail}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={cn(
                          "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br text-[10px] font-bold text-white",
                          row.listingThumbClass
                        )}
                      >
                        {row.listingTitle.slice(0, 2).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium text-slate-900">{row.listingTitle}</p>
                        <p className="truncate text-xs text-slate-500">{row.providerName}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <TableStarRating value={row.rating} />
                  </td>
                  <td className="max-w-xs px-4 py-3">
                    <ReviewSnippetCell
                      text={row.reviewSnippet}
                      onReadMore={() => setDrawerReview(row)}
                    />
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={cn(
                        "inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1",
                        adminReviewStatusPillClass(row.status)
                      )}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-slate-600">
                    <div className="flex flex-col leading-tight">
                      <span>{row.dateLabel}</span>
                      <span className="text-xs text-slate-500">{row.timeLabel}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex justify-end">
                      <DropdownMenu modal={false}>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-9 w-9 shrink-0 text-slate-600"
                            type="button"
                            aria-label="Row actions"
                          >
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent
                          align="end"
                          sideOffset={4}
                          className="min-w-[200px]"
                        >
                          <TableRowActionMenuItem
                            icon={Eye}
                            variant="primary"
                            onSelect={() => setDrawerReview(row)}
                          >
                            Review details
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
            of{" "}
            <span className="font-semibold text-slate-900">{total.toLocaleString()}</span>{" "}
            {label}
          </p>
          <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4">
            <div className="flex items-center justify-center gap-1 overflow-x-auto pb-1 sm:pb-0">
              <Button
                variant="outline"
                size="sm"
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                Previous
              </Button>
              <PaginationNums page={page} totalPages={totalPages} onPage={setPage} />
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
            <div className="flex items-center justify-end gap-2 text-xs text-slate-600">
              <span className="whitespace-nowrap font-medium">Rows per page:</span>
              <SelectNative
                className="h-9 w-[4.5rem] border-slate-200 text-xs font-semibold"
                value={String(pageSize)}
                onChange={(e) => setPageSize(Number(e.target.value))}
              >
                <option value="10">10</option>
                <option value="25">25</option>
                <option value="50">50</option>
              </SelectNative>
            </div>
          </div>
        </div>
      </div>

      <AdminReviewDetailsDrawer review={drawerReview} onClose={() => setDrawerReview(null)} />
    </div>
  );
}

function ReviewKpiCard({
  title,
  value,
  trend,
  trendClassName,
  icon: Icon,
  iconWrapClass,
}: {
  title: string;
  value: number;
  trend: string;
  trendClassName: string;
  icon: LucideIcon;
  iconWrapClass: string;
}) {
  return (
    <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs font-medium text-slate-500">{title}</p>
          <p className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
            {value.toLocaleString()}
          </p>
          <p className={cn("mt-1 text-xs font-semibold", trendClassName)}>{trend}</p>
        </div>
        <div
          className={cn(
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-full",
            iconWrapClass
          )}
        >
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}

function TableStarRating({ value }: { value: number }) {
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

function ReviewSnippetCell({
  text,
  onReadMore,
}: {
  text: string;
  onReadMore: () => void;
}) {
  const hasReadMore = /\bread more\b/i.test(text);
  const body = hasReadMore ? text.replace(/\s*read more\s*$/i, "").replace(/…\s*$/, "…") : text;

  return (
    <div>
      <p className="line-clamp-2 text-sm text-slate-600">{body}</p>
      {hasReadMore ? (
        <button
          type="button"
          onClick={onReadMore}
          className="mt-1 text-xs font-semibold text-[#0052FF] hover:underline"
        >
          Read more
        </button>
      ) : null}
    </div>
  );
}

function PaginationNums({
  page,
  totalPages,
  onPage,
}: {
  page: number;
  totalPages: number;
  onPage: (n: number) => void;
}) {
  const sequence = React.useMemo(() => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => ({ kind: "page" as const, n: i + 1 }));
    }
    const want = new Set<number>([1, 2, 3, totalPages, page, page - 1, page + 1]);
    const nums = [...want].filter((n) => n >= 1 && n <= totalPages).sort((a, b) => a - b);
    const out: ({ kind: "page"; n: number } | { kind: "ellipsis" })[] = [];
    for (let i = 0; i < nums.length; i++) {
      const n = nums[i];
      if (i > 0 && n - nums[i - 1] > 1) out.push({ kind: "ellipsis" });
      out.push({ kind: "page", n });
    }
    return out;
  }, [page, totalPages]);

  return (
    <div className="flex flex-wrap items-center justify-center gap-1">
      {sequence.map((it, idx) =>
        it.kind === "ellipsis" ? (
          <span key={`e-${idx}`} className="px-1 text-xs font-bold text-slate-400">
            …
          </span>
        ) : (
          <Button
            key={it.n}
            variant={it.n === page ? "default" : "outline"}
            size="sm"
            type="button"
            className="h-9 min-w-9 px-2"
            onClick={() => onPage(it.n)}
          >
            {it.n}
          </Button>
        )
      )}
    </div>
  );
}
