"use client";

import * as React from "react";
import Link from "next/link";
import { CalendarRange, ChevronRight, Lightbulb, Save, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SelectNative } from "@/components/ui/select-native";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

type Applicable = "All Listings" | "All Providers" | "All Categories" | "Specific Listings";

export function AdminAddCouponPage() {
  const [code, setCode] = React.useState("");
  const [name, setName] = React.useState("");
  const [discountType, setDiscountType] = React.useState("");
  const [discountValue, setDiscountValue] = React.useState("");
  const [currency, setCurrency] = React.useState("AED");
  const [minAmount, setMinAmount] = React.useState("");
  const [maxDiscount, setMaxDiscount] = React.useState("");
  const [applicable, setApplicable] = React.useState<Applicable>("All Listings");
  const [usageLimit, setUsageLimit] = React.useState("");
  const [usagePerUser, setUsagePerUser] = React.useState("");
  const [validFrom, setValidFrom] = React.useState("");
  const [validUntil, setValidUntil] = React.useState("");
  const [active, setActive] = React.useState(true);
  const [stackable, setStackable] = React.useState(false);
  const [showOnPromotions, setShowOnPromotions] = React.useState(true);
  const [featured, setFeatured] = React.useState(false);

  return (
    <div className="mx-auto max-w-[1600px] animate-in fade-in-0 duration-300">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
        <div className="min-w-0 flex-1">
          <nav className="flex flex-wrap items-center gap-1 text-sm text-slate-500">
            <Link href="/admin/dashboard" className="font-medium hover:text-[#0052FF]">Dashboard</Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
            <Link href="/admin/coupons" className="font-medium hover:text-[#0052FF]">Coupons & Promotions</Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
            <span className="font-semibold text-[#0052FF]">Add Coupon</span>
          </nav>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#0052FF] lg:text-4xl">Add New Coupon</h1>

          <div className="mt-6 space-y-6">
            <Card className="bg-white">
              <div className="border-b border-slate-100 px-6 py-4">
                <h2 className="text-sm font-bold text-[#0a1628]">Coupon Information</h2>
              </div>
              <CardContent className="px-6 py-6">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <Field label="Coupon Code" required>
                    <Input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Enter coupon code" className="border-slate-200" />
                    <p className="text-xs text-slate-500">Customers will enter this code at checkout.</p>
                  </Field>

                  <Field label="Coupon Name" required>
                    <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter coupon name" className="border-slate-200" />
                    <p className="text-xs text-slate-500">For internal reference only.</p>
                  </Field>

                  <Field label="Discount Type" required>
                    <SelectNative value={discountType} onChange={(e) => setDiscountType(e.target.value)} className="border-slate-200">
                      <option value="">Select discount type</option>
                      <option value="percentage">Percentage</option>
                      <option value="fixed">Fixed Amount</option>
                    </SelectNative>
                  </Field>

                  <Field label="Discount Value" required>
                    <div className="flex items-stretch overflow-hidden rounded-lg border border-slate-200 bg-white">
                      <Input value={discountValue} onChange={(e) => setDiscountValue(e.target.value)} placeholder="Enter discount value" className="flex-1 border-0 shadow-none focus-visible:ring-0" />
                      <SelectNative value={currency} onChange={(e) => setCurrency(e.target.value)} className="w-20 rounded-none border-0 border-l border-slate-200 bg-slate-50 text-sm font-semibold text-slate-700">
                        <option value="AED">AED</option>
                        <option value="USD">USD</option>
                        <option value="EUR">EUR</option>
                      </SelectNative>
                    </div>
                  </Field>

                  <Field label="Minimum Booking Amount (AED)">
                    <Input value={minAmount} onChange={(e) => setMinAmount(e.target.value)} placeholder="Enter minimum booking amount" className="border-slate-200" />
                    <p className="text-xs text-slate-500">Leave empty if no minimum amount is required.</p>
                  </Field>

                  <Field label="Maximum Discount (AED)">
                    <Input value={maxDiscount} onChange={(e) => setMaxDiscount(e.target.value)} placeholder="Enter maximum discount amount" className="border-slate-200" />
                    <p className="text-xs text-slate-500">Leave empty if no maximum limit.</p>
                  </Field>

                  <div className="lg:col-span-2 space-y-2">
                    <Label className="text-sm font-semibold text-slate-700">Applicable On <span className="text-rose-500">*</span></Label>
                    <div className="grid grid-cols-2 gap-3 pt-1 md:grid-cols-4">
                      {(["All Listings", "All Providers", "All Categories", "Specific Listings"] as Applicable[]).map((v) => (
                        <label key={v} className="flex items-center gap-2 text-sm text-slate-700">
                          <input type="radio" name="applicable" checked={applicable === v} onChange={() => setApplicable(v)} className="h-4 w-4 accent-[#0052FF]" />
                          {v}
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <div className="border-b border-slate-100 px-6 py-4">
                <h2 className="text-sm font-bold text-[#0a1628]">Usage & Validity</h2>
              </div>
              <CardContent className="px-6 py-6">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <Field label="Usage Limit">
                    <Input value={usageLimit} onChange={(e) => setUsageLimit(e.target.value)} placeholder="Enter total usage limit" className="border-slate-200" />
                    <p className="text-xs text-slate-500">Total number of times this coupon can be used.</p>
                  </Field>

                  <Field label="Usage Limit Per User">
                    <Input value={usagePerUser} onChange={(e) => setUsagePerUser(e.target.value)} placeholder="Enter usage limit per user" className="border-slate-200" />
                    <p className="text-xs text-slate-500">How many times a single user can use this coupon.</p>
                  </Field>

                  <Field label="Valid From" required>
                    <div className="relative">
                      <Input value={validFrom} onChange={(e) => setValidFrom(e.target.value)} placeholder="Select start date" readOnly className="cursor-pointer border-slate-200 pr-9" />
                      <CalendarRange className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    </div>
                  </Field>

                  <Field label="Valid Until" required>
                    <div className="relative">
                      <Input value={validUntil} onChange={(e) => setValidUntil(e.target.value)} placeholder="Select end date" readOnly className="cursor-pointer border-slate-200 pr-9" />
                      <CalendarRange className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    </div>
                  </Field>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <div className="border-b border-slate-100 px-6 py-4">
                <h2 className="text-sm font-bold text-[#0a1628]">Additional Settings</h2>
              </div>
              <CardContent className="grid grid-cols-1 gap-5 px-6 py-6 lg:grid-cols-2">
                <ToggleRow label="Active Coupon" description="Enable this coupon to make it available for users." checked={active} onChange={setActive} />
                <ToggleRow label="Stackable with Other Offers" description="Allow this coupon to be used with other offers." checked={stackable} onChange={setStackable} />
                <ToggleRow label="Show on Promotions Page" description="Display this coupon on promotions listing page." checked={showOnPromotions} onChange={setShowOnPromotions} />
                <ToggleRow label="Featured Coupon" description="Mark this coupon as featured." checked={featured} onChange={setFeatured} />
              </CardContent>
            </Card>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <Button variant="outline" type="button" className="border-slate-200 bg-white text-slate-700">Cancel</Button>
              <Button type="button" className="gap-2"><Save className="h-4 w-4" />Save Coupon</Button>
            </div>
          </div>
        </div>

        <aside className="w-full shrink-0 lg:w-[340px]">
          <div className="sticky top-[84px] space-y-4">
            <Card className="bg-white">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                <h2 className="text-sm font-bold text-[#0a1628]">Coupon Tips</h2>
                <Lightbulb className="h-4 w-4 text-amber-500" />
              </div>
              <CardContent className="space-y-3 px-5 py-5 text-sm text-slate-600">
                <Tip>Keep coupon codes short and easy to remember.</Tip>
                <Tip>Clearly communicate the offer and savings.</Tip>
                <Tip>Set a minimum booking amount to increase order value.</Tip>
                <Tip>Use expiry dates to create urgency.</Tip>
                <Tip>Track performance in Usage Analytics.</Tip>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                <h2 className="text-sm font-bold text-[#0a1628]">Examples</h2>
                <Tag className="h-4 w-4 text-[#0052FF]" />
              </div>
              <CardContent className="space-y-4 px-5 py-5 text-sm">
                <Example title="10% OFF on all yacht bookings" code="YACHT10" />
                <Example title="AED 200 OFF on bookings above AED 1,500" code="SAVE200" />
                <Example title="Flat AED 100 OFF on weekend bookings" code="WEEKEND100" />
              </CardContent>
            </Card>

            <div className="rounded-xl border border-sky-100 bg-sky-50/60 p-4 text-xs text-sky-900/80">
              <p className="font-semibold text-sky-800">Need Help?</p>
              <p className="mt-1 leading-relaxed">Our support team is here to help you.</p>
              <Button variant="outline" className="mt-3 w-full border-sky-200 bg-white text-[#0052FF]">Contact Support</Button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <Label className="text-sm font-semibold text-slate-700">{label} {required ? <span className="text-rose-500">*</span> : null}</Label>
      {children}
    </div>
  );
}

function ToggleRow({ label, description, checked, onChange }: { label: string; description: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-start justify-between gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3">
      <div className="min-w-0">
        <p className="text-sm font-semibold text-slate-800">{label}</p>
        <p className="mt-0.5 text-xs text-slate-500">{description}</p>
      </div>
      <Switch checked={checked} onCheckedChange={onChange} />
    </div>
  );
}

function Tip({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-2">
      <span className={cn("mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-[10px] font-bold text-emerald-700")}>✓</span>
      <span className="leading-relaxed">{children}</span>
    </div>
  );
}

function Example({ title, code }: { title: string; code: string }) {
  return (
    <div>
      <p className="text-slate-700">{title}</p>
      <div className="mt-1 inline-flex items-center gap-2 rounded-md bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-700">
        <span>Code:</span>
        <span className="rounded bg-white px-1.5 py-0.5 font-mono text-[11px] text-[#0052FF]">{code}</span>
      </div>
    </div>
  );
}