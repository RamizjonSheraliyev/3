import {
  type LucideIcon,
  BadgePercent,
  CalendarDays,
  Sparkles,
  PartyPopper,
  Flame,
  Layers,
} from "lucide-react";

export type AdminPromotionTypeStatus = "Active" | "Inactive";

export type AdminPromotionType = {
  id: string;
  name: string;
  description: string;
  status: AdminPromotionTypeStatus;
  icon: LucideIcon;
  iconBg: string;
  iconColor: string;
};

export const ADMIN_PROMOTION_TYPES: AdminPromotionType[] = [
  { id: "1", name: "Discount", description: "Offer a percentage or fixed amount discount on bookings.", status: "Active", icon: BadgePercent, iconBg: "bg-blue-100", iconColor: "text-blue-600" },
  { id: "2", name: "Seasonal Offer", description: "Promote special offers for a specific season.", status: "Active", icon: CalendarDays, iconBg: "bg-emerald-100", iconColor: "text-emerald-600" },
  { id: "3", name: "Special Deal", description: "Create limited-time special deals to boost bookings.", status: "Active", icon: Sparkles, iconBg: "bg-amber-100", iconColor: "text-amber-600" },
  { id: "4", name: "Event Promotion", description: "Promote events, tours, or experiences happening on specific dates.", status: "Active", icon: PartyPopper, iconBg: "bg-violet-100", iconColor: "text-violet-600" },
  { id: "5", name: "Flash Sale", description: "Short duration offers with heavy discounts to drive quick sales.", status: "Inactive", icon: Flame, iconBg: "bg-rose-100", iconColor: "text-rose-600" },
  { id: "6", name: "Bundle Offer", description: "Offer discounts on bundled services or packages.", status: "Active", icon: Layers, iconBg: "bg-sky-100", iconColor: "text-sky-600" },
];

export const adminPromotionTypeStatusPillClass = (status: AdminPromotionTypeStatus) =>
  status === "Active" ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700";