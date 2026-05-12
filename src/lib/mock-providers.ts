export type ProviderRow = {
  id: string;
  name: string;
  email: string;
  initials: string;
  phone: string;
  category: string;
  location: string;
  status: "Active" | "Pending" | "Suspended";
  verified: boolean;
  joined: string;
  listings: number;
  reviews: number;
};

/** Extended fields for the admin “View profile” modal (mock). */
export type ProviderProfileExtras = {
  website: string;
  bookings: number;
  memberSince: string;
  lastUpdated: string;
  providerCode: string;
  about: string;
  tags: string[];
  workingHours: { day: string; range: string }[];
  open24Hours: boolean;
  businessName: string;
  businessType: string;
  address: string;
  country: string;
  city: string;
  longDescription: string;
  whatsapp: string;
  facebookUrl: string;
  instagramUrl: string;
  twitterUrl: string;
  linkedinUrl: string;
};

export type ProviderProfileDetail = ProviderRow & ProviderProfileExtras;

const defaultProfileExtras = (row: ProviderRow): ProviderProfileExtras => ({
  website: `https://${row.email.split("@")[1] ?? "example.ae"}`,
  bookings: row.listings * 12 + row.reviews * 2,
  memberSince: row.joined,
  lastUpdated: "May 30, 2026",
  providerCode: `#PRV${(200 + Number(row.id)).toString().padStart(3, "0")}`,
  about: `${row.name} offers quality ${row.category.toLowerCase()} experiences in ${row.location}. Licensed operator focused on safety and guest satisfaction.`,
  tags: [row.category, row.location, "UAE", "Trusted Partner"].filter(
    (v, i, a) => a.indexOf(v) === i
  ),
  workingHours: [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ].map((day) => ({ day, range: "09:00 AM - 06:00 PM" })),
  open24Hours: false,
  businessName: row.name,
  businessType: row.category === "Tours" ? "Tour Operator" : "Service Provider",
  address: `Business Bay, ${row.location}`,
  country: "United Arab Emirates",
  city: row.location,
  longDescription: `${row.name} serves travelers and residents across ${row.location} and the wider UAE. We maintain up-to-date listings, responsive support, and transparent pricing.`,
  whatsapp: row.phone.replace(/\s/g, "").replace("+", ""),
  facebookUrl: "https://facebook.com/",
  instagramUrl: "https://instagram.com/",
  twitterUrl: "https://x.com/",
  linkedinUrl: "https://linkedin.com/",
});

/** Rich mock copy keyed by provider id (optional). */
const PROFILE_OVERRIDES: Partial<Record<string, Partial<ProviderProfileExtras>>> = {
  "2": {
    businessName: "Desert Safari UAE",
    providerCode: "#PRV218",
    website: "https://desertsafari.ae",
    bookings: 386,
    memberSince: "May 25, 2025",
    lastUpdated: "May 30, 2025",
    about:
      "Desert Safari UAE runs premium desert safaris, dune bashing, and cultural experiences with experienced guides and a modern 4×4 fleet.",
    tags: ["Adventure", "Safari", "Desert Experience", "4x4 Tours", "Family Friendly"],
    businessType: "Tour Operator",
    address: "123 Desert Road, Al Aweer",
    city: "Dubai",
    longDescription:
      "Desert Safari UAE is a premier adventure tourism company specializing in desert experiences, dune adventures, and cultural tours across Dubai and the UAE.",
    facebookUrl: "https://facebook.com/desertadventuresae",
    instagramUrl: "https://instagram.com/desertadventures",
    twitterUrl: "https://x.com/desertadventures_ae",
    linkedinUrl: "https://linkedin.com/company/desert-adventures-ae",
    whatsapp: "971501234567",
  },
};

export function getProviderProfile(row: ProviderRow): ProviderProfileDetail {
  const base = defaultProfileExtras(row);
  const override = PROFILE_OVERRIDES[row.id];
  return { ...row, ...base, ...override };
}

export type BusinessDocumentRow = {
  id: string;
  fileName: string;
  sizeLabel: string;
  uploadedAt: string;
};

export type BusinessInformationExtras = {
  stateEmirate: string;
  zipPostal: string;
  googleMapUrl: string;
  tradeLicenseNumber: string;
  companyRegistrationNumber: string;
  licenseExpiry: string;
  taxRegistrationNumber: string;
  documents: BusinessDocumentRow[];
};

export type BusinessInformationViewModel = ProviderProfileDetail & BusinessInformationExtras;

