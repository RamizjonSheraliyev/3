import type { LucideIcon } from "lucide-react";
import {
  Mountain,
  Building2,
  Sailboat,
  Footprints,
  Waves,
  Sun,
  Ship,
  Landmark,
  FerrisWheel,
  Utensils,
} from "lucide-react";

export type AdminCategoryStatus = "Active" | "Inactive";

export type AdminCategoryRow = {
  id: string;
  name: string;
  parentCategory: string;
  icon: LucideIcon;
  iconClassName: string;
  listings: number;
  status: AdminCategoryStatus;
  createdDate: string;
  createdTime: string;
  description: string;
  featured: boolean;
  lastUpdatedDate: string;
  lastUpdatedTime: string;
  performance: {
    totalListings: number;
    totalBookings: number;
    totalRevenue: string;
    avgRating: number;
  };
};

export const ADMIN_CATEGORIES_TOTAL = 24;

export const ADMIN_CATEGORY_KPI = {
  total: { value: 24, trend: "+5.4% vs last month", trendUp: true, iconTone: "blue" as const },
  active: { value: 20, trend: "+8.0% vs last month", trendUp: true, iconTone: "green" as const },
  inactive: { value: 4, trend: "-10.0% vs last month", trendUp: false, iconTone: "orange" as const },
  featured: { value: 8, trend: "+3.3% vs last month", trendUp: true, iconTone: "violet" as const },
  requests: { value: 3, trend: "-25.0% vs last month", trendUp: false, iconTone: "rose" as const },
} as const;

