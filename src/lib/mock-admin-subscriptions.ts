export type AdminSubscriptionStatus = "Active" | "Expiring Soon" | "Expired" | "Cancelled";

const TH = "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=160&q=60";

export type AdminSubscriptionProviderRow = {
  id: string; provider: string; email: string; thumbnail: string;
  plan: string; planType: "Premium" | "Business" | "Featured" | "Basic" | "Standard";
  price: number; billingCycle: "Monthly" | "Yearly"; startDate: string;
  nextRenewal: string; renewalNote: string; status: AdminSubscriptionStatus;
};

export const ADMIN_SUBSCRIPTIONS_OVERVIEW_KPI = {
  totalProviders: { value: 24, trend: "14.2% vs last month", trendUp: true },
  activeSubscriptions: { value: 24, trend: "9.6% vs last month", trendUp: true },
  expiringSoon: { value: 3, trend: "Within next 7 days", trendUp: false },
  expiredSubscriptions: { value: 0, trend: "No expired subscriptions", trendUp: false },
  mrr: { value: "AED 18,560", trend: "12.6% vs last month", trendUp: true },
};

export const ADMIN_SUBSCRIPTIONS_BY_PLAN = [
  { label: "Premium Listing", value: 8, percent: "33.3%", color: "bg-blue-500" },
  { label: "Business Listing", value: 8, percent: "33.3%", color: "bg-violet-500" },
  { label: "Featured Listing", value: 5, percent: "20.8%", color: "bg-amber-500" },
  { label: "Basic Listing", value: 3, percent: "12.6%", color: "bg-emerald-500" },
];

export const ADMIN_SUBSCRIPTIONS_BY_STATUS = [
  { label: "Active", value: 24, percent: "100%", color: "bg-emerald-500" },
  { label: "Expiring Soon", value: 3, percent: "11.1%", color: "bg-amber-500" },
  { label: "Expired", value: 0, percent: "0.0%", color: "bg-rose-500" },
];

export const ADMIN_UPCOMING_RENEWALS = [
  { id: "1", name: "Atlantis The Palm", date: "Jun 01, 2025", inDays: "In 5 days", thumbnail: TH },
  { id: "2", name: "Dubai City Tour", date: "Jun 10, 2025", inDays: "In 14 days", thumbnail: TH },
  { id: "3", name: "Yacht Rental – Azimut 68", date: "May 28, 2025", inDays: "In 2 days", thumbnail: TH },
];

export const ADMIN_SUBSCRIPTION_RECENT_TRANSACTIONS = [
  { id: "TRX-250501-001", provider: "Atlantis The Palm", thumbnail: TH, plan: "Premium Listing", amount: "AED 2,499", txn: "TRX-250501-001", date: "May 01, 2025", status: "Paid" as const },
  { id: "TRX-250510-002", provider: "Dubai City Tour", thumbnail: TH, plan: "Business Listing", amount: "AED 1,499", txn: "TRX-250510-002", date: "May 10, 2025", status: "Paid" as const },
  { id: "TRX-250515-003", provider: "Desert Safari Premium", thumbnail: TH, plan: "Featured Listing", amount: "AED 999", txn: "TRX-250515-003", date: "May 15, 2025", status: "Paid" as const },
  { id: "TRX-250528-004", provider: "Yacht Rental – Azimut 68", thumbnail: TH, plan: "Business Listing", amount: "AED 1,499", txn: "TRX-250528-004", date: "Apr 28, 2025", status: "Paid" as const },
  { id: "TRX-250503-005", provider: "Hot Air Balloon Ride", thumbnail: TH, plan: "Basic Listing", amount: "AED 499", txn: "TRX-250503-005", date: "May 03, 2025", status: "Paid" as const },
];

