"use client";

import * as React from "react";
import Link from "next/link";
import {
  ChevronRight,
  CloudUpload,
  Image as ImageIcon,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SelectNative } from "@/components/ui/select-native";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

type Status = "Active" | "Inactive";

const MAX_NAME = 100;
const MAX_DESC = 500;
const MAX_META_TITLE = 80;
const MAX_META_DESC = 150;

export function AdminAddCategoryPage() {
  const [name, setName] = React.useState("Adventure");
  const [parent, setParent] = React.useState("");
  const [description, setDescription] = React.useState(
    "Adventure activities and thrilling experiences"
  );
  const [status, setStatus] = React.useState<Status>("Active");
  const [featured, setFeatured] = React.useState(true);
  const [sortOrder, setSortOrder] = React.useState("0");
  const [metaTitle, setMetaTitle] = React.useState("");
  const [metaDescription, setMetaDescription] = React.useState("");
  const [metaKeywords, setMetaKeywords] = React.useState("");

  const previewName = name.trim() || "Category Name";
  const previewDesc = description.trim() || "—";
  const previewParent = parent || "—";

  return (
    <div className="mx-auto max-w-[1600px] animate-in fade-in-0 duration-300">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
        <div className="min-w-0 flex-1">
          <nav className="flex flex-wrap items-center gap-1 text-sm text-slate-500">
            <Link href="/admin/dashboard" className="font-medium hover:text-[#0052FF]">
              Dashboard
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
            <Link href="/admin/categories" className="font-medium hover:text-[#0052FF]">
              Categories
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
            <span className="font-semibold text-[#0052FF]">Add Category</span>
          </nav>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#0a1628] lg:text-4xl">
            Add Category
          </h1>

          <div className="mt-6 space-y-6">
            <Card className="bg-white">
              <div className="border-b border-slate-100 px-6 py-4">
                <h2 className="text-sm font-bold text-[#0a1628]">Category Information</h2>
              </div>
              <CardContent className="px-6 py-6">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-3">
                      <Label className="text-sm font-semibold text-slate-700">
                        Category Name <span className="text-rose-500">*</span>
                      </Label>
                      <span className="text-xs text-slate-400">
                        {Math.min(name.length, MAX_NAME)} / {MAX_NAME}
                      </span>
                    </div>
                    <Input
                      value={name}
                      onChange={(e) => setName(e.target.value.slice(0, MAX_NAME))}
                      placeholder="Enter category name"
                      className="border-slate-200"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-slate-700">
                      Icon <span className="text-rose-500">*</span>
                    </Label>
                    <div className="flex h-10 items-center justify-between rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-500 shadow-sm">
                      <span className="truncate">Upload Icon</span>
                      <CloudUpload className="h-4 w-4 text-slate-400" aria-hidden />
                    </div>
                    <div className="rounded-lg border border-dashed border-slate-200 bg-slate-50/40 px-4 py-8 text-center">
                      <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm">
                        <ImageIcon className="h-5 w-5 text-slate-400" />
                      </div>
                      <p className="mt-3 text-sm font-semibold text-slate-700">
                        Upload Icon
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        PNG, SVG or JPG • Max 2MB
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-slate-700">Parent Category</Label>
                    <SelectNative
                      value={parent}
                      onChange={(e) => setParent(e.target.value)}
                      className="border-slate-200"
                    >
                      <option value="">Select parent category</option>
                      <option value="Adventure">Adventure</option>
                      <option value="City Tour">City Tour</option>
                      <option value="Family">Family</option>
                    </SelectNative>
                    <p className="text-xs text-slate-500">Select a parent category (optional)</p>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-slate-700">
                      Status <span className="text-rose-500">*</span>
                    </Label>
                    <SelectNative
                      value={status}
                      onChange={(e) => setStatus(e.target.value as Status)}
                      className="border-slate-200"
                    >
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </SelectNative>
                  </div>

                  <div className="space-y-2 lg:col-span-1">
                    <div className="flex items-center justify-between gap-3">
                      <Label className="text-sm font-semibold text-slate-700">
                        Description <span className="text-rose-500">*</span>
                      </Label>
                      <span className="text-xs text-slate-400">
                        {Math.min(description.length, MAX_DESC)} / {MAX_DESC}
                      </span>
                    </div>
                    <div className="rounded-lg border border-slate-200 bg-white">
                      <div className="flex items-center gap-2 border-b border-slate-100 px-3 py-2 text-xs text-slate-500">
                        <span className="rounded-md bg-slate-50 px-2 py-1 font-semibold text-slate-600">
                          Paragraph
                        </span>
                        <span className="ml-1 text-slate-300">|</span>
                        <span className="font-semibold">B</span>
                        <span className="italic">I</span>
                        <span className="underline">U</span>
                        <span className="text-slate-300">•</span>
                        <span className="text-slate-300">•</span>
                        <span className="text-slate-300">•</span>
                      </div>
                      <Textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value.slice(0, MAX_DESC))}
                        placeholder="Enter category description"
                        className="min-h-[140px] resize-none border-0 shadow-none focus-visible:ring-0"
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-slate-700">Featured</Label>
                      <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3">
                        <Switch checked={featured} onCheckedChange={setFeatured} />
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-slate-800">
                            Make this category featured
                          </p>
                          <p className="text-xs text-slate-500">
                            Featured categories appear on the homepage.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-slate-700">
                        Sort Order <span className="text-rose-500">*</span>
                      </Label>
                      <Input
                        value={sortOrder}
                        onChange={(e) => setSortOrder(e.target.value.replace(/[^\d]/g, "").slice(0, 6))}
                        placeholder="0"
                        className="border-slate-200"
                        inputMode="numeric"
                      />
                      <p className="text-xs text-slate-500">Lower numbers appear first</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <div className="border-b border-slate-100 px-6 py-4">
                <h2 className="text-sm font-bold text-[#0a1628]">SEO Information</h2>
              </div>
              <CardContent className="px-6 py-6">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-3">
                      <Label className="text-sm font-semibold text-slate-700">Meta Title</Label>
                      <span className="text-xs text-slate-400">
                        {Math.min(metaTitle.length, MAX_META_TITLE)} / {MAX_META_TITLE}
                      </span>
                    </div>
                    <Input
                      value={metaTitle}
                      onChange={(e) => setMetaTitle(e.target.value.slice(0, MAX_META_TITLE))}
                      placeholder="Enter meta title"
                      className="border-slate-200"
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-3">
                      <Label className="text-sm font-semibold text-slate-700">
                        Meta Description
                      </Label>
                      <span className="text-xs text-slate-400">
                        {Math.min(metaDescription.length, MAX_META_DESC)} / {MAX_META_DESC}
                      </span>
                    </div>
                    <Input
                      value={metaDescription}
                      onChange={(e) =>
                        setMetaDescription(e.target.value.slice(0, MAX_META_DESC))
                      }
                      placeholder="Enter meta description"
                      className="border-slate-200"
                    />
                  </div>
                  <div className="space-y-2 lg:col-span-2">
                    <Label className="text-sm font-semibold text-slate-700">Meta Keywords</Label>
                    <Input
                      value={metaKeywords}
                      onChange={(e) => setMetaKeywords(e.target.value)}
                      placeholder="Enter meta keywords"
                      className="border-slate-200"
                    />
                    <p className="text-xs text-slate-500">Enter keywords separated by commas</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <Button
                variant="ghost"
                type="button"
                className="justify-start text-slate-600 hover:bg-transparent hover:text-slate-800"
              >
                Cancel
              </Button>
              <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
                <Button variant="outline" type="button" className="border-slate-200 bg-white">
                  Save as Draft
                </Button>
                <Button type="button">Add Category</Button>
              </div>
            </div>
          </div>
        </div>

        <aside className="w-full shrink-0 lg:w-[360px]">
          <div className="sticky top-[84px] space-y-4">
            <Card className="bg-white">
              <div className="border-b border-slate-100 px-5 py-4">
                <h2 className="text-sm font-bold text-[#0a1628]">Category Preview</h2>
              </div>
              <CardContent className="px-5 py-5">
                <div className="rounded-xl bg-violet-50/70 p-5 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm">
                    <Star className="h-8 w-8 text-violet-600" />
                  </div>
                  <p className="mt-4 text-lg font-bold text-[#0a1628]">{previewName}</p>
                  <span
                    className={cn(
                      "mt-2 inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold",
                      status === "Active"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-amber-50 text-amber-800"
                    )}
                  >
                    {status}
                  </span>
                </div>

                <div className="mt-5 space-y-4">
                  <PreviewBlock title="Description" value={previewDesc} />
                  <PreviewBlock title="Parent Category" value={previewParent} />
                  <PreviewBlock title="Status" value={status} pill />
                </div>
              </CardContent>
            </Card>
          </div>
        </aside>
      </div>
    </div>
  );
}

function PreviewBlock({
  title,
  value,
  pill,
}: {
  title: string;
  value: string;
  pill?: boolean;
}) {
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-wide text-slate-500">{title}</p>
      {pill ? (
        <span className="mt-2 inline-flex rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
          {value}
        </span>
      ) : (
        <p className="mt-2 text-sm text-slate-600">{value}</p>
      )}
    </div>
  );
}

