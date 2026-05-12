"use client";

import Link from "next/link";
import { CalendarRange, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SelectNative } from "@/components/ui/select-native";

export function AdminAddCouponPage() {
  return (
    <div className="mx-auto max-w-[1200px] pb-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <nav className="flex flex-wrap items-center gap-1 text-sm text-slate-500">
            <Link href="/admin/dashboard" className="font-medium hover:text-[#0052FF]">
              Dashboard
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
            <Link href="/admin/coupons" className="font-medium hover:text-[#0052FF]">
              Coupons & Promotions
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
            <span className="font-semibold text-[#0052FF]">Add Coupon</span>
          </nav>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#0a1628] lg:text-4xl">Add Coupon</h1>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="grid gap-6 xl:grid-cols-[1.4fr_0.6fr]">
          <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Coupon Code</label>
                <Input placeholder="e.g. WELCOME10" />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Coupon Name</label>
                <Input placeholder="e.g. Welcome Offer" />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Provider</label>
                <SelectNative defaultValue="" placeholder="Select provider">
                  <option value="">Select provider</option>
                  <option value="desert">Desert Safari Adventures</option>
                  <option value="oceanic">Oceanic Travels</option>
                  <option value="mountain">Mountain Explorers</option>
                </SelectNative>
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Coupon Type</label>
                <SelectNative defaultValue="" placeholder="Select type">
                  <option value="">Select type</option>
                  <option value="percentage">Percentage</option>
                  <option value="fixed">Fixed Amount</option>
                </SelectNative>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Discount Value</label>
                <Input placeholder="e.g. 10% OFF (Max AED 100)" />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Usage Limit</label>
                <Input placeholder="e.g. 1,000" />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Minimum Spend</label>
                <Input placeholder="e.g. AED 300" />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Status</label>
                <SelectNative defaultValue="" placeholder="Select status">
                  <option value="">Select status</option>
                  <option value="active">Active</option>
                  <option value="scheduled">Scheduled</option>
                  <option value="expired">Expired</option>
                </SelectNative>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="relative">
                <label className="mb-2 block text-sm font-semibold text-slate-700">Valid From</label>
                <div className="relative">
                  <CalendarRange className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <Input readOnly placeholder="Select start date" className="pl-9" />
                </div>
              </div>
              <div className="relative">
                <label className="mb-2 block text-sm font-semibold text-slate-700">Valid To</label>
                <div className="relative">
                  <CalendarRange className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <Input readOnly placeholder="Select end date" className="pl-9" />
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4 rounded-3xl border border-slate-200 bg-slate-50 p-5">
            <div>
              <p className="text-sm font-semibold text-slate-900">Coupon Summary</p>
              <p className="mt-2 text-sm text-slate-600">Add coupon details and publish it for provider or platform campaigns.</p>
            </div>
            <div className="grid gap-3 rounded-2xl bg-white p-4 shadow-sm">
              <div className="text-sm text-slate-500">Campaign availability across all channels and providers.</div>
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-sm font-semibold text-slate-900">Example usage</p>
                <p className="mt-2 text-sm text-slate-600">Welcome new customers with promo codes or run seasonal campaigns.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <Button type="button" variant="outline">Reset</Button>
          <Button type="button">Create Coupon</Button>
        </div>
      </div>
    </div>
  );
}
