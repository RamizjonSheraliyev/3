export type AdminBlogPostStatus = "Published" | "Draft" | "Scheduled";

export type AdminBlogPostRow = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  author: string;
  authorAvatar?: string;
  category: string;
  status: AdminBlogPostStatus;
  views: number;
  createdDate: string;
  createdTime: string;
  publishedDate?: string;
  publishedTime?: string;
  thumbnail: string;
  tags: string[];
};

export const ADMIN_BLOG_POSTS_KPI = {
  total: { value: 128, trend: "18.6% vs last month", trendUp: true },
  published: { value: 98, trend: "22.4% vs last month", trendUp: true },
  draft: { value: 18, trend: "12.7% vs last month", trendUp: false },
  totalViews: { value: "45,230", trend: "25.3% vs last month", trendUp: true },
  avgTime: { value: "03:45", trend: "16.8% vs last month", trendUp: true },
};

const THUMB = "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=300&q=60";

export const MOCK_ADMIN_BLOG_POSTS: AdminBlogPostRow[] = [
  { id: "1", title: "10 Best Places to Visit in Dubai for First-Time Travelers", slug: "10-best-places-dubai-first-time", excerpt: "Discover the top 10 must-visit places in Dubai that promise unforgettable experiences for first-time travelers.", author: "John Smith", category: "Travel Guides", status: "Published", views: 2450, createdDate: "May 25, 2025", createdTime: "10:30 AM", publishedDate: "May 25, 2025", publishedTime: "10:30 AM", thumbnail: THUMB, tags: ["Dubai", "Travel", "Guide"] },
  { id: "2", title: "A Complete Guide to Desert Safari Adventures", slug: "complete-guide-desert-safari", excerpt: "Everything you need to know before booking your first desert safari in the UAE.", author: "Sarah Johnson", category: "Adventure", status: "Published", views: 1890, createdDate: "May 22, 2025", createdTime: "09:15 AM", publishedDate: "May 22, 2025", publishedTime: "09:15 AM", thumbnail: THUMB, tags: ["Adventure", "Dubai"] },
  { id: "3", title: "Top 15 Family-Friendly Destinations in UAE", slug: "top-15-family-friendly-uae", excerpt: "The best family destinations across the UAE for an unforgettable trip with kids.", author: "Michael Brown", category: "Destinations", status: "Published", views: 3120, createdDate: "May 20, 2025", createdTime: "02:45 PM", publishedDate: "May 20, 2025", publishedTime: "02:45 PM", thumbnail: THUMB, tags: ["Family", "UAE"] },
  { id: "4", title: "How to Plan the Perfect Weekend Getaway", slug: "perfect-weekend-getaway", excerpt: "Tips and tricks for planning a stress-free weekend trip.", author: "Emily Davis", category: "Travel Tips", status: "Draft", views: 0, createdDate: "May 18, 2025", createdTime: "11:20 AM", thumbnail: THUMB, tags: ["Tips", "Weekend"] },
  { id: "5", title: "Exploring the Hidden Gems of Abu Dhabi", slug: "hidden-gems-abu-dhabi", excerpt: "Less-known places in Abu Dhabi worth visiting on your next trip.", author: "David Wilson", category: "Destinations", status: "Published", views: 1560, createdDate: "May 15, 2025", createdTime: "04:40 PM", publishedDate: "May 15, 2025", publishedTime: "04:40 PM", thumbnail: THUMB, tags: ["Abu Dhabi", "Hidden Gems"] },
  { id: "6", title: "Ultimate Packing List for International Trips", slug: "ultimate-packing-list", excerpt: "Don't forget anything on your next big trip with this packing list.", author: "Jessica Taylor", category: "Travel Tips", status: "Published", views: 980, createdDate: "May 12, 2025", createdTime: "10:05 AM", publishedDate: "May 12, 2025", publishedTime: "10:05 AM", thumbnail: THUMB, tags: ["Tips", "Packing"] },
  { id: "7", title: "Best Time to Visit Dubai: A Month-by-Month Guide", slug: "best-time-visit-dubai", excerpt: "When to plan your Dubai trip for the best weather and events.", author: "Daniel Martinez", category: "Travel Guides", status: "Published", views: 870, createdDate: "May 10, 2025", createdTime: "02:35 PM", publishedDate: "May 10, 2025", publishedTime: "02:35 PM", thumbnail: THUMB, tags: ["Dubai", "Guide"] },
  { id: "8", title: "Sustainable Travel: Tips for Eco-Friendly Explorers", slug: "sustainable-travel-tips", excerpt: "Travel responsibly with these eco-friendly tips.", author: "Olivia Anderson", category: "Tips & Advice", status: "Draft", views: 0, createdDate: "May 08, 2025", createdTime: "09:50 AM", thumbnail: THUMB, tags: ["Eco", "Tips"] },
  { id: "9", title: "Top Water Activities to Try in Dubai", slug: "top-water-activities-dubai", excerpt: "Make a splash with the best water activities Dubai has to offer.", author: "James Thomas", category: "Adventure", status: "Published", views: 1230, createdDate: "May 05, 2025", createdTime: "11:20 AM", publishedDate: "May 05, 2025", publishedTime: "11:20 AM", thumbnail: THUMB, tags: ["Dubai", "Water Sports"] },
  { id: "10", title: "Cultural Etiquette Tips for Travelers in the Middle East", slug: "cultural-etiquette-middle-east", excerpt: "Travel respectfully — what to know about local customs and etiquette.", author: "Sophia Lee", category: "Tips & Advice", status: "Published", views: 760, createdDate: "May 03, 2025", createdTime: "03:15 PM", publishedDate: "May 03, 2025", publishedTime: "03:15 PM", thumbnail: THUMB, tags: ["Culture", "Etiquette"] },
];