export const ADMIN_SUBSCRIPTION_PROVIDERS: AdminSubscriptionProviderRow[] = [
  { id: "1", provider: "Atlantis The Palm", email: "info@atlantis.com", thumbnail: TH, plan: "Premium Listing", planType: "Premium", price: 2499, billingCycle: "Monthly", startDate: "May 01, 2025", nextRenewal: "Jun 01, 2025", renewalNote: "In 5 days", status: "Active" },
  { id: "2", provider: "Dubai City Tour", email: "info@dubaicitytour.com", thumbnail: TH, plan: "Business Listing", planType: "Business", price: 1499, billingCycle: "Monthly", startDate: "May 10, 2025", nextRenewal: "Jun 10, 2025", renewalNote: "In 14 days", status: "Active" },
  { id: "3", provider: "Desert Safari Premium", email: "info@desertsafari.com", thumbnail: TH, plan: "Featured Listing", planType: "Featured", price: 999, billingCycle: "Monthly", startDate: "May 15, 2025", nextRenewal: "Jun 15, 2025", renewalNote: "In 19 days", status: "Active" },
  { id: "4", provider: "Yacht Rental – Azimut 68", email: "info@yachtrental.ae", thumbnail: TH, plan: "Business Listing", planType: "Business", price: 1499, billingCycle: "Monthly", startDate: "Apr 28, 2025", nextRenewal: "May 28, 2025", renewalNote: "In 2 days", status: "Expiring Soon" },
  { id: "5", provider: "Hot Air Balloon Ride", email: "info@balloonride.ae", thumbnail: TH, plan: "Basic Listing", planType: "Basic", price: 499, billingCycle: "Monthly", startDate: "May 03, 2025", nextRenewal: "Jun 03, 2025", renewalNote: "In 7 days", status: "Active" },
  { id: "6", provider: "Abu Dhabi City Tours", email: "info@adcitytours.ae", thumbnail: TH, plan: "Business Listing", planType: "Business", price: 1499, billingCycle: "Monthly", startDate: "Apr 25, 2025", nextRenewal: "May 25, 2025", renewalNote: "Today", status: "Active" },
  { id: "7", provider: "Water Sports Dubai", email: "info@watersports.ae", thumbnail: TH, plan: "Featured Listing", planType: "Featured", price: 999, billingCycle: "Monthly", startDate: "May 07, 2025", nextRenewal: "Jun 07, 2025", renewalNote: "In 11 days", status: "Active" },
  { id: "8", provider: "Fujairah Adventures", email: "info@fujairahadventures.ae", thumbnail: TH, plan: "Basic Listing", planType: "Basic", price: 499, billingCycle: "Monthly", startDate: "May 12, 2025", nextRenewal: "Jun 12, 2025", renewalNote: "In 16 days", status: "Active" },
];

export const adminSubscriptionStatusPillClass = (s: AdminSubscriptionStatus) =>
  s === "Active" ? "bg-emerald-50 text-emerald-700"
  : s === "Expiring Soon" ? "bg-amber-50 text-amber-800"
  : s === "Cancelled" ? "bg-slate-100 text-slate-600"
  : "bg-rose-50 text-rose-700";

export const adminPlanTypePillClass = (p: AdminSubscriptionProviderRow["planType"]) =>
  p === "Premium" ? "bg-violet-50 text-violet-700"
  : p === "Business" ? "bg-blue-50 text-blue-700"
  : p === "Featured" ? "bg-amber-50 text-amber-800"
  : p === "Standard" ? "bg-sky-50 text-sky-700"
  : "bg-slate-100 text-slate-600";

export type AdminPlanRow = {
  id: string; name: string; description: string; features: string[];
  price: number; cycle: "Monthly" | "Yearly"; providers: number; subscribers: number;
  status: "Active" | "Inactive"; iconBg: string; iconColor: string;
};

export const ADMIN_PLANS_KPI = {
  totalPlans: { value: 4, trend: "Active subscription plans", trendUp: true },
  activePlans: { value: 4, trend: "Currently active plans", trendUp: true },
  totalProviders: { value: 24, trend: "Subscribed to plans", trendUp: true },
  totalSubscribers: { value: 1245, trend: "Across all plans", trendUp: true },
  mrr: { value: "AED 18,560", trend: "12.6% vs last month", trendUp: true },
};

export const ADMIN_PLANS: AdminPlanRow[] = [
  { id: "1", name: "Premium Listing", description: "Best for established businesses wanting maximum visibility.", features: ["Featured placement", "Top of search results", "Unlimited images", "Priority support", "+ 6 more features"], price: 2499, cycle: "Monthly", providers: 8, subscribers: 456, status: "Active", iconBg: "bg-violet-100", iconColor: "text-violet-600" },
  { id: "2", name: "Business Listing", description: "Great for growing businesses looking for more exposure.", features: ["Enhanced listing", "Multiple images (20)", "Analytics dashboard", "Email support", "+ 4 more features"], price: 1499, cycle: "Monthly", providers: 8, subscribers: 398, status: "Active", iconBg: "bg-blue-100", iconColor: "text-blue-600" },
  { id: "3", name: "Featured Listing", description: "Increase visibility with featured placement in your category.", features: ["Featured badge", "Category page highlight", "Social media promotion", "Priority support", "+ 4 more features"], price: 999, cycle: "Monthly", providers: 5, subscribers: 256, status: "Active", iconBg: "bg-amber-100", iconColor: "text-amber-600" },
  { id: "4", name: "Basic Listing", description: "Essential listing for small businesses and startups.", features: ["Standard listing", "Up to 10 images", "Basic analytics", "Email support", "+ 2 more features"], price: 499, cycle: "Monthly", providers: 3, subscribers: 135, status: "Active", iconBg: "bg-emerald-100", iconColor: "text-emerald-600" },
];

