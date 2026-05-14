"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronRight, Edit2, Plus, Save, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SelectNative } from "@/components/ui/select-native";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

const LANGS = [
  { flag: "🇬🇧", name: "English", code: "en", percent: 100, count: "245 / 245", active: true, def: true },
  { flag: "🇦🇪", name: "Arabic", code: "ar", percent: 100, count: "245 / 245", active: true, def: false },
  { flag: "🇫🇷", name: "French", code: "fr", percent: 92, count: "225 / 245", active: true, def: false },
  { flag: "🇪🇸", name: "Spanish", code: "es", percent: 89, count: "218 / 245", active: true, def: false },
  { flag: "🇩🇪", name: "German", code: "de", percent: 83, count: "203 / 245", active: true, def: false },
  { flag: "🇮🇹", name: "Italian", code: "it", percent: 78, count: "191 / 245", active: true, def: false },
  { flag: "🇯🇵", name: "Japanese", code: "ja", percent: 65, count: "159 / 245", active: false, def: false },
  { flag: "🇨🇳", name: "Chinese", code: "zh", percent: 60, count: "147 / 245", active: false, def: false },
];

export function AdminLanguageSettingsPage() {
  return (
    <div className="mx-auto max-w-[1600px] space-y-6 pb-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-[#0052FF] lg:text-4xl">Language Settings</h1>
          <nav className="mt-1 flex flex-wrap items-center gap-1 text-sm text-slate-500">
            <Link href="/admin/dashboard" className="font-medium hover:text-[#0052FF]">Dashboard</Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
            <Link href="/admin/settings" className="font-medium hover:text-[#0052FF]">Settings</Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
            <span className="font-medium text-slate-600">Language Settings</span>
          </nav>
          <p className="mt-2 text-sm text-slate-500">Manage and configure languages available on the platform.</p>
        </div>
        <Button type="button" className="gap-2"><Save className="h-4 w-4" />Save Changes</Button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card className="bg-white">
          <CardContent className="space-y-4 px-6 py-6">
            <div><h2 className="text-sm font-bold text-[#0a1628]">Default Language</h2><p className="text-xs text-slate-500">Select the default language for the platform.</p></div>
            <Label className="text-xs font-semibold text-slate-700">Default Language</Label>
            <SelectNative defaultValue="en"><option value="en">🇬🇧 English</option><option value="ar">🇦🇪 Arabic</option></SelectNative>
            <div className="rounded-lg border border-sky-100 bg-sky-50/60 p-3 text-xs text-sky-900/80">
              ⓘ This language will be used when a translation is not available in the user&apos;s selected language.
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardContent className="space-y-4 px-6 py-6">
            <div><h2 className="text-sm font-bold text-[#0a1628]">Add New Language</h2><p className="text-xs text-slate-500">Add a new language to make it available on the platform.</p></div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2"><Label className="text-xs font-semibold text-slate-700">Language</Label><SelectNative defaultValue=""><option value="">Select Language</option><option>Portuguese</option><option>Russian</option></SelectNative></div>
              <div className="space-y-2"><Label className="text-xs font-semibold text-slate-700">Language Code</Label><Input placeholder="e.g. en" /></div>
            </div>
            <Button type="button" className="gap-2"><Plus className="h-4 w-4" />Add Language</Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_320px]">
        <Card className="bg-white">
          <div className="border-b border-slate-100 px-6 py-4"><h2 className="text-sm font-bold text-[#0a1628]">Available Languages</h2><p className="mt-0.5 text-xs text-slate-500">Manage languages and their translations.</p></div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead><tr className="border-b border-slate-100 bg-slate-50/90 text-xs font-semibold uppercase tracking-wide text-slate-500"><th className="px-4 py-3">Language</th><th className="px-4 py-3">Language Code</th><th className="px-4 py-3">Translations</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Default</th><th className="px-4 py-3">Actions</th></tr></thead>
              <tbody className="divide-y divide-slate-100">
                {LANGS.map((l) => (
                  <tr key={l.code} className="hover:bg-slate-50/80">
                    <td className="px-4 py-3"><div className="flex items-center gap-2"><span className="text-base">{l.flag}</span><span className="font-semibold text-slate-900">{l.name}</span></div></td>
                    <td className="px-4 py-3 text-slate-700">{l.code}</td>
                    <td className="px-4 py-3"><span className={cn("font-semibold", l.percent >= 80 ? "text-emerald-700" : l.percent >= 60 ? "text-amber-700" : "text-rose-700")}>{l.percent}% ({l.count})</span></td>
                    <td className="px-4 py-3"><Switch defaultChecked={l.active} /></td>
                    <td className="px-4 py-3"><input type="radio" name="default-lang" defaultChecked={l.def} className="h-4 w-4 accent-[#0052FF]" /></td>
                    <td className="px-4 py-3"><div className="flex gap-1"><button className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-[#0052FF] hover:bg-sky-50"><Edit2 className="h-4 w-4" /></button><button className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-red-200 bg-red-50 text-red-600 hover:bg-red-100"><Trash2 className="h-4 w-4" /></button></div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3 text-xs text-slate-600">
            <span>Showing 1 to 8 of 8 languages</span>
            <Button variant="default" size="sm" type="button" className="h-8 w-8 p-0">1</Button>
          </div>
        </Card>

        <div className="space-y-4">
          <Card className="bg-white">
            <div className="border-b border-slate-100 px-5 py-4"><h2 className="text-sm font-bold text-[#0a1628]">Translation Progress</h2><p className="mt-0.5 text-xs text-slate-500">Overall translation status across all languages.</p></div>
            <CardContent className="px-5 py-5">
              <div className="flex flex-col items-center gap-3">
                <Donut total={100} segments={[{ value: 87, color: "bg-emerald-500" }]} centerLabel="" centerValue="87%" />
                <div className="w-full space-y-2 text-sm">
                  <div className="flex items-center justify-between"><div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-emerald-500" /><span className="text-slate-700">Complete</span></div><span className="font-semibold text-slate-900">1575 (87%)</span></div>
                  <div className="flex items-center justify-between"><div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-amber-500" /><span className="text-slate-700">In Progress</span></div><span className="font-semibold text-slate-900">180 (10%)</span></div>
                  <div className="flex items-center justify-between"><div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-rose-500" /><span className="text-slate-700">Missing</span></div><span className="font-semibold text-slate-900">55 (3%)</span></div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <div className="border-b border-slate-100 px-5 py-4"><h2 className="text-sm font-bold text-[#0a1628]">Tips</h2></div>
            <CardContent className="px-5 py-5 text-xs leading-relaxed text-slate-600">
              <ul className="space-y-2">
                <li>• Drag and drop to reorder languages.</li>
                <li>• Translations are applied immediately.</li>
                <li>• Default language cannot be deleted.</li>
                <li>• System will fallback to default language if translation is missing.</li>
              </ul>
            </CardContent>
          </Card>

          <div className="rounded-xl border border-sky-100 bg-sky-50/60 p-4 text-xs text-sky-900/80">
            <p className="font-semibold text-sky-800">Need Help?</p>
            <p className="mt-1 leading-relaxed">Learn more about translations and language management.</p>
            <Button variant="outline" className="mt-3 w-full border-sky-200 bg-white text-[#0052FF]">View Documentation</Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Donut({ total, segments, centerValue, centerLabel }: { total: number; segments: { value: number; color: string }[]; centerValue: string; centerLabel: string }) {
  const circumference = 2 * Math.PI * 50;
  let offset = 0;
  return (
    <div className="relative">
      <svg viewBox="0 0 140 140" className="h-32 w-32 -rotate-90">
        <circle cx="70" cy="70" r="50" fill="none" stroke="#f1f5f9" strokeWidth="16" />
        {segments.map((s, i) => {
          const len = (s.value / total) * circumference;
          const seg = <circle key={i} cx="70" cy="70" r="50" fill="none" stroke="currentColor" strokeWidth="16" strokeDasharray={`${len} ${circumference - len}`} strokeDashoffset={-offset} className={s.color.replace("bg-", "text-")} />;
          offset += len;
          return seg;
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center"><span className="text-xl font-bold text-slate-900">{centerValue}</span>{centerLabel ? <span className="text-[10px] uppercase tracking-wide text-slate-500">{centerLabel}</span> : null}</div>
    </div>
  );
}