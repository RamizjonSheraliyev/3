"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronRight, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SelectNative } from "@/components/ui/select-native";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

const MAX_NAME = 100;
const MAX_META_TITLE = 60;
const MAX_META_DESC = 160;

export function AdminAddBlogCategoryPage() {
  const [name, setName] = React.useState("");
  const [slug, setSlug] = React.useState("");
  const [parent, setParent] = React.useState("");
  const [description, setDescription] = React.useState("");
  const [status, setStatus] = React.useState<"Active" | "Inactive">("Active");
  const [displayOnSite, setDisplayOnSite] = React.useState(true);
  const [metaTitle, setMetaTitle] = React.useState("");
  const [metaDescription, setMetaDescription] = React.useState("");
  const [metaKeywords, setMetaKeywords] = React.useState("");

  const wordCount = description.trim() ? description.trim().split(/\s+/).length : 0;

  return (
    <div className="mx-auto max-w-[1600px] animate-in fade-in-0 duration-300">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
        <div className="min-w-0 flex-1">
          <h1 className="text-3xl font-bold tracking-tight text-[#0052FF] lg:text-4xl">Add Blog Category</h1>
          <nav className="mt-1 flex flex-wrap items-center gap-1 text-sm text-slate-500">
            <Link href="/admin/dashboard" className="font-medium hover:text-[#0052FF]">Dashboard</Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
            <Link href="/admin/blog" className="font-medium hover:text-[#0052FF]">Blog</Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
            <Link href="/admin/blog/categories" className="font-medium hover:text-[#0052FF]">Categories</Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
            <span className="font-medium text-slate-600">Add Category</span>
          </nav>

          <div className="mt-6 space-y-6">
            <Card className="bg-white">
              <CardContent className="space-y-6 px-6 py-6">
                <div><h2 className="text-sm font-bold text-[#0052FF]">Category Information</h2><p className="text-xs text-slate-500">Add the essential details for your blog category.</p></div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-3"><Label className="text-sm font-semibold text-slate-700">Category Name <span className="text-rose-500">*</span></Label><span className="text-xs text-slate-400">{Math.min(name.length, MAX_NAME)}/{MAX_NAME}</span></div>
                  <Input value={name} onChange={(e) => setName(e.target.value.slice(0, MAX_NAME))} placeholder="Enter category name" className="border-slate-200" />
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-slate-700">Slug <span className="text-rose-500">*</span></Label>
                    <Input value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="Enter category slug" className="border-slate-200" />
                    <p className="text-xs text-slate-500">The &ldquo;slug&rdquo; is the URL-friendly version of the category name.</p>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-slate-700">Parent Category</Label>
                    <SelectNative value={parent} onChange={(e) => setParent(e.target.value)} className="border-slate-200"><option value="">Select parent category</option><option value="travel">Travel Guides</option><option value="adventure">Adventure</option><option value="destinations">Destinations</option></SelectNative>
                    <p className="text-xs text-slate-500">Select a parent category if this is a subcategory.</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-slate-700">Description</Label>
                  <div className="rounded-lg border border-slate-200 bg-white">
                    <div className="flex items-center gap-2 border-b border-slate-100 px-3 py-2 text-xs text-slate-500">
                      <SelectNative defaultValue="Paragraph" className="h-7 w-28 border-0 bg-transparent text-xs font-semibold"><option>Paragraph</option><option>Heading 1</option></SelectNative>
                      <span className="text-slate-300">|</span><span className="font-semibold">B</span><span className="italic">I</span><span className="underline">U</span><span className="line-through">S</span>
                      <span className="text-slate-300">•</span><span className="text-slate-300">•</span><span className="text-slate-300"></span>
                    </div>
                    <Textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Write category description..." className="min-h-[140px] resize-none border-0 shadow-none focus-visible:ring-0" />
                    <div className="flex items-center justify-between border-t border-slate-100 px-3 py-2 text-xs text-slate-500"><span>{wordCount} words</span><span>Powered by <span className="font-semibold text-slate-600">TinyMCE</span></span></div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-slate-700">Category Image</Label>
                    <div className="rounded-lg border border-dashed border-slate-200 bg-slate-50/40 px-4 py-8 text-center">
                      <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm"><ImageIcon className="h-5 w-5 text-slate-400" /></div>
                      <p className="mt-3 text-sm font-semibold text-slate-700">Click to upload or drag and drop</p>
                      <p className="mt-1 text-xs text-slate-500">PNG, JPG or WEBP (Max. 2MB)</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-3"><Label className="text-sm font-semibold text-slate-700">Meta Title</Label><span className="text-xs text-slate-400">{Math.min(metaTitle.length, MAX_META_TITLE)}/{MAX_META_TITLE}</span></div>
                    <Input value={metaTitle} onChange={(e) => setMetaTitle(e.target.value.slice(0, MAX_META_TITLE))} placeholder="Enter meta title" className="border-slate-200" />
                    <p className="text-xs text-slate-500">Recommended length: 50-60 characters</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-3"><Label className="text-sm font-semibold text-slate-700">Meta Description</Label><span className="text-xs text-slate-400">{Math.min(metaDescription.length, MAX_META_DESC)}/{MAX_META_DESC}</span></div>
                    <Textarea value={metaDescription} onChange={(e) => setMetaDescription(e.target.value.slice(0, MAX_META_DESC))} placeholder="Enter meta description" className="min-h-[80px] resize-none border-slate-200" />
                    <p className="text-xs text-slate-500">Recommended length: 120-160 characters</p>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-slate-700">Meta Keywords</Label>
                    <Input value={metaKeywords} onChange={(e) => setMetaKeywords(e.target.value)} placeholder="Enter keywords separated by commas" className="border-slate-200" />
                    <p className="text-xs text-slate-500">Example: travel, adventure, tips</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <Button variant="outline" type="button" className="border-slate-200 bg-white text-slate-700">Cancel</Button>
              <Button type="button">Save Category</Button>
            </div>
          </div>
        </div>

        <aside className="w-full shrink-0 lg:w-[340px]">
          <div className="sticky top-[84px] space-y-4">
            <Card className="bg-white">
              <div className="border-b border-slate-100 px-5 py-4"><h2 className="text-sm font-bold text-[#0052FF]">Publishing</h2><p className="mt-0.5 text-xs text-slate-500">Manage category status and visibility.</p></div>
              <CardContent className="space-y-4 px-5 py-5">
                <div className="space-y-2">
                  <Label className="text-xs font-semibold text-slate-700">Status</Label>
                  <div className="flex items-center gap-4">
                    {(["Active", "Inactive"] as const).map((s) => (<label key={s} className="flex items-center gap-2 text-sm text-slate-700"><input type="radio" name="status" checked={status === s} onChange={() => setStatus(s)} className="h-4 w-4 accent-[#0052FF]" />{s}</label>))}
                  </div>
                </div>
                <div className="flex items-start justify-between gap-3 rounded-lg border border-slate-200 px-3 py-3">
                  <div className="min-w-0"><p className="text-sm font-semibold text-slate-800">Display On Website</p><p className="mt-0.5 text-xs text-slate-500">Choose whether to show this category on the website.</p></div>
                  <Switch checked={displayOnSite} onCheckedChange={setDisplayOnSite} />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <div className="border-b border-slate-100 px-5 py-4"><h2 className="text-sm font-bold text-[#0052FF]">SEO Preview</h2><p className="mt-0.5 text-xs text-slate-500">This is how your category might appear in search results.</p></div>
              <CardContent className="px-5 py-5">
                <div className="rounded-lg border border-slate-200 bg-white p-3">
                  <p className="text-[11px] text-emerald-700">https://www.tripreview.ae/blog/category/{slug || "category-name"}</p>
                  <p className="mt-1 text-sm font-bold text-[#1a0dab]">{name || "Category Name"}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{metaDescription || "This is a short description of the category that will appear in search engine results."}</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <div className="border-b border-slate-100 px-5 py-4"><h2 className="text-sm font-bold text-[#0052FF]">Category Statistics</h2><p className="mt-0.5 text-xs text-slate-500">This data will be available after category is created.</p></div>
              <CardContent className="space-y-3 px-5 py-5 text-sm">
                <Row label="Total Posts" value="—" />
                <Row label="Total Views" value="—" />
                <Row label="Published Posts" value="—" />
                <Row label="Last Updated" value="—" />
              </CardContent>
            </Card>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (<div className="flex items-center justify-between gap-3"><span className="text-xs font-medium text-slate-500">{label}</span><span className="text-xs font-semibold text-slate-700">{value}</span></div>);
}