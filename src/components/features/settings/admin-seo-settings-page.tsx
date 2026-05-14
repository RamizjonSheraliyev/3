"use client";

import * as React from "react";
import Link from "next/link";
import { Check, ChevronRight, Copy, Image as ImageIcon, RefreshCw, Save, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SelectNative } from "@/components/ui/select-native";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

export function AdminSeoSettingsPage() {
  return (
    <div className="mx-auto max-w-[1600px] space-y-6 pb-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-[#0052FF] lg:text-4xl">SEO Settings</h1>
          <nav className="mt-1 flex flex-wrap items-center gap-1 text-sm text-slate-500">
            <Link href="/admin/dashboard" className="font-medium hover:text-[#0052FF]">Dashboard</Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
            <Link href="/admin/settings" className="font-medium hover:text-[#0052FF]">Settings</Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
            <span className="font-medium text-slate-600">SEO Settings</span>
          </nav>
          <p className="mt-2 text-sm text-slate-500">Manage SEO configuration for better visibility and search engine rankings.</p>
        </div>
        <Button type="button" className="gap-2"><Save className="h-4 w-4" />Save Changes</Button>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <Card className="bg-white">
            <CardContent className="space-y-6 px-6 py-6">
              <div className="flex items-start justify-between gap-3">
                <div><h2 className="text-sm font-bold text-[#0a1628]">General SEO Settings</h2><p className="text-xs text-slate-500">Configure SEO settings for your website.</p></div>
                <div className="flex items-center gap-2 text-xs"><span className="text-slate-600">Enable SEO</span><Switch defaultChecked /></div>
              </div>
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <Field label="Site Title"><Input defaultValue="TripReview - Discover. Review. Book." /></Field>
                <Field label="Site Tagline"><Input defaultValue="Find the best places, read reviews and book amazing experiences." /></Field>
              </div>
              <Field label="Meta Description">
                <Textarea defaultValue="TripReview is your trusted travel companion to discover the best destinations, read real reviews and book unforgettable experiences." className="min-h-[80px] resize-none" maxLength={160} />
                <p className="text-right text-xs text-slate-400">120 / 160</p>
              </Field>
              <Field label="Meta Keywords">
                <Input defaultValue="travel, reviews, booking, hotels, tours, activities, tripreview" maxLength={200} />
                <p className="text-right text-xs text-slate-400">55 / 200</p>
              </Field>
              <Field label="Robots Meta Tag"><SelectNative defaultValue="index"><option value="index">Index, Follow</option><option value="noindex">No Index, No Follow</option></SelectNative></Field>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <CardContent className="space-y-4 px-6 py-6">
              <div><h2 className="text-sm font-bold text-[#0a1628]">Homepage SEO</h2><p className="text-xs text-slate-500">Customize SEO settings for your homepage.</p></div>
              <Field label="Homepage Title"><Input defaultValue="TripReview - Discover. Review. Book." /></Field>
              <Field label="Homepage Meta Description">
                <Textarea defaultValue="TripReview is your trusted travel companion to discover the best destinations, read real reviews and book unforgettable experiences." className="min-h-[80px] resize-none" maxLength={160} />
                <p className="text-right text-xs text-slate-400">120 / 160</p>
              </Field>
              <div className="flex items-center gap-2"><Switch defaultChecked /><span className="text-sm text-slate-700">Use Default (General Settings)</span></div>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <CardContent className="space-y-4 px-6 py-6">
              <div><h2 className="text-sm font-bold text-[#0a1628]">Sitemap Settings</h2><p className="text-xs text-slate-500">Configure sitemap for your website.</p></div>
              <Field label="Sitemap URL">
                <div className="flex items-stretch overflow-hidden rounded-lg border border-slate-200 bg-white">
                  <Input defaultValue="https://www.tripreview.ae/sitemap.xml" className="flex-1 border-0 shadow-none focus-visible:ring-0" />
                  <Button variant="outline" type="button" className="gap-1 rounded-none border-0 border-l border-slate-200 bg-slate-50 text-xs"><Copy className="h-3 w-3" />Copy</Button>
                </div>
              </Field>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Update Frequency"><SelectNative defaultValue="daily"><option value="daily">Daily</option><option value="weekly">Weekly</option><option value="monthly">Monthly</option></SelectNative></Field>
                <Field label="Last Updated"><Input defaultValue="May 15, 2025 10:30 AM" readOnly /></Field>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2"><Switch defaultChecked /><span className="text-sm text-slate-700">Enable Analytics</span></div>
                <Button variant="outline" type="button" className="gap-2 border-slate-200 bg-white"><RefreshCw className="h-4 w-4" />Regenerate Sitemap</Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          <Card className="bg-white">
            <div className="border-b border-slate-100 px-5 py-4"><h2 className="text-sm font-bold text-[#0a1628]">Social Sharing Preview</h2><p className="mt-0.5 text-xs text-slate-500">This is how your website will appear on social media.</p></div>
            <CardContent className="px-5 py-5">
              <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
                <div className="flex h-32 w-full items-center justify-center bg-slate-100"><ImageIcon className="h-10 w-10 text-slate-400" /></div>
                <div className="p-3">
                  <p className="text-[11px] text-emerald-700">https://www.tripreview.ae</p>
                  <p className="mt-1 text-sm font-bold text-[#1a0dab]">TripReview - Discover. Review. Book.</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">TripReview is your trusted travel companion to discover the best destinations, read real reviews and book unforgettable experiences.</p>
                </div>
              </div>
              <Button variant="outline" className="mt-3 w-full border-slate-200 bg-white text-[#0052FF]">Edit Social Preview</Button>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <div className="border-b border-slate-100 px-5 py-4"><h2 className="text-sm font-bold text-[#0a1628]">Schema Markup</h2><p className="mt-0.5 text-xs text-slate-500">Enable structured data to help search engines understand your content.</p></div>
            <CardContent className="space-y-3 px-5 py-5">
              <ToggleRow label="Organization Schema" desc="Add organization structured data." defaultChecked />
              <ToggleRow label="Website Schema" desc="Add website structured data." defaultChecked />
              <ToggleRow label="Breadcrumb Schema" desc="Add breadcrumb structured data." defaultChecked />
              <div className="rounded-lg border border-slate-200 bg-white p-3">
                <div className="flex items-center gap-2"><div className="flex h-8 w-8 items-center justify-center rounded-md bg-violet-50"><Star className="h-4 w-4 text-violet-600" /></div><p className="text-sm font-bold text-slate-900">TripReview</p></div>
                <div className="mt-2 flex items-center gap-1 text-amber-500">{Array.from({ length: 5 }).map((_, i) => (<Star key={i} className="h-3 w-3 fill-current" />))}</div>
                <p className="mt-1 text-xs text-slate-500">Schema helps search engines display rich results.</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <div className="border-b border-slate-100 px-5 py-4"><h2 className="text-sm font-bold text-[#0a1628]">Google Analytics</h2><p className="mt-0.5 text-xs text-slate-500">Connect your Google Analytics account.</p></div>
            <CardContent className="space-y-3 px-5 py-5">
              <Field label="Google Analytics Tracking ID"><Input defaultValue="G-XXXXXXXXXX" /><p className="text-xs text-slate-500">Enter your Google Analytics 4 Measurement ID (e.g. G-XXXXXXXXXX)</p></Field>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <div className="border-b border-slate-100 px-5 py-4"><h2 className="text-sm font-bold text-[#0a1628]">Google Search Console</h2><p className="mt-0.5 text-xs text-slate-500">Verify your website with Google Search Console.</p></div>
            <CardContent className="space-y-3 px-5 py-5 text-sm">
              <div className="flex items-center justify-between"><span className="text-slate-600">Verification Status</span><span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700"><Check className="h-3 w-3" />Verified</span></div>
              <div className="flex items-center justify-between"><span className="text-slate-600">Property URL</span><span className="font-semibold text-slate-900">https://www.tripreview.ae/</span></div>
              <div className="flex items-center justify-between"><span className="text-slate-600">Connected On</span><span className="font-semibold text-slate-900">May 15, 2025 04:22 PM</span></div>
              <Button variant="outline" className="w-full border-slate-200 bg-white"><RefreshCw className="h-4 w-4" />Reconnect</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (<div className="space-y-2"><Label className="text-sm font-semibold text-slate-700">{label}</Label>{children}</div>);
}

function ToggleRow({ label, desc, defaultChecked }: { label: string; desc: string; defaultChecked?: boolean }) {
  const [on, setOn] = React.useState(!!defaultChecked);
  return (<div className="flex items-center justify-between gap-3"><div className="min-w-0"><p className="text-sm font-semibold text-slate-800">{label}</p><p className="mt-0.5 text-xs text-slate-500">{desc}</p></div><Switch checked={on} onCheckedChange={setOn} /></div>);
}