export type AdminPageStatus = "Published" | "Draft" | "Archived";

export type AdminPageRow = {
  id: string;
  title: string;
  slug: string;
  category: string;
  author: string;
  status: AdminPageStatus;
  views: number;
  createdDate: string;
  createdTime: string;
  lastUpdatedDate: string;
  lastUpdatedTime: string;
  description: string;
  pageViews: number;
  uniqueViews: number;
  avgTimeOnPage: string;
  bounceRate: string;
};

export const ADMIN_PAGES_TOTAL = 42;

export const ADMIN_PAGES_KPI = {
  total: { value: 42, trend: "16.6% vs last month", trendUp: true },
  published: { value: 35, trend: "18.3% vs last month", trendUp: true },
  draft: { value: 5, trend: "5.2% vs last month", trendUp: false },
  archived: { value: 2, trend: "2.1% vs last month", trendUp: false },
  views: { value: "28,450", trend: "22.7% vs last month", trendUp: true },
};

export const MOCK_ADMIN_PAGES: AdminPageRow[] = [
  { id: "1", title: "About Us", slug: "about-us", category: "Company", author: "Super Admin", status: "Published", views: 2450, createdDate: "May 20, 2025", createdTime: "10:30 AM", lastUpdatedDate: "May 22, 2025", lastUpdatedTime: "02:15 PM", description: "Learn more about TripReview, our mission, vision, and the team behind the platform.", pageViews: 2450, uniqueViews: 1890, avgTimeOnPage: "02:36", bounceRate: "45.2%" },
  { id: "2", title: "How It Works", slug: "how-it-works", category: "Help & Support", author: "Super Admin", status: "Published", views: 1690, createdDate: "May 18, 2025", createdTime: "09:15 AM", lastUpdatedDate: "May 19, 2025", lastUpdatedTime: "11:00 AM", description: "A simple, step-by-step guide explaining how customers use TripReview.", pageViews: 1690, uniqueViews: 1340, avgTimeOnPage: "01:58", bounceRate: "38.1%" },
  { id: "3", title: "Terms & Conditions", slug: "terms-conditions", category: "Legal", author: "Super Admin", status: "Published", views: 3120, createdDate: "May 15, 2025", createdTime: "04:45 PM", lastUpdatedDate: "May 16, 2025", lastUpdatedTime: "10:20 AM", description: "Platform terms and conditions for users, providers, and partners.", pageViews: 3120, uniqueViews: 2410, avgTimeOnPage: "03:12", bounceRate: "52.7%" },
  { id: "4", title: "Privacy Policy", slug: "privacy-policy", category: "Legal", author: "Super Admin", status: "Published", views: 2980, createdDate: "May 15, 2025", createdTime: "04:40 PM", lastUpdatedDate: "May 16, 2025", lastUpdatedTime: "10:30 AM", description: "How TripReview collects, stores, and uses customer data.", pageViews: 2980, uniqueViews: 2350, avgTimeOnPage: "02:48", bounceRate: "47.6%" },
  { id: "5", title: "Contact Us", slug: "contact-us", category: "Company", author: "Super Admin", status: "Published", views: 1450, createdDate: "May 12, 2025", createdTime: "11:20 AM", lastUpdatedDate: "May 13, 2025", lastUpdatedTime: "09:00 AM", description: "Reach out to our support team for any questions or assistance.", pageViews: 1450, uniqueViews: 1180, avgTimeOnPage: "01:32", bounceRate: "33.4%" },
  { id: "6", title: "FAQ", slug: "faq", category: "Help & Support", author: "Super Admin", status: "Published", views: 1780, createdDate: "May 10, 2025", createdTime: "02:35 PM", lastUpdatedDate: "May 11, 2025", lastUpdatedTime: "01:10 PM", description: "Answers to the most frequently asked customer questions.", pageViews: 1780, uniqueViews: 1390, avgTimeOnPage: "02:05", bounceRate: "41.8%" },
  { id: "7", title: "Careers", slug: "careers", category: "Company", author: "Super Admin", status: "Draft", views: 320, createdDate: "May 08, 2025", createdTime: "01:10 PM", lastUpdatedDate: "May 09, 2025", lastUpdatedTime: "11:45 AM", description: "Open roles, life at TripReview, and how to apply.", pageViews: 320, uniqueViews: 270, avgTimeOnPage: "01:14", bounceRate: "55.0%" },
  { id: "8", title: "Become a Provider", slug: "become-a-provider", category: "Providers", author: "Super Admin", status: "Published", views: 2150, createdDate: "May 05, 2025", createdTime: "09:30 AM", lastUpdatedDate: "May 06, 2025", lastUpdatedTime: "10:00 AM", description: "Information for businesses interested in joining TripReview.", pageViews: 2150, uniqueViews: 1620, avgTimeOnPage: "02:42", bounceRate: "39.5%" },
  { id: "9", title: "Sitemap", slug: "sitemap", category: "Other", author: "Super Admin", status: "Draft", views: 180, createdDate: "May 03, 2025", createdTime: "05:20 PM", lastUpdatedDate: "May 04, 2025", lastUpdatedTime: "09:10 AM", description: "Sitemap of all public pages on TripReview.", pageViews: 180, uniqueViews: 140, avgTimeOnPage: "00:58", bounceRate: "60.2%" },
  { id: "10", title: "Cookie Policy", slug: "cookie-policy", category: "Legal", author: "Super Admin", status: "Archived", views: 560, createdDate: "Apr 28, 2025", createdTime: "03:30 PM", lastUpdatedDate: "Apr 29, 2025", lastUpdatedTime: "10:15 AM", description: "Details on the cookies used by TripReview.", pageViews: 560, uniqueViews: 480, avgTimeOnPage: "01:18", bounceRate: "48.9%" },
];