export const MOCK_ADMIN_CATEGORIES: AdminCategoryRow[] = [
  {
    id: "CAT-00001",
    name: "Adventure",
    parentCategory: "—",
    icon: Mountain,
    iconClassName: "text-violet-600",
    listings: 246,
    status: "Active",
    createdDate: "May 25, 2025",
    createdTime: "10:30 AM",
    description: "Adventure activities and thrilling experiences",
    featured: true,
    lastUpdatedDate: "May 25, 2025",
    lastUpdatedTime: "10:30 AM",
    performance: {
      totalListings: 246,
      totalBookings: 1543,
      totalRevenue: "AED 256,780.00",
      avgRating: 4.7,
    },
  },
  {
    id: "CAT-00002",
    name: "City Tour",
    parentCategory: "—",
    icon: Building2,
    iconClassName: "text-blue-600",
    listings: 182,
    status: "Active",
    createdDate: "May 25, 2025",
    createdTime: "09:15 AM",
    description: "Guided city experiences and attractions",
    featured: false,
    lastUpdatedDate: "May 25, 2025",
    lastUpdatedTime: "09:15 AM",
    performance: {
      totalListings: 182,
      totalBookings: 980,
      totalRevenue: "AED 189,240.00",
      avgRating: 4.6,
    },
  },
  {
    id: "CAT-00003",
    name: "Yacht",
    parentCategory: "Adventure",
    icon: Sailboat,
    iconClassName: "text-sky-600",
    listings: 96,
    status: "Active",
    createdDate: "May 24, 2025",
    createdTime: "06:45 PM",
    description: "Luxury yacht cruises and charters",
    featured: true,
    lastUpdatedDate: "May 24, 2025",
    lastUpdatedTime: "06:45 PM",
    performance: {
      totalListings: 96,
      totalBookings: 612,
      totalRevenue: "AED 312,500.00",
      avgRating: 4.8,
    },
  },
  {
    id: "CAT-00004",
    name: "Hiking",
    parentCategory: "Adventure",
    icon: Footprints,
    iconClassName: "text-emerald-600",
    listings: 118,
    status: "Active",
    createdDate: "May 24, 2025",
    createdTime: "04:20 PM",
    description: "Outdoor hikes and guided trails",
    featured: false,
    lastUpdatedDate: "May 24, 2025",
    lastUpdatedTime: "04:20 PM",
    performance: {
      totalListings: 118,
      totalBookings: 740,
      totalRevenue: "AED 98,200.00",
      avgRating: 4.5,
    },
  },
  {
    id: "CAT-00005",
    name: "Water Activities",
    parentCategory: "Adventure",
    icon: Waves,
    iconClassName: "text-cyan-600",
    listings: 88,
    status: "Active",
    createdDate: "May 24, 2025",
    createdTime: "02:10 PM",
    description: "Water sports and coastal activities",
    featured: true,
    lastUpdatedDate: "May 24, 2025",
    lastUpdatedTime: "02:10 PM",
    performance: {
      totalListings: 88,
      totalBookings: 530,
      totalRevenue: "AED 140,120.00",
      avgRating: 4.6,
    },
  },
  {
    id: "CAT-00006",
    name: "Desert Safari",
    parentCategory: "Adventure",
    icon: Sun,
    iconClassName: "text-amber-600",
    listings: 210,
    status: "Active",
    createdDate: "May 23, 2025",
    createdTime: "11:05 AM",
    description: "Desert tours, dune bashing, and camping",
    featured: true,
    lastUpdatedDate: "May 23, 2025",
    lastUpdatedTime: "11:05 AM",
    performance: {
      totalListings: 210,
      totalBookings: 1802,
      totalRevenue: "AED 420,980.00",
      avgRating: 4.7,
    },
  },
  {
    id: "CAT-00007",
    name: "Cruises",
    parentCategory: "Nature",
    icon: Ship,
    iconClassName: "text-indigo-600",
    listings: 74,
    status: "Active",
    createdDate: "May 23, 2025",
    createdTime: "08:30 AM",
    description: "Cruises and scenic boat tours",
    featured: false,
    lastUpdatedDate: "May 23, 2025",
    lastUpdatedTime: "08:30 AM",
    performance: {
      totalListings: 74,
      totalBookings: 410,
      totalRevenue: "AED 112,700.00",
      avgRating: 4.4,
    },
  },
  {
    id: "CAT-00008",
    name: "Cultural Tours",
    parentCategory: "City Tour",
    icon: Landmark,
    iconClassName: "text-purple-600",
    listings: 68,
    status: "Active",
    createdDate: "May 22, 2025",
    createdTime: "03:20 PM",
    description: "Museums, heritage sites, and culture",
    featured: false,
    lastUpdatedDate: "May 22, 2025",
    lastUpdatedTime: "03:20 PM",
    performance: {
      totalListings: 68,
      totalBookings: 398,
      totalRevenue: "AED 76,540.00",
      avgRating: 4.5,
    },
  },
  {
    id: "CAT-00009",
    name: "Theme Parks",
    parentCategory: "Family",
    icon: FerrisWheel,
    iconClassName: "text-pink-600",
    listings: 54,
    status: "Inactive",
    createdDate: "May 22, 2025",
    createdTime: "06:35 PM",
    description: "Theme parks and family entertainment",
    featured: false,
    lastUpdatedDate: "May 22, 2025",
    lastUpdatedTime: "06:35 PM",
    performance: {
      totalListings: 54,
      totalBookings: 240,
      totalRevenue: "AED 65,000.00",
      avgRating: 4.3,
    },
  },
  {
    id: "CAT-00010",
    name: "Food & Dining",
    parentCategory: "City Tour",
    icon: Utensils,
    iconClassName: "text-orange-600",
    listings: 47,
    status: "Inactive",
    createdDate: "May 22, 2025",
    createdTime: "03:20 PM",
    description: "Food tours, dining experiences, and tastings",
    featured: false,
    lastUpdatedDate: "May 22, 2025",
    lastUpdatedTime: "03:20 PM",
    performance: {
      totalListings: 47,
      totalBookings: 190,
      totalRevenue: "AED 43,200.00",
      avgRating: 4.2,
    },
  },
];

export function adminCategoryStatusPillClass(status: AdminCategoryStatus) {
  return status === "Active"
    ? "bg-emerald-50 text-emerald-700"
    : "bg-amber-50 text-amber-800";
}

