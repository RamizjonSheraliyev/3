"use client";

import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SelectNative } from "@/components/ui/select-native";
import { cn } from "@/lib/utils";
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Download,
  Eye,
  Filter,
  MoreVertical,
  Search,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

type TransactionType = "Promotion" | "Advertising" | "Subscription";

type TransactionStatus = "Completed" | "Pending" | "Failed";

interface Transaction {
  id: string;
  provider: string;
  promotedListing: string;
  campaign: string;
  placement: string;
  amount: string;
  status: TransactionStatus;
  date: string;
  time: string;
  type: TransactionType;
  targetAudience: string;
  offerType: string;
  discount: string;
  startDate: string;
  endDate: string;
  location: string;
  device: string;
  position: string;
}

const tabs = ["All Transactions", "Promotions", "Advertising", "Subscriptions"] as const;
const detailTabs = ["Overview", "Performance", "Payment Details"] as const;

const transactions: Transaction[] = [
  {
    id: "TRX-0002435",
    provider: "Desert Safari Adventures",
    promotedListing: "Desert Safari with BBQ Dinner",
    campaign: "Summer Sale - 20% Off",
    placement: "Listing Card",
    amount: "AED 1,250.00",
    status: "Completed",
    date: "May 25, 2025",
    time: "10:30 AM",
    type: "Promotion",
    targetAudience: "All Users",
    offerType: "Percentage Discount",
    discount: "20% OFF",
    startDate: "May 20, 2025",
    endDate: "May 27, 2025",
    location: "Listing Card",
    device: "All Devices",
    position: "Top",
  },
  {
    id: "TRX-0002434",
    provider: "Oceanic Travels",
    promotedListing: "Maldives Adventure Package",
    campaign: "Top Banner Ad",
    placement: "Homepage Banner",
    amount: "AED 2,500.00",
    status: "Completed",
    date: "May 24, 2025",
    time: "09:15 AM",
    type: "Advertising",
    targetAudience: "New Visitors",
    offerType: "Flat Discount",
    discount: "AED 300 OFF",
    startDate: "May 18, 2025",
    endDate: "May 24, 2025",
    location: "Homepage Banner",
    device: "Desktop",
    position: "Top",
  },
  {
    id: "TRX-0002433",
    provider: "Mountain Explorers",
    promotedListing: "Everest Base Camp Trek",
    campaign: "Premium Listing",
    placement: "Category Page",
    amount: "AED 3,000.00",
    status: "Completed",
    date: "May 24, 2025",
    time: "06:45 PM",
    type: "Promotion",
    targetAudience: "Adventure Seekers",
    offerType: "Limited Time",
    discount: "15% OFF",
    startDate: "May 17, 2025",
    endDate: "May 23, 2025",
    location: "Category Page",
    device: "All Devices",
    position: "Middle",
  },
  {
    id: "TRX-0002432",
    provider: "City Lights Tours",
    promotedListing: "Dubai City Tour",
    campaign: "Weekend Special",
    placement: "Listing Card",
    amount: "AED 850.00",
    status: "Completed",
    date: "May 24, 2025",
    time: "04:20 PM",
    type: "Promotion",
    targetAudience: "All Users",
    offerType: "Percentage Discount",
    discount: "25% OFF",
    startDate: "May 19, 2025",
    endDate: "May 26, 2025",
    location: "Listing Card",
    device: "All Devices",
    position: "Top",
  },
  {
    id: "TRX-0002431",
    provider: "Adventure Seekers",
    promotedListing: "Bali Island Hopping",
    campaign: "Sidebar Ad",
    placement: "Sidebar",
    amount: "AED 1,200.00",
    status: "Pending",
    date: "May 23, 2025",
    time: "01:00 PM",
    type: "Advertising",
    targetAudience: "Returning Users",
    offerType: "Flat Discount",
    discount: "AED 150 OFF",
    startDate: "May 15, 2025",
    endDate: "May 22, 2025",
    location: "Sidebar",
    device: "Mobile",
    position: "Bottom",
  },
  {
    id: "TRX-0002430",
    provider: "Desert Safari Adventures",
    promotedListing: "Morning Desert Safari",
    campaign: "Featured Listing",
    placement: "Search Results",
    amount: "AED 4,000.00",
    status: "Completed",
    date: "May 23, 2025",
    time: "10:05 AM",
    type: "Promotion",
    targetAudience: "All Users",
    offerType: "Percentage Discount",
    discount: "30% OFF",
    startDate: "May 18, 2025",
    endDate: "May 25, 2025",
    location: "Search Results",
    device: "All Devices",
    position: "Top",
  },
  {
    id: "TRX-0002429",
    provider: "Oceanic Travels",
    promotedListing: "Scuba Diving Experience",
    campaign: "Early Bird Offer",
    placement: "Booking Flow",
    amount: "AED 1,100.00",
    status: "Completed",
    date: "May 22, 2025",
    time: "09:30 AM",
    type: "Advertising",
    targetAudience: "All Users",
    offerType: "Limited Time",
    discount: "10% OFF",
    startDate: "May 16, 2025",
    endDate: "May 22, 2025",
    location: "Booking Flow",
    device: "All Devices",
    position: "Top",
  },
  {
    id: "TRX-0002428",
    provider: "Mountain Explorers",
    promotedListing: "Nepal Himalayan Trek",
    campaign: "Category Banner",
    placement: "Category Banner",
    amount: "AED 1,800.00",
    status: "Completed",
    date: "May 22, 2025",
    time: "07:50 PM",
    type: "Advertising",
    targetAudience: "Adventure Seekers",
    offerType: "Flat Discount",
    discount: "AED 200 OFF",
    startDate: "May 14, 2025",
    endDate: "May 21, 2025",
    location: "Category Banner",
    device: "Desktop",
    position: "Top",
  },
  {
    id: "TRX-0002427",
    provider: "City Lights Tours",
    promotedListing: "Abu Dhabi City Tour",
    campaign: "Business Listing",
    placement: "All Listings",
    amount: "AED 2,500.00",
    status: "Completed",
    date: "May 22, 2025",
    time: "06:36 PM",
    type: "Promotion",
    targetAudience: "Business Travelers",
    offerType: "Percentage Discount",
    discount: "18% OFF",
    startDate: "May 15, 2025",
    endDate: "May 22, 2025",
    location: "All Listings",
    device: "All Devices",
    position: "Middle",
  },
  {
    id: "TRX-0002426",
    provider: "Adventure Seekers",
    promotedListing: "Thailand Island Escape",
    campaign: "Holiday Discount",
    placement: "Listing Card",
    amount: "AED 950.00",
    status: "Failed",
    date: "May 22, 2025",
    time: "03:20 PM",
    type: "Subscription",
    targetAudience: "All Users",
    offerType: "Percentage Discount",
    discount: "12% OFF",
    startDate: "May 20, 2025",
    endDate: "May 29, 2025",
    location: "Listing Card",
    device: "All Devices",
    position: "Top",
  },
];

