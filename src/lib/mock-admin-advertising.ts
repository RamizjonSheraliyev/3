export type AdminAdStatus = "Active" | "Paused" | "Completed" | "Scheduled" | "Expired";

export type AdminAdRow = {
  id: string; name: string; campaign: string; provider: string; type: string; placement: string;
  status: AdminAdStatus; impressions: number; clicks: number; ctr: string; spend: number;
  conversions: number; conversionRate: string; startDate: string; endDate: string;
  dailyBudget: number; totalBudget: number; format: string; fileSize: string;
  destinationUrl: string; thumbnail: string; lastUpdatedDate: string; lastUpdatedTime: string;
};

const TH = "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=160&q=60";

export const ADMIN_ADS_KPI = {
  total: { value: 256, trend: "15.7% vs Apr 01 - Apr 30", trendUp: true },
  active: { value: 198, trend: "13.5% vs Apr 01 - Apr 30", trendUp: true },
  paused: { value: 32, trend: "6.2% vs Apr 01 - Apr 30", trendUp: false },
  completed: { value: 26, trend: "9.1% vs Apr 01 - Apr 30", trendUp: true },
  spend: { value: "AED 48,320", trend: "12.3% vs Apr 01 - Apr 30", trendUp: true },
};

export const ADMIN_ADS_DONUT = [
  { label: "Active", value: 198, color: "bg-emerald-500" },
  { label: "Paused", value: 32, color: "bg-amber-500" },
  { label: "Completed", value: 26, color: "bg-violet-500" },
];

export const ADMIN_TOP_AD_TYPES = [
  { label: "Promotion Ads", value: 86, percent: "38.5%" },
  { label: "Banner Ads", value: 64, percent: "28.6%" },
  { label: "Sponsored Listings", value: 38, percent: "17.0%" },
  { label: "Video Ads", value: 22, percent: "9.8%" },
  { label: "Native Ads", value: 13, percent: "5.8%" },
];

export const ADMIN_TOP_PROVIDERS_BY_SPEND = [
  { label: "Atlantis The Palm", value: "AED 10,700" },
  { label: "Dubai City Tour", value: "AED 9,400" },
  { label: "Desert Safari Premium", value: "AED 8,200" },
  { label: "Yacht Rental – Azimut 68", value: "AED 6,400" },
  { label: "Hot Air Balloon Ride", value: "AED 5,150" },
];

