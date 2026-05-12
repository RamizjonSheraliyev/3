export type AdminDestinationStatus = "Active" | "Inactive";

export type AdminDestinationRow = {
  id: string;
  name: string;
  country: string;
  region: string;
  listings: number;
  status: AdminDestinationStatus;
  createdDate: string;
  createdTime: string;
  imageAlt: string;
  imageGradientClass: string;
  overview: {
    destinationId: string;
    totalListings: number;
    totalBookings: number;
    totalRevenue: string;
    avgRating: number;
    createdDate: string;
    lastUpdatedDate: string;
  };
  description: string;
  topAttractions: string[];
};

export const ADMIN_DESTINATIONS_TOTAL = 56;

export const ADMIN_DESTINATION_KPI = {
  total: { value: 56, trend: "+16.7% vs last month", trendUp: true },
  active: { value: 48, trend: "+12.4% vs last month", trendUp: true },
  inactive: { value: 6, trend: "-3.4% vs last month", trendUp: false },
  popular: { value: 12, trend: "+6.1% vs last month", trendUp: true },
  requests: { value: 4, trend: "+20.0% vs last month", trendUp: true },
} as const;

const IMG = [
  "from-sky-500 to-indigo-700",
  "from-emerald-500 to-teal-700",
  "from-amber-500 to-orange-700",
  "from-violet-500 to-purple-700",
  "from-rose-500 to-pink-700",
  "from-cyan-500 to-blue-700",
];

export const MOCK_ADMIN_DESTINATIONS: AdminDestinationRow[] = [
  {
    id: "DEST-00056",
    name: "Dubai",
    country: "United Arab Emirates",
    region: "Middle East",
    listings: 248,
    status: "Active",
    createdDate: "May 25, 2025",
    createdTime: "10:30 AM",
    imageAlt: "Dubai skyline",
    imageGradientClass: IMG[0],
    overview: {
      destinationId: "DEST-00056",
      totalListings: 248,
      totalBookings: 1348,
      totalRevenue: "AED 256,780.00",
      avgRating: 4.8,
      createdDate: "May 25, 2025 10:30 AM",
      lastUpdatedDate: "May 25, 2025 10:30 AM",
    },
    description:
      "Dubai is a global city and a popular tourist destination known for its luxury shopping, ultramodern architecture, and vibrant nightlife.",
    topAttractions: ["Burj Khalifa", "Dubai Mall", "Palm Jumeirah", "Dubai Marina"],
  },
  {
    id: "DEST-00055",
    name: "Paris",
    country: "France",
    region: "Europe",
    listings: 182,
    status: "Active",
    createdDate: "May 24, 2025",
    createdTime: "09:15 AM",
    imageAlt: "Paris city",
    imageGradientClass: IMG[3],
    overview: {
      destinationId: "DEST-00055",
      totalListings: 182,
      totalBookings: 980,
      totalRevenue: "EUR 189,240.00",
      avgRating: 4.7,
      createdDate: "May 24, 2025 09:15 AM",
      lastUpdatedDate: "May 24, 2025 09:15 AM",
    },
    description:
      "Paris offers iconic landmarks, world-class museums, and charming streets filled with cafés and boutiques.",
    topAttractions: ["Eiffel Tower", "Louvre Museum", "Montmartre", "Seine Cruise"],
  },
  {
    id: "DEST-00054",
    name: "Bali",
    country: "Indonesia",
    region: "Asia",
    listings: 156,
    status: "Active",
    createdDate: "May 24, 2025",
    createdTime: "06:45 PM",
    imageAlt: "Bali island",
    imageGradientClass: IMG[1],
    overview: {
      destinationId: "DEST-00054",
      totalListings: 156,
      totalBookings: 840,
      totalRevenue: "USD 98,200.00",
      avgRating: 4.6,
      createdDate: "May 24, 2025 06:45 PM",
      lastUpdatedDate: "May 24, 2025 06:45 PM",
    },
    description:
      "Bali is famous for forested volcanic mountains, iconic rice paddies, beaches, and coral reefs.",
    topAttractions: ["Ubud", "Tanah Lot", "Uluwatu Temple", "Seminyak Beach"],
  },
  {
    id: "DEST-00053",
    name: "New York",
    country: "United States",
    region: "North America",
    listings: 132,
    status: "Active",
    createdDate: "May 24, 2025",
    createdTime: "02:10 PM",
    imageAlt: "New York skyline",
    imageGradientClass: IMG[5],
    overview: {
      destinationId: "DEST-00053",
      totalListings: 132,
      totalBookings: 720,
      totalRevenue: "USD 140,120.00",
      avgRating: 4.5,
      createdDate: "May 24, 2025 02:10 PM",
      lastUpdatedDate: "May 24, 2025 02:10 PM",
    },
    description:
      "New York City is known for its skyline, Broadway shows, renowned museums, and diverse neighborhoods.",
    topAttractions: ["Times Square", "Central Park", "Statue of Liberty", "Broadway"],
  },
  {
    id: "DEST-00052",
    name: "London",
    country: "United Kingdom",
    region: "Europe",
    listings: 118,
    status: "Active",
    createdDate: "May 23, 2025",
    createdTime: "11:05 AM",
    imageAlt: "London city",
    imageGradientClass: IMG[2],
    overview: {
      destinationId: "DEST-00052",
      totalListings: 118,
      totalBookings: 650,
      totalRevenue: "GBP 112,700.00",
      avgRating: 4.4,
      createdDate: "May 23, 2025 11:05 AM",
      lastUpdatedDate: "May 23, 2025 11:05 AM",
    },
    description:
      "London blends historic landmarks with modern culture, museums, markets, and riverfront views.",
    topAttractions: ["Big Ben", "Tower Bridge", "British Museum", "London Eye"],
  },
  {
    id: "DEST-00051",
    name: "Maldives",
    country: "Maldives",
    region: "Asia",
    listings: 98,
    status: "Active",
    createdDate: "May 23, 2025",
    createdTime: "08:30 AM",
    imageAlt: "Maldives beach",
    imageGradientClass: IMG[4],
    overview: {
      destinationId: "DEST-00051",
      totalListings: 98,
      totalBookings: 410,
      totalRevenue: "USD 76,540.00",
      avgRating: 4.6,
      createdDate: "May 23, 2025 08:30 AM",
      lastUpdatedDate: "May 23, 2025 08:30 AM",
    },
    description:
      "The Maldives is a tropical paradise known for clear waters, luxury resorts, and incredible marine life.",
    topAttractions: ["Snorkeling", "Resort Islands", "Sunset Cruise", "Diving"],
  },
];

export function adminDestinationStatusPillClass(status: AdminDestinationStatus) {
  return status === "Active"
    ? "bg-emerald-50 text-emerald-700"
    : "bg-amber-50 text-amber-800";
}