export type AdminSubscriptionTxnStatus = "Success" | "Failed" | "Refunded" | "Pending";

export type AdminSubscriptionTransaction = {
  id: string; provider: string; email: string; thumbnail: string;
  plan: string; planType: "Premium" | "Business" | "Featured" | "Basic";
  amount: number; cycle: "Monthly" | "Yearly"; date: string; time: string;
  status: AdminSubscriptionTxnStatus; paymentMethod: { brand: string; last4: string };
};

export const ADMIN_TRANSACTIONS_KPI = {
  total: { value: 1562, trend: "12.6% vs last month", trendUp: true },
  successful: { value: 1486, trend: "13.8% vs last month", trendUp: true },
  failed: { value: 76, trend: "4.2% vs last month", trendUp: false },
  refunded: { value: 23, trend: "2.1% vs last month", trendUp: false },
  totalAmount: { value: "AED 254,780", trend: "15.3% vs last month", trendUp: true },
};

export const ADMIN_SUBSCRIPTION_TRANSACTIONS: AdminSubscriptionTransaction[] = [
  { id: "TRX-250531-001", provider: "Atlantis The Palm", email: "info@atlantis.com", thumbnail: TH, plan: "Premium Listing", planType: "Premium", amount: 2499, cycle: "Monthly", date: "May 31, 2025", time: "10:25 AM", status: "Success", paymentMethod: { brand: "Visa", last4: "4242" } },
  { id: "TRX-250530-002", provider: "Dubai City Tour", email: "info@dubaicitytour.com", thumbnail: TH, plan: "Business Listing", planType: "Business", amount: 1499, cycle: "Monthly", date: "May 30, 2025", time: "02:15 PM", status: "Success", paymentMethod: { brand: "Mastercard", last4: "5566" } },
  { id: "TRX-250529-003", provider: "Desert Safari Premium", email: "info@desertsafari.com", thumbnail: TH, plan: "Featured Listing", planType: "Featured", amount: 999, cycle: "Monthly", date: "May 29, 2025", time: "11:45 AM", status: "Success", paymentMethod: { brand: "Visa", last4: "1234" } },
  { id: "TRX-250528-004", provider: "Yacht Rental – Azimut 68", email: "info@yachtrental.ae", thumbnail: TH, plan: "Business Listing", planType: "Business", amount: 2499, cycle: "Monthly", date: "May 28, 2025", time: "09:30 AM", status: "Success", paymentMethod: { brand: "American Express", last4: "1005" } },
  { id: "TRX-250527-004", provider: "Hot Air Balloon Ride", email: "info@balloonride.ae", thumbnail: TH, plan: "Basic Listing", planType: "Basic", amount: 499, cycle: "Monthly", date: "May 27, 2025", time: "08:20 AM", status: "Success", paymentMethod: { brand: "Visa", last4: "4242" } },
  { id: "TRX-250527-005", provider: "Abu Dhabi City Tours", email: "info@adcitytours.ae", thumbnail: TH, plan: "Business Listing", planType: "Business", amount: 1499, cycle: "Monthly", date: "May 27, 2025", time: "01:05 PM", status: "Failed", paymentMethod: { brand: "Mastercard", last4: "5566" } },
  { id: "TRX-250525-007", provider: "Water Sports Dubai", email: "info@watersports.ae", thumbnail: TH, plan: "Featured Listing", planType: "Featured", amount: 999, cycle: "Monthly", date: "May 25, 2025", time: "03:00 PM", status: "Success", paymentMethod: { brand: "Visa", last4: "1234" } },
  { id: "TRX-250524-008", provider: "Fujairah Adventures", email: "info@fujairahadventures.ae", thumbnail: TH, plan: "Basic Listing", planType: "Basic", amount: 499, cycle: "Monthly", date: "May 24, 2025", time: "10:50 AM", status: "Refunded", paymentMethod: { brand: "Visa", last4: "4242" } },
];

export const adminTxnStatusPillClass = (s: AdminSubscriptionTxnStatus) =>
  s === "Success" ? "bg-emerald-50 text-emerald-700"
  : s === "Failed" ? "bg-rose-50 text-rose-700"
  : s === "Refunded" ? "bg-amber-50 text-amber-800"
  : "bg-sky-50 text-sky-700";

export const ADMIN_TOP_PROVIDERS_BY_TXN = [
  { name: "Atlantis The Palm", count: 320 },
  { name: "Dubai City Tour", count: 287 },
  { name: "Desert Safari Premium", count: 215 },
  { name: "Yacht Rental – Azimut 68", count: 198 },
  { name: "Other Providers", count: 542 },
];