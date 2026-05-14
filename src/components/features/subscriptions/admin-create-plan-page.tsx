"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronRight, CloudUpload, Crown, Info, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SelectNative } from "@/components/ui/select-native";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const COLORS = ["bg-blue-500", "bg-violet-500", "bg-amber-500", "bg-emerald-500", "bg-rose-500", "bg-sky-500"];

type Feature = { id: number; label: string; on: boolean };

export function AdminCreatePlanPage() {
  const [name, setName] = React.useState("Premium Listing");
  const [type, setType] = React.useState("");
  const [shortDesc, setShortDesc] = React.useState("Best for established businesses wanting maximum visibility.");
  const [detailDesc, setDetailDesc] = React.useState("Enter detailed description of the plan and its benefits");
  const [color, setColor] = React.useState("bg-blue-500");
  const [price, setPrice] = React.useState("2499");
  const [cycle, setCycle] = React.useState("Monthly");
  const [active, setActive] = React.useState(true);
  const [trialDays, setTrialDays] = React.useState("0");
  const [visibility, setVisibility] = React.useState("Visible to all providers");
  const [sortOrder, setSortOrder] = React.useState("1");

  const [features, setFeatures] = React.useState<Feature[]>([
    { id: 1, label: "Featured placement", on: true },
    { id: 2, label: "Top of search results", on: true },
    { id: 3, label: "Unlimited images", on: true },
    { id: 4, label: "Priority support", on: true },
    { id: 5, label: "Analytics dashboard", on: true },
    { id: 6, label: "Custom domain", on: false },
  ]);

  const [limits, setLimits] = React.useState([
    { label: "Listings", value: "10", unit: "per provider" },
    { label: "Images", value: "50", unit: "per listing" },
    { label: "Featured Listings", value: "5", unit: "per month" },
    { label: "Ad Placements", value: "3", unit: "per month" },
  ]);

  return (
    <div className="mx-auto max-w-[1600px] animate-in fade-in-0 duration-300">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
        <div className="min-w-0 flex-1">
          <h1 className="text-3xl font-bold tracking-tight text-[#0052FF] lg:text-4xl">Create New Plan</h1>
          <nav className="mt-1 flex flex-wrap items-center gap-1 text-sm text-slate-500">
            <Link href="/admin/dashboard" className="font-medium hover:text-[#0052FF]">Dashboard</Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
            <Link href="/admin/subscriptions" className="font-medium hover:text-[#0052FF]">Subscriptions</Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
            <Link href="/admin/subscriptions/plans" className="font-medium hover:text-[#0052FF]">Plans & Packages</Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
            <span className="font-medium text-slate-600">Create New Plan</span>
          </nav>
          <p className="mt-2 text-sm text-slate-500">Create a new subscription plan for providers.</p>

          <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-2">
            <Card className="bg-white">
              <CardContent className="space-y-4 px-6 py-6">
                <h2 className="text-sm font-bold text-[#0052FF]">Plan Details</h2>
                <Field label="Plan Name" required><Input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Premium Listing" /></Field>
                <Field label="Plan Type" required><SelectNative value={type} onChange={(e) => setType(e.target.value)}><option value="">Select Plan Type</option><option>Premium</option><option>Business</option><option>Featured</option><option>Basic</option></SelectNative></Field>
                <Field label="Short Description"><Input value={shortDesc} onChange={(e) => setShortDesc(e.target.value)} placeholder="Enter a short description of the plan" /><p className="text-xs text-slate-500">This will be displayed to providers.</p></Field>
                <Field label="Detailed Description"><Textarea value={detailDesc} onChange={(e) => setDetailDesc(e.target.value)} placeholder="Enter detailed description of the plan and its benefits" className="min-h-[100px] resize-none" /><p className="text-xs text-slate-500">Optional. Add more details about this plan.</p></Field>

                <div className="grid grid-cols-2 gap-3">
                  <Field label="Plan Icon">
                    <div className="rounded-lg border border-dashed border-slate-200 bg-slate-50/40 px-3 py-4 text-center">
                      <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-sm"><CloudUpload className="h-4 w-4 text-slate-400" /></div>
                      <p className="mt-2 text-xs font-semibold text-slate-700">Upload Icon</p>
                      <p className="text-[10px] text-slate-500">JPG, PNG or SVG • Max 2MB</p>
                    </div>
                  </Field>
                  <Field label="Plan Color">
                    <Input value="#6366F1" readOnly />
                    <div className="mt-2 flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2">
                      {COLORS.map((c) => (<button key={c} type="button" onClick={() => setColor(c)} className={cn("h-6 w-6 rounded-full ring-2 transition", c, color === c ? "ring-offset-2 ring-slate-400" : "ring-transparent")} aria-label={c} />))}
                    </div>
                    <p className="text-xs text-slate-500">Choose a color to represent this plan.</p>
                  </Field>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <CardContent className="space-y-4 px-6 py-6">
                <h2 className="text-sm font-bold text-[#0052FF]">Features & Limits</h2>
                <p className="text-xs text-slate-500">Add the features and limits included in this plan.</p>

                <div>
                  <h3 className="mb-2 text-sm font-semibold text-slate-700">Features <span className="text-rose-500">*</span></h3>
                  <div className="space-y-2">
                    {features.map((f) => (
                      <div key={f.id} className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5">
                        <span className="text-slate-400">⋮⋮</span>
                        <Input value={f.label} onChange={(e) => setFeatures((prev) => prev.map((p) => p.id === f.id ? { ...p, label: e.target.value } : p))} className="h-8 flex-1 border-0 shadow-none focus-visible:ring-0" />
                        <Switch checked={f.on} onCheckedChange={(v) => setFeatures((prev) => prev.map((p) => p.id === f.id ? { ...p, on: v } : p))} />
                        <button type="button" onClick={() => setFeatures((prev) => prev.filter((p) => p.id !== f.id))} className="text-rose-500 hover:text-rose-700"><Trash2 className="h-4 w-4" /></button>
                      </div>
                    ))}
                  </div>
                  <Button type="button" variant="outline" className="mt-2 gap-2 border-slate-200 bg-white" onClick={() => setFeatures((prev) => [...prev, { id: Date.now(), label: "New feature", on: true }])}><Plus className="h-4 w-4" />Add Feature</Button>
                </div>

                <div>
                  <h3 className="mb-2 text-sm font-semibold text-slate-700">Limits</h3>
                  <p className="text-xs text-slate-500">Set usage limits for this plan (optional).</p>
                  <div className="mt-3 space-y-2">
                    {limits.map((l, i) => (
                      <div key={l.label} className="grid grid-cols-[1fr_120px_140px] items-center gap-2">
                        <span className="text-sm text-slate-700">{l.label}</span>
                        <Input value={l.value} onChange={(e) => setLimits((prev) => prev.map((p, j) => j === i ? { ...p, value: e.target.value } : p))} className="h-9" />
                        <span className="text-xs text-slate-500">{l.unit}</span>
                      </div>
                    ))}
                  </div>
                  <Button type="button" variant="outline" className="mt-2 gap-2 border-slate-200 bg-white"><Plus className="h-4 w-4" />Add Limit</Button>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <CardContent className="space-y-4 px-6 py-6">
                <h2 className="text-sm font-bold text-[#0052FF]">Pricing</h2>
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Price (AED)" required><Input value={price} onChange={(e) => setPrice(e.target.value)} placeholder="0.00" /><p className="text-xs text-slate-500">Enter plan price in AED.</p></Field>
                  <Field label="Billing Cycle" required><SelectNative value={cycle} onChange={(e) => setCycle(e.target.value)}><option>Monthly</option><option>Yearly</option></SelectNative><p className="text-xs text-slate-500">Select how often providers will be billed.</p></Field>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <CardContent className="space-y-4 px-6 py-6">
                <h2 className="text-sm font-bold text-[#0052FF]">Additional Settings</h2>
                <Field label="Plan Status">
                  <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2.5">
                    <Switch checked={active} onCheckedChange={setActive} />
                    <span className="text-sm font-semibold text-slate-700">{active ? "Active" : "Inactive"}</span>
                  </div>
                  <p className="text-xs text-slate-500">Inactive plans will not be visible to providers.</p>
                </Field>
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Trial Period (Days)"><Input value={trialDays} onChange={(e) => setTrialDays(e.target.value)} placeholder="0" /><p className="text-xs text-slate-500">Set 0 for no trial period.</p></Field>
                  <Field label="Plan Visibility"><SelectNative value={visibility} onChange={(e) => setVisibility(e.target.value)}><option>Visible to all providers</option><option>Hidden</option><option>Invite-only</option></SelectNative><p className="text-xs text-slate-500">Choose who can see this plan.</p></Field>
                </div>
                <Field label="Sort Order"><Input value={sortOrder} onChange={(e) => setSortOrder(e.target.value)} placeholder="1" /><p className="text-xs text-slate-500">Lower numbers appear first.</p></Field>
              </CardContent>
            </Card>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
            <Button variant="outline" type="button" className="border-slate-200 bg-white text-slate-700">Cancel</Button>
            <Button type="button">Create Plan</Button>
          </div>
        </div>

        <aside className="w-full shrink-0 lg:w-[320px]">
          <div className="sticky top-[84px] space-y-4">
            <Card className="bg-white">
              <div className="border-b border-slate-100 px-5 py-4"><h2 className="text-sm font-bold text-[#0a1628]">Plan Summary</h2></div>
              <CardContent className="space-y-4 px-5 py-5">
                <div className="flex flex-col items-center gap-2 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50"><Crown className="h-7 w-7 text-violet-600" /></div>
                  <p className="font-bold text-slate-900">{name || "Premium Listing"}</p>
                  <span className="inline-flex rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">{cycle}</span>
                  <p className="text-2xl font-bold text-[#0052FF]">AED {Number(price || 0).toLocaleString()}<span className="ml-1 text-sm font-normal text-slate-500">/ {cycle.toLowerCase()}</span></p>
                  <p className="text-xs text-slate-500">{shortDesc}</p>
                </div>

                <div>
                  <h3 className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500">Features</h3>
                  <ul className="space-y-1 text-xs text-slate-700">
                    {features.filter((f) => f.on).map((f) => (<li key={f.id} className="flex items-center gap-1.5">✓ {f.label}</li>))}
                  </ul>
                </div>

                <div className="space-y-2 border-t border-slate-100 pt-3 text-sm">
                  <Row label="Billing Cycle" value={cycle} />
                  <Row label="Price" value={`AED ${Number(price || 0).toLocaleString()}`} />
                  <Row label="Status" value={<span className={cn("inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold", active ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600")}>{active ? "Active" : "Inactive"}</span>} />
                  <Row label="Providers" value="8" />
                  <Row label="Subscribers" value="456" />
                </div>
              </CardContent>
            </Card>

            <div className="rounded-xl border border-sky-100 bg-sky-50/60 p-4 text-xs text-sky-900/80">
              <div className="flex items-start gap-2"><Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0052FF]" /><p>You can change these details later.</p></div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (<div className="space-y-2"><Label className="text-sm font-semibold text-slate-700">{label} {required ? <span className="text-rose-500">*</span> : null}</Label>{children}</div>);
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (<div className="flex items-center justify-between"><span className="text-slate-600">{label}</span><span className="font-semibold text-slate-900">{value}</span></div>);
}