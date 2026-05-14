"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Building2,
  CalendarCheck,
  Star,
  ListOrdered,
  FolderTree,
  MapPin,
  TicketPercent,
  FileText,
  BookOpen,
  Bell,
  BarChart3,
  Megaphone,
  Crown,
  Settings as SettingsIcon,
  Server,
  ChevronRight,
  ChevronDown,
  Headphones,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const A = "/admin";

type NavLeaf = { href: string; label: string };
type NavEntry =
  | { type: "link"; href: string; label: string; icon: React.ComponentType<{ className?: string }>; exact?: boolean; badge?: string }
  | { type: "group"; label: string; icon: React.ComponentType<{ className?: string }>; badge?: string; children: NavLeaf[] };

const nav: NavEntry[] = [
  { type: "link", href: `${A}/dashboard`, label: "Dashboard", icon: LayoutDashboard, exact: true },
  { type: "group", label: "Users", icon: Users, children: [
    { href: `${A}/users`, label: "All Users" },
    { href: `${A}/users/roles`, label: "User Roles" },
    { href: `${A}/users/permissions`, label: "Permissions" },
  ]},
  { type: "group", label: "Providers", icon: Building2, badge: "New", children: [
    { href: `${A}/providers`, label: "All Providers" },
    { href: `${A}/providers?add=1`, label: "Add New Provider" },
  ]},
  { type: "group", label: "Bookings", icon: CalendarCheck, children: [
    { href: `${A}/bookings`, label: "All Bookings" },
    { href: `${A}/bookings/calendar`, label: "Calendar" },
  ]},
  { type: "group", label: "Reviews", icon: Star, children: [
    { href: `${A}/reviews`, label: "All Reviews" },
    { href: `${A}/reviews/reported`, label: "Reported Reviews" },
  ]},
  { type: "link", href: `${A}/listings`, label: "Listings", icon: ListOrdered },
  { type: "group", label: "Categories", icon: FolderTree, children: [
    { href: `${A}/categories`, label: "All Categories" },
    { href: `${A}/categories/add`, label: "Add Category" },
    { href: `${A}/categories/requests`, label: "Category Requests" },
  ]},
  { type: "group", label: "Destinations", icon: MapPin, children: [
    { href: `${A}/destinations`, label: "All Destinations" },
    { href: `${A}/destinations/add`, label: "Add Destination" },
    { href: `${A}/destinations/requests`, label: "Destination Requests" },
  ]},
  { type: "group", label: "Payments", icon: TicketPercent, children: [
    { href: `${A}/payments`, label: "All Payments" },
    { href: `${A}/payments/provider-transactions`, label: "Provider Transactions" },
    { href: `${A}/payments/payouts`, label: "Payouts" },
    { href: `${A}/payments/refunds`, label: "Refunds" },
    { href: `${A}/payments/methods`, label: "Payment Methods" },
  ]},
  { type: "group", label: "Coupons & Promotions", icon: TicketPercent, children: [
    { href: `${A}/coupons`, label: "All Coupons" },
    { href: `${A}/coupons/add`, label: "Add Coupon" },
    { href: `${A}/coupons/promotions`, label: "Promotions" },
    { href: `${A}/coupons/promotion-types`, label: "Promotion Types" },
    { href: `${A}/coupons/usage-analytics`, label: "Usage Analytics" },
  ]},
  { type: "group", label: "Pages", icon: FileText, children: [
    { href: `${A}/pages`, label: "All Pages" },
    { href: `${A}/pages/add`, label: "Add Page" },
    { href: `${A}/pages/categories`, label: "Page Categories" },
  ]},
  { type: "group", label: "Blog", icon: BookOpen, children: [
    { href: `${A}/blog`, label: "All Posts" },
    { href: `${A}/blog/add`, label: "Add New Post" },
    { href: `${A}/blog/categories`, label: "Categories" },
    { href: `${A}/blog/tags`, label: "Tags" },
  ]},
  { type: "group", label: "Advertising", icon: Megaphone, children: [
    { href: `${A}/advertising`, label: "Overview" },
    { href: `${A}/advertising/providers`, label: "Providers" },
    { href: `${A}/advertising/ads`, label: "Ads" },
    { href: `${A}/advertising/placements`, label: "Ad Placements" },
    { href: `${A}/advertising/reports`, label: "Reports" },
  ]},
  { type: "group", label: "Subscriptions", icon: Crown, children: [
    { href: `${A}/subscriptions`, label: "Overview" },
    { href: `${A}/subscriptions/providers`, label: "Providers" },
    { href: `${A}/subscriptions/plans`, label: "Plans & Packages" },
    { href: `${A}/subscriptions/subscribers`, label: "Subscribers" },
    { href: `${A}/subscriptions/transactions`, label: "Transactions" },
  ]},
  { type: "link", href: `${A}/notifications`, label: "Notifications", icon: Bell },
  { type: "group", label: "Settings", icon: SettingsIcon, children: [
    { href: `${A}/settings`, label: "General Settings" },
    { href: `${A}/settings/email`, label: "Email Settings" },
    { href: `${A}/settings/language`, label: "Language Settings" },
    { href: `${A}/settings/seo`, label: "SEO Settings" },
    { href: `${A}/settings/security`, label: "Security Settings" },
  ]},
  { type: "link", href: `${A}/reports`, label: "Reports & Analytics", icon: BarChart3 },
  { type: "link", href: `${A}/system`, label: "System Management", icon: Server },
];