const stats = [
  {
    title: "Total Spent",
    value: "AED 156,780.00",
    trend: "+18.6% vs last month",
    tone: "text-emerald-600",
    icon: ArrowUpRight,
    iconTone: "text-slate-400 bg-slate-100",
  },
  {
    title: "Promotions Spend",
    value: "AED 45,280.00",
    trend: "+12.5% vs last month",
    tone: "text-emerald-600",
    icon: Activity,
    iconTone: "text-emerald-600 bg-emerald-100",
  },
  {
    title: "Active Campaigns",
    value: "18",
    trend: "+12.5% vs last month",
    tone: "text-cyan-600",
    icon: Users,
    iconTone: "text-cyan-600 bg-cyan-100",
  },
  {
    title: "Total Impressions",
    value: "2,345,780",
    trend: "+18.3% vs last month",
    tone: "text-violet-600",
    icon: Eye,
    iconTone: "text-violet-600 bg-violet-100",
  },
  {
    title: "Total Transactions",
    value: "352",
    trend: "+15.3% vs last month",
    tone: "text-slate-600",
    icon: BarChart3,
    iconTone: "text-slate-600 bg-slate-100",
  },
];

function transactionStatusPillClass(status: TransactionStatus) {
  if (status === "Completed") return "bg-emerald-100 text-emerald-700";
  if (status === "Pending") return "bg-amber-100 text-amber-700";
  return "bg-rose-100 text-rose-700";
}