export const ADMIN_BLOG_POSTS_TOTAL = 128;

export const adminBlogPostStatusPillClass = (status: AdminBlogPostStatus) => {
  if (status === "Published") return "bg-emerald-50 text-emerald-700";
  if (status === "Draft") return "bg-amber-50 text-amber-800";
  return "bg-sky-50 text-sky-700";
};

export type AdminBlogCategoryStatus = "Active" | "Inactive";

export type AdminBlogCategory = {
  id: string;
  name: string;
  slug: string;
  parent: string;
  description: string;
  posts: number;
  status: AdminBlogCategoryStatus;
  createdDate: string;
  createdTime: string;
};

export const ADMIN_BLOG_CATEGORIES: AdminBlogCategory[] = [
  { id: "1", name: "Travel Guides", slug: "travel-guides", parent: "—", description: "City and country guides for travelers.", posts: 32, status: "Active", createdDate: "May 02, 2025", createdTime: "09:30 AM" },
  { id: "2", name: "Adventure", slug: "adventure", parent: "—", description: "Outdoor adventures and thrilling activities.", posts: 18, status: "Active", createdDate: "Apr 28, 2025", createdTime: "11:00 AM" },
  { id: "3", name: "Destinations", slug: "destinations", parent: "—", description: "Top destinations around the world.", posts: 24, status: "Active", createdDate: "Apr 22, 2025", createdTime: "08:20 AM" },
  { id: "4", name: "Travel Tips", slug: "travel-tips", parent: "—", description: "Useful travel tips and advice.", posts: 21, status: "Active", createdDate: "Apr 18, 2025", createdTime: "02:10 PM" },
  { id: "5", name: "Tips & Advice", slug: "tips-advice", parent: "—", description: "General travel tips and recommendations.", posts: 14, status: "Active", createdDate: "Apr 12, 2025", createdTime: "04:35 PM" },
  { id: "6", name: "Food & Culture", slug: "food-culture", parent: "—", description: "Food and culture stories from around the world.", posts: 9, status: "Active", createdDate: "Apr 05, 2025", createdTime: "10:25 AM" },
  { id: "7", name: "Archived Topics", slug: "archived", parent: "—", description: "Older categories no longer in use.", posts: 0, status: "Inactive", createdDate: "Mar 20, 2025", createdTime: "12:10 PM" },
];

