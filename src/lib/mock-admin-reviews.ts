import { cn } from "@/lib/utils";

export type AdminReviewStatus = "Published" | "Pending" | "Rejected";

export type AdminReviewRow = {
  reviewRef: string;
  reviewerName: string;
  reviewerEmail: string;
  reviewerInitials: string;
  reviewerPhone: string;
  reviewerCountry: string;
  listingTitle: string;
  listingThumbClass: string;
  providerName: string;
  listingType: string;
  listingPublished: boolean;
  rating: number;
  reviewSnippet: string;
  reviewFull: string;
  status: AdminReviewStatus;
  /** Flagged / reported to moderators */
  isReported: boolean;
  dateLabel: string;
  timeLabel: string;
};

export const ADMIN_REVIEWS_TOTAL = 2543;

export const ADMIN_REVIEW_KPI = {
  total: { value: 2_543, trend: "+12.6% vs last month", trendClass: "text-emerald-600" },
  published: { value: 1_985, trend: "+15.6% vs last month", trendClass: "text-emerald-600" },
  pending: { value: 356, trend: "-6.3% vs last month", trendClass: "text-rose-600" },
  rejected: { value: 202, trend: "+8.1% vs last month", trendClass: "text-rose-600" },
  reported: { value: 58, trend: "+4.3% vs last month", trendClass: "text-violet-600" },
} as const;

const THUMBS = [
  "from-amber-400 to-orange-600",
  "from-orange-400 to-red-500",
  "from-yellow-500 to-amber-700",
  "from-slate-400 to-slate-600",
  "from-emerald-400 to-teal-600",
  "from-rose-400 to-pink-600",
  "from-cyan-400 to-blue-600",
  "from-violet-400 to-purple-600",
];

const LISTING_TYPES = ["Adventure", "Experience", "Tour", "Package", "Activity", "Day Trip"];

const FIRST_NAMES = ["John", "Sarah", "Ahmed", "Emma", "Omar", "Lisa", "Raj", "Nora", "James", "Fatima"];
const LAST_NAMES = ["Mathew", "Khan", "Al Farsi", "Wilson", "Hassan", "Müller", "Patel", "Almheiri", "Brown", "Rahman"];

const STATUSES: AdminReviewStatus[] = ["Published", "Pending", "Rejected"];

function initials(first: string, last: string) {
  return `${first[0]}${last[0]}`.toUpperCase();
}

const HERO: AdminReviewRow = {
  reviewRef: "RV-0002543",
  reviewerName: "John Mathew",
  reviewerEmail: "john.mathew@email.com",
  reviewerInitials: "JM",
  reviewerPhone: "+971 50 123 4567",
  reviewerCountry: "United Arab Emirates",
  listingTitle: "Desert Safari Adventure",
  listingThumbClass: THUMBS[0],
  providerName: "Desert Safari UAE",
  listingType: "Adventure",
  listingPublished: true,
  rating: 5,
  reviewSnippet:
    "Amazing experience! The desert safari was thrilling and the staff was very friendly. Read more",
  reviewFull:
    "Amazing experience! The desert safari was thrilling and the staff was very friendly. Highly recommend for anyone visiting Dubai. Pickup was on time, the dune bashing felt safe, and the BBQ dinner under the stars was delicious.",
  status: "Published",
  isReported: false,
  dateLabel: "May 25, 2025",
  timeLabel: "10:30 AM",
};

function buildSnippet(full: string): string {
  const cut = full.slice(0, 72).trim();
  return full.length > 72 ? `${cut}… Read more` : full;
}

function generateRow(index: number, opts?: { forceReported?: boolean }): AdminReviewRow {
  const fn = FIRST_NAMES[index % FIRST_NAMES.length];
  const ln = LAST_NAMES[(index * 3) % LAST_NAMES.length];
  const name = `${fn} ${ln}`;
  const email = `${fn.toLowerCase()}.${ln.toLowerCase().replace(/\s/g, "")}@email.com`;
  const listingIdx = index % 8;
  const thumb = THUMBS[listingIdx];
  const listingType = LISTING_TYPES[index % LISTING_TYPES.length];
  const status = STATUSES[index % STATUSES.length];
  const isReported = opts?.forceReported ?? (index % 7 === 0 || index % 11 === 0);
  const rating = 3 + (index % 3);
  const day = 1 + ((index * 5) % 28);
  const hour = 8 + (index % 12);
  const minute = index % 2 === 0 ? "30" : "15";
  const ampm = index % 2 === 0 ? "AM" : "PM";
  const provider = index % 4 === 0 ? "Arabian Nights Tours" : "Desert Safari UAE";
  const full = `Absolutely incredible experience! The guides were professional, the vehicles were spotless, and the sunset views were unforgettable. Booking was easy and pickup was on time — will book again with ${provider}.`;
  return {
    reviewRef: `RV-${String(2543 - index).padStart(7, "0")}`,
    reviewerName: name,
    reviewerEmail: email,
    reviewerInitials: initials(fn, ln),
    reviewerPhone: `+971 50 ${100 + (index % 800)} ${2000 + index}`,
    reviewerCountry: index % 3 === 0 ? "United Arab Emirates" : index % 3 === 1 ? "Saudi Arabia" : "United Kingdom",
    listingTitle:
      index % 6 === 0
        ? "Sunset Dune Dinner Experience"
        : index % 6 === 1
          ? "VIP Private Desert Tour"
          : "Heritage Village & Safari Combo",
    listingThumbClass: thumb,
    providerName: provider,
    listingType,
    listingPublished: status === "Published",
    rating,
    reviewSnippet: buildSnippet(full),
    reviewFull: full,
    status,
    isReported,
    dateLabel: `May ${day}, 2025`,
    timeLabel: `${hour}:${minute} ${ampm}`,
  };
}

const PAGE_1: AdminReviewRow[] = [
  HERO,
  ...Array.from({ length: 9 }, (_, i) => generateRow(i + 1)),
];

export const ADMIN_REPORTED_REVIEWS_TOTAL = ADMIN_REVIEW_KPI.reported.value;

export function adminReviewStatusPillClass(status: AdminReviewStatus) {
  switch (status) {
    case "Published":
      return "bg-emerald-50 text-emerald-800 ring-emerald-100";
    case "Pending":
      return "bg-amber-50 text-amber-900 ring-amber-100";
    case "Rejected":
      return "bg-rose-50 text-rose-800 ring-rose-100";
    default:
      return "bg-slate-50 text-slate-800 ring-slate-100";
  }
}

export function adminReviewsForPage(
  page: number,
  pageSize: number,
  opts?: { reportedOnly?: boolean }
): AdminReviewRow[] {
  if (opts?.reportedOnly) {
    const start = (page - 1) * pageSize;
    return Array.from({ length: pageSize }, (_, i) =>
      generateRow(start + i + 50, { forceReported: true })
    );
  }
  if (page === 1) {
    if (pageSize <= PAGE_1.length) return PAGE_1.slice(0, pageSize);
    const extra = pageSize - PAGE_1.length;
    return [
      ...PAGE_1,
      ...Array.from({ length: extra }, (_, i) => generateRow(PAGE_1.length + i + 1)),
    ];
  }
  const start = (page - 1) * pageSize;
  return Array.from({ length: pageSize }, (_, i) => generateRow(start + i));
}

export function listingBadgeClass(listingPublished: boolean) {
  return cn(
    "inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1",
    listingPublished
      ? "bg-emerald-50 text-emerald-800 ring-emerald-100"
      : "bg-amber-50 text-amber-900 ring-amber-100"
  );
}