export const MOCK_ADMIN_ADS: AdminAdRow[] = [
  { id: "AD002255", name: "Summer Getaway Promo", campaign: "Summer Campaign", provider: "Atlantis The Palm", type: "Promotion Ad", placement: "Home Page – Top Banner", status: "Active", impressions: 125450, clicks: 3245, ctr: "2.59%", spend: 8450, conversions: 456, conversionRate: "1.89%", startDate: "May 01, 2025", endDate: "May 31, 2025", dailyBudget: 450, totalBudget: 15000, format: "Image Banner (1200 × 400)", fileSize: "320 KB", destinationUrl: "https://atlantis.com/summer-offer", thumbnail: TH, lastUpdatedDate: "May 10, 2025", lastUpdatedTime: "02:46 PM" },
  { id: "AD002256", name: "Dubai City Tour Banner", campaign: "May Campaign", provider: "Dubai City Tour", type: "Banner Ad", placement: "Listings Page – Top Banner", status: "Active", impressions: 98230, clicks: 2125, ctr: "2.16%", spend: 6320, conversions: 312, conversionRate: "1.46%", startDate: "May 01, 2025", endDate: "May 31, 2025", dailyBudget: 250, totalBudget: 8000, format: "Image Banner (728 × 90)", fileSize: "180 KB", destinationUrl: "https://dubaicitytour.ae", thumbnail: TH, lastUpdatedDate: "May 09, 2025", lastUpdatedTime: "11:30 AM" },
  { id: "AD002257", name: "Atlantis The Palm – Special", campaign: "May Special Campaign", provider: "Atlantis The Palm", type: "Sponsored Listing", placement: "Search Results – Sponsored", status: "Active", impressions: 87640, clicks: 1875, ctr: "2.14%", spend: 4100, conversions: 298, conversionRate: "1.59%", startDate: "May 05, 2025", endDate: "May 31, 2025", dailyBudget: 200, totalBudget: 6000, format: "Listing", fileSize: "—", destinationUrl: "https://atlantis.com", thumbnail: TH, lastUpdatedDate: "May 05, 2025", lastUpdatedTime: "09:00 AM" },
  { id: "AD002258", name: "Hot Air Balloon Video", campaign: "Experience Campaign", provider: "Hot Air Balloon Ride", type: "Video Ad", placement: "Home Page – Video Section", status: "Paused", impressions: 65210, clicks: 1245, ctr: "1.91%", spend: 2200, conversions: 198, conversionRate: "1.59%", startDate: "Apr 20, 2025", endDate: "May 20, 2025", dailyBudget: 120, totalBudget: 4500, format: "Video MP4", fileSize: "5.4 MB", destinationUrl: "https://balloonride.ae", thumbnail: TH, lastUpdatedDate: "May 02, 2025", lastUpdatedTime: "10:10 AM" },
  { id: "AD002259", name: "Yacht Rental Offer", campaign: "Summer Campaign", provider: "Yacht Rental – Azimut 68", type: "Promotion Ad", placement: "Listings Page – Sidebar", status: "Active", impressions: 56780, clicks: 1032, ctr: "1.82%", spend: 1980, conversions: 156, conversionRate: "1.51%", startDate: "May 01, 2025", endDate: "Jun 15, 2025", dailyBudget: 90, totalBudget: 4000, format: "Image Banner (300 × 600)", fileSize: "210 KB", destinationUrl: "https://yacht.com/offers", thumbnail: TH, lastUpdatedDate: "May 04, 2025", lastUpdatedTime: "01:20 PM" },
  { id: "AD002260", name: "Desert Safari Premium", campaign: "Ramadan Campaign", provider: "Desert Safari Premium", type: "Banner Ad", placement: "Blog Page – In Content", status: "Active", impressions: 42360, clicks: 856, ctr: "2.02%", spend: 2850, conversions: 132, conversionRate: "1.54%", startDate: "May 02, 2025", endDate: "May 31, 2025", dailyBudget: 130, totalBudget: 4200, format: "Image Banner (970 × 250)", fileSize: "240 KB", destinationUrl: "https://desertsafari.ae", thumbnail: TH, lastUpdatedDate: "May 07, 2025", lastUpdatedTime: "08:45 AM" },
  { id: "AD002261", name: "Abu Dhabi City Tours", campaign: "Spring Campaign", provider: "Abu Dhabi City Tours", type: "Promotion Ad", placement: "Home Page – Bottom Banner", status: "Completed", impressions: 38450, clicks: 741, ctr: "1.94%", spend: 2600, conversions: 98, conversionRate: "1.32%", startDate: "Apr 01, 2025", endDate: "Apr 30, 2025", dailyBudget: 100, totalBudget: 3000, format: "Image Banner (1200 × 200)", fileSize: "190 KB", destinationUrl: "https://abudhabitours.ae", thumbnail: TH, lastUpdatedDate: "Apr 30, 2025", lastUpdatedTime: "06:00 PM" },
  { id: "AD002262", name: "Atlantis Stay Special", campaign: "May Special Campaign", provider: "Atlantis The Palm", type: "Sponsored Listing", placement: "Search Results – Sponsored", status: "Active", impressions: 37260, clicks: 684, ctr: "1.94%", spend: 2450, conversions: 80, conversionRate: "1.17%", startDate: "May 03, 2025", endDate: "May 31, 2025", dailyBudget: 90, totalBudget: 2800, format: "Listing", fileSize: "—", destinationUrl: "https://atlantis.com/stay", thumbnail: TH, lastUpdatedDate: "May 06, 2025", lastUpdatedTime: "11:50 AM" },
  { id: "AD002263", name: "Water Sports Dubai", campaign: "Adventure Campaign", provider: "Water Sports Dubai", type: "Video Ad", placement: "Home Page – Video Section", status: "Active", impressions: 35210, clicks: 684, ctr: "1.94%", spend: 1850, conversions: 65, conversionRate: "0.95%", startDate: "May 02, 2025", endDate: "May 31, 2025", dailyBudget: 80, totalBudget: 2400, format: "Video MP4", fileSize: "4.2 MB", destinationUrl: "https://watersports.ae", thumbnail: TH, lastUpdatedDate: "May 08, 2025", lastUpdatedTime: "03:15 PM" },
  { id: "AD002264", name: "Ain Dubai", campaign: "Weekend Campaign", provider: "Ain Dubai", type: "Promotion Ad", placement: "Home Page – Mid Banner", status: "Paused", impressions: 26630, clicks: 510, ctr: "1.92%", spend: 1850, conversions: 42, conversionRate: "0.82%", startDate: "Apr 25, 2025", endDate: "May 25, 2025", dailyBudget: 75, totalBudget: 2200, format: "Image Banner (970 × 250)", fileSize: "220 KB", destinationUrl: "https://aindubai.com", thumbnail: TH, lastUpdatedDate: "May 01, 2025", lastUpdatedTime: "09:35 AM" },
  { id: "AD002265", name: "Luxury Staycation", campaign: "Luxury Campaign", provider: "Jumeirah Hotels", type: "Sponsored Listing", placement: "Search Results – Sponsored", status: "Active", impressions: 27342, clicks: 458, ctr: "1.67%", spend: 2100, conversions: 38, conversionRate: "0.83%", startDate: "May 03, 2025", endDate: "May 31, 2025", dailyBudget: 95, totalBudget: 2900, format: "Listing", fileSize: "—", destinationUrl: "https://jumeirah.com/staycation", thumbnail: TH, lastUpdatedDate: "May 09, 2025", lastUpdatedTime: "04:00 PM" },
];