export const adminBlogCategoryStatusPillClass = (status: AdminBlogCategoryStatus) =>
  status === "Active" ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600";

export type AdminBlogTagStatus = "Active" | "Inactive";

export type AdminBlogTag = {
  id: string;
  name: string;
  slug: string;
  description: string;
  posts: number;
  totalViews: number;
  status: AdminBlogTagStatus;
  createdDate: string;
  createdTime: string;
  publishedPosts: number;
  draftPosts: number;
};

export const ADMIN_BLOG_TAGS_KPI = {
  total: { value: 36, trend: "12.5% vs last month", trendUp: true },
  active: { value: 32, trend: "14.3% vs last month", trendUp: true },
  unused: { value: 4, trend: "20% vs last month", trendUp: false },
  postsTagged: { value: 128, trend: "18.6% vs last month", trendUp: true },
};

export const TAG_DOT_COLORS = [
  "text-amber-500", "text-emerald-500", "text-rose-500", "text-violet-500", "text-sky-500",
  "text-blue-500", "text-amber-600", "text-emerald-600", "text-rose-400", "text-slate-500",
];

export const ADMIN_BLOG_TAGS: AdminBlogTag[] = [
  { id: "1", name: "Dubai", slug: "dubai", description: "All posts related to Dubai travel, attractions, guides and tips.", posts: 18, totalViews: 6240, status: "Active", createdDate: "May 25, 2025", createdTime: "10:30 AM", publishedPosts: 17, draftPosts: 1 },
  { id: "2", name: "Travel", slug: "travel", description: "General travel content.", posts: 42, totalViews: 18420, status: "Active", createdDate: "May 22, 2025", createdTime: "09:15 AM", publishedPosts: 40, draftPosts: 2 },
  { id: "3", name: "Adventure", slug: "adventure", description: "Adventure-related posts.", posts: 16, totalViews: 5210, status: "Active", createdDate: "May 20, 2025", createdTime: "02:45 PM", publishedPosts: 15, draftPosts: 1 },
  { id: "4", name: "Guide", slug: "guide", description: "Guides for various destinations.", posts: 12, totalViews: 4180, status: "Active", createdDate: "May 18, 2025", createdTime: "11:20 AM", publishedPosts: 12, draftPosts: 0 },
  { id: "5", name: "Tips", slug: "tips", description: "Tips and tricks for travelers.", posts: 24, totalViews: 7820, status: "Active", createdDate: "May 15, 2025", createdTime: "04:40 PM", publishedPosts: 22, draftPosts: 2 },
  { id: "6", name: "Luxury", slug: "luxury", description: "Luxury travel destinations and experiences.", posts: 8, totalViews: 2960, status: "Active", createdDate: "May 12, 2025", createdTime: "10:05 AM", publishedPosts: 8, draftPosts: 0 },
  { id: "7", name: "Food", slug: "food", description: "Food-related travel posts.", posts: 10, totalViews: 3220, status: "Active", createdDate: "May 10, 2025", createdTime: "02:35 PM", publishedPosts: 9, draftPosts: 1 },
  { id: "8", name: "Culture", slug: "culture", description: "Cultural posts and traditions.", posts: 7, totalViews: 1980, status: "Active", createdDate: "May 08, 2025", createdTime: "09:50 AM", publishedPosts: 7, draftPosts: 0 },
  { id: "9", name: "Budget", slug: "budget", description: "Budget travel tips.", posts: 9, totalViews: 2480, status: "Active", createdDate: "May 05, 2025", createdTime: "11:20 AM", publishedPosts: 9, draftPosts: 0 },
  { id: "10", name: "Photography", slug: "photography", description: "Travel photography posts.", posts: 5, totalViews: 1340, status: "Inactive", createdDate: "May 03, 2025", createdTime: "03:15 PM", publishedPosts: 5, draftPosts: 0 },
];

export const adminBlogTagStatusPillClass = (status: AdminBlogTagStatus) =>
  status === "Active" ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700";