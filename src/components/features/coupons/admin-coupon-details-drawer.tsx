"use client";

import { AdminRightDrawer } from "@/components/common/admin-right-drawer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AdminCouponRow, adminCouponStatusPillClass } from "@/lib/mock-admin-coupons";
import { Check, Copy, Edit2, Trash2 } from "lucide-react";

export function AdminCouponDetailsDrawer({
  coupon,
  onClose,
}: {
  coupon: AdminCouponRow | null;
  onClose: () => void;
}) {
  if (!coupon) return null;

  return (
    <AdminRightDrawer open={!!coupon} onClose={onClose} title="Coupon Details">
      <div className="space-y-6">
        {/* Status Badge */}
        <div className="flex items-center justify-between">
          <Badge className={adminCouponStatusPillClass(coupon.status)}>
            {coupon.status}
          </Badge>
        </div>

        {/* Coupon Code Display */}
        <div className="flex flex-col items-center gap-4 rounded-2xl bg-gradient-to-br from-slate-50 to-slate-100 p-6">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500 text-2xl font-bold text-white">
            {coupon.usagePercent}
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-slate-900">{coupon.code}</p>
            <p className="mt-1 text-sm text-slate-600">{coupon.name}</p>
          </div>
        </div>

        {/* Coupon Information Section */}
        <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-sm font-bold text-[#0052FF]">Coupon Information</p>
          <div className="space-y-3">
            <InfoRow label="Provider" value={coupon.provider} />
            <InfoRow label="Type" value={coupon.type} />
            <InfoRow label="Discount" value={coupon.discount} />
            <InfoRow label="Min. Booking Amount" value="AED 200.00" />
            <InfoRow label="Total Usage" value={`${coupon.usageUsed} / ${coupon.usageTotal}`} />
            <InfoRow label="Usage Limit" value={coupon.usageTotal.toString()} />
            <InfoRow label="Per User Limit" value="1" />
            <InfoRow label="Valid Period" value={`${coupon.validFrom} to ${coupon.validTo}`} />
            <InfoRow label="Created At" value={`${coupon.createdDate} ${coupon.createdTime}`} />
          </div>
        </div>

        {/* Description Section */}
        <div className="space-y-2 rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-sm font-bold text-[#0052FF]">Description</p>
          <p className="text-sm text-slate-700">
            Enjoy {coupon.discount.toLowerCase()} on your first booking.
          </p>
        </div>

        {/* Applicable On Section */}
        <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-sm font-bold text-[#0052FF]">Applicable On</p>
          <div className="space-y-2">
            <ApplicableItem label="All Listings" checked />
            <ApplicableItem label="All Providers" checked />
            <ApplicableItem label="All Categories" checked />
          </div>
        </div>

        {/* Coupon Usage Summary */}
        <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-sm font-bold text-[#0052FF]">Coupon Usage Summary</p>
          <div className="space-y-2">
            <SummaryRow label="Total Redemptions" value={coupon.usageUsed.toString()} />
            <SummaryRow label="Total Discount Given" value="AED 3,090.00" />
            <SummaryRow label="Average Discount" value="AED 10.00" />
          </div>
        </div>

        {/* Actions Section */}
        <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-sm font-bold text-[#0052FF]">Actions</p>
          <div className="space-y-2">
            <button className="flex w-full items-center gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-[#0052FF] transition hover:bg-sky-50">
              <Edit2 className="h-4 w-4" />
              Edit Coupon
            </button>
            <button className="flex w-full items-center gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-[#0052FF] transition hover:bg-sky-50">
              <Copy className="h-4 w-4" />
              Duplicate Coupon
            </button>
            <button className="flex w-full items-center gap-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-100">
              <Trash2 className="h-4 w-4" />
              Delete Coupon
            </button>
          </div>
        </div>
      </div>
    </AdminRightDrawer>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-2">
      <span className="text-sm text-slate-600">{label}</span>
      <span className="text-sm font-semibold text-slate-900">{value}</span>
    </div>
  );
}

function ApplicableItem({ label, checked }: { label: string; checked?: boolean }) {
  return (
    <div className="flex items-center gap-2 py-1">
      <Check className="h-4 w-4 text-emerald-600" strokeWidth={3} />
      <span className="text-sm text-slate-700">{label}</span>
    </div>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-2">
      <span className="text-sm text-slate-600">{label}</span>
      <span className="text-sm font-semibold text-[#0052FF]">{value}</span>
    </div>
  );
}