function groupActive(pathname: string, children: NavLeaf[]) {
  return children.some((c) => {
    const pathOnly = c.href.split("?")[0];
    return pathname === pathOnly || pathname.startsWith(`${pathOnly}/`);
  });
}

function childIsActive(pathname: string, searchParams: URLSearchParams, groupLabel: string, child: NavLeaf): boolean {
  if (groupLabel === "Providers") {
    const add = searchParams.get("add") === "1";
    if (child.href.includes("add=1")) return pathname === `${A}/providers` && add;
    return pathname === `${A}/providers` && !add;
  }
  if (groupLabel === "Bookings") {
    if (child.href.endsWith("/calendar")) return pathname === `${A}/bookings/calendar`;
    return pathname === `${A}/bookings`;
  }
  if (groupLabel === "Reviews") {
    if (child.href.endsWith("/reported")) return pathname === `${A}/reviews/reported`;
    return pathname === `${A}/reviews`;
  }
  if (groupLabel === "Categories") {
    if (child.href.endsWith("/add")) return pathname === `${A}/categories/add`;
    if (child.href.endsWith("/requests")) return pathname === `${A}/categories/requests`;
    return pathname === `${A}/categories`;
  }
  if (groupLabel === "Destinations") {
    if (child.href.endsWith("/add")) return pathname === `${A}/destinations/add`;
    if (child.href.endsWith("/requests")) return pathname === `${A}/destinations/requests`;
    return pathname === `${A}/destinations`;
  }
  if (groupLabel === "Coupons & Promotions") {
    if (child.href.endsWith("/add")) return pathname === `${A}/coupons/add`;
    if (child.href.endsWith("/promotions")) return pathname === `${A}/coupons/promotions`;
    if (child.href.endsWith("/promotion-types")) return pathname === `${A}/coupons/promotion-types` || pathname.startsWith(`${A}/coupons/promotion-types/`);
    if (child.href.endsWith("/usage-analytics")) return pathname === `${A}/coupons/usage-analytics`;
    return pathname === `${A}/coupons`;
  }
  if (groupLabel === "Pages") {
    if (child.href.endsWith("/add")) return pathname === `${A}/pages/add`;
    if (child.href.endsWith("/categories")) return pathname === `${A}/pages/categories`;
    return pathname === `${A}/pages`;
  }
  if (groupLabel === "Blog") {
    if (child.href.endsWith("/add")) return pathname === `${A}/blog/add`;
    if (child.href.endsWith("/categories")) return pathname === `${A}/blog/categories` || pathname.startsWith(`${A}/blog/categories/`);
    if (child.href.endsWith("/tags")) return pathname === `${A}/blog/tags` || pathname.startsWith(`${A}/blog/tags/`);
    return pathname === `${A}/blog`;
  }
  if (groupLabel === "Advertising") {
    if (child.href.endsWith("/providers")) return pathname === `${A}/advertising/providers`;
    if (child.href.endsWith("/ads")) return pathname === `${A}/advertising/ads` || pathname.startsWith(`${A}/advertising/ads/`);
    if (child.href.endsWith("/placements")) return pathname === `${A}/advertising/placements`;
    if (child.href.endsWith("/reports")) return pathname === `${A}/advertising/reports`;
    return pathname === `${A}/advertising`;
  }
  if (groupLabel === "Subscriptions") {
    if (child.href.endsWith("/providers")) return pathname === `${A}/subscriptions/providers`;
    if (child.href.endsWith("/plans")) return pathname === `${A}/subscriptions/plans` || pathname.startsWith(`${A}/subscriptions/plans/`);
    if (child.href.endsWith("/subscribers")) return pathname === `${A}/subscriptions/subscribers`;
    if (child.href.endsWith("/transactions")) return pathname === `${A}/subscriptions/transactions`;
    return pathname === `${A}/subscriptions`;
  }
  if (groupLabel === "Settings") {
    if (child.href.endsWith("/email")) return pathname === `${A}/settings/email`;
    if (child.href.endsWith("/language")) return pathname === `${A}/settings/language`;
    if (child.href.endsWith("/seo")) return pathname === `${A}/settings/seo`;
    if (child.href.endsWith("/security")) return pathname === `${A}/settings/security`;
    return pathname === `${A}/settings`;
  }
  if (groupLabel === "Payments") {
    if (child.href.endsWith("/provider-transactions")) return pathname === `${A}/payments/provider-transactions` || pathname.startsWith(`${A}/payments/provider-transactions/`);
    if (child.href.endsWith("/payouts")) return pathname === `${A}/payments/payouts` || pathname.startsWith(`${A}/payments/payouts/`);
    if (child.href.endsWith("/refunds")) return pathname === `${A}/payments/refunds` || pathname.startsWith(`${A}/payments/refunds/`);
    if (child.href.endsWith("/methods")) return pathname === `${A}/payments/methods` || pathname.startsWith(`${A}/payments/methods/`);
    return pathname === `${A}/payments` || pathname.startsWith(`${A}/payments/`);
  }
  return pathname === child.href;
}

