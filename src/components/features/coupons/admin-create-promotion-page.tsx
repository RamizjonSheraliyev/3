"use client";

import * as React from "react";
import Link from "next/link";
import { CheckCircle2, ChevronRight, ImagePlus, Lightbulb, Save, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SelectNative } from "@/components/ui/select-native";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

type Applicable = "All Listings" | "All Providers" | "All Categories" | "Specific Listings";

const MAX_TITLE = 80;
const MAX_SHORT = 160;

export function AdminCreatePromotionPage() {
  const [title, setTitle] = React.useState("");
  const [type, setType] = React.useState("");
  const [shortDesc, setShortDesc] = React.useState("");
  const [detail, setDetail] = React.useState("");
  const [applicable, setApplicable] = React.useState<Applicable>("All Listings");
  const [priority, setPriority] = React.useState("0");
  const [active, setActive] = React.useState(true);

  return (
    <div className="mx-auto max-w-[1600px] animate-in fade-in-0 duration-300">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
        <div className="min-w-0 flex-1">
          <nav className="flex flex-wrap items-center gap-1 text-sm text-slate-500">
            <Link href="/admin/dashboard" className="font-medium hover:text-[#0052FF]">Dashboard</Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
            <Link href="/admin/coupons" className="font-medium hover:text-[#0052FF]">Coupons & Promotions</Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
            <Link href="/admin/coupons/promotions" className="font-medium hover:text-[#0052FF]">Promotions</Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
            <span className="font-semibold text-[#0052FF]">Create Promotion</span>
          </nav>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#0052FF] lg:text-4xl">Create New Promotion</h1>

          <div className="mt-6 space-y-6">
            <Card className="bg-white">
              <div className="border-b border-slate-100 px-6 py-4">
                <h2 className="text-sm font-bold text-[#0a1628]">Promotion Information</h2>
              </div>
              <CardContent className="px-6 py-6">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-3">
                      <Label className="text-sm font-semibold text-slate-700">Promotion Title <span className="text-rose-500">*</span></Label>
                      <span className="text-xs text-slate-400">{Math.min(title.length, MAX_TITLE)} / {MAX_TITLE}</span>
                    </div>
                    <Input value={title} onChange={(e) => setTitle(e.target.value.slice(0, MAX_TITLE))} placeholder="Enter promotion title" className="border-slate-200" />
                    <p className="text-xs text-slate-500">This title will be visible to users.</p>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-slate-700">Promotion Type <span className="text-rose-500">*</span></Label>
                    <SelectNative value={type} onChange={(e) => setType(e.target.value)} className="border-slate-200">
                      <option value="">Select promotion type</option>
                      <option value="discount">Discount</option>
                      <option value="seasonal">Seasonal Offer</option>
                      <option value="special">Special Deal</option>
                      <option value="event">Event Promotion</option>
                      <option value="flash">Flash Sale</option>
                      <option value="bundle">Bundle Offer</option>
                    </SelectNative>
                  </div>

                  <div className="space-y-2 lg:col-span-2">
                    <div className="flex items-center justify-between gap-3">
                      <Label className="text-sm font-semibold text-slate-700">Short Description</Label>
                      <span className="text-xs text-slate-400">{Math.min(shortDesc.length, MAX_SHORT)} / {MAX_SHORT}</span>
                    </div>
                    <Textarea value={shortDesc} onChange={(e) => setShortDesc(e.target.value.slice(0, MAX_SHORT))} placeholder="Enter short description" className="min-h-[80px] resize-none border-slate-200" />
                    <p className="text-xs text-slate-500">A short summary that introduces your promotion.</p>
                  </div>

                  <div className="space-y-2 lg:col-span-2">
                    <Label className="text-sm font-semibold text-slate-700">Promotion Banner / Image <span className="text-rose-500">*</span></Label>
                    <div className="rounded-lg border border-dashed border-slate-200 bg-slate-50/40 px-4 py-10 text-center">
                      <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm">
                        <ImagePlus className="h-5 w-5 text-slate-400" />
                      </div>
                      <p className="mt-3 text-sm font-semibold text-slate-700">Drag & drop image here</p>
                      <p className="mt-1 text-xs text-slate-500">or</p>
                      <button type="button" className="mt-2 text-sm font-semibold text-[#0052FF] underline-offset-2 hover:underline">Browse Files</button>
                      <p className="mt-2 text-[11px] text-slate-500">JPG, PNG or WEBP • Recommended size 1200x630</p>
                    </div>
                  </div>

                  <div className="space-y-2 lg:col-span-2">
                    <Label className="text-sm font-semibold text-slate-700">Detailed Description</Label>
                    <div className="rounded-lg border border-slate-200 bg-white">
                      <div className="flex items-center gap-2 border-b border-slate-100 px-3 py-2 text-xs text-slate-500">
                        <span className="rounded-md bg-slate-50 px-2 py-1 font-semibold text-slate-600">Paragraph</span>
                        <span className="ml-1 text-slate-300">|</span>
                        <span className="font-semibold">B</span>
                        <span className="italic">I</span>
                        <span className="underline">U</span>
                        <span className="text-slate-300">•</span>
                        <span className="text-slate-300">•</span>
                        <span className="text-slate-300">•</span>
                      </div>
                      <Textarea value={detail} onChange={(e) => setDetail(e.target.value)} placeholder="Write detailed information about this promotion..." className="min-h-[160px] resize-none border-0 shadow-none focus-visible:ring-0" />
                      <div className="flex items-center justify-end border-t border-slate-100 px-3 py-2 text-xs text-slate-500">
                        {detail.trim() ? detail.trim().split(/\s+/).length : 0} words
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <div className="border-b border-slate-100 px-6 py-4">
                <h2 className="text-sm font-bold text-[#0a1628]">Promotion Settings</h2>
              </div>
              <CardContent className="px-6 py-6">
                <div className="space-y-6">
                  <div className="space-y-2">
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

                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-slate-700">Priority</Label>
                      <Input value={priority} onChange={(e) => setPriority(e.target.value.replace(/[^\d]/g, "").slice(0, 4))} placeholder="0" className="border-slate-200" inputMode="numeric" />
                      <p className="text-xs text-slate-500">Set priority to control the display order.</p>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-slate-700">Promotion Status</Label>
                      <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3">
                        <Switch checked={active} onCheckedChange={setActive} />
                        <p className="text-sm text-slate-700">Enable or disable this promotion.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <Button variant="outline" type="button" className="border-slate-200 bg-white text-slate-700">Cancel</Button>
              <Button type="button" className="gap-2"><Save className="h-4 w-4" />Save Promotion</Button>
            </div>
          </div>
        </div>

        <aside className="w-full shrink-0 lg:w-[340px]">
          <div className="sticky top-[84px] space-y-4">
            <Card className="bg-white">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                <h2 className="text-sm font-bold text-[#0a1628]">Promotion Tips</h2>
                <Lightbulb className="h-4 w-4 text-amber-500" />
              </div>
              <CardContent className="space-y-3 px-5 py-5 text-sm text-slate-600">
                <Tip>Use attractive images to grab attention.</Tip>
                <Tip>Keep the title short and compelling.</Tip>
                <Tip>Clearly mention the offer and benefits.</Tip>
                <Tip>Use promotion for special occasions or events.</Tip>
                <Tip>Track performance in Usage Analytics.</Tip>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                <h2 className="text-sm font-bold text-[#0a1628]">Promotion Types</h2>
                <Tag className="h-4 w-4 text-[#0052FF]" />
              </div>
              <CardContent className="space-y-4 px-5 py-5 text-sm">
                <TypeDef title="Discount" desc="Offer a percentage or fixed amount discount." />
                <TypeDef title="Seasonal Offer" desc="Promote special offers for a specific season." />
                <TypeDef title="Special Deal" desc="Create a limited-time special deal." />
                <TypeDef title="Event Promotion" desc="Promote events, tours, or experiences." />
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

function Tip({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-2">
      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
      <span className="leading-relaxed">{children}</span>
    </div>
  );
}

function TypeDef({ title, desc }: { title: string; desc: string }) {
  return (
    <div>
      <p className="font-semibold text-slate-800">{title}</p>
      <p className="mt-0.5 text-xs leading-relaxed text-slate-500">{desc}</p>
    </div>
  );
}