export type AdminPageCategoryStatus = "Active" | "Inactive";

export type AdminPageCategory = {
  id: string;
  name: string;
  slug: string;
  parent: string;
  status: AdminPageCategoryStatus;
  pages: number;
  totalViews: number;
  description: string;
  createdDate: string;
  createdTime: string;
  lastUpdatedDate: string;
  lastUpdatedTime: string;
};

export const ADMIN_PAGE_CATEGORIES: AdminPageCategory[] = [
  { id: "1", name: "Company", slug: "company", parent: "—", status: "Active", pages: 8, totalViews: 5620, description: "This category includes pages related to the company information, mission, vision, and team.", createdDate: "May 02, 2025", createdTime: "09:30 AM", lastUpdatedDate: "May 21, 2025", lastUpdatedTime: "10:30 AM" },
  { id: "2", name: "Legal", slug: "legal", parent: "—", status: "Active", pages: 3, totalViews: 7220, description: "Terms, privacy, cookies, and compliance pages.", createdDate: "Apr 26, 2025", createdTime: "11:00 AM", lastUpdatedDate: "May 18, 2025", lastUpdatedTime: "01:45 PM" },
  { id: "3", name: "Help & Support", slug: "help-support", parent: "—", status: "Active", pages: 2, totalViews: 3470, description: "FAQs, guides, and support pages.", createdDate: "Apr 22, 2025", createdTime: "08:20 AM", lastUpdatedDate: "May 11, 2025", lastUpdatedTime: "01:10 PM" },
  { id: "4", name: "Providers", slug: "providers", parent: "—", status: "Active", pages: 1, totalViews: 2150, description: "Information targeted at provider businesses.", createdDate: "Apr 18, 2025", createdTime: "02:10 PM", lastUpdatedDate: "May 06, 2025", lastUpdatedTime: "10:00 AM" },
  { id: "5", name: "Marketing", slug: "marketing", parent: "—", status: "Active", pages: 4, totalViews: 1820, description: "Promotional landing pages and announcements.", createdDate: "Apr 12, 2025", createdTime: "04:35 PM", lastUpdatedDate: "May 02, 2025", lastUpdatedTime: "11:15 AM" },
  { id: "6", name: "About", slug: "about", parent: "Company", status: "Active", pages: 3, totalViews: 1980, description: "About sub-category pages.", createdDate: "Apr 05, 2025", createdTime: "10:25 AM", lastUpdatedDate: "Apr 19, 2025", lastUpdatedTime: "09:30 AM" },
  { id: "7", name: "Privacy & Policy", slug: "privacy-policy", parent: "Legal", status: "Active", pages: 2, totalViews: 2980, description: "Privacy related pages.", createdDate: "Apr 02, 2025", createdTime: "03:05 PM", lastUpdatedDate: "Apr 28, 2025", lastUpdatedTime: "03:30 PM" },
  { id: "8", name: "Terms & Conditions", slug: "terms-conditions", parent: "Legal", status: "Active", pages: 1, totalViews: 3120, description: "Terms pages.", createdDate: "Mar 28, 2025", createdTime: "11:50 AM", lastUpdatedDate: "Apr 26, 2025", lastUpdatedTime: "04:45 PM" },
  { id: "9", name: "Old Pages", slug: "old-pages", parent: "—", status: "Inactive", pages: 0, totalViews: 320, description: "Archived legacy pages.", createdDate: "Mar 20, 2025", createdTime: "12:10 PM", lastUpdatedDate: "Apr 12, 2025", lastUpdatedTime: "05:00 PM" },
  { id: "10", name: "Archived", slug: "archived", parent: "—", status: "Inactive", pages: 1, totalViews: 560, description: "Archived pages.", createdDate: "Mar 15, 2025", createdTime: "09:00 AM", lastUpdatedDate: "Apr 05, 2025", lastUpdatedTime: "10:15 AM" },
];

export const ADMIN_PAGE_CATEGORIES_KPI = {
  total: { value: 16, trend: "12.5% vs last month", trendUp: true },
  active: { value: 14, trend: "10.7% vs last month", trendUp: true },
  inactive: { value: 0, trend: "0.0% vs last month", trendUp: false },
  totalPages: { value: 42, trend: "16.3% vs last month", trendUp: true },
  totalViews: { value: "28,450", trend: "22.7% vs last month", trendUp: true },
};

export const adminPageCategoryStatusPillClass = (status: AdminPageCategoryStatus) =>
  status === "Active" ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600";

export const adminPageStatusPillClass = (status: AdminPageStatus) => {
  if (status === "Published") return "bg-emerald-50 text-emerald-700";
  if (status === "Draft") return "bg-amber-50 text-amber-800";
  return "bg-slate-100 text-slate-600";
};