function AdminProviderTransactionsPage() {
  const [activeTab, setActiveTab] = React.useState<typeof tabs[number]>("Promotions");
  const [selectedProvider, setSelectedProvider] = React.useState("All Providers");
  const [selectedStatus, setSelectedStatus] = React.useState("All Statuses");
  const [selectedPlacement, setSelectedPlacement] = React.useState("All Placements");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [dateRange, setDateRange] = React.useState("");
  const [selectedTransactionId, setSelectedTransactionId] = React.useState<string | null>(
    transactions.find((item) => item.type === "Promotion")?.id ?? transactions[0]?.id ?? null
  );
  const [detailsOpen, setDetailsOpen] = React.useState(true);
  const [detailsTab, setDetailsTab] = React.useState<typeof detailTabs[number]>("Overview");
  const [page, setPage] = React.useState(1);
  const pageSize = 8;

  const filteredTransactions = React.useMemo(() => {
    return transactions.filter((item) => {
      const matchesTab =
        activeTab === "All Transactions" ||
        item.type === (activeTab === "Advertising" ? "Advertising" : activeTab === "Subscriptions" ? "Subscription" : "Promotion");
      const matchesProvider =
        selectedProvider === "All Providers" || item.provider === selectedProvider;
      const matchesStatus =
        selectedStatus === "All Statuses" || item.status === selectedStatus;
      const matchesPlacement =
        selectedPlacement === "All Placements" || item.placement === selectedPlacement;
      const matchesSearch =
        item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.provider.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.promotedListing.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.campaign.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesTab && matchesProvider && matchesStatus && matchesPlacement && matchesSearch;
    });
  }, [activeTab, selectedProvider, selectedStatus, selectedPlacement, searchQuery]);

  React.useEffect(() => {
    if (selectedTransactionId && !filteredTransactions.some((item) => item.id === selectedTransactionId)) {
      setSelectedTransactionId(filteredTransactions[0]?.id ?? null);
    }
    setPage(1);
  }, [filteredTransactions, selectedTransactionId]);

  const selectedTransaction = transactions.find(
    (item) => item.id === selectedTransactionId
  );

  const pages = Math.max(1, Math.ceil(filteredTransactions.length / pageSize));
  const currentTransactions = filteredTransactions.slice((page - 1) * pageSize, page * pageSize);

  const providers = ["All Providers", ...Array.from(new Set(transactions.map((item) => item.provider)))];
  const statusOptions = ["All Statuses", "Completed", "Pending", "Failed"];
  const placementOptions = [
    "All Placements",
    ...Array.from(new Set(transactions.map((item) => item.placement))),
  ];

  return (
    <div className="mx-auto w-full max-w-[1700px] space-y-6">
      <div className="space-y-4">
        <nav className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
          <span className="font-medium text-slate-500">Dashboard</span>
          <ChevronRight className="h-4 w-4 text-slate-300" aria-hidden />
          <span className="font-medium text-slate-500">Payments</span>
          <ChevronRight className="h-4 w-4 text-slate-300" aria-hidden />
          <span className="font-semibold text-[#0052FF]">Provider Transactions</span>
        </nav>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
              Provider Transactions
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Review all provider transactions and campaign performance in one place.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button
              variant="outline"
              type="button"
              className="border-[#0052FF] bg-white text-[#0052FF] hover:bg-[#E8F1FF]"
            >
              <Download className="h-4 w-4" />
              Export
            </Button>
            <Button
              type="button"
              className="gap-2 bg-[#0052FF] text-white hover:bg-[#0047E0]"
            >
              <Filter className="h-4 w-4" />
              Filters
            </Button>
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-[28px] border border-slate-200/80 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap gap-2 rounded-[24px] bg-slate-100 p-2 border border-slate-200/80 pb-4">
          {tabs.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setActiveTab(tab);
                  setDetailsTab("Overview");
                }}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition",
                  active
                    ? "bg-white text-[#0052FF] shadow-sm shadow-slate-200"
                    : "text-slate-600 hover:bg-white"
                )}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-6">
            <div className="grid gap-3 lg:grid-cols-[minmax(0,1.5fr)_12rem_12rem_12rem_13rem]">
              <div className="relative min-w-0">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input
                  className="pl-10"
                  placeholder="Search by transaction ID, provider, or campaign..."
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                />
              </div>
              <SelectNative
                value={selectedProvider}
                onChange={(event) => setSelectedProvider(event.target.value)}
                className="w-full"
              >
                {providers.map((provider) => (
                  <option key={provider} value={provider}>
                    {provider}
                  </option>
                ))}
              </SelectNative>
              <SelectNative
                value={selectedStatus}
                onChange={(event) => setSelectedStatus(event.target.value)}
                className="w-full"
              >
                {statusOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </SelectNative>
              <SelectNative
                value={selectedPlacement}
                onChange={(event) => setSelectedPlacement(event.target.value)}
                className="w-full"
              >
                {placementOptions.map((placement) => (
                  <option key={placement} value={placement}>
                    {placement}
                  </option>
                ))}
              </SelectNative>
              <div className="relative">
                <CalendarDays className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input
                  className="pl-10"
                  placeholder="Select Date Range"
                  value={dateRange}
                  onChange={(event) => setDateRange(event.target.value)}
                />
              </div>
            </div>

            <div className="grid gap-4 xl:grid-cols-5">
              {stats.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="relative overflow-hidden rounded-[28px] border border-slate-200/80 bg-white p-5 shadow-sm">
                    <div className={cn("absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-2xl", item.iconTone)}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="text-sm font-medium uppercase tracking-[0.16em] text-slate-500">
                      {item.title}
                    </p>
                    <p className="mt-4 text-3xl font-semibold text-slate-900">{item.value}</p>
                    <p className={cn("mt-3 text-sm", item.tone)}>{item.trend}</p>
                  </div>
                );
              })}
            </div>

            <div className="overflow-hidden rounded-[24px] border border-slate-200/80 bg-white shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[1180px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-100 bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
                      <th className="w-10 px-4 py-3">
                        <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-[#0052FF]" />
                      </th>
                      <th className="whitespace-nowrap px-4 py-3">Transaction ID</th>
                      <th className="px-4 py-3">Provider</th>
                      <th className="px-4 py-3">Promoted Listing / Service</th>
                      <th className="px-4 py-3">Campaign / Offer</th>
                      <th className="px-4 py-3">Placement</th>
                      <th className="px-4 py-3">Amount</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="whitespace-nowrap px-4 py-3">Date</th>
                      <th className="w-12 px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {currentTransactions.map((item) => {
                      const selected = item.id === selectedTransactionId;
                      return (
                        <tr
                          key={item.id}
                          onClick={() => setSelectedTransactionId(item.id)}
                          className={cn(
                            "cursor-pointer transition hover:bg-slate-50",
                            selected ? "bg-slate-50" : ""
                          )}
                        >
                          <td className="px-4 py-3" onClick={(event) => event.stopPropagation()}>
                            <input
                              type="checkbox"
                              checked={selected}
                              onChange={() => setSelectedTransactionId(item.id)}
                              className="h-4 w-4 rounded border-slate-300 text-[#0052FF]"
                            />
                          </td>
                          <td className="whitespace-nowrap px-4 py-3 font-semibold text-slate-800">
                            {item.id}
                          </td>
                          <td className="px-4 py-3 text-slate-700">{item.provider}</td>
                          <td className="px-4 py-3 text-slate-700">{item.promotedListing}</td>
                          <td className="px-4 py-3 text-slate-700">{item.campaign}</td>
                          <td className="px-4 py-3 text-slate-700">{item.placement}</td>
                          <td className="px-4 py-3 font-semibold text-slate-900">{item.amount}</td>
                          <td className="px-4 py-3">
                            <span className={cn("inline-flex rounded-full px-3 py-1 text-xs font-semibold", transactionStatusPillClass(item.status))}>
                              {item.status}
                            </span>
                          </td>
                          <td className="whitespace-nowrap px-4 py-3 text-slate-600">
                            <div className="flex flex-col leading-tight">
                              <span>{item.date}</span>
                              <span className="text-xs text-slate-500">{item.time}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-right" onClick={(event) => event.stopPropagation()}>
                            <DropdownMenu modal={false}>
                              <DropdownMenuTrigger asChild>
                                <button
                                  type="button"
                                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-700"
                                  aria-label="Open row actions"
                                >
                                  <MoreVertical className="h-4 w-4" />
                                </button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end" sideOffset={6} className="min-w-[180px]">
                                <DropdownMenuItem
                                  onSelect={() => {
                                    setSelectedTransactionId(item.id);
                                    setDetailsOpen(true);
                                  }}
                                >
                                  View details
                                </DropdownMenuItem>
                                <DropdownMenuItem onSelect={() => console.log("Download receipt", item.id)}>
                                  Download receipt
                                </DropdownMenuItem>
                                <DropdownMenuItem onSelect={() => console.log("Contact provider", item.provider)}>
                                  Contact provider
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="flex flex-col gap-3 border-t border-slate-200/80 bg-slate-50 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-slate-500">
                  Showing {currentTransactions.length} of {filteredTransactions.length} transactions
                </p>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    type="button"
                    className="h-9 rounded-full border-slate-200 bg-white px-3 text-xs text-slate-600"
                    onClick={() => setPage((current) => Math.max(1, current - 1))}
                    disabled={page === 1}
                  >
                    Prev
                  </Button>
                  {Array.from({ length: pages }, (_, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => setPage(index + 1)}
                      className={cn(
                        "h-9 min-w-[2rem] rounded-full px-3 text-xs font-semibold transition",
                        page === index + 1
                          ? "bg-[#0052FF] text-white"
                          : "bg-white text-slate-700 hover:bg-slate-100"
                      )}
                    >
                      {index + 1}
                    </button>
                  ))}
                  <Button
                    variant="outline"
                    type="button"
                    className="h-9 rounded-full border-slate-200 bg-white px-3 text-xs text-slate-600"
                    onClick={() => setPage((current) => Math.min(pages, current + 1))}
                    disabled={page === pages}
                  >
                    Next
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-[28px] border border-slate-200/80 bg-white p-6 shadow-sm xl:sticky xl:top-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
                    Transaction Details
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <Badge variant="success">{selectedTransaction?.status ?? "Pending"}</Badge>
                    <span className="text-sm font-semibold text-slate-900">{selectedTransaction?.id ?? "TRX-0000000"}</span>
                  </div>
                  <p className="mt-3 text-sm text-slate-600">
                    {selectedTransaction?.campaign ?? "Promotion"}
                  </p>
                </div>
                <button
                  type="button"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 transition hover:bg-slate-100"
onClick={() => setDetailsOpen(false)}
                  aria-label="Close details"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="rounded-[22px] border border-slate-200/90 bg-slate-50 p-3">
                <div className="flex flex-wrap gap-2">
                  {detailTabs.map((tab) => {
                    const active = detailsTab === tab;
                    return (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setDetailsTab(tab)}
                        className={cn(
                          "rounded-full px-4 py-2 text-sm transition",
                          active
                            ? "bg-[#0052FF] text-white"
                            : "text-slate-600 hover:bg-white"
                        )}
                      >
                        {tab}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-6">
                {detailsOpen && selectedTransaction && (
                  <>
                    {detailsTab === "Overview" && (
                      <div className="space-y-6">
                        <div className="space-y-4 rounded-[22px] border border-slate-200/90 bg-slate-50 p-4">
                          <h3 className="text-sm font-semibold text-slate-900">Transaction Summary</h3>
                          <div className="grid gap-3 sm:grid-cols-2">
                            {[
                              ["Transaction ID", selectedTransaction.id],
                              ["Provider", selectedTransaction.provider],
                              ["Type", selectedTransaction.type],
                              ["Campaign / Offer", selectedTransaction.campaign],
                              ["Promoted Listing", selectedTransaction.promotedListing],
                              ["Placement", selectedTransaction.placement],
                              ["Amount", selectedTransaction.amount],
                              ["Date", `${selectedTransaction.date} ${selectedTransaction.time}`],
                            ].map(([label, value]) => (
                              <div key={label} className="space-y-1">
                                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{label}</p>
                                <p className="text-sm text-slate-700">{value}</p>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="grid gap-4">
                          <div className="rounded-[22px] border border-slate-200/90 bg-white p-4">
                            <h3 className="text-sm font-semibold text-slate-900">Campaign Information</h3>
                            <div className="mt-4 grid gap-3 sm:grid-cols-2">
                              {[
                                ["Campaign Name", selectedTransaction.campaign],
                                ["Offer Type", selectedTransaction.offerType],
                                ["Discount", selectedTransaction.discount],
                                ["Start Date", selectedTransaction.startDate],
                                ["End Date", selectedTransaction.endDate],
                                ["Target Audience", selectedTransaction.targetAudience],
                              ].map(([label, value]) => (
                                <div key={label} className="space-y-1">
                                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{label}</p>
                                  <p className="text-sm text-slate-700">{value}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                          <div className="rounded-[22px] border border-slate-200/90 bg-white p-4">
                            <h3 className="text-sm font-semibold text-slate-900">Placement Details</h3>
                            <div className="mt-4 grid gap-3 sm:grid-cols-2">
                              {[
                                ["Where it appeared", selectedTransaction.location],
                                ["Device", selectedTransaction.device],
                                ["Placement Position", selectedTransaction.position],
                                ["Settlement Date", selectedTransaction.date],
                              ].map(([label, value]) => (
                                <div key={label} className="space-y-1">
                                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{label}</p>
                                  <p className="text-sm text-slate-700">{value}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {detailsTab === "Performance" && (
                      <div className="space-y-6">
                        <div className="grid gap-4 sm:grid-cols-2">
                          <div className="rounded-[22px] border border-slate-200/90 bg-slate-50 p-4">
                            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Impressions</p>
                            <p className="mt-3 text-2xl font-semibold text-slate-900">2,345,780</p>
                            <p className="mt-2 text-sm text-slate-600">+18.3% vs last month</p>
                          </div>
                          <div className="rounded-[22px] border border-slate-200/90 bg-slate-50 p-4">
                            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Clicks</p>
                            <p className="mt-3 text-2xl font-semibold text-slate-900">18,430</p>
                            <p className="mt-2 text-sm text-slate-600">+12.1% vs last month</p>
                          </div>
                        </div>
                        <div className="rounded-[22px] border border-slate-200/90 bg-white p-4">
                          <p className="text-sm font-semibold text-slate-900">Performance Summary</p>
                          <p className="mt-3 text-sm leading-6 text-slate-600">
                            This campaign generated strong engagement across placements and devices. Conversion rates improved after the recent optimization.
                          </p>
                        </div>
                      </div>
                    )}

                    {detailsTab === "Payment Details" && (
                      <div className="space-y-6">
                        <div className="rounded-[22px] border border-slate-200/90 bg-white p-4">
                          <p className="text-sm font-semibold text-slate-900">Payment Details</p>
                          <div className="mt-4 grid gap-3 sm:grid-cols-2">
                            {[
                              ["Payment Method", "Credit Card"],
                              ["Transaction Fees", "AED 35.00"],
                              ["Net Amount", selectedTransaction.amount],
                              ["Settlement Date", selectedTransaction.date],
                              ["Status", selectedTransaction.status],
                            ].map(([label, value]) => (
                              <div key={label} className="space-y-1">
                                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{label}</p>
                                <p className="text-sm text-slate-700">{value}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="rounded-[22px] border border-slate-200/90 bg-slate-50 p-4">
                          <p className="text-sm font-semibold text-slate-900">Payment Notes</p>
                          <p className="mt-3 text-sm leading-6 text-slate-600">
                            Payments are processed within 24 hours after a transaction is confirmed. Failed transactions require provider review.
                          </p>
                        </div>
                      </div>
                    )}

                    <Button type="button" className="mt-6 w-full justify-center gap-2">
                      <CheckCircle2 className="h-4 w-4" />
                      View Provider Profile
                    </Button>
                  </>
                )}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export { AdminProviderTransactionsPage };
