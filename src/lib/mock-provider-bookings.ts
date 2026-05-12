import { getProviderListingRows } from "@/lib/mock-provider-listings-reviews";
import { getProviderProfile, MOCK_PROVIDERS, type ProviderRow } from "@/lib/mock-providers";

export type BookingStatus = "Confirmed" | "Pending" | "Completed" | "Cancelled";
export type PaymentStatus = "Paid" | "Pending" | "Refunded";

export type ProviderBookingRow = {
  id: string;
  bookingRef: string;
  customerName: string;
  customerEmail: string;
  customerInitials: string;
  customerPhone: string;
  customerCountry: string;
  listingTitle: string;
  listingThumbClass: string;
  providerName: string;
  dateLabel: string;
  timeLabel: string;
  dateTimeDisplay: string;
  guestsCount: number;
  guestsDetail: string;
  amountLabel: string;
  amountValue: number;
  status: BookingStatus;
  payment: PaymentStatus;
  pickupLocation: string;
  paymentMethod: string;
  transactionId: string;
  /** Shown in admin “All Bookings” detail panel */
  paymentCardMasked?: string;
  paymentGateway?: string;
  paidOnDisplay?: string;
};

export type ProviderBookingDetail = ProviderBookingRow & {
  bookingDate: string;
};

const CUSTOMERS = [
  { name: "Sarah Al Maktoum", email: "sarah.m@email.com", phone: "+971 50 111 2233", country: "UAE" },
  { name: "James Wilson", email: "j.wilson@email.com", phone: "+44 7700 900321", country: "United Kingdom" },
  { name: "Priya Sharma", email: "priya.s@email.com", phone: "+91 98765 43210", country: "India" },
  { name: "Omar Hassan", email: "omar.hassan@email.com", phone: "+971 52 444 8899", country: "UAE" },
  { name: "Elena Rossi", email: "elena.r@email.com", phone: "+39 320 123 4567", country: "Italy" },
];

const STATUS_ROT: BookingStatus[] = [
  "Confirmed",
  "Confirmed",
  "Pending",
  "Completed",
  "Confirmed",
  "Cancelled",
  "Confirmed",
  "Pending",
  "Completed",
  "Confirmed",
];

const PAY_FOR: Record<BookingStatus, PaymentStatus[]> = {
  Confirmed: ["Paid", "Paid", "Pending"],
  Pending: ["Pending", "Pending", "Paid"],
  Completed: ["Paid", "Paid", "Refunded"],
  Cancelled: ["Refunded", "Pending", "Refunded"],
};

function seed(id: string): number {
  return id.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
}

export function getProviderBookingTableRows(providerId: string): ProviderBookingRow[] {
  const p = MOCK_PROVIDERS.find((x) => x.id === providerId);
  if (!p) return [];
  const profile = getProviderProfile(p);
  const listings = getProviderListingRows(providerId);
  const displayName = profile.businessName;
  const s = seed(providerId);
  const n = Math.min(50, Math.max(10, Math.round(profile.bookings / 12)));

  return Array.from({ length: n }, (_, i) => {
    const status = STATUS_ROT[(s + i) % STATUS_ROT.length];
    const payOpts = PAY_FOR[status];
    const payment = payOpts[(s + i) % payOpts.length];
    const cust = CUSTOMERS[(s + i) % CUSTOMERS.length];
    const listing = listings[i % listings.length];
    const guestsCount = 2 + (i % 4);
    const guestsDetail =
      guestsCount === 3 && i % 2 === 0 ? "2 Adults, 1 Child" : `${guestsCount} Guests`;
    const amountValue = 450 + i * 127;
    const day = 15 + ((i * 3) % 14);
    const bookingRef = `BK-${10000 + s + i * 17}`;
    return {
      id: `b-${providerId}-${i}`,
      bookingRef,
      customerName: cust.name,
      customerEmail: cust.email,
      customerInitials: cust.name
        .split(" ")
        .map((w) => w[0])
        .join("")
        .slice(0, 2)
        .toUpperCase(),
      customerPhone: cust.phone,
      customerCountry: cust.country,
      listingTitle: listing.title,
      listingThumbClass: listing.thumbClass,
      providerName: displayName,
      dateLabel: `May ${day}, 2025`,
      timeLabel: (() => {
        const h24 = 9 + (i % 10);
        const h12 = h24 > 12 ? h24 - 12 : h24 === 0 ? 12 : h24;
        const ampm = h24 >= 12 ? "PM" : "AM";
        const m = (i * 7) % 60;
        return `${h12}:${String(m).padStart(2, "0")} ${ampm}`;
      })(),
      dateTimeDisplay: (() => {
        const h24 = 9 + (i % 10);
        const h12 = h24 > 12 ? h24 - 12 : h24 === 0 ? 12 : h24;
        const ampm = h24 >= 12 ? "PM" : "AM";
        const m = (i * 7) % 60;
        return `May ${day}, 2025 · ${h12}:${String(m).padStart(2, "0")} ${ampm}`;
      })(),
      guestsCount,
      guestsDetail,
      amountLabel: `AED ${amountValue.toLocaleString()}`,
      amountValue,
      status,
      payment,
      pickupLocation: i % 2 === 0 ? "Dubai Marina Hotel Lobby" : "Hotel pickup — Downtown Dubai",
      paymentMethod: i % 3 === 0 ? "Credit Card" : i % 3 === 1 ? "Apple Pay" : "Bank Transfer",
      transactionId: `TXN-${2025000 + s * 100 + i}`,
    };
  });
}

