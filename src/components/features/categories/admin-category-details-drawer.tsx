"use client";

import * as React from "react";
import { Star, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { AdminCategoryRow } from "@/lib/mock-admin-categories";

export function AdminCategoryDetailsDrawer({
  category,
  onClose,
}: {
  category: AdminCategoryRow | null;
  onClose: () => void;
}) {
  if (!category) return null;

  const Icon = category.icon;
  const statusClass =
    category.status === "Active"
      ? "bg-emerald-50 text-emerald-700 ring-emerald-100"
      : "bg-amber-50 text-amber-800 ring-amber-100";

  return (
    <>
      <button
        type="button"
        className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-[1px] animate-in fade-in duration-200"
        aria-label="Close panel"
        onClick={onClose}
      />
      <aside
        className="fixed inset-y-0 right-0 z-50 flex w-full max-w-[440px] flex-col border-l border-slate-200 bg-white shadow-2xl animate-in slide-in-from-right duration-200"
        role="dialog"
        aria-modal="true"
        aria-labelledby="category-drawer-title"
      >
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 px-5 py-4">
          <h2 id="category-drawer-title" className="text-lg font-bold text-[#0a1628]">
            Category Details
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-[#0052FF] transition hover:bg-sky-50 hover:text-[#0047e0]"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5">
          <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/60 p-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-violet-50">
              <Icon className={cn("h-6 w-6", category.iconClassName)} />
            </div>
            <div className="min-w-0 flex-1 pt-0.5">
              <p className="font-bold leading-snug text-[#0a1628]">{category.name}</p>
              <span
                className={cn(
                  "mt-2 inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1",
                  statusClass
                )}
              >
                {category.status}
              </span>
            </div>
          </div>

          <section className="mt-7">
            <h3 className="text-sm font-bold text-[#0052FF]">Category Information</h3>
            <div className="mt-3 space-y-2 text-sm">
              <DetailLine label="Category ID" value={category.id} />
              <DetailLine label="Parent Category" value={category.parentCategory} />
              <DetailLine label="Description" value={category.description} />
              <DetailLine label="Icon" value={category.name} />
              <DetailLine label="Featured" value={category.featured ? "Yes" : "No"} />
              <DetailLine label="Status" value={category.status} />
              <DetailLine
                label="Created Date"
                value={`${category.createdDate} ${category.createdTime}`}
              />
              <DetailLine
                label="Last Updated"
                value={`${category.lastUpdatedDate} ${category.lastUpdatedTime}`}
              />
            </div>
          </section>

          <section className="mt-7">
            <h3 className="text-sm font-bold text-[#0052FF]">Performance</h3>
            <div className="mt-3 space-y-2 text-sm">
              <DetailLine
                label="Total Listings"
                value={category.performance.totalListings.toLocaleString()}
              />
              <DetailLine
                label="Total Bookings"
                value={category.performance.totalBookings.toLocaleString()}
              />
              <DetailLine label="Total Revenue" value={category.performance.totalRevenue} />
              <div className="flex flex-col gap-0.5 rounded-lg border border-slate-100 bg-slate-50/50 px-3 py-2 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-xs font-medium text-sky-700/90">Average Rating</span>
                <div className="flex items-center gap-2 sm:justify-end">
                  <span className="text-sm font-semibold text-[#0a1628]">
                    {category.performance.avgRating.toFixed(1)}
                  </span>
                  <StarRating value={Math.round(category.performance.avgRating)} />
                </div>
              </div>
            </div>
          </section>

          <section className="mt-7">
            <h3 className="text-sm font-bold text-[#0052FF]">Actions</h3>
            <div className="mt-3 flex flex-col gap-2">
              <ActionButton tone="primary">View Listings</ActionButton>
              <ActionButton tone="primary">Edit Category</ActionButton>
              <ActionButton tone="primary">Add Subcategory</ActionButton>
              <ActionButton tone="danger">Delete Category</ActionButton>
            </div>
          </section>
        </div>
      </aside>
    </>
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

function ActionButton({
  tone,
  children,
}: {
  tone: "primary" | "danger";
  children: React.ReactNode;
}) {
  return (
    <Button
      variant="outline"
      type="button"
      className={cn(
        "h-auto w-full justify-start gap-2 rounded-lg border py-2.5 font-semibold shadow-sm",
        tone === "primary" &&
          "border-sky-200 bg-white text-[#0052FF] hover:bg-sky-50",
        tone === "danger" &&
          "border-red-200 bg-red-50 text-red-600 hover:bg-red-100"
      )}
    >
      <span className="text-sm">{children}</span>
    </Button>
  );
}

