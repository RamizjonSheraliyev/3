"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronRight, CloudUpload, Facebook, Image as ImageIcon, Instagram, Linkedin, Music2, Save, Twitter, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SelectNative } from "@/components/ui/select-native";
import { Switch } from "@/components/ui/switch";

export function AdminGeneralSettingsPage() {
  return (
    <div className="mx-auto max-w-[1600px] space-y-6 pb-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-[#0052FF] lg:text-4xl">General Settings</h1>
          <nav className="mt-1 flex flex-wrap items-center gap-1 text-sm text-slate-500">
            <Link href="/admin/dashboard" className="font-medium hover:text-[#0052FF]">Dashboard</Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
            <Link href="/admin/settings" className="font-medium hover:text-[#0052FF]">Settings</Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
            <span className="font-medium text-slate-600">General Settings</span>
          </nav>
        </div>
        <Button type="button" className="gap-2"><Save className="h-4 w-4" />Save Changes</Button>
      </div>

      <Card className="bg-white">
        <CardContent className="space-y-6 px-6 py-6">
          <div>
            <h2 className="text-sm font-bold text-[#0a1628]">Site Information</h2>
            <p className="text-xs text-slate-500">Update your site basic information.</p>
          </div>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Field label="Site Name"><Input defaultValue="TripReview" /></Field>
            <Field label="Site Tagline"><Input defaultValue="Discover. Review. Book." /></Field>
            <Field label="Site Email"><Input defaultValue="support@tripreview.ae" /></Field>
            <Field label="Site Phone">
              <div className="flex items-center gap-2">
                <SelectNative defaultValue="+971" className="w-28"><option value="+971">🇦🇪 +971</option><option value="+1">🇺🇸 +1</option></SelectNative>
                <Input defaultValue="50 123 4567" />
              </div>
            </Field>
            <Field label="Site URL"><Input defaultValue="https://www.tripreview.ae" /></Field>
            <Field label="Site Logo">
              <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2">
                <div className="flex items-center gap-3"><div className="flex h-9 w-9 items-center justify-center rounded-md bg-slate-100"><ImageIcon className="h-4 w-4 text-slate-500" /></div><div><p className="text-sm font-semibold text-slate-800">tripreview-logo.svg</p><p className="text-xs text-slate-500">32 KB</p></div></div>
                <Button variant="outline" type="button" className="gap-2 border-slate-200 bg-white"><CloudUpload className="h-4 w-4" />Upload</Button>
              </div>
            </Field>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white">
        <CardContent className="space-y-6 px-6 py-6">
          <div>
            <h2 className="text-sm font-bold text-[#0a1628]">Address Information</h2>
            <p className="text-xs text-slate-500">Update your site address details.</p>
          </div>
          <Field label="Address"><Input defaultValue="Office 1203, The One Tower, Sheikh Zayed Road, Dubai, UAE" /></Field>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
            <Field label="City"><Input defaultValue="Dubai" /></Field>
            <Field label="State / Province"><Input defaultValue="Dubai" /></Field>
            <Field label="Zip / Postal Code"><Input defaultValue="00000" /></Field>
            <Field label="Country"><SelectNative defaultValue="ae"><option value="ae">United Arab Emirates</option></SelectNative></Field>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white">
        <CardContent className="space-y-4 px-6 py-6">
          <div>
            <h2 className="text-sm font-bold text-[#0a1628]">Social Media Links</h2>
            <p className="text-xs text-slate-500">Add your social media profile links.</p>
          </div>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <SocialField Icon={Facebook} label="Facebook" placeholder="https://facebook.com/tripreview" />
            <SocialField Icon={Twitter} label="Twitter (X)" placeholder="https://twitter.com/tripreview" />
            <SocialField Icon={Instagram} label="Instagram" placeholder="https://instagram.com/tripreview" />
            <SocialField Icon={Youtube} label="YouTube" placeholder="https://youtube.com/@tripreview" />
            <SocialField Icon={Linkedin} label="LinkedIn" placeholder="https://linkedin.com/company/tripreview" />
            <SocialField Icon={Music2} label="TikTok" placeholder="https://tiktok.com/@tripreview" />
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white">
        <CardContent className="space-y-4 px-6 py-6">
          <div>
            <h2 className="text-sm font-bold text-[#0a1628]">Other Settings</h2>
            <p className="text-xs text-slate-500">Configure other general settings.</p>
          </div>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <ToggleRow label="Allow User Registration" desc="Enable or disable new user registration." defaultChecked />
            <ToggleRow label="Maintenance Mode" desc="Temporarily disable the website." />
            <ToggleRow label="Email Verification" desc="Require email verification for new users." defaultChecked />
            <ToggleRow label="Enable Recaptcha" desc="Enable reCAPTCHA on forms." defaultChecked />
            <ToggleRow label="Provider Approval" desc="Require admin approval for new providers." defaultChecked />
            <ToggleRow label="Cookie Consent" desc="Show cookie consent banner to users." defaultChecked />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (<div className="space-y-2"><Label className="text-sm font-semibold text-slate-700">{label}</Label>{children}</div>);
}

function SocialField({ Icon, label, placeholder }: { Icon: React.ComponentType<{ className?: string }>; label: string; placeholder: string }) {
  return (
    <div className="space-y-2">
      <Label className="text-sm font-semibold text-slate-700">{label}</Label>
      <div className="flex items-stretch overflow-hidden rounded-lg border border-slate-200 bg-white">
        <span className="flex w-10 items-center justify-center border-r border-slate-200 bg-slate-50 text-slate-500"><Icon className="h-4 w-4" /></span>
        <Input placeholder={placeholder} className="flex-1 border-0 shadow-none focus-visible:ring-0" />
      </div>
    </div>
  );
}

function ToggleRow({ label, desc, defaultChecked }: { label: string; desc: string; defaultChecked?: boolean }) {
  const [on, setOn] = React.useState(!!defaultChecked);
  return (
    <div className="flex items-start justify-between gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3">
      <div className="min-w-0"><p className="text-sm font-semibold text-slate-800">{label}</p><p className="mt-0.5 text-xs text-slate-500">{desc}</p></div>
      <Switch checked={on} onCheckedChange={setOn} />
    </div>
  );
}