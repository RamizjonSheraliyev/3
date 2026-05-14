"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronRight, CloudUpload, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SelectNative } from "@/components/ui/select-native";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

const MAX_META_TITLE = 60;
const MAX_META_DESC = 160;

export function AdminAddPage() {
  const [title, setTitle] = React.useState("");
  const [slug, setSlug] = React.useState("");
  const [category, setCategory] = React.useState("");
  const [parent, setParent] = React.useState("");
  const [content, setContent] = React.useState("");
  const [status, setStatus] = React.useState<"Published" | "Draft">("Published");
  const [template, setTemplate] = React.useState("default");
  const [inMenu, setInMenu] = React.useState(true);
  const [metaTitle, setMetaTitle] = React.useState("");
  const [metaDescription, setMetaDescription] = React.useState("");
  const [metaKeywords, setMetaKeywords] = React.useState("");
  const [canonical, setCanonical] = React.useState("");

  const wordCount = React.useMemo(
    () => (content.trim() ? content.trim().split(/\s+/).length : 0),
    [content]
  );

  return (
    <div className="mx-auto max-w-[1600px] animate-in fade-in-0 duration-300">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
        <div className="min-w-0 flex-1">
          <nav className="flex flex-wrap items-center gap-1 text-sm text-slate-500">
            <Link href="/admin/dashboard" className="font-medium hover:text-[#0052FF]">Dashboard</Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
            <Link href="/admin/pages" className="font-medium hover:text-[#0052FF]">Pages</Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
            <span className="font-semibold text-[#0052FF]">Add New Page</span>
          </nav>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#0052FF] lg:text-4xl">Add New Page</h1>

          <div className="mt-6 space-y-6">
            <Card className="bg-white">
              <div className="border-b border-slate-100 px-6 py-4">
                <h2 className="text-sm font-bold text-[#0a1628]">Page Information</h2>
                <p className="mt-0.5 text-xs text-slate-500">Add the basic details for your new page.</p>
              </div>
              <CardContent className="px-6 py-6">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-slate-700">Page Title <span className="text-rose-500">*</span></Label>
                    <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Enter page title" className="border-slate-200" />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-slate-700">Slug <span className="text-rose-500">*</span></Label>
                    <Input value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="Enter page slug" className="border-slate-200" />
                    <p className="text-xs text-slate-500">The &ldquo;slug&rdquo; is the URL-friendly version of the page title.</p>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-slate-700">Page Category <span className="text-rose-500">*</span></Label>
                    <SelectNative value={category} onChange={(e) => setCategory(e.target.value)} className="border-slate-200">
                      <option value="">Select category</option>
                      <option value="company">Company</option>
                      <option value="legal">Legal</option>
                      <option value="help">Help & Support</option>
                      <option value="providers">Providers</option>
                      <option value="other">Other</option>
                    </SelectNative>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-slate-700">Parent Page</Label>
                    <SelectNative value={parent} onChange={(e) => setParent(e.target.value)} className="border-slate-200">
                      <option value="">None</option>
                      <option value="about-us">About Us</option>
                      <option value="how-it-works">How It Works</option>
                    </SelectNative>
                  </div>

                  <div className="space-y-2 lg:col-span-2">
                    <Label className="text-sm font-semibold text-slate-700">Page Content <span className="text-rose-500">*</span></Label>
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
                      <Textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Write your page content here..." className="min-h-[200px] resize-none border-0 shadow-none focus-visible:ring-0" />
                      <div className="flex items-center justify-between border-t border-slate-100 px-3 py-2 text-xs text-slate-500">
                        <span>{wordCount} words</span>
                        <span>Powered by <span className="font-semibold text-slate-600">TinyMCE</span></span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <div className="border-b border-slate-100 px-6 py-4">
                <h2 className="text-sm font-bold text-[#0a1628]">Page Settings</h2>
                <p className="mt-0.5 text-xs text-slate-500">Configure additional page settings.</p>
              </div>
              <CardContent className="px-6 py-6">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-slate-700">Status</Label>
                    <div className="flex items-center gap-6 pt-1">
                      <label className="flex items-center gap-2 text-sm text-slate-700">
                        <input type="radio" name="status" checked={status === "Published"} onChange={() => setStatus("Published")} className="h-4 w-4 accent-[#0052FF]" />
                        Published
                      </label>
                      <label className="flex items-center gap-2 text-sm text-slate-700">
                        <input type="radio" name="status" checked={status === "Draft"} onChange={() => setStatus("Draft")} className="h-4 w-4 accent-[#0052FF]" />
                        Draft
                      </label>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-slate-700">Template</Label>
                    <SelectNative value={template} onChange={(e) => setTemplate(e.target.value)} className="border-slate-200">
                      <option value="default">Default Template</option>
                      <option value="landing">Landing Template</option>
                      <option value="legal">Legal Template</option>
                    </SelectNative>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-slate-700">Featured Image</Label>
                    <div className="rounded-lg border border-dashed border-slate-200 bg-slate-50/40 px-4 py-8 text-center">
                      <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm">
                        <ImageIcon className="h-5 w-5 text-slate-400" />
                      </div>
                      <p className="mt-3 text-sm font-semibold text-slate-700">Click to upload or drag and drop</p>
                      <p className="mt-1 text-xs text-slate-500">PNG, JPG or WEBP • Max 2MB</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-slate-700">Display in Menu</Label>
                    <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3">
                      <Switch checked={inMenu} onCheckedChange={setInMenu} />
                      <p className="text-sm text-slate-700">If enabled, this page will appear in the website menu.</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <Button variant="outline" type="button" className="border-slate-200 bg-white text-slate-700">Cancel</Button>
              <Button type="button" className="gap-2">
                <CloudUpload className="h-4 w-4" />
                Save Page
              </Button>
            </div>
          </div>
        </div>

        <aside className="w-full shrink-0 lg:w-[340px]">
          <div className="sticky top-[84px] space-y-4">
            <Card className="bg-white">
              <div className="border-b border-slate-100 px-5 py-4">
                <h2 className="text-sm font-bold text-[#0a1628]">SEO Settings</h2>
                <p className="mt-0.5 text-xs text-slate-500">Improve how your page appears in search engines.</p>
              </div>
              <CardContent className="space-y-4 px-5 py-5">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <Label className="text-xs font-semibold text-slate-700">Meta Title</Label>
                    <span className="text-[10px] text-slate-400">{Math.min(metaTitle.length, MAX_META_TITLE)} / {MAX_META_TITLE}</span>
                  </div>
                  <Input value={metaTitle} onChange={(e) => setMetaTitle(e.target.value.slice(0, MAX_META_TITLE))} placeholder="Enter meta title" className="h-9 border-slate-200 text-sm" />
                  <p className="text-[11px] text-slate-500">Recommended length: 50–60 characters</p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <Label className="text-xs font-semibold text-slate-700">Meta Description</Label>
                    <span className="text-[10px] text-slate-400">{Math.min(metaDescription.length, MAX_META_DESC)} / {MAX_META_DESC}</span>
                  </div>
                  <Textarea value={metaDescription} onChange={(e) => setMetaDescription(e.target.value.slice(0, MAX_META_DESC))} placeholder="Enter meta description" className="min-h-[90px] resize-none border-slate-200 text-sm" />
                  <p className="text-[11px] text-slate-500">Recommended length: 120–160 characters</p>
                </div>

                <div className="space-y-2">
                  <Label className="text-xs font-semibold text-slate-700">Meta Keywords</Label>
                  <Input value={metaKeywords} onChange={(e) => setMetaKeywords(e.target.value)} placeholder="Enter keywords separated by commas" className="h-9 border-slate-200 text-sm" />
                  <p className="text-[11px] text-slate-500">Example: travel, adventure, tours</p>
                </div>

                <div className="space-y-2">
                  <Label className="text-xs font-semibold text-slate-700">Canonical URL</Label>
                  <Input value={canonical} onChange={(e) => setCanonical(e.target.value)} placeholder="Enter canonical URL (optional)" className="h-9 border-slate-200 text-sm" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <div className="border-b border-slate-100 px-5 py-4">
                <h2 className="text-sm font-bold text-[#0a1628]">Publishing</h2>
                <p className="mt-0.5 text-xs text-slate-500">Manage page publishing details.</p>
              </div>
              <CardContent className="space-y-3 px-5 py-5 text-sm">
                <PublishRow label="Created By" value="Created At" />
                <PublishRow label="Super Admin" value="May 25, 2025 10:30 AM" />
                <PublishRow label="Last Updated" value="—" />
              </CardContent>
            </Card>

            <div className="rounded-xl border border-sky-100 bg-sky-50/60 p-4 text-xs text-sky-900/80">
              <p className="font-semibold text-sky-800">Tips</p>
              <p className="mt-1 leading-relaxed">Use clear and concise titles and meta descriptions to improve your page&apos;s SEO performance.</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function PublishRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-xs font-medium text-slate-500">{label}</span>
      <span className="text-xs font-semibold text-slate-700">{value}</span>
    </div>
  );
}