export function AdminSidebar({ onNavigate, className = "" }: { onNavigate?: () => void; className?: string }) {
  const pathname = usePathname() ?? "";
  const searchParams = useSearchParams();

  const [usersOpen, setUsersOpen] = React.useState(() => pathname.startsWith(`${A}/users`));
  const [providersOpen, setProvidersOpen] = React.useState(() => pathname.startsWith(`${A}/providers`));
  const [bookingsOpen, setBookingsOpen] = React.useState(() => pathname.startsWith(`${A}/bookings`));
  const [reviewsOpen, setReviewsOpen] = React.useState(() => pathname.startsWith(`${A}/reviews`));
  const [categoriesOpen, setCategoriesOpen] = React.useState(() => pathname.startsWith(`${A}/categories`));
  const [destinationsOpen, setDestinationsOpen] = React.useState(() => pathname.startsWith(`${A}/destinations`));
  const [paymentsOpen, setPaymentsOpen] = React.useState(() => pathname.startsWith(`${A}/payments`));
  const [couponsOpen, setCouponsOpen] = React.useState(() => pathname.startsWith(`${A}/coupons`));
  const [pagesOpen, setPagesOpen] = React.useState(() => pathname.startsWith(`${A}/pages`));
  const [blogOpen, setBlogOpen] = React.useState(() => pathname.startsWith(`${A}/blog`));
  const [advertisingOpen, setAdvertisingOpen] = React.useState(() => pathname.startsWith(`${A}/advertising`));
  const [subscriptionsOpen, setSubscriptionsOpen] = React.useState(() => pathname.startsWith(`${A}/subscriptions`));
  const [settingsOpen, setSettingsOpen] = React.useState(() => pathname.startsWith(`${A}/settings`));

  React.useEffect(() => { if (pathname.startsWith(`${A}/users`)) setUsersOpen(true); }, [pathname]);
  React.useEffect(() => { if (pathname.startsWith(`${A}/providers`)) setProvidersOpen(true); }, [pathname]);
  React.useEffect(() => { if (pathname.startsWith(`${A}/bookings`)) setBookingsOpen(true); }, [pathname]);
  React.useEffect(() => { if (pathname.startsWith(`${A}/reviews`)) setReviewsOpen(true); }, [pathname]);
  React.useEffect(() => { if (pathname.startsWith(`${A}/categories`)) setCategoriesOpen(true); }, [pathname]);
  React.useEffect(() => { if (pathname.startsWith(`${A}/destinations`)) setDestinationsOpen(true); }, [pathname]);
  React.useEffect(() => { if (pathname.startsWith(`${A}/payments`)) setPaymentsOpen(true); }, [pathname]);
  React.useEffect(() => { if (pathname.startsWith(`${A}/coupons`)) setCouponsOpen(true); }, [pathname]);
  React.useEffect(() => { if (pathname.startsWith(`${A}/pages`)) setPagesOpen(true); }, [pathname]);
  React.useEffect(() => { if (pathname.startsWith(`${A}/blog`)) setBlogOpen(true); }, [pathname]);
  React.useEffect(() => { if (pathname.startsWith(`${A}/advertising`)) setAdvertisingOpen(true); }, [pathname]);
  React.useEffect(() => { if (pathname.startsWith(`${A}/subscriptions`)) setSubscriptionsOpen(true); }, [pathname]);
  React.useEffect(() => { if (pathname.startsWith(`${A}/settings`)) setSettingsOpen(true); }, [pathname]);

  const isActive = (href: string, exact?: boolean) => {
    if (exact) return pathname === href;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const toggleGroup = (label: string) => {
    if (label === "Users") setUsersOpen((o) => !o);
    if (label === "Providers") setProvidersOpen((o) => !o);
    if (label === "Bookings") setBookingsOpen((o) => !o);
    if (label === "Reviews") setReviewsOpen((o) => !o);
    if (label === "Categories") setCategoriesOpen((o) => !o);
    if (label === "Destinations") setDestinationsOpen((o) => !o);
    if (label === "Payments") setPaymentsOpen((o) => !o);
    if (label === "Coupons & Promotions") setCouponsOpen((o) => !o);
    if (label === "Pages") setPagesOpen((o) => !o);
    if (label === "Blog") setBlogOpen((o) => !o);
    if (label === "Advertising") setAdvertisingOpen((o) => !o);
    if (label === "Subscriptions") setSubscriptionsOpen((o) => !o);
    if (label === "Settings") setSettingsOpen((o) => !o);
  };

  const isGroupOpen = (label: string) => {
    if (label === "Users") return usersOpen;
    if (label === "Providers") return providersOpen;
    if (label === "Bookings") return bookingsOpen;
    if (label === "Reviews") return reviewsOpen;
    if (label === "Categories") return categoriesOpen;
    if (label === "Destinations") return destinationsOpen;
    if (label === "Payments") return paymentsOpen;
    if (label === "Coupons & Promotions") return couponsOpen;
    if (label === "Pages") return pagesOpen;
    if (label === "Blog") return blogOpen;
    if (label === "Advertising") return advertisingOpen;
    if (label === "Subscriptions") return subscriptionsOpen;
    if (label === "Settings") return settingsOpen;
    return false;
  };

  return (
    <aside className={cn("flex h-full w-full flex-col bg-[#050A30] text-slate-200", className)}>
      <Link href={`${A}/dashboard`} onClick={onNavigate} className="flex items-center gap-2 border-b border-white/10 px-5 py-6 transition hover:bg-white/5">
        <div className="flex h-9 w-9 items-center justify-center" aria-hidden>
          <svg width="34" height="34" viewBox="0 0 36 36" className="drop-shadow-sm">
            <polygon points="18,2 33,11 33,25 18,34 3,25 3,11" fill="#0052FF" />
          </svg>
        </div>
        <span className="text-lg font-semibold tracking-tight text-white">TripReview</span>
      </Link>

      <nav className="scrollbar-hide flex-1 overflow-y-auto px-3 py-4">
        <ul className="space-y-0.5">
          {nav.map((item, index) => {
            if (item.type === "link") {
              const active = isActive(item.href, item.exact);
              const Icon = item.icon;
              return (
                <li key={`${item.href}-${index}`}>
                  <Link href={item.href} onClick={onNavigate} className={cn("group flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors", active ? "bg-[#0052FF] text-white shadow-lg shadow-[#0052FF]/25" : "text-slate-400 hover:bg-white/5 hover:text-white")}>
                    <Icon className="h-4 w-4 shrink-0 opacity-90" />
                    <span className="min-w-0 flex-1 truncate">{item.label}</span>
                    {item.badge ? <Badge variant="inverse" className="text-[10px]">{item.badge}</Badge> : null}
                    <ChevronRight className={cn("h-4 w-4 shrink-0 opacity-50 transition-transform group-hover:translate-x-0.5", active ? "text-white/80" : "")} />
                  </Link>
                </li>
              );
            }

            const Icon = item.icon;
            const open = isGroupOpen(item.label);
            const gActive = groupActive(pathname, item.children);
            const reviewsGroup = item.label === "Reviews";
            const categoriesGroup = item.label === "Categories";
            const destinationsGroup = item.label === "Destinations";
            const blueActiveGroup = reviewsGroup || categoriesGroup;
            const lightActiveGroup = destinationsGroup;

            return (
              <li key={`group-${item.label}`}>
                <div className="flex w-full items-center gap-2 rounded-lg px-0 py-0">
                  <Link href={item.label === "Payments" ? `${A}/payments/provider-transactions` : item.children[0]?.href ?? `${A}/dashboard`} onClick={onNavigate} className={cn("flex flex-1 items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors", gActive ? blueActiveGroup ? "bg-[#0052FF] text-white shadow-lg shadow-[#0052FF]/25" : lightActiveGroup ? "bg-white/10 text-white" : "bg-white/10 text-white" : "text-slate-400 hover:bg-white/5 hover:text-white")}>
                    <Icon className="h-4 w-4 shrink-0 opacity-90" />
                    <span className="min-w-0 flex-1 truncate">{item.label}</span>
                    {item.badge ? <Badge variant="inverse" className="text-[10px]">{item.badge}</Badge> : null}
                  </Link>
                  <button type="button" onClick={() => toggleGroup(item.label)} className={cn("inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-white/5 hover:text-white", open ? "bg-white/10 text-white" : "")} aria-label={open ? `Collapse ${item.label}` : `Expand ${item.label}`}>
                    <ChevronDown className={cn("h-4 w-4 transition-transform", open ? "rotate-180" : "")} />
                  </button>
                </div>
                {open ? (
                  <ul className={cn("mt-1 space-y-0.5 border-l pl-3 ml-4", blueActiveGroup ? "border-white/25" : "border-white/10")}>
                    {item.children.map((child) => {
                      const cActive = childIsActive(pathname, searchParams, item.label, child);
                      return (
                        <li key={child.href}>
                          <Link href={child.href} onClick={onNavigate} className={cn("block rounded-lg px-3 py-2 text-sm transition-colors", cActive ? reviewsGroup ? "font-semibold text-sky-300" : categoriesGroup ? "bg-white/15 font-semibold text-white" : destinationsGroup ? "bg-white/10 font-semibold text-white" : "bg-[#0052FF] font-medium text-white" : reviewsGroup || categoriesGroup || destinationsGroup ? "text-slate-300 hover:bg-white/10 hover:text-white" : "text-slate-500 hover:bg-white/5 hover:text-white")}>
                            {child.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                ) : null}
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t border-white/10 p-4">
        <div className="rounded-xl bg-[#0a1440] p-4">
          <p className="text-xs leading-relaxed text-slate-400">Need Help? Our support team is here to help you.</p>
          <button type="button" className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-[#0052FF] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#0047e0]">
            <Headphones className="h-4 w-4" />
            Contact Support
          </button>
        </div>
        <div className="mt-4 flex items-center gap-3 rounded-lg px-2 py-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-600 text-sm font-semibold text-white">SA</div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-white">Super Admin</p>
            <p className="truncate text-xs text-slate-500">admin@tripreview.ae</p>
          </div>
        </div>
      </div>
    </aside>
  );
}