export const ADMIN_ADS_TOTAL = 256;

export const adminAdStatusPillClass = (s: AdminAdStatus) => {
  if (s === "Active") return "bg-emerald-50 text-emerald-700";
  if (s === "Paused") return "bg-amber-50 text-amber-800";
  if (s === "Completed") return "bg-violet-50 text-violet-700";
  if (s === "Scheduled") return "bg-sky-50 text-sky-700";
  return "bg-rose-50 text-rose-700";
};

export type AdminAdProviderStatus = "Active" | "Paused" | "Inactive";
export type AdminAdProviderPlan = "Premium" | "Standard" | "Basic";

export type AdminAdProvider = {
  id: string; name: string; location: string; email: string; phone: string;
  plan: AdminAdProviderPlan; status: AdminAdProviderStatus; totalAds: number;
  totalSpend: number; avgCtr: string; joinedOn: string; thumbnail: string;
};

export const ADMIN_AD_PROVIDERS_KPI = {
  total: { value: 124, trend: "12.5% vs Apr 01 - Apr 30", trendUp: true },
  active: { value: 98, trend: "10.2% vs Apr 01 - Apr 30", trendUp: true },
  totalAds: { value: 256, trend: "15.7% vs Apr 01 - Apr 30", trendUp: true },
  spend: { value: "AED 48,320", trend: "9.8% vs Apr 01 - Apr 30", trendUp: true },
  avgCtr: { value: "1.98%", trend: "7.2% vs Apr 01 - Apr 30", trendUp: true },
};

