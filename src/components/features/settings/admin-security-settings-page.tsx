"use client";

import * as React from "react";
import Link from "next/link";
import { Check, ChevronRight, Save, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SelectNative } from "@/components/ui/select-native";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

export function AdminSecuritySettingsPage() {
  const [ipTab, setIpTab] = React.useState<"Whitelist" | "Blacklist">("Whitelist");

  return (
    <div className="mx-auto max-w-[1600px] space-y-6 pb-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-[#0052FF] lg:text-4xl">Security Settings</h1>
          <nav className="mt-1 flex flex-wrap items-center gap-1 text-sm text-slate-500">
            <Link href="/admin/dashboard" className="font-medium hover:text-[#0052FF]">Dashboard</Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
            <Link href="/admin/settings" className="font-medium hover:text-[#0052FF]">Settings</Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
            <span className="font-medium text-slate-600">Security Settings</span>
          </nav>
          <p className="mt-2 text-sm text-slate-500">Manage security preferences and protect your platform.</p>
        </div>
        <Button type="button" className="gap-2"><Save className="h-4 w-4" />Save Changes</Button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card className="bg-white">
          <CardContent className="space-y-4 px-6 py-6">
            <div><h2 className="text-sm font-bold text-[#0a1628]">Password Policy</h2><p className="text-xs text-slate-500">Configure password rules for all users.</p></div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Minimum Length"><Input defaultValue="8" /><p className="text-xs text-slate-500">Characters</p></Field>
              <Field label="Password Expiry"><SelectNative defaultValue="90"><option value="90">90 Days</option><option value="60">60 Days</option><option value="0">Never</option></SelectNative></Field>
              <ToggleRow label="Require Numbers" defaultChecked />
              <ToggleRow label="Require Special Characters" defaultChecked />
            </div>
            <div className="rounded-lg border border-sky-100 bg-sky-50/60 p-3 text-xs text-sky-900/80">
              ⓘ Password policy will be applied to all users including admins, providers and customers.
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardContent className="space-y-4 px-6 py-6">
            <div><h2 className="text-sm font-bold text-[#0a1628]">Two-Factor Authentication (2FA)</h2><p className="text-xs text-slate-500">Enhance account security using two-factor authentication.</p></div>
            <ToggleRow label="Enable 2FA for Admins" defaultChecked />
            <ToggleRow label="Enable 2FA for Users" />
            <ToggleRow label="Enable 2FA for Providers" />
            <div className="rounded-lg border border-sky-100 bg-sky-50/60 p-3 text-xs text-sky-900/80">
              ⓘ Users will be prompted to set up 2FA on their next login.
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardContent className="space-y-4 px-6 py-6">
            <div><h2 className="text-sm font-bold text-[#0a1628]">Login Security</h2><p className="text-xs text-slate-500">Manage login related security preferences.</p></div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Limit Login Attempts">
                <div className="flex items-center gap-2"><Switch defaultChecked /><span className="text-xs text-slate-600">Block IP after multiple failed attempts.</span></div>
              </Field>
              <Field label="Max Login Attempts"><Input defaultValue="5" placeholder="Attempts" /></Field>
              <Field label="Lockout Duration"><SelectNative defaultValue="30"><option value="30">30 Minutes</option><option value="60">60 Minutes</option></SelectNative></Field>
              <Field label="Login Activity Tracking">
                <div className="flex items-center gap-2"><Switch defaultChecked /><span className="text-xs text-slate-600">Track and log all user login activities.</span></div>
              </Field>
            </div>
            <Field label="Session Timeout"><SelectNative defaultValue="30"><option value="30">30 Minutes</option><option value="60">60 Minutes</option><option value="120">2 Hours</option></SelectNative><p className="text-xs text-slate-500">Automatically logout inactive users.</p></Field>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardContent className="space-y-4 px-6 py-6">
            <div className="flex items-start justify-between"><div><h2 className="text-sm font-bold text-[#0a1628]">IP Restrictions</h2><p className="text-xs text-slate-500">Allow or block access from specific IP addresses.</p></div></div>
            <div className="inline-flex rounded-md border border-slate-200 p-0.5">
              {(["Whitelist", "Blacklist"] as const).map((t) => (
                <button key={t} type="button" onClick={() => setIpTab(t)} className={cn("rounded-md px-3 py-1.5 text-xs font-semibold transition", ipTab === t ? "bg-[#0052FF] text-white" : "text-slate-600 hover:bg-slate-50")}>{t}</button>
              ))}
            </div>
            <Field label="Allowed IP Addresses">
              <div className="flex items-stretch overflow-hidden rounded-lg border border-slate-200 bg-white">
                <Input placeholder="Add IP address" className="flex-1 border-0 shadow-none focus-visible:ring-0" />
                <Button type="button" className="rounded-none border-0 px-4">Add</Button>
              </div>
            </Field>
            <div className="space-y-2">
              {["103.45.12.34", "45.76.23.11"].map((ip) => (
                <div key={ip} className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2">
                  <span className="text-sm text-slate-700">{ip}</span>
                  <button type="button" className="text-rose-500 hover:text-rose-700"><Trash2 className="h-4 w-4" /></button>
                </div>
              ))}
            </div>
            <div className="rounded-lg border border-sky-100 bg-sky-50/60 p-3 text-xs text-sky-900/80">
              ⓘ Only whitelisted IP addresses will be able to access the admin panel.
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardContent className="space-y-4 px-6 py-6">
            <div><h2 className="text-sm font-bold text-[#0a1628]">SSL & HTTPS</h2><p className="text-xs text-slate-500">Ensure your website is served over a secure connection.</p></div>
            <ToggleRow label="Force HTTPS" desc="Redirect all HTTP requests to HTTPS." defaultChecked />
            <ToggleRow label="HSTS (HTTP Strict Transport Security)" desc="Enforce secure connections for supported browsers." defaultChecked />
            <div className="flex items-center gap-3 rounded-lg border border-emerald-200 bg-emerald-50/60 p-3">
              <Check className="h-4 w-4 text-emerald-600" />
              <div className="flex-1"><p className="text-sm font-semibold text-emerald-800">SSL Certificate is active</p><p className="text-xs text-emerald-700">Valid until May 15, 2026</p></div>
              <Button variant="outline" type="button" className="border-emerald-200 bg-white">Manage Certificate</Button>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardContent className="space-y-4 px-6 py-6">
            <div><h2 className="text-sm font-bold text-[#0a1628]">Security Headers</h2><p className="text-xs text-slate-500">Add extra security headers to protect your website.</p></div>
            <ToggleRow label="X-Content-Type-Options" desc="Prevent MIME type sniffing." defaultChecked />
            <ToggleRow label="X-Frame-Options" desc="Prevent clickjacking attacks." defaultChecked />
            <ToggleRow label="X-XSS-Protection" desc="Enable browser XSS filtering." defaultChecked />
            <Field label="Referrer Policy"><SelectNative defaultValue="strict-origin-when-cross-origin"><option>strict-origin-when-cross-origin</option><option>no-referrer</option><option>origin</option></SelectNative></Field>
          </CardContent>
        </Card>

        <Card className="bg-white lg:col-span-2">
          <CardContent className="space-y-4 px-6 py-6">
            <div><h2 className="text-sm font-bold text-[#0a1628]">Other Security Options</h2><p className="text-xs text-slate-500">Additional security options for your platform.</p></div>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <Field label="Enable reCAPTCHA">
                <div className="flex items-center gap-3"><SelectNative defaultValue="v3" className="flex-1"><option value="v3">v3</option><option value="v2">v2</option></SelectNative></div>
                <p className="text-xs text-slate-500">Protect forms from spam and abuse.</p>
              </Field>
              <ToggleRow label="Enable Account Verification" desc="Require email verification for new users." defaultChecked />
              <ToggleRow label="Enable Email Notification" desc="Get notified for important security events." defaultChecked />
              <ToggleRow label="Admin Login Notification" desc="Notify when someone logs in to admin panel." defaultChecked />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (<div className="space-y-2"><Label className="text-sm font-semibold text-slate-700">{label}</Label>{children}</div>);
}

function ToggleRow({ label, desc, defaultChecked }: { label: string; desc?: string; defaultChecked?: boolean }) {
  const [on, setOn] = React.useState(!!defaultChecked);
  return (<div className="flex items-center justify-between gap-3"><div className="min-w-0"><p className="text-sm font-semibold text-slate-800">{label}</p>{desc ? <p className="mt-0.5 text-xs text-slate-500">{desc}</p> : null}</div><Switch checked={on} onCheckedChange={setOn} /></div>);
}