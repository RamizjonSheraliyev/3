"use client";

import * as React from "react";
import { Star, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { AdminDestinationRow } from "@/lib/mock-admin-destinations";

export function AdminDestinationDetailsDrawer({
  destination,
  onClose,
}: {
  destination: AdminDestinationRow | null;
  onClose: () => void;
}) {
  if (!destination) return null;

  const statusClass =
    destination.status === "Active"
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
        aria-labelledby="destination-drawer-title"
      >
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 px-5 py-4">
          <h2 id="destination-drawer-title" className="text-lg font-bold text-[#0a1628]">
            Destination Details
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
          <div className="overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm">
            <div
              className={cn(
                "h-40 w-full bg-gradient-to-br",
                destination.imageGradientClass
              )}
              role="img"
              aria-label={destination.imageAlt}
            />
            <div className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-lg font-bold text-[#0a1628]">{destination.name}</p>
                  <p className="mt-1 text-xs text-slate-500">
                    {destination.country} • {destination.region}
                  </p>
                </div>
                <span
                  className={cn(
                    "inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1",
                    statusClass
                  )}
                >
                  {destination.status}
                </span>
              </div>
            </div>
          </div>

          <section className="mt-6">
            <h3 className="text-sm font-bold text-[#0052FF]">Overview</h3>
            <div className="mt-3 space-y-2 text-sm">
              <DetailLine label="Destination ID" value={destination.overview.destinationId} />
              <DetailLine label="Total Listings" value={String(destination.overview.totalListings)} />
              <DetailLine label="Total Bookings" value={String(destination.overview.totalBookings)} />
              <DetailLine label="Total Revenue" value={destination.overview.totalRevenue} />
              <div className="flex flex-col gap-0.5 rounded-lg border border-slate-100 bg-slate-50/50 px-3 py-2 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-xs font-medium text-sky-700/90">Average Rating</span>
                <div className="flex items-center gap-2 sm:justify-end">
                  <span className="text-sm font-semibold text-[#0a1628]">
                    {destination.overview.avgRating.toFixed(1)}
                  </span>
                  <StarRating value={Math.round(destination.overview.avgRating)} />
                </div>
              </div>
              <DetailLine label="Created Date" value={destination.overview.createdDate} />
              <DetailLine label="Last Updated" value={destination.overview.lastUpdatedDate} />
            </div>
          </section>

          <section className="mt-6">
            <h3 className="text-sm font-bold text-[#0052FF]">Description</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {destination.description}
            </p>
          </section>

          <section className="mt-6">
            <h3 className="text-sm font-bold text-[#0052FF]">Top Attractions</h3>
            <ul className="mt-2 space-y-1 text-sm text-slate-600">
              {destination.topAttractions.map((a) => (
                <li key={a} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#0052FF]" aria-hidden />
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-6">
            <h3 className="text-sm font-bold text-[#0052FF]">Actions</h3>
            <div className="mt-3 flex flex-col gap-2">
              <ActionButton tone="primary">View Listings</ActionButton>
              <ActionButton tone="primary">Edit Destination</ActionButton>
              <ActionButton tone="danger">Delete Destination</ActionButton>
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