export const ADMIN_AD_PROVIDERS: AdminAdProvider[] = [
  { id: "1", name: "Atlantis The Palm", location: "Dubai, UAE", email: "marketing@atlantis.com", phone: "+971 4 426 0000", plan: "Premium", status: "Active", totalAds: 18, totalSpend: 8450, avgCtr: "2.34%", joinedOn: "May 10, 2025", thumbnail: TH },
  { id: "2", name: "Dubai City Tour", location: "Dubai, UAE", email: "ads@dubaicitytour.ae", phone: "+971 4 123 4567", plan: "Premium", status: "Active", totalAds: 24, totalSpend: 6320, avgCtr: "2.16%", joinedOn: "Apr 28, 2025", thumbnail: TH },
  { id: "3", name: "Desert Safari Premium", location: "Dubai, UAE", email: "ads@desertsafari.com", phone: "+971 50 234 5678", plan: "Standard", status: "Active", totalAds: 12, totalSpend: 3850, avgCtr: "1.92%", joinedOn: "Apr 15, 2025", thumbnail: TH },
  { id: "4", name: "Yacht Rental – Azimut 68", location: "Dubai, UAE", email: "marketing@yachtrental.com", phone: "+971 56 789 1234", plan: "Standard", status: "Active", totalAds: 10, totalSpend: 2950, avgCtr: "1.78%", joinedOn: "Apr 06, 2025", thumbnail: TH },
  { id: "5", name: "Hot Air Balloon Ride", location: "Dubai, UAE", email: "sales@balloonride.ae", phone: "+971 52 345 6789", plan: "Basic", status: "Paused", totalAds: 6, totalSpend: 1250, avgCtr: "1.45%", joinedOn: "Mar 30, 2025", thumbnail: TH },
  { id: "6", name: "Fujairah Adventures", location: "Fujairah, UAE", email: "ads@fujairahadventures.ae", phone: "+971 9 222 3344", plan: "Basic", status: "Inactive", totalAds: 0, totalSpend: 0, avgCtr: "0.00%", joinedOn: "Mar 20, 2025", thumbnail: TH },
  { id: "7", name: "Abu Dhabi City Tours", location: "Abu Dhabi, UAE", email: "marketing@abudhabicitytours.ae", phone: "+971 2 654 3210", plan: "Premium", status: "Active", totalAds: 22, totalSpend: 5640, avgCtr: "2.28%", joinedOn: "Mar 12, 2025", thumbnail: TH },
  { id: "8", name: "Water Sports Dubai", location: "Dubai, UAE", email: "ads@watersportsdubai.ae", phone: "+971 58 876 5432", plan: "Standard", status: "Active", totalAds: 14, totalSpend: 2750, avgCtr: "1.84%", joinedOn: "Feb 28, 2025", thumbnail: TH },
];

export const adminAdProviderStatusPillClass = (s: AdminAdProviderStatus) =>
  s === "Active" ? "bg-emerald-50 text-emerald-700" : s === "Paused" ? "bg-amber-50 text-amber-800" : "bg-rose-50 text-rose-700";

export const adminAdProviderPlanPillClass = (p: AdminAdProviderPlan) =>
  p === "Premium" ? "bg-violet-50 text-violet-700" : p === "Standard" ? "bg-blue-50 text-blue-700" : "bg-slate-100 text-slate-600";

export type AdminAdPlacement = {
  id: string; name: string; pageGroup: string; description: string;
  device: ("Desktop" | "Mobile" | "Tablet")[]; status: "Active" | "Inactive"; thumbnail: string;
};