function defaultBusinessExtras(
  row: ProviderRow,
  profile: ProviderProfileDetail
): BusinessInformationExtras {
  return {
    stateEmirate: profile.city,
    zipPostal: "00000",
    googleMapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${profile.address} ${profile.country}`)}`,
    tradeLicenseNumber: `TL-${row.id.padStart(4, "0")}-UAE`,
    companyRegistrationNumber: `CR-${1000000 + Number(row.id) * 111}`,
    licenseExpiry: "2027-12-31",
    taxRegistrationNumber: `100-234-56789012${row.id}`,
    documents: [
      {
        id: "doc-tl",
        fileName: "trade-license.pdf",
        sizeLabel: "248 KB",
        uploadedAt: "Apr 12, 2025",
      },
      {
        id: "doc-tour",
        fileName: "tourism-license.pdf",
        sizeLabel: "180 KB",
        uploadedAt: "Apr 14, 2025",
      },
      {
        id: "doc-ins",
        fileName: "insurance-certificate.pdf",
        sizeLabel: "512 KB",
        uploadedAt: "May 1, 2025",
      },
    ],
  };
}

const BUSINESS_OVERRIDES: Partial<Record<string, Partial<BusinessInformationExtras>>> = {
  "2": {
    stateEmirate: "Dubai",
    zipPostal: "12345",
    googleMapUrl:
      "https://www.google.com/maps/place/Desert+Safari+UAE/@25.2048493,55.2707828,12z",
    tradeLicenseNumber: "TRN-1234567",
    companyRegistrationNumber: "COMP-7654321",
    licenseExpiry: "2026-05-25",
    taxRegistrationNumber: "100225344900003",
    documents: [
      {
        id: "doc-tl",
        fileName: "trade-license.pdf",
        sizeLabel: "248 KB",
        uploadedAt: "Apr 12, 2025",
      },
      {
        id: "doc-tour",
        fileName: "tourism-license.pdf",
        sizeLabel: "180 KB",
        uploadedAt: "Apr 14, 2025",
      },
      {
        id: "doc-ins",
        fileName: "insurance-certificate.pdf",
        sizeLabel: "512 KB",
        uploadedAt: "May 1, 2025",
      },
    ],
  },
};

export function getBusinessInformationViewModel(row: ProviderRow): BusinessInformationViewModel {
  const profile = getProviderProfile(row);
  const base = defaultBusinessExtras(row, profile);
  const over = BUSINESS_OVERRIDES[row.id];
  return { ...profile, ...base, ...over };
}

export type VerificationChannelKey = "email" | "phone" | "whatsapp" | "website";

export type ContactVerificationHistoryRow = {
  action: string;
  performedBy: string;
  details: string;
  dateTime: string;
};

export type ContactVerificationExtras = {
  verifiedAt: Record<VerificationChannelKey, string>;
  whatsappDisplay: string;
  verificationDocumentRows: {
    id: string;
    name: string;
    docType: string;
    fileName: string;
    uploadedOn: string;
    verified: boolean;
  }[];
  verificationHistory: ContactVerificationHistoryRow[];
};

export type ContactVerificationViewModel = BusinessInformationViewModel & ContactVerificationExtras;

function defaultContactVerificationExtras(
  vm: BusinessInformationViewModel
): ContactVerificationExtras {
  const baseDate = "May 25, 2025 10:30 AM";
  const wa = vm.whatsapp.replace(/\D/g, "");
  const waDisplay =
    wa.length >= 12 && wa.startsWith("971")
      ? `+971 ${wa.slice(3, 5)} ${wa.slice(5, 8)} ${wa.slice(8)}`
      : `+${vm.whatsapp}`;
  return {
    whatsappDisplay: waDisplay,
    verifiedAt: {
      email: baseDate,
      phone: "May 25, 2025 10:31 AM",
      whatsapp: "May 25, 2025 10:32 AM",
      website: "May 26, 2025 09:15 AM",
    },
    verificationDocumentRows: vm.documents.map((d, i) => ({
      id: d.id,
      name: ["Trade License", "Tourism License", "Insurance Certificate"][i] ?? "Document",
      docType: i === 2 ? "Insurance" : "License",
      fileName: d.fileName,
      uploadedOn: d.uploadedAt,
      verified: true,
    })),
    verificationHistory: [
      {
        action: "Verified",
        performedBy: "Super Admin",
        details: `Email address ${vm.email} has been verified.`,
        dateTime: "May 25, 2025 10:30 AM",
      },
      {
        action: "Verified",
        performedBy: "Super Admin",
        details: `Phone number ${vm.phone} has been verified.`,
        dateTime: "May 25, 2025 10:31 AM",
      },
      {
        action: "Document uploaded",
        performedBy: "Super Admin",
        details: "Trade license document uploaded and approved.",
        dateTime: "Apr 12, 2025 2:00 PM",
      },
    ],
  };
}

const CONTACT_VERIFICATION_OVERRIDES: Partial<
  Record<string, Partial<ContactVerificationExtras>>
