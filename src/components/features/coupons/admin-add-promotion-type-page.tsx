"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronRight, CloudUpload, Info, Save, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SelectNative } from "@/components/ui/select-native";
import { cn } from "@/lib/utils";

const ICON_COLORS = [
  { value: "blue", className: "bg-blue-500" },
  { value: "emerald", className: "bg-emerald-500" },
  { value: "amber", className: "bg-amber-500" },
  { value: "violet", className: "bg-violet-500" },
  { value: "rose", className: "bg-rose-500" },
  { value: "sky", className: "bg-sky-500" },
];

export function AdminAddPromotionTypePage() {
  const [name, setName] = React.useState("");
  const [description, setDescription] = React.useState("");
  const [calcMethod, setCalcMethod] = React.useState("");
  const [valueType, setValueType] = React.useState("");
  const [color, setColor] = React.useState("blue");
  const [status, setStatus] = React.useState<"Active" | "Inactive">("Active");

  return (
    <div className="mx-auto max-w-[1600px] animate-in fade-in-0 duration-300">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
        <div className="min-w-0 flex-1">
          <nav className="flex flex-wrap items-center gap-1 text-sm text-slate-500">
            <Link href="/admin/dashboard" className="font-medium hover:text-[#0052FF]">Dashboard</Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
            <Link href="/admin/coupons" className="font-medium hover:text-[#0052FF]">Coupons & Promotions</Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
            <Link href="/admin/coupons/promotion-types" className="font-medium hover:text-[#0052FF]">Promotion Types</Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
            <span className="font-semibold text-[#0052FF]">Add Promotion Type</span>
          </nav>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#0052FF] lg:text-4xl">Add Promotion Type</h1>
          <p className="mt-1 text-sm text-slate-500">Create a new promotion type to define the nature of offers and use them in your promotions.</p>

          <div className="mt-6 space-y-6">
            <Card className="bg-white">
              <div className="border-b border-slate-100 px-6 py-4">
                <h2 className="text-sm font-bold text-[#0a1628]">Basic Information</h2>
              </div>
              <CardContent className="px-6 py-6">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-slate-700">Type Name <span className="text-rose-500">*</span></Label>
                    <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter promotion type name" className="border-slate-200" />
                    <p className="text-xs text-slate-500">This name will be visible across.</p>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-slate-700">Description</Label>
                    <Input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Enter description" className="border-slate-200" />
                    <p className="text-xs text-slate-500">Describe how this promotion type works.</p>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-slate-700">Icon</Label>
                    <div className="flex h-10 items-center justify-between rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-500">
                      <span>Upload Icon</span>
                      <CloudUpload className="h-4 w-4 text-slate-400" />
                    </div>
                    <p className="text-xs text-slate-500">PNG, SVG up to 2MB</p>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-slate-700">Icon Background Color</Label>
                    <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2">
                      {ICON_COLORS.map((c) => (
                        <button key={c.value} type="button" onClick={() => setColor(c.value)} className={cn("h-7 w-7 rounded-full ring-2 transition", c.className, color === c.value ? "ring-offset-2 ring-slate-400" : "ring-transparent")} aria-label={c.value} />
                      ))}
                    </div>
                    <p className="text-xs text-slate-500">Choose a background color for the icon.</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <div className="border-b border-slate-100 px-6 py-4">
                <h2 className="text-sm font-bold text-[#0a1628]">Type Settings</h2>
              </div>
              <CardContent className="px-6 py-6">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-slate-700">Calculation Method <span className="text-rose-500">*</span></Label>
                    <SelectNative value={calcMethod} onChange={(e) => setCalcMethod(e.target.value)} className="border-slate-200">
                      <option value="">Select calculation method</option>
                      <option value="percentage">Percentage</option>
                      <option value="fixed">Fixed Amount</option>
                      <option value="tiered">Tiered Discount</option>
                    </SelectNative>
                    <p className="text-xs text-slate-500">How the discount or offer will be applied.</p>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-slate-700">Value Type <span className="text-rose-500">*</span></Label>
                    <SelectNative value={valueType} onChange={(e) => setValueType(e.target.value)} className="border-slate-200">
                      <option value="">Select value type</option>
                      <option value="percentage">Percentage</option>
                      <option value="amount">Fixed Amount</option>
                    </SelectNative>
                    <p className="text-xs text-slate-500">Specify whether discount is percentage or fixed amount.</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <div className="border-b border-slate-100 px-6 py-4">
                <h2 className="text-sm font-bold text-[#0a1628]">Status</h2>
              </div>
              <CardContent className="px-6 py-6">
                <Label className="text-sm font-semibold text-slate-700">Status <span className="text-rose-500">*</span></Label>
                <div className="mt-2 flex items-center gap-6">
                  <label className="flex items-center gap-2 text-sm text-slate-700">
                    <input type="radio" name="status" checked={status === "Active"} onChange={() => setStatus("Active")} className="h-4 w-4 accent-[#0052FF]" />
                    Active
                  </label>
                  <label className="flex items-center gap-2 text-sm text-slate-700">
                    <input type="radio" name="status" checked={status === "Inactive"} onChange={() => setStatus("Inactive")} className="h-4 w-4 accent-[#0052FF]" />
                    Inactive
                  </label>
                </div>
                <p className="mt-2 text-xs text-slate-500">Enable or disable this promotion type.</p>
              </CardContent>
            </Card>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <Button variant="outline" type="button" className="border-slate-200 bg-white text-slate-700">Cancel</Button>
              <Button type="button" className="gap-2"><Save className="h-4 w-4" />Save Promotion Type</Button>
            </div>
          </div>
        </div>

        <aside className="w-full shrink-0 lg:w-[340px]">
          <div className="sticky top-[84px] space-y-4">
            <Card className="bg-white">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                <h2 className="text-sm font-bold text-[#0a1628]">About Promotion Types</h2>
                <Info className="h-4 w-4 text-[#0052FF]" />
              </div>
              <CardContent className="px-5 py-5 text-sm leading-relaxed text-slate-600">
                Promotion types define the nature of your offers. You can use them while creating promotions to organize and manage campaigns better.
              </CardContent>
            </Card>

            <Card className="bg-white">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                <h2 className="text-sm font-bold text-[#0a1628]">Examples</h2>
                <Tag className="h-4 w-4 text-[#0052FF]" />
              </div>
              <CardContent className="space-y-4 px-5 py-5 text-sm">
                <Example title="Discount" desc="Offer a percentage or fixed amount discount on bookings." />
                <Example title="Seasonal Offer" desc="Promote special offers for a specific season of the year." />
                <Example title="Special Deal" desc="Create limited-time special deals to boost bookings." />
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

function Example({ title, desc }: { title: string; desc: string }) {
  return (
    <div>
      <p className="font-semibold text-slate-800">{title}</p>
      <p className="mt-0.5 text-xs leading-relaxed text-slate-500">{desc}</p>
    </div>
  );
}