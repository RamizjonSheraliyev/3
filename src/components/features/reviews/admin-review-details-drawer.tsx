"use client";

import {
  CheckCircle2,
  Eye,
  Flag,
  Pencil,
  Trash2,
  XCircle,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { AdminRightDrawer } from "@/components/common/admin-right-drawer";
import { cn } from "@/lib/utils";
import {
  adminReviewStatusPillClass,
  listingBadgeClass,
  type AdminReviewRow,
} from "@/lib/mock-admin-reviews";

export function AdminReviewDetailsDrawer({
  review,
  onClose,
}: {
  review: AdminReviewRow | null;
  onClose: () => void;
}) {
  if (!review) return null;

  const listingLabel = review.listingPublished ? "Published" : "Pending Review";

  return (
    <AdminRightDrawer open onClose={onClose} title="Review Details">
      <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/60 p-3">
        <div
          className={cn(
            "flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br text-xs font-bold text-white shadow-sm",
            review.listingThumbClass
          )}
        >
          {review.listingTitle.slice(0, 2).toUpperCase()}
        </div>
        <div className="min-w-0 flex-1 pt-0.5">
          <p className="font-bold leading-snug text-[#0a1628]">{review.listingTitle}</p>
          <p className="text-sm font-medium text-slate-600">by {review.providerName}</p>
          <span className={cn("mt-2 inline-flex", listingBadgeClass(review.listingPublished))}>
            {listingLabel}
          </span>
        </div>
      </div>

      <div className="mt-5">
        <StarRating value={review.rating} />
      </div>

      <section className="mt-5">
        <p className="text-sm leading-relaxed text-slate-700">{review.reviewFull}</p>
      </section>

      <section className="mt-8">
        <h3 className="text-sm font-bold text-[#0052FF]">Reviewer Information</h3>
        <div className="mt-3 space-y-2 text-sm">
          <DetailLine label="Name" value={review.reviewerName} />
          <DetailLine label="Email" value={review.reviewerEmail} />
          <DetailLine label="Phone" value={review.reviewerPhone} />
          <DetailLine label="Country" value={review.reviewerCountry} />
        </div>
      </section>

      <section className="mt-8">
        <h3 className="text-sm font-bold text-[#0052FF]">Review Information</h3>
        <div className="mt-3 space-y-2 text-sm">
          <DetailLine label="Review ID" value={review.reviewRef} />
          <DetailLine
            label="Date"
            value={`${review.dateLabel} ${review.timeLabel}`}
          />
          <DetailLine label="Listing Type" value={review.listingType} />
          <DetailLine label="Provider" value={review.providerName} />
          <div className="flex flex-col gap-0.5 rounded-lg border border-slate-100 bg-slate-50/50 px-3 py-2 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-xs font-medium text-sky-700/90">Status</span>
            <span
              className={cn(
                "inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 sm:text-right",
                adminReviewStatusPillClass(review.status)
              )}
            >
              {review.status}
            </span>
          </div>
        </div>
      </section>

      <section className="mt-8">
        <h3 className="text-sm font-bold text-[#0052FF]">Actions</h3>
        <div className="mt-3 flex flex-col gap-2">
          <Button
            variant="outline"
            className="h-auto w-full justify-start gap-2 rounded-lg border-sky-200 bg-white py-2.5 font-semibold text-[#0052FF] shadow-sm hover:bg-sky-50"
            type="button"
          >
            <Eye className="h-4 w-4 text-[#0052FF]" />
            View Listing
          </Button>
          <Button
            variant="outline"
            className="h-auto w-full justify-start gap-2 rounded-lg border-sky-200 bg-white py-2.5 font-semibold text-[#0052FF] shadow-sm hover:bg-sky-50"
            type="button"
          >
            <Pencil className="h-4 w-4 text-[#0052FF]" />
            Edit Review
          </Button>
          <Button
            variant="outline"
            className="h-auto w-full justify-start gap-2 rounded-lg border-emerald-200 bg-emerald-50/80 py-2.5 font-semibold text-emerald-700 shadow-sm hover:bg-emerald-50"
            type="button"
          >
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            Publish Review
          </Button>
          <Button
            variant="outline"
            className="h-auto w-full justify-start gap-2 rounded-lg border-amber-200 bg-amber-50/90 py-2.5 font-semibold text-amber-800 shadow-sm hover:bg-amber-50"
            type="button"
          >
            <XCircle className="h-4 w-4 text-amber-600" />
            Reject Review
          </Button>
          <Button
            variant="outline"
            className="h-auto w-full justify-start gap-2 rounded-lg border-red-200 bg-red-50 py-2.5 font-semibold text-red-600 shadow-sm hover:bg-red-100"
            type="button"
          >
            <Trash2 className="h-4 w-4 text-red-600" />
            Delete Review
          </Button>
          <Button
            variant="outline"
            className="h-auto w-full justify-start gap-2 rounded-lg border-violet-200 bg-violet-50 py-2.5 font-semibold text-violet-800 shadow-sm hover:bg-violet-50"
            type="button"
          >
            <Flag className="h-4 w-4 text-violet-600" />
            Mark as Reported
          </Button>
        </div>
      </section>
    </AdminRightDrawer>
  );
}

function StarRating({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={cn(
            "h-5 w-5",
            i <= value ? "fill-amber-400 text-amber-400" : "fill-slate-100 text-slate-200"
          )}
        />
      ))}
    </div>
  );
}

function DetailLine({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5 rounded-lg border border-slate-100 bg-slate-50/50 px-3 py-2 sm:flex-row sm:items-center sm:justify-between">
      <span className="text-xs font-medium text-sky-700/90">{label}</span>
      <span className="text-sm font-semibold text-[#0a1628] sm:text-right">{value}</span>
    </div>
  );
}