export const ADMIN_AD_PLACEMENTS: AdminAdPlacement[] = [
  { id: "1", name: "Home Page - Top Banner", pageGroup: "Homepage", description: "Large banner at the top of the home page above search section.", device: ["Desktop", "Mobile", "Tablet"], status: "Active", thumbnail: TH },
  { id: "2", name: "Home Page - Mid Banner", pageGroup: "Homepage", description: "Banner displayed in the middle section of the home page.", device: ["Desktop", "Mobile", "Tablet"], status: "Active", thumbnail: TH },
  { id: "3", name: "Listings Page - Top Banner", pageGroup: "Listings", description: "Banner displayed at the top of all listings pages.", device: ["Desktop", "Mobile", "Tablet"], status: "Active", thumbnail: TH },
  { id: "4", name: "Listings Page - Sidebar", pageGroup: "Listings", description: "Sidebar banner displayed in the right sidebar on listings pages.", device: ["Desktop", "Tablet"], status: "Inactive", thumbnail: TH },
  { id: "5", name: "Search Results - Top Banner", pageGroup: "Search Results", description: "Banner displayed at the top of search results pages.", device: ["Desktop", "Mobile", "Tablet"], status: "Active", thumbnail: TH },
  { id: "6", name: "Destination Page - Mid Banner", pageGroup: "Destination", description: "Banner displayed on mobile destination pages.", device: ["Mobile"], status: "Active", thumbnail: TH },
  { id: "7", name: "Mobile App - Home Banner", pageGroup: "Mobile App", description: "Banner displayed on mobile app home screen.", device: ["Mobile"], status: "Active", thumbnail: TH },
  { id: "8", name: "Mobile App - Search Banner", pageGroup: "Mobile App", description: "Banner displayed on mobile app search results.", device: ["Mobile"], status: "Active", thumbnail: TH },
  { id: "9", name: "Email Newsletter Banner", pageGroup: "Email", description: "Banner included in promotional email newsletters.", device: ["Desktop", "Mobile"], status: "Active", thumbnail: TH },
  { id: "10", name: "Pop-up / Exit Intent", pageGroup: "Website", description: "Banner displayed as pop-up when users go to leave the site.", device: ["Desktop", "Mobile"], status: "Inactive", thumbnail: TH },
  { id: "11", name: "Blog Page - In Content", pageGroup: "Blog", description: "Banner displayed within blog content.", device: ["Desktop", "Mobile", "Tablet"], status: "Inactive", thumbnail: TH },
  { id: "12", name: "Website Footer Banner", pageGroup: "Website", description: "Banner displayed in the website footer section.", device: ["Desktop", "Tablet"], status: "Inactive", thumbnail: TH },
];

export const ADMIN_ADVERTISING_OVERVIEW_KPI = {
  totalActive: { value: 89, trend: "12.6% vs Apr 01 - Apr 30", trendUp: true },
  impressions: { value: "1.24M", trend: "18.4% vs Apr 01 - Apr 30", trendUp: true },
  clicks: { value: "24,568", trend: "15.7% vs Apr 01 - Apr 30", trendUp: true },
  conversions: { value: "3,245", trend: "11.3% vs Apr 01 - Apr 30", trendUp: true },
  spend: { value: "AED 48,320", trend: "9.8% vs Apr 01 - Apr 30", trendUp: true },
  ctr: { value: "1.98%", trend: "7.2% vs Apr 01 - Apr 30", trendUp: true },
};

export const ADMIN_ADVERTISING_OVERVIEW_DONUT = [
  { label: "Active", value: 62, percent: "69.7%", color: "bg-emerald-500" },
  { label: "Paused", value: 14, percent: "15.7%", color: "bg-amber-500" },
  { label: "Scheduled", value: 8, percent: "9.0%", color: "bg-violet-500" },
  { label: "Expired", value: 5, percent: "5.6%", color: "bg-rose-500" },
];

export const ADMIN_ADVERTISING_REPORTS_KPI = {
  impressions: { value: "512,450", trend: "12.6% vs Apr 01 - Apr 30", trendUp: true },
  clicks: { value: "12,845", trend: "9.4% vs Apr 01 - Apr 30", trendUp: true },
  ctr: { value: "2.51%", trend: "5.2% vs Apr 01 - Apr 30", trendUp: true },
  spend: { value: "AED 48,320", trend: "8.7% vs Apr 01 - Apr 30", trendUp: true },
  conversions: { value: "1,256", trend: "10.3% vs Apr 01 - Apr 30", trendUp: true },
  conversionRate: { value: "9.78%", trend: "3.2% vs Apr 01 - Apr 30", trendUp: true },
};