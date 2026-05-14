"use client";

import * as React from "react";
import Link from "next/link";
import { CalendarRange, Check, ChevronRight, Image as ImageIcon, Info, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SelectNative } from "@/components/ui/select-native";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

type Status = "Published" | "Draft" | "Scheduled";
type Template = "Default" | "Image Header" | "Gallery" | "Video Feature" | "Quote Style" | "Minimal";
const TEMPLATES: Template[] = ["Default", "Image Header", "Gallery", "Video Feature", "Quote Style", "Minimal"];

const MAX_TITLE = 100;
const MAX_EXCERPT = 160;
const MAX_META_TITLE = 60;
const MAX_META_DESC = 160;

export function AdminAddBlogPostPage() {
  const [title, setTitle] = React.useState("");
  const [slug, setSlug] = React.useState("");
  const [category, setCategory] = React.useState("");
  const [excerpt, setExcerpt] = React.useState("");
  const [content, setContent] = React.useState("");
  const [template, setTemplate] = React.useState<Template>("Default");
  const [tags, setTags] = React.useState<string[]>([]);
  const [tagInput, setTagInput] = React.useState("");
  const [status, setStatus] = React.useState<Status>("Published");
  const [publishAt, setPublishAt] = React.useState("May 25, 2025 10:30 AM");
  const [metaTitle, setMetaTitle] = React.useState("");
  const [metaDescription, setMetaDescription] = React.useState("");
  const [metaKeywords, setMetaKeywords] = React.useState("");
  const [canonical, setCanonical] = React.useState("");

  const addTag = () => { const t = tagInput.trim(); if (t && !tags.includes(t)) setTags([...tags, t]); setTagInput(""); };
  const removeTag = (t: string) => setTags((prev) => prev.filter((x) => x !== t));
  const wordCount = React.useMemo(() => (content.trim() ? content.trim().split(/\s+/).length : 0), [content]);

  return (
    <div className="mx-auto max-w-[1600px] animate-in fade-in-0 duration-300">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
        <div className="min-w-0 flex-1">
          <h1 className="text-3xl font-bold tracking-tight text-[#0052FF] lg:text-4xl">Add New Blog Post</h1>
          <nav className="mt-1 flex flex-wrap items-center gap-1 text-sm text-slate-500">
            <Link href="/admin/dashboard" className="font-medium hover:text-[#0052FF]">Dashboard</Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
            <Link href="/admin/blog" className="font-medium hover:text-[#0052FF]">Blog</Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
            <span className="font-medium text-slate-600">Add New Post</span>
          </nav>

          <div className="mt-6 space-y-6">
            <Card className="bg-white">
              <CardContent className="space-y-6 px-6 py-6">
                <div><h2 className="text-sm font-bold text-[#0052FF]">Post Information</h2><p className="text-xs text-slate-500">Add the essential details for your blog post.</p></div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-3"><Label className="text-sm font-semibold text-slate-700">Post Title <span className="text-rose-500">*</span></Label><span className="text-xs text-slate-400">{Math.min(title.length, MAX_TITLE)}/{MAX_TITLE}</span></div>
                  <Input value={title} onChange={(e) => setTitle(e.target.value.slice(0, MAX_TITLE))} placeholder="Enter post title" className="border-slate-200" />
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-slate-700">Slug <span className="text-rose-500">*</span></Label>
                    <Input value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="Enter post slug" className="border-slate-200" />
                    <p className="text-xs text-slate-500">The &ldquo;slug&rdquo; is the URL-friendly version of the title.</p>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-slate-700">Category <span className="text-rose-500">*</span></Label>
                    <SelectNative value={category} onChange={(e) => setCategory(e.target.value)} className="border-slate-200">
                      <option value="">Select category</option>
                      <option value="travel-guides">Travel Guides</option>
                      <option value="adventure">Adventure</option>
                      <option value="destinations">Destinations</option>
                      <option value="tips">Travel Tips</option>
                      <option value="advice">Tips & Advice</option>
                    </SelectNative>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-3"><Label className="text-sm font-semibold text-slate-700">Excerpt</Label><span className="text-xs text-slate-400">{Math.min(excerpt.length, MAX_EXCERPT)}/{MAX_EXCERPT}</span></div>
                  <Textarea value={excerpt} onChange={(e) => setExcerpt(e.target.value.slice(0, MAX_EXCERPT))} placeholder="Write a short excerpt for your post (optional)" className="min-h-[80px] resize-none border-slate-200" />
                  <p className="text-xs text-slate-500">Recommended length: 120-160 characters</p>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-slate-700">Content <span className="text-rose-500">*</span></Label>
                  <div className="rounded-lg border border-slate-200 bg-white">
                    <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 px-3 py-2 text-xs text-slate-500">
                      <SelectNative defaultValue="Paragraph" className="h-7 w-28 border-0 bg-transparent text-xs font-semibold"><option>Paragraph</option><option>Heading 1</option><option>Heading 2</option></SelectNative>
                      <span className="text-slate-300">|</span><span className="font-semibold">B</span><span className="italic">I</span><span className="underline">U</span><span className="line-through">S</span>
                      <span className="text-slate-300">•</span><span className="text-slate-300">•</span><span className="text-slate-300"></span>
                    </div>
                    <Textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Write your post content here..." className="min-h-[220px] resize-none border-0 shadow-none focus-visible:ring-0" />
                    <div className="flex items-center justify-between border-t border-slate-100 px-3 py-2 text-xs text-slate-500"><span>{wordCount} words</span><span>Powered by <span className="font-semibold text-slate-600">TinyMCE</span></span></div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <CardContent className="space-y-4 px-6 py-6">
                <div><h2 className="text-sm font-bold text-[#0a1628]">Template</h2><p className="text-xs text-slate-500">Choose a pre-designed template to quickly structure your post. You can customize it after applying.</p></div>
                <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
                  {TEMPLATES.map((t) => (
                    <button key={t} type="button" onClick={() => setTemplate(t)} className={cn("group relative rounded-xl border bg-white p-3 text-left transition", template === t ? "border-[#0052FF] ring-2 ring-[#0052FF]/20" : "border-slate-200 hover:border-slate-300")}>
                      <p className="text-xs font-semibold text-slate-800">{t}</p>
                      <div className="mt-2 h-16 rounded-md bg-slate-100" />
                      {template === t ? (<span className="absolute right-2 top-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#0052FF] text-white"><Check className="h-3 w-3" /></span>) : null}
                    </button>
                  ))}
                </div>
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <Button variant="outline" type="button" className="gap-2 border-slate-200 bg-white"><ImageIcon className="h-4 w-4" />Preview Template</Button>
                  <Button type="button" className="gap-2"><Check className="h-4 w-4" />Apply Template</Button>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <CardContent className="space-y-6 px-6 py-6">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-slate-700">Featured Image</Label>
                    <div className="rounded-lg border border-dashed border-slate-200 bg-slate-50/40 px-4 py-8 text-center">
                      <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm"><ImageIcon className="h-5 w-5 text-slate-400" /></div>
                      <p className="mt-3 text-sm font-semibold text-slate-700">Click to upload or drag and drop</p>
                      <p className="mt-1 text-xs text-slate-500">PNG, JPG or WEBP (Max. 2MB)</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-slate-700">Tags</Label>
                    <Input value={tagInput} onChange={(e) => setTagInput(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addTag(); } }} placeholder="Enter tags and press Enter" className="border-slate-200" />
                    <p className="text-xs text-slate-500">Add relevant tags to help users find your post.</p>
                    {tags.length > 0 ? (
                      <div className="flex flex-wrap gap-2 pt-1">
                        {tags.map((t) => (
                          <span key={t} className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
                            {t}
                            <button type="button" onClick={() => removeTag(t)} className="hover:text-blue-900" aria-label={`Remove ${t}`}><X className="h-3 w-3" /></button>
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <Button variant="outline" type="button" className="border-slate-200 bg-white text-slate-700">Cancel</Button>
              <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
                <Button variant="outline" type="button" className="border-slate-200 bg-white">Save as Draft</Button>
                <Button type="button">Publish Post</Button>
              </div>
            </div>
          </div>
        </div>

        <aside className="w-full shrink-0 lg:w-[340px]">
          <div className="sticky top-[84px] space-y-4">
            <Card className="bg-white">
              <div className="border-b border-slate-100 px-5 py-4"><h2 className="text-sm font-bold text-[#0052FF]">Publishing</h2><p className="mt-0.5 text-xs text-slate-500">Manage your post status and visibility.</p></div>
              <CardContent className="space-y-4 px-5 py-5">
                <div className="space-y-2">
                  <Label className="text-xs font-semibold text-slate-700">Status</Label>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-slate-700">
                    {(["Published", "Draft", "Scheduled"] as Status[]).map((s) => (
                      <label key={s} className="flex items-center gap-2"><input type="radio" name="status" checked={status === s} onChange={() => setStatus(s)} className="h-4 w-4 accent-[#0052FF]" />{s}</label>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-semibold text-slate-700">Publish At</Label>
                  <div className="relative">
                    <Input value={publishAt} onChange={(e) => setPublishAt(e.target.value)} className="h-9 border-slate-200 pr-9 text-sm" />
                    <CalendarRange className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  </div>
                </div>
                <div className="flex items-start gap-2 rounded-lg border border-sky-100 bg-sky-50/60 p-3 text-xs text-sky-900/80">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0052FF]" />
                  <p><span className="font-semibold">Tip:</span> You can save this post as a draft and publish it later.</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <div className="border-b border-slate-100 px-5 py-4"><h2 className="text-sm font-bold text-[#0052FF]">SEO Settings</h2><p className="mt-0.5 text-xs text-slate-500">Optimize your post for search engines.</p></div>
              <CardContent className="space-y-4 px-5 py-5">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-3"><Label className="text-xs font-semibold text-slate-700">Meta Title</Label><span className="text-[10px] text-slate-400">{Math.min(metaTitle.length, MAX_META_TITLE)}/{MAX_META_TITLE}</span></div>
                  <Input value={metaTitle} onChange={(e) => setMetaTitle(e.target.value.slice(0, MAX_META_TITLE))} placeholder="Enter meta title" className="h-9 border-slate-200 text-sm" />
                  <p className="text-[11px] text-slate-500">Recommended length: 50-60 characters</p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-3"><Label className="text-xs font-semibold text-slate-700">Meta Description</Label><span className="text-[10px] text-slate-400">{Math.min(metaDescription.length, MAX_META_DESC)}/{MAX_META_DESC}</span></div>
                  <Textarea value={metaDescription} onChange={(e) => setMetaDescription(e.target.value.slice(0, MAX_META_DESC))} placeholder="Enter meta description" className="min-h-[80px] resize-none border-slate-200 text-sm" />
                  <p className="text-[11px] text-slate-500">Recommended length: 120-160 characters</p>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-semibold text-slate-700">Meta Keywords</Label>
                  <Input value={metaKeywords} onChange={(e) => setMetaKeywords(e.target.value)} placeholder="Enter keywords separated by commas" className="h-9 border-slate-200 text-sm" />
                  <p className="text-[11px] text-slate-500">Example: travel, adventure, tips</p>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-semibold text-slate-700">Canonical URL</Label>
                  <Input value={canonical} onChange={(e) => setCanonical(e.target.value)} placeholder="Enter canonical URL (optional)" className="h-9 border-slate-200 text-sm" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <div className="border-b border-slate-100 px-5 py-4"><h2 className="text-sm font-bold text-[#0052FF]">Post Statistics</h2><p className="mt-0.5 text-xs text-slate-500">This data will be available after publishing.</p></div>
              <CardContent className="space-y-3 px-5 py-5 text-sm">
                <Row label="Views" value="—" />
                <Row label="Comments" value="—" />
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