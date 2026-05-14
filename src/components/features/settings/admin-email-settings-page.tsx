"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronRight, Edit2, Eye, Plus, Save, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SelectNative } from "@/components/ui/select-native";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

const TEMPLATES = [
  { name: "Welcome Email", subject: "Welcome to TripReview", date: "May 18, 2025", active: true },
  { name: "Email Verification", subject: "Verify Your Email Address", date: "May 18, 2025", active: true },
  { name: "Password Reset", subject: "Reset Your Password", date: "May 18, 2025", active: true },
  { name: "Booking Confirmation", subject: "Your Booking is Confirmed", date: "May 18, 2025", active: true },
  { name: "Booking Reminder", subject: "Reminder: Upcoming Booking", date: "May 18, 2025", active: true },
  { name: "Review Request", subject: "We'd love your feedback!", date: "May 18, 2025", active: true },
];

export function AdminEmailSettingsPage() {
  return (
    <div className="mx-auto max-w-[1600px] space-y-6 pb-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-[#0052FF] lg:text-4xl">Email Settings</h1>
          <nav className="mt-1 flex flex-wrap items-center gap-1 text-sm text-slate-500">
            <Link href="/admin/dashboard" className="font-medium hover:text-[#0052FF]">Dashboard</Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
            <Link href="/admin/settings" className="font-medium hover:text-[#0052FF]">Settings</Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
            <span className="font-medium text-slate-600">Email Settings</span>
          </nav>
          <p className="mt-2 text-sm text-slate-500">Configure email settings and manage email templates for system notifications.</p>
        </div>
        <Button type="button" className="gap-2"><Save className="h-4 w-4" />Save Changes</Button>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_360px]">
        <Card className="bg-white">
          <CardContent className="space-y-6 px-6 py-6">
            <div className="flex items-start justify-between gap-3">
              <div><h2 className="text-sm font-bold text-[#0a1628]">Email Configuration</h2><p className="text-xs text-slate-500">Configure your email server settings.</p></div>
              <ToggleRow inline label="Enable Email" defaultChecked />
            </div>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <Field label="Mail Driver"><SelectNative defaultValue="SMTP"><option>SMTP</option><option>Mailgun</option><option>SES</option></SelectNative></Field>
              <Field label="Mail Host"><Input defaultValue="smtp.sendgrid.net" /></Field>
              <Field label="Mail Port"><Input defaultValue="587" /></Field>
              <Field label="Mail Encryption"><SelectNative defaultValue="TLS"><option>TLS</option><option>SSL</option><option>None</option></SelectNative></Field>
              <Field label="Mail Username"><Input defaultValue="apikey" /></Field>
              <Field label="Mail Password"><Input type="password" defaultValue="****************" /></Field>
              <Field label="From Email Address"><Input defaultValue="no-reply@tripreview.ae" /></Field>
              <Field label="From Email Name"><Input defaultValue="TripReview" /></Field>
            </div>
            <Button type="button" className="gap-2"><Send className="h-4 w-4" />Send Test Email</Button>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card className="bg-white">
            <div className="border-b border-slate-100 px-5 py-4"><h2 className="text-sm font-bold text-[#0a1628]">Test Email</h2><p className="mt-0.5 text-xs text-slate-500">Send a test email to make sure your email settings are working.</p></div>
            <CardContent className="space-y-3 px-5 py-5">
              <Field label="Send To"><Input placeholder="Enter email address" /></Field>
              <Button type="button" className="gap-2 w-full"><Send className="h-4 w-4" />Send Test</Button>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <div className="border-b border-slate-100 px-5 py-4"><h2 className="text-sm font-bold text-[#0a1628]">Email Preview</h2></div>
            <CardContent className="space-y-3 px-5 py-5">
              <div className="rounded-lg border border-slate-200 bg-white p-4">
                <p className="text-sm font-bold text-slate-900">TripReview</p>
                <p className="mt-2 text-sm text-slate-700">Hello,</p>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">This is a test email from TripReview. If you received this email, it means your email settings are working correctly.</p>
                <p className="mt-3 text-xs text-slate-600">Regards,<br />TripReview Team</p>
                <p className="mt-3 border-t border-slate-100 pt-2 text-[10px] text-slate-400">© 2025 TripReview. All rights reserved.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_360px]">
        <Card className="bg-white">
          <div className="flex items-start justify-between border-b border-slate-100 px-6 py-4">
            <div><h2 className="text-sm font-bold text-[#0a1628]">Email Templates</h2><p className="mt-0.5 text-xs text-slate-500">Manage and customize email templates for system notifications.</p></div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead><tr className="border-b border-slate-100 bg-slate-50/90 text-xs font-semibold uppercase tracking-wide text-slate-500"><th className="px-4 py-3">Template Name</th><th className="px-4 py-3">Subject</th><th className="px-4 py-3">Last Updated</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Actions</th></tr></thead>
              <tbody className="divide-y divide-slate-100">
                {TEMPLATES.map((t) => (
                  <tr key={t.name} className="hover:bg-slate-50/80">
                    <td className="px-4 py-3 font-semibold text-slate-900">{t.name}</td>
                    <td className="px-4 py-3 text-slate-700">{t.subject}</td>
                    <td className="px-4 py-3 text-slate-700">{t.date}</td>
                    <td className="px-4 py-3"><Switch defaultChecked={t.active} /></td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1">
                        <button className="inline-flex h-8 items-center gap-1 rounded-md border border-slate-200 bg-white px-2 text-xs font-semibold text-[#0052FF] hover:bg-sky-50"><Edit2 className="h-3 w-3" />Edit</button>
                        <button className="inline-flex h-8 items-center gap-1 rounded-md border border-slate-200 bg-white px-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"><Eye className="h-3 w-3" />Preview</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="border-t border-slate-100 px-6 py-3">
            <Button variant="outline" type="button" className="gap-2 border-slate-200 bg-white"><Plus className="h-4 w-4" />Add New Template</Button>
          </div>
        </Card>

        <Card className="bg-white">
          <div className="border-b border-slate-100 px-5 py-4"><h2 className="text-sm font-bold text-[#0a1628]">Email Notification Settings</h2><p className="mt-0.5 text-xs text-slate-500">Manage email notification preferences.</p></div>
          <CardContent className="space-y-3 px-5 py-5">
            <ToggleRow label="New User Registration" defaultChecked />
            <ToggleRow label="New Booking" defaultChecked />
            <ToggleRow label="Booking Cancellation" defaultChecked />
            <ToggleRow label="New Review" defaultChecked />
            <ToggleRow label="Marketing Emails" />
            <ToggleRow label="System Alerts" defaultChecked />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (<div className="space-y-2"><Label className="text-sm font-semibold text-slate-700">{label}</Label>{children}</div>);
}

function ToggleRow({ label, desc, defaultChecked, inline }: { label: string; desc?: string; defaultChecked?: boolean; inline?: boolean }) {
  const [on, setOn] = React.useState(!!defaultChecked);
  if (inline) return (<div className="flex items-center gap-3"><span className="text-sm font-semibold text-slate-800">{label}</span><Switch checked={on} onCheckedChange={setOn} /></div>);
  return (
    <div className={cn("flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2.5")}>
      <div className="min-w-0"><p className="text-sm font-semibold text-slate-800">{label}</p>{desc ? <p className="mt-0.5 text-xs text-slate-500">{desc}</p> : null}</div>
      <Switch checked={on} onCheckedChange={setOn} />
    </div>
  );
}