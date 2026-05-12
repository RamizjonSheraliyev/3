import { MOCK_PROVIDERS, getProviderProfile, type ProviderRow } from "@/lib/mock-providers";

export type ListingStatus = "Published" | "Pending Review" | "Rejected" | "Draft";

export type ProviderListingRow = {
  id: string;
  providerId: string;
  title: string;
  thumbClass: string;
  providerName: string;
  category: string;
  location: string;
  status: ListingStatus;
  type: string;
  views: number;
  createdDate: string;
  description: string;
  lastUpdated: string;
  bookings: number;
};

export type ReviewAdminStatus = "Approved" | "Pending" | "Rejected" | "Report";

export type ProviderReviewRow = {
  id: string;
  providerId: string;
  reviewerName: string;
  reviewerEmail: string;
  reviewerInitials: string;
  listingTitle: string;
  listingThumbClass: string;
  providerName: string;
  listingStatus: "Published" | "Pending Review";
  rating: number;
  reviewSnippet: string;
  reviewFull: string;
  providerResponse: string | null;
  status: ReviewAdminStatus;
  date: string;
  dateDetailed: string;
};

const LISTING_TITLES = [
  "Desert Safari Adventure",
  "Sunset Dune Dinner Experience",
  "Overnight Desert Camping",
  "VIP Private Desert Tour",
  "Morning Sandboarding Session",
  "Heritage Village & Safari Combo",
  "Luxury 4×4 Dune Bashing",
  "Camel Trek & Falcon Show",
  "Quad Bike Desert Trail",
  "Stargazing Desert Night",
];

const LISTING_TYPES = ["Experience", "Tour", "Package", "Activity", "Day Trip"];

const THUMBS = [
  "from-amber-400 to-orange-600",
  "from-orange-400 to-red-500",
  "from-yellow-500 to-amber-700",
  "from-slate-400 to-slate-600",
  "from-emerald-400 to-teal-600",
  "from-rose-400 to-pink-600",
];

const STATUS_ROTATION: ListingStatus[] = [
  "Published",
  "Published",
  "Pending Review",
  "Draft",
  "Published",
  "Rejected",
  "Published",
  "Pending Review",
  "Published",
  "Draft",
  "Published",
  "Pending Review",
];

function numFromId(id: string): number {
  return id.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
}

export function getProviderListingRows(providerId: string): ProviderListingRow[] {
  const p = MOCK_PROVIDERS.find((x) => x.id === providerId);
  if (!p) return [];
  const profile = getProviderProfile(p);
  const displayName = profile.businessName;
  const seed = numFromId(providerId);
  const target = Math.min(Math.max(p.listings, 6), 12);

  return Array.from({ length: target }, (_, i) => {
    const status = STATUS_ROTATION[(seed + i) % STATUS_ROTATION.length];
    const id = `L-${providerId}-${i + 1}`;
    const views = 420 + (seed + i) * 137;
    const bookings = 12 + ((seed + i * 3) % 45);
    return {
      id,
      providerId,
      title:
        i === 0
          ? "Desert Safari Adventure"
          : `${LISTING_TITLES[(seed + i) % LISTING_TITLES.length]} #${i + 1}`,
      thumbClass: THUMBS[(seed + i) % THUMBS.length],
      providerName: displayName,
      category: p.category,
      location: profile.city,
      status,
      type: LISTING_TYPES[(seed + i) % LISTING_TYPES.length],
      views,
      createdDate: `May ${10 + ((i * 2) % 18)}, 2025`,
      lastUpdated: `May ${20 + ((i * 3) % 10)}, 2025`,
      bookings,
      description:
        i === 0
          ? "Experience the golden dunes of Dubai with professional guides, premium 4×4 vehicles, and authentic Bedouin hospitality. Includes dune bashing, sandboarding, camel rides, and a BBQ dinner under the stars."
          : `${displayName} offers a curated ${LISTING_TYPES[(seed + i) % LISTING_TYPES.length].toLowerCase()} in ${profile.city}. Guests enjoy seamless booking, hotel pickup options, and responsive support.`,
    };
  });
}

export function getListingStats(rows: ProviderListingRow[]) {
  const total = rows.length;
  const published = rows.filter((r) => r.status === "Published").length;
  const pendingReview = rows.filter((r) => r.status === "Pending Review").length;
  const rejected = rows.filter((r) => r.status === "Rejected").length;
  const draft = rows.filter((r) => r.status === "Draft").length;
  return { total, published, pendingReview, rejected, draft };
}

