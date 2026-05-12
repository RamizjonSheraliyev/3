import { KpiCards } from "@/components/dashboard/kpi-cards";
import { AnalyticsChart } from "@/components/dashboard/analytics-chart";
import { RecentActivities } from "@/components/dashboard/recent-activities";
import { RecentReviews } from "@/components/dashboard/recent-reviews";
import { UsersByRoleDonut } from "@/components/dashboard/users-by-role-donut";
import { TopDestinations } from "@/components/dashboard/top-destinations";
import { TopCategories } from "@/components/dashboard/top-categories";
import { RevenueBookingsOverview } from "@/components/dashboard/revenue-bookings-overview";

export function AdminDashboard() {
  return (
    <div className="mx-auto max-w-[1600px] space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Super Admin Dashboard
        </h1>
        <p className="mt-1 text-sm text-slate-600 sm:text-base">
          Welcome back! Here&apos;s what&apos;s happening on your platform.
        </p>
      </div>

      <KpiCards />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="xl:col-span-8">
          <AnalyticsChart />
        </div>
        <div className="xl:col-span-4">
          <RecentActivities />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-12">
        <div className="lg:col-span-2 xl:col-span-6">
          <RecentReviews />
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:col-span-6">
          <UsersByRoleDonut />
          <TopDestinations />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5 xl:col-span-4">
          <TopCategories />
        </div>
        <div className="lg:col-span-7 xl:col-span-8">
          <RevenueBookingsOverview />
        </div>
      </div>
    </div>
  );
}