export function getBookingAggregateStats(totalBookings: number) {
  const total = Math.max(totalBookings, 1);
  const confirmed = Math.round(total * 0.65);
  const pending = Math.round(total * 0.14);
  const cancelled = Math.round(total * 0.12);
  const completed = Math.max(total - confirmed - pending - cancelled, 0);
  return { total, confirmed, pending, cancelled, completed };
}

export function rowToDetail(row: ProviderBookingRow): ProviderBookingDetail {
  return {
    ...row,
    bookingDate: row.dateLabel,
  };
}

export function bookingStatusPillClass(status: BookingStatus) {
  switch (status) {
    case "Confirmed":
      return "bg-emerald-50 text-emerald-800 ring-emerald-100";
    case "Pending":
      return "bg-amber-50 text-amber-900 ring-amber-100";
    case "Completed":
      return "bg-sky-50 text-sky-800 ring-sky-100";
    default:
      return "bg-rose-50 text-rose-800 ring-rose-100";
  }
}

export function paymentStatusPillClass(payment: PaymentStatus) {
  switch (payment) {
    case "Paid":
      return "bg-emerald-50 text-emerald-800 ring-emerald-100";
    case "Pending":
      return "bg-amber-50 text-amber-900 ring-amber-100";
    default:
      return "bg-violet-50 text-violet-800 ring-violet-100";
  }
}

/** Dashboard “All Bookings” summary (matches reference totals). */
export const GLOBAL_BOOKINGS_DASHBOARD_STATS = {
  total: 2543,
  confirmed: 1652,
  pending: 356,
  cancelled: 312,
  completed: 223,
} as const;

export const GLOBAL_BOOKINGS_TOTAL = GLOBAL_BOOKINGS_DASHBOARD_STATS.total;

/** Deterministic row for global index `i` (0-based), for paginated “all bookings” without storing thousands of rows. */
export function getGlobalBookingAtIndex(i: number): ProviderBookingRow | null {
  if (i < 0 || i >= GLOBAL_BOOKINGS_TOTAL) return null;
  const p = MOCK_PROVIDERS[i % MOCK_PROVIDERS.length];
  const profile = getProviderProfile(p);
  const listings = getProviderListingRows(p.id);
  const listing = listings[i % listings.length];
  const status = STATUS_ROT[i % STATUS_ROT.length];
  const payOpts = PAY_FOR[status];
  const payment = payOpts[i % payOpts.length];
  const cust = CUSTOMERS[i % CUSTOMERS.length];
  const guestsCount = 2 + (i % 4);
  const guestsDetail =
    guestsCount === 3 && i % 3 === 0 ? "2 Adults, 1 Child" : `${guestsCount} Guests`;
  const amountCents = 35000 + (i % 180) * 500;
  const amountValue = amountCents / 100;
  const day = 1 + (i % 28);
  const month = ["May", "Jun", "Apr"][i % 3];
  const h24 = 9 + (i % 10);
  const h12 = h24 > 12 ? h24 - 12 : h24 === 0 ? 12 : h24;
  const ampm = h24 >= 12 ? "PM" : "AM";
  const m = (i * 7) % 60;
  const timeStr = `${h12}:${String(m).padStart(2, "0")} ${ampm}`;
  const dateTimeDisplay = `${month} ${day}, 2025 · ${timeStr}`;
  const paidOnDisplay =
    payment === "Paid"
      ? `${month} ${Math.min(day + 1, 28)}, 2025 · ${timeStr}`
      : "—";
  const paymentMethodDetail =
    i % 4 === 0 ? "VISA **** 4242" : i % 4 === 1 ? "Mastercard **** 8891" : "Apple Pay";

  return {
    id: `gb-${i}`,
    bookingRef: `BK-${String(i + 1).padStart(7, "0")}`,
    customerName: cust.name,
    customerEmail: cust.email,
    customerInitials: cust.name
      .split(" ")
      .map((w) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase(),
    customerPhone: cust.phone,
    customerCountry: cust.country,
    listingTitle: i % 11 === 0 ? "Desert Safari Adventure" : listing.title,
    listingThumbClass: listing.thumbClass,
    providerName: profile.businessName,
    dateLabel: `${month} ${day}, 2025`,
    timeLabel: timeStr,
    dateTimeDisplay,
    guestsCount,
    guestsDetail,
    amountLabel: `AED ${amountValue.toLocaleString("en-AE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
    amountValue,
    status,
    payment,
    pickupLocation: i % 2 === 0 ? "Dubai Marina Hotel Lobby" : "Hotel pickup — Downtown Dubai",
    paymentMethod: payment === "Paid" ? paymentMethodDetail : "—",
    transactionId: `TXN-${202500000 + i}`,
    paymentCardMasked: payment === "Paid" ? paymentMethodDetail : "—",
    paymentGateway: "Stripe",
    paidOnDisplay,
  };
}

export function getGlobalBookingsPageSlice(page: number, pageSize: number): ProviderBookingRow[] {
  const start = (page - 1) * pageSize;
  return Array.from({ length: pageSize }, (_, k) => getGlobalBookingAtIndex(start + k)).filter(
    (r): r is ProviderBookingRow => r != null
  );
}

export function getGlobalBookingsPageCount(pageSize: number): number {
  return Math.max(1, Math.ceil(GLOBAL_BOOKINGS_TOTAL / pageSize));
}