const REVIEW_FIRST_NAMES = ["John", "Sarah", "Ahmed", "Emma", "Omar", "Lisa", "Raj", "Nora"];
const REVIEW_LAST_NAMES = ["Mathew", "Khan", "Al Farsi", "Wilson", "Hassan", "Müller", "Patel", "Almheiri"];

export function getProviderReviewRows(providerId: string): ProviderReviewRow[] {
  const p = MOCK_PROVIDERS.find((x) => x.id === providerId);
  if (!p) return [];
  const profile = getProviderProfile(p);
  const displayName = profile.businessName;
  const listings = getProviderListingRows(providerId);
  const seed = numFromId(providerId);
  const target = Math.min(Math.max(p.reviews, 6), 12);

  const statusRot: ReviewAdminStatus[] = [
    "Approved",
    "Approved",
    "Pending",
    "Approved",
    "Rejected",
    "Approved",
    "Report",
    "Pending",
    "Approved",
    "Approved",
    "Pending",
    "Approved",
  ];

  return Array.from({ length: target }, (_, i) => {
    const fn = REVIEW_FIRST_NAMES[(seed + i) % REVIEW_FIRST_NAMES.length];
    const ln = REVIEW_LAST_NAMES[(seed + i * 2) % REVIEW_LAST_NAMES.length];
    const name = `${fn} ${ln}`;
    const email = `${fn.toLowerCase()}.${ln.toLowerCase().replace(/\s/g, "")}@email.com`;
    const initials = `${fn[0]}${ln[0]}`.toUpperCase();
    const listing = listings[i % listings.length];
    const rating = 4 + (i % 2);
    const status = statusRot[(seed + i) % statusRot.length];
    const id = `R-${providerId}-${i + 1}`;
    const snippet =
      "Absolutely incredible experience! The guides were professional, the vehicles were spotless, and the sunset views were unforgettable.";
    const full =
      i === 0
        ? `${snippet} We felt safe throughout dune bashing and loved the BBQ dinner. Highly recommend ${displayName} for families and couples alike.`
        : `${snippet} Booking was easy and pickup was on time. ${listing.title} exceeded expectations — will book again.`;

    return {
      id,
      providerId,
      reviewerName: i === 0 ? "John Mathew" : name,
      reviewerEmail: i === 0 ? "john.mathew@email.com" : email,
      reviewerInitials: i === 0 ? "JM" : initials,
      listingTitle: listing.title,
      listingThumbClass: listing.thumbClass,
      providerName: displayName,
      listingStatus: listing.status === "Draft" ? "Pending Review" : "Published",
      rating,
      reviewSnippet: full.slice(0, 72) + (full.length > 72 ? "…" : ""),
      reviewFull: full,
      providerResponse:
        status === "Approved" || status === "Pending"
          ? `Thank you for your kind words! We're thrilled you enjoyed ${listing.title}. We hope to host you again soon — ${displayName} Team`
          : null,
      status,
      date: `May ${8 + ((i * 2) % 20)}, 2025`,
      dateDetailed: `May ${8 + ((i * 2) % 20)}, 2025 · ${9 + (i % 12)}:${i % 2 === 0 ? "24" : "05"} AM`,
    };
  });
}

export function getReviewStats(rows: ProviderReviewRow[]) {
  const total = rows.length;
  const approved = rows.filter((r) => r.status === "Approved").length;
  const pending = rows.filter((r) => r.status === "Pending").length;
  const rejected = rows.filter((r) => r.status === "Rejected").length;
  const report = rows.filter((r) => r.status === "Report").length;
  return { total, approved, pending, rejected, report };
}

export function listingStatusPillClass(status: ListingStatus) {
  switch (status) {
    case "Published":
      return "bg-emerald-50 text-emerald-800 ring-emerald-100";
    case "Pending Review":
      return "bg-amber-50 text-amber-900 ring-amber-100";
    case "Rejected":
      return "bg-rose-50 text-rose-800 ring-rose-100";
    default:
      return "bg-sky-50 text-sky-900 ring-sky-100";
  }
}

export function reviewStatusPillClass(status: ReviewAdminStatus) {
  switch (status) {
    case "Approved":
      return "bg-emerald-50 text-emerald-800 ring-emerald-100";
    case "Pending":
      return "bg-amber-50 text-amber-900 ring-amber-100";
    case "Rejected":
      return "bg-rose-50 text-rose-800 ring-rose-100";
    default:
      return "bg-violet-50 text-violet-800 ring-violet-100";
  }
}
