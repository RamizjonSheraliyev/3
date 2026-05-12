"use client";

import {
  Download,
  Eye,
  Pencil,
  Send,
  XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { AdminRightDrawer } from "@/components/common/admin-right-drawer";
import { cn } from "@/lib/utils";
import {
  bookingStatusPillClass,
  rowToDetail,
  type ProviderBookingRow,
} from "@/lib/mock-provider-bookings";

export function BookingDetailsDrawer({
  booking,
  onClose,
}: {
  booking: ProviderBookingRow | null;
  onClose: () => void;
}) {
  if (!booking) return null;
  const d = rowToDetail(booking);
  const paymentMethodDisplay =
    booking.paymentCardMasked && booking.paymentCardMasked !== "—"
      ? booking.paymentCardMasked
      : d.paymentMethod;
  const gateway =
    booking.paymentGateway ?? (booking.payment === "Paid" ? "Stripe" : "—");
  const paidOn = booking.paidOnDisplay ?? (booking.payment === "Paid" ? d.dateTimeDisplay : "—");

  return (
    <AdminRightDrawer
      open
      onClose={onClose}
      title="Booking Details"
      headerAside={
        <div className="flex items-start gap-3">
          <div
            className={cn(
              "flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-sm font-bold text-white shadow-md",
              d.listingThumbClass
            )}
          >
            {d.listingTitle.slice(0, 2).toUpperCase()}
          </div>
          <div className="min-w-0 pt-0.5">
            <p className="font-bold text-[#0a1628]">{d.listingTitle}</p>
            <p className="text-sm font-medium text-[#0052FF]">by {d.providerName}</p>
            <span
              className={cn(
                "mt-2 inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1",
                bookingStatusPillClass(d.status)
              )}
            >
              {d.status}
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
            View Booking
          </Button>
          <Button
            variant="outline"
            className="h-auto w-full justify-start gap-2 rounded-lg border-sky-200 bg-white py-2.5 font-semibold text-[#0052FF] shadow-sm hover:bg-sky-50"
            type="button"
          >
            <Pencil className="h-4 w-4" />
            Edit Booking
          </Button>
          <Button
            variant="outline"
            className="h-auto w-full justify-start gap-2 rounded-lg border-red-200 bg-red-50 py-2.5 font-semibold text-red-600 shadow-sm hover:bg-red-100"
            type="button"
          >
            <XCircle className="h-4 w-4" />
            Cancel Booking
          </Button>
          <Button
            variant="outline"
            className="h-auto w-full justify-start gap-2 rounded-lg border-sky-200 bg-white py-2.5 font-semibold text-[#0052FF] shadow-sm hover:bg-sky-50"
            type="button"
          >
            <Send className="h-4 w-4" />
            Send Invoice
          </Button>
          <Button
            variant="outline"
            className="h-auto w-full justify-start gap-2 rounded-lg border-sky-200 bg-white py-2.5 font-semibold text-[#0052FF] shadow-sm hover:bg-sky-50"
            type="button"
          >
            <Download className="h-4 w-4" />
            Download Receipt
          </Button>
        </div>
      }
    >
      <section>
        <h3 className="text-sm font-bold text-[#0052FF]">Booking Information</h3>
        <div className="mt-3 space-y-2 text-sm">
          <DetailLine label="Booking ID" value={d.bookingRef} />
          <DetailLine label="Date" value={d.dateLabel} />
          <DetailLine label="Time" value={d.timeLabel} />
          <DetailLine label="Guests" value={d.guestsDetail} />
          <DetailLine label="Status" value={d.status} />
          <DetailLine label="Payment Status" value={d.payment} />
          <DetailLine label="Total Amount" value={d.amountLabel} />
        </div>
      </section>

      <section className="mt-8">
        <h3 className="text-sm font-bold text-[#0052FF]">Customer Information</h3>
        <div className="mt-3 space-y-2 text-sm">
          <DetailLine label="Name" value={d.customerName} />
          <DetailLine label="Email" value={d.customerEmail} />
          <DetailLine label="Phone" value={d.customerPhone} />
          <DetailLine label="Country" value={d.customerCountry} />
        </div>
      </section>

      <section className="mt-8">
        <h3 className="text-sm font-bold text-[#0052FF]">Payment Information</h3>
        <div className="mt-3 space-y-2 text-sm">
          <DetailLine label="Payment Method" value={paymentMethodDisplay} />
          <DetailLine label="Payment Gateway" value={gateway} />
          <DetailLine label="Transaction ID" value={d.transactionId} />
          <DetailLine label="Paid On" value={paidOn} />
        </div>
      </section>

      <section className="mt-8">
        <h3 className="text-sm font-bold text-[#0052FF]">Trip Details</h3>
        <div className="mt-3 space-y-2 text-sm">
          <DetailLine label="Pickup Location" value={d.pickupLocation} />
        </div>
      </section>
    </AdminRightDrawer>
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
