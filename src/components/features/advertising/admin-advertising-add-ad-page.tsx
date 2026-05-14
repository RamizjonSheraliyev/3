"use client";

import * as React from "react";
import Link from "next/link";
import { CalendarRange, ChevronRight, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SelectNative } from "@/components/ui/select-native";
import { Textarea } from "@/components/ui/textarea";
import { ADMIN_ADS_DONUT } from "@/lib/mock-admin-advertising";
import { cn } from "@/lib/utils";

type Device = "All Devices" | "Desktop" | "Mobile" | "Tablet";
type Status = "Active" | "Paused";

export function AdminAdvertisingAddAdPage() {
  const [device, setDevice] = React.useState<Device>("All Devices");
  const [status, setStatus] = React.useState<Status>("Active");

  return (
    <div className="mx-auto max-w-[1600px] animate-in fade-in-0 duration-300">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
        <div className="min-w-0 flex-1">
          <h1 className="text-3xl font-bold tracking-tight text-[#0052FF] lg:text-4xl">Add New Ad</h1>
          <nav className="mt-1 flex flex-wrap items-center gap-1 text-sm text-slate-500">
            <Link href="/admin/dashboard" className="font-medium hover:text-[#0052FF]">Dashboard</Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
            <Link href="/admin/advertising" className="font-medium hover:text-[#0052FF]">Advertising</Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
            <Link href="/admin/advertising/ads" className="font-medium hover:text-[#0052FF]">Ads</Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
            <span className="font-medium text-slate-600">Add New</span>
          </nav>
          <p className="mt-2 text-sm text-slate-500">Create a new advertisement and promote your business to the right audience.</p>

          <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-2">
            <Card className="bg-white">
              <CardContent className="space-y-4 px-6 py-6">
                <h2 className="text-sm font-bold text-[#0052FF]">Ad Details</h2>
                <Field label="Ad Name" required><Input placeholder="Enter ad name" /></Field>
                <Field label="Ad Type" required><SelectNative defaultValue=""><option value="">Select ad type</option><option>Promotion Ad</option><option>Banner Ad</option><option>Sponsored Listing</option><option>Video Ad</option><option>Native Ad</option></SelectNative></Field>
                <Field label="Provider / Campaign" required><SelectNative defaultValue=""><option value="">Select provider or campaign</option></SelectNative></Field>
                <Field label="Ad Placement" required><SelectNative defaultValue=""><option value="">Select placement</option></SelectNative></Field>
                <Field label="Target Device">
                  <div className="flex flex-wrap items-center gap-4 pt-1 text-sm text-slate-700">
                    {(["All Devices", "Desktop", "Mobile", "Tablet"] as Device[]).map((d) => (<label key={d} className="flex items-center gap-2"><input type="radio" name="device" checked={device === d} onChange={() => setDevice(d)} className="h-4 w-4 accent-[#0052FF]" />{d}</label>))}
                  </div>
                </Field>
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Start Date" required><div className="relative"><Input placeholder="May 01, 2025" /><CalendarRange className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /></div></Field>
                  <Field label="End Date" required><div className="relative"><Input placeholder="May 31, 2025" /><CalendarRange className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /></div></Field>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Daily Budget (AED)" required><Input placeholder="450.00" /></Field>
                  <Field label="Total Budget (AED)" required><Input placeholder="15,000.00" /></Field>
                </div>
                <Field label="Status">
                  <div className="flex items-center gap-4 pt-1 text-sm text-slate-700">
                    {(["Active", "Paused"] as Status[]).map((s) => (<label key={s} className="flex items-center gap-2"><input type="radio" name="status" checked={status === s} onChange={() => setStatus(s)} className="h-4 w-4 accent-[#0052FF]" />{s}</label>))}
                  </div>
                </Field>
                <Field label="Ad URL"><Input placeholder="https://example.com" /><p className="text-xs text-slate-500">The URL where users will be taken when they click your ad.</p></Field>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <CardContent className="space-y-4 px-6 py-6">
                <h2 className="text-sm font-bold text-[#0052FF]">Ad Content</h2>
                <Field label="Ad Title" required><Input placeholder="Enter ad title" maxLength={100} /><p className="text-right text-xs text-slate-400">0 / 100</p></Field>
                <Field label="Ad Description"><Textarea placeholder="Enter ad description" className="min-h-[100px] resize-none" maxLength={500} /><p className="text-right text-xs text-slate-400">0 / 500</p></Field>
                <Field label="Ad Image / Banner" required>
                  <div className="rounded-lg border border-dashed border-slate-200 bg-slate-50/40 px-4 py-10 text-center">
                    <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm"><ImageIcon className="h-5 w-5 text-slate-400" /></div>
                    <p className="mt-3 text-sm font-semibold text-slate-700">Drag and drop image here, or</p>
                    <button type="button" className="mt-2 text-sm font-semibold text-[#0052FF] underline-offset-2 hover:underline">Browse File</button>
                    <p className="mt-2 text-[11px] text-slate-500">Recommended size: 1200 × 400 px • JPG, PNG, WebP • Max 5MB</p>
                  </div>
                </Field>
                <Field label="Call to Action (CTA)"><SelectNative defaultValue=""><option value="">Select CTA</option><option>Book Now</option><option>Learn More</option><option>Sign Up</option></SelectNative><p className="text-xs text-slate-500">The text that will appear on the ad button.</p></Field>

                <div className="mt-2 space-y-3">
                  <h3 className="text-sm font-bold text-[#0052FF]">Ad Preview</h3>
                  <div className="overflow-hidden rounded-xl border border-slate-200">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="https://images.unsplash.com/photo-1518684079-3c830dcef090?w=600&q=60" alt="" className="h-40 w-full object-cover" />
                    <div className="bg-gradient-to-r from-blue-600 to-violet-600 p-4 text-white">
                      <p className="text-[10px] uppercase tracking-widest text-white/80">Summer Getaway</p>
                      <p className="mt-1 text-base font-bold leading-snug">Escape to Luxury at Atlantis The Palm</p>
                      <button type="button" className="mt-2 rounded-md bg-white px-3 py-1 text-xs font-semibold text-blue-600">BOOK NOW</button>
                    </div>
                    <div className="bg-white px-3 py-2 text-xs text-slate-500">Placement: Home Page – Top Banner • Device: All Devices • Type: Promotion Ad</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white xl:col-span-2">
              <CardContent className="space-y-3 px-6 py-6">
                <h2 className="text-sm font-bold text-[#0052FF]">Advanced Settings (Optional)</h2>
                <Toggle title="Audience Targeting" />
                <Toggle title="Schedule & Frequency" />
                <Toggle title="UTM Tracking" />
              </CardContent>
            </Card>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Button variant="outline" type="button" className="border-slate-200 bg-white text-slate-700">Cancel</Button>
            <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
              <Button variant="outline" type="button" className="border-slate-200 bg-white">Save as Draft</Button>
              <Button type="button">Publish Ad</Button>
            </div>
          </div>
        </div>

        <aside className="w-full shrink-0 lg:w-[320px]">
          <div className="sticky top-[84px] space-y-4">
            <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm">
              <h3 className="text-sm font-bold text-[#0a1628]">Ad Performance Overview</h3>
              <div className="mt-4 flex flex-col items-center"><Donut total={256} segments={ADMIN_ADS_DONUT.map((s) => ({ value: s.value, color: s.color }))} centerLabel="Total Ads" centerValue="256" /></div>
              <div className="mt-4 space-y-2 text-sm">{ADMIN_ADS_DONUT.map((s) => (<div key={s.label} className="flex items-center justify-between"><div className="flex items-center gap-2"><span className={cn("h-2.5 w-2.5 rounded-full", s.color)} /><span className="text-slate-700">{s.label}</span></div><span className="font-semibold text-slate-900">{s.value}</span></div>))}</div>
            </div>
            <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm">
              <h3 className="text-sm font-bold text-[#0a1628]">Ad Guidelines</h3>
              <ul className="mt-3 space-y-2 text-xs text-slate-600"><li>• Use high-quality images (1200×400 px recommended).</li><li>• Keep your ad text clear and concise.</li><li>• Use a strong call-to-action.</li><li>• Follow our content policy.</li><li>• Ensure your landing page is relevant.</li></ul>
            </div>
            <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm">
              <h3 className="text-sm font-bold text-[#0a1628]">Ad Types</h3>
              <div className="mt-3 space-y-3 text-xs">
                <TypeItem dot="bg-blue-500" name="Promotion Ad" desc="Best for offers and promotions" />
                <TypeItem dot="bg-emerald-500" name="Banner Ad" desc="Perfect for brand awareness" />
                <TypeItem dot="bg-violet-500" name="Sponsored Listing" desc="Promote your business listing" />
                <TypeItem dot="bg-rose-500" name="Video Ad" desc="Engage users with video content" />
                <TypeItem dot="bg-amber-500" name="Native Ad" desc="Blend naturally with content" />
              </div>
            </div>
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

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) { return (<div className="space-y-2"><Label className="text-sm font-semibold text-slate-700">{label} {required ? <span className="text-rose-500">*</span> : null}</Label>{children}</div>); }
function Toggle({ title }: { title: string }) { return (<div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm"><span className="font-semibold text-slate-700">{title}</span><span className="text-xs text-slate-400">▼</span></div>); }
function TypeItem({ dot, name, desc }: { dot: string; name: string; desc: string }) { return (<div className="flex items-start gap-2"><span className={cn("mt-1 h-2 w-2 shrink-0 rounded-full", dot)} /><div><p className="font-semibold text-slate-800">{name}</p><p className="text-slate-500">{desc}</p></div></div>); }
function Donut({ total, segments, centerValue, centerLabel }: { total: number; segments: { value: number; color: string }[]; centerValue: string; centerLabel: string }) {
  const circumference = 2 * Math.PI * 50;
  let offset = 0;
  return (<div className="relative"><svg viewBox="0 0 140 140" className="h-32 w-32 -rotate-90"><circle cx="70" cy="70" r="50" fill="none" stroke="#f1f5f9" strokeWidth="16" />{segments.map((s, i) => { const len = (s.value / total) * circumference; const seg = <circle key={i} cx="70" cy="70" r="50" fill="none" stroke="currentColor" strokeWidth="16" strokeDasharray={`${len} ${circumference - len}`} strokeDashoffset={-offset} className={s.color.replace("bg-", "text-")} />; offset += len; return seg; })}</svg><div className="absolute inset-0 flex flex-col items-center justify-center"><span className="text-xl font-bold text-slate-900">{centerValue}</span><span className="text-[10px] uppercase tracking-wide text-slate-500">{centerLabel}</span></div></div>);
}