> = {
  "2": {
    verifiedAt: {
      email: "May 28, 2025 10:30 AM",
      phone: "May 28, 2025 10:31 AM",
      whatsapp: "May 28, 2025 10:32 AM",
      website: "May 28, 2025 10:45 AM",
    },
    verificationHistory: [
      {
        action: "Email Verified",
        performedBy: "Super Admin",
        details: "Email address info@desertsafari.ae verified successfully.",
        dateTime: "May 28, 2025 10:30 AM",
      },
      {
        action: "Phone Verified",
        performedBy: "Super Admin",
        details: "Phone number +971 50 123 4567 verified via OTP.",
        dateTime: "May 28, 2025 10:31 AM",
      },
      {
        action: "WhatsApp Verified",
        performedBy: "Super Admin",
        details: "WhatsApp number matched business contact.",
        dateTime: "May 28, 2025 10:32 AM",
      },
      {
        action: "Website Verified",
        performedBy: "Super Admin",
        details: "Domain desertsafari.ae ownership confirmed.",
        dateTime: "May 28, 2025 10:45 AM",
      },
      {
        action: "Document uploaded",
        performedBy: "Super Admin",
        details: "Trade license document uploaded and approved.",
        dateTime: "Apr 12, 2025 2:00 PM",
      },
    ],
  },
};

export function getContactVerificationView(row: ProviderRow): ContactVerificationViewModel {
  const vm = getBusinessInformationViewModel(row);
  const base = defaultContactVerificationExtras(vm);
  const over = CONTACT_VERIFICATION_OVERRIDES[row.id];
  return {
    ...vm,
    ...base,
    ...over,
    verifiedAt: { ...base.verifiedAt, ...over?.verifiedAt },
    verificationDocumentRows:
      over?.verificationDocumentRows ?? base.verificationDocumentRows,
    verificationHistory: over?.verificationHistory ?? base.verificationHistory,
  };
}

export const MOCK_PROVIDERS: ProviderRow[] = [
  {
    id: "1",
    name: "Luxury Rides LLC",
    email: "ops@luxuryrides.ae",
    initials: "LR",
    phone: "+971 50 000 1111",
    category: "Car Rental",
    location: "Dubai",
    status: "Active",
    verified: true,
    joined: "Dec 8, 2024",
    listings: 42,
    reviews: 89,
  },
  {
    id: "2",
    name: "Desert Adventures",
    email: "info@desertsafari.ae",
    initials: "DA",
    phone: "+971 50 123 4567",
    category: "Adventure",
    location: "Dubai",
    status: "Active",
    verified: true,
    joined: "Jan 30, 2025",
    listings: 18,
    reviews: 41,
  },
  {
    id: "3",
    name: "Marina Yachts",
    email: "book@marinayachts.ae",
    initials: "MY",
    phone: "+971 4 123 4567",
    category: "Yacht",
    location: "Abu Dhabi",
    status: "Pending",
    verified: false,
    joined: "May 2, 2026",
    listings: 0,
    reviews: 0,
  },
  {
    id: "4",
    name: "Skyline Heli",
    email: "fly@skylineheli.ae",
    initials: "SH",
    phone: "+971 56 999 8888",
    category: "Adventure",
    location: "Dubai",
    status: "Suspended",
    verified: true,
    joined: "Aug 14, 2024",
    listings: 6,
    reviews: 12,
  },
  {
    id: "5",
    name: "Old Town Guides",
    email: "guides@oldtown.ae",
    initials: "OG",
    phone: "+971 52 444 5555",
    category: "City Tours",
    location: "Sharjah",
    status: "Active",
    verified: true,
    joined: "Feb 19, 2025",
    listings: 9,
    reviews: 27,
  },
  {
    id: "6",
    name: "Coastal Divers",
    email: "dive@coastal.ae",
    initials: "CD",
    phone: "+971 50 777 6666",
    category: "Water Sports",
    location: "Fujairah",
    status: "Active",
    verified: false,
    joined: "Mar 11, 2025",
    listings: 4,
    reviews: 8,
  },
  {
    id: "7",
    name: "Royal Spa Retreat",
    email: "spa@royalretreat.ae",
    initials: "RS",
    phone: "+971 4 555 0101",
    category: "Wellness",
    location: "Dubai",
    status: "Pending",
    verified: false,
    joined: "May 9, 2026",
    listings: 1,
    reviews: 0,
  },
  {
    id: "8",
    name: "Heritage Photo Walks",
    email: "walks@heritage.ae",
    initials: "HP",
    phone: "+971 58 303 2020",
    category: "Photo & Video",
    location: "Al Ain",
    status: "Active",
    verified: true,
    joined: "Nov 2, 2024",
    listings: 11,
    reviews: 34,
  },
];
