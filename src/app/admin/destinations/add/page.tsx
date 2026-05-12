"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronRight, MapPin, UploadCloud, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SelectNative } from "@/components/ui/select-native";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";

const countries = [
  "United Arab Emirates",
  "France",
  "Indonesia",
  "United States",
  "Japan",
];

const regions = [
  "Middle East",
  "Europe",
  "Asia",
  "North America",
  "Africa",
];

const statusOptions = ["Active", "Inactive"];

export default function AddDestinationPage() {
  const [mounted, setMounted] = React.useState(false);
  const [destinationName, setDestinationName] = React.useState("");
  const [country, setCountry] = React.useState("");
  const [region, setRegion] = React.useState("");
  const [status, setStatus] = React.useState("Active");
  const [shortDescription, setShortDescription] = React.useState("");
  const [sortOrder, setSortOrder] = React.useState(0);
  const [featuredDestination, setFeaturedDestination] = React.useState(false);
  const [metaTitle, setMetaTitle] = React.useState("");
  const [metaKeywords, setMetaKeywords] = React.useState("");
  const [metaDescription, setMetaDescription] = React.useState("");
  const [featuredImageUrl, setFeaturedImageUrl] = React.useState<string>("");

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const previewName = destinationName || "Dubai";
  const previewCountry = country || "United Arab Emirates";
  const previewRegion = region || "Middle East";
  const previewDescription =
    shortDescription ||
    "Dubai is a global city and popular tourist destination known for its luxury shopping, ultramodern architecture, and vibrant nightlife.";

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setFeaturedImageUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div
      className={`mx-auto w-full max-w-[1700px] transition-all duration-300 ease-out ${
        mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
    >
      <div className="flex flex-col gap-6 pb-8">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
          <div className="min-w-0">
            <nav className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
              <Link href="/admin/dashboard" className="font-medium text-slate-500 hover:text-[#0052FF]">
                Dashboard
              </Link>
              <ChevronRight className="h-4 w-4 text-slate-300" aria-hidden />
              <Link href="/admin/destinations" className="font-medium text-slate-500 hover:text-[#0052FF]">
                Destinations
              </Link>
              <ChevronRight className="h-4 w-4 text-slate-300" aria-hidden />
              <span className="font-semibold text-[#0052FF]">Add Destination</span>
            </nav>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                Add Destination
              </h1>
            </div>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
              Create a fully styled destination entry with live preview and SEO settings.
            </p>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.75fr_1fr]">
          <section className="space-y-6 rounded-[28px] border border-slate-200/80 bg-white p-6 shadow-sm">
            <div className="rounded-[26px] border border-slate-200/80 bg-slate-50 p-6">
              <h2 className="text-xl font-semibold text-slate-900">Destination Information</h2>
              <p className="mt-2 text-sm text-slate-600">
                Add destination information that will appear in admin lists and search results.
              </p>
            </div>

            <div className="grid gap-6 xl:grid-cols-2">
              <div className="space-y-3">
                <label className="text-sm font-medium text-slate-800" htmlFor="destination-name">
                  Destination Name <span className="text-red-500">*</span>
                </label>
                <Input
                  id="destination-name"
                  value={destinationName}
                  maxLength={100}
                  placeholder="Enter destination name"
                  onChange={(event) => setDestinationName(event.target.value)}
                />
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Enter destination name</span>
                  <span>{destinationName.length}/100</span>
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-sm font-medium text-slate-800" htmlFor="featured-image">
                  Featured Image
                </label>
                <label
                  htmlFor="featured-image"
                  className="flex min-h-[112px] cursor-pointer flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-slate-300 bg-white px-4 text-center text-sm text-slate-500 transition hover:border-slate-400 hover:bg-slate-50"
                >
                  <UploadCloud className="h-6 w-6 text-slate-400" aria-hidden />
                  <span className="font-medium text-slate-900">Upload Image</span>
                  <span className="text-xs text-slate-500">JPG, PNG or WEBP (Max. 2MB)</span>
                  <input
                    id="featured-image"
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    className="hidden"
                    onChange={handleImageChange}
                  />
                </label>
              </div>

              <div className="space-y-3">
                <label className="text-sm font-medium text-slate-800" htmlFor="country">
                  Country <span className="text-red-500">*</span>
                </label>
                <SelectNative
                  id="country"
                  value={country}
                  onChange={(event) => setCountry(event.target.value)}
                  placeholder="Select country"
                >
                  {countries.map((value) => (
                    <option key={value} value={value}>
                      {value}
                    </option>
                  ))}
                </SelectNative>
              </div>

              <div className="space-y-3">
                <label className="text-sm font-medium text-slate-800" htmlFor="status">
                  Status <span className="text-red-500">*</span>
                </label>
                <SelectNative
                  id="status"
                  value={status}
                  onChange={(event) => setStatus(event.target.value)}
                  placeholder="Select status"
                >
                  {statusOptions.map((value) => (
                    <option key={value} value={value}>
                      {value}
                    </option>
                  ))}
                </SelectNative>
              </div>

              <div className="space-y-3 xl:col-span-2">
                <label className="text-sm font-medium text-slate-800" htmlFor="region">
                  Region <span className="text-red-500">*</span>
                </label>
                <SelectNative
                  id="region"
                  value={region}
                  onChange={(event) => setRegion(event.target.value)}
                  placeholder="Select region"
                >
                  {regions.map((value) => (
                    <option key={value} value={value}>
                      {value}
                    </option>
                  ))}
                </SelectNative>
              </div>

              <div className="space-y-3 xl:col-span-2">
                <label className="text-sm font-medium text-slate-800" htmlFor="short-description">
                  Short Description <span className="text-red-500">*</span>
                </label>
                <Textarea
                  id="short-description"
                  value={shortDescription}
                  maxLength={200}
                  placeholder="Enter short description about the destination"
                  onChange={(event) => setShortDescription(event.target.value)}
                />
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Short description will be shown in listings and search results.</span>
                  <span>{shortDescription.length}/200</span>
                </div>
              </div>

              <div className="grid gap-6 xl:grid-cols-2">
                <div className="space-y-3">
                  <label className="text-sm font-medium text-slate-800" htmlFor="sort-order">
                    Sort Order <span className="text-red-500">*</span>
                  </label>
                  <Input
                    id="sort-order"
                    type="number"
                    value={sortOrder}
                    onChange={(event) => setSortOrder(Number(event.target.value) || 0)}
                    min={0}
                    placeholder="0"
                  />
                  <p className="text-xs text-slate-500">Lower numbers appear first.</p>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-slate-800" htmlFor="featured-destination">
                      Featured Destination
                    </label>
                    <Switch
                      id="featured-destination"
                      checked={featuredDestination}
                      onCheckedChange={setFeaturedDestination}
                    />
                  </div>
                  <p className="text-xs text-slate-500">Make this destination featured.</p>
                </div>
              </div>
            </div>

            <div className="rounded-[26px] border border-slate-200/80 bg-slate-50 p-6">
              <h2 className="text-lg font-semibold text-slate-900">SEO Information</h2>
              <p className="mt-2 text-sm text-slate-600">
                Add title, keywords and description to improve search visibility.
              </p>

              <div className="mt-6 grid gap-6 xl:grid-cols-2">
                <div className="space-y-3">
                  <label className="text-sm font-medium text-slate-800" htmlFor="meta-title">
                    Meta Title
                  </label>
                  <Input
                    id="meta-title"
                    value={metaTitle}
                    maxLength={60}
                    placeholder="Enter meta title"
                    onChange={(event) => setMetaTitle(event.target.value)}
                  />
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>SEO title for search engines.</span>
                    <span>{metaTitle.length}/60</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-medium text-slate-800" htmlFor="meta-description">
                    Meta Description
                  </label>
                  <Textarea
                    id="meta-description"
                    value={metaDescription}
                    maxLength={160}
                    placeholder="Enter meta description"
                    onChange={(event) => setMetaDescription(event.target.value)}
                  />
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>SEO description for search results.</span>
                    <span>{metaDescription.length}/160</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <label className="text-sm font-medium text-slate-800" htmlFor="meta-keywords">
                  Meta Keywords
                </label>
                <Input
                  id="meta-keywords"
                  value={metaKeywords}
                  placeholder="Enter meta keywords"
                  onChange={(event) => setMetaKeywords(event.target.value)}
                />
                <p className="text-xs text-slate-500">Enter keywords separated by commas.</p>
              </div>
            </div>

            <div className="flex flex-wrap justify-between gap-3">
              <Button variant="outline" type="button">
                Cancel
              </Button>
              <div className="flex flex-wrap gap-3">
                <Button variant="outline" type="button">
                  Save as Draft
                </Button>
                <Button type="button">Add Destination</Button>
              </div>
            </div>
          </section>

          <aside className="space-y-6 rounded-[28px] border border-slate-200/80 bg-white p-6 shadow-sm xl:w-[420px]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold text-slate-900">Destination Preview</h2>
                <p className="mt-2 text-sm text-slate-600">
                  Live preview updates instantly as you type.
                </p>
              </div>
              {featuredDestination ? (
                <span className="inline-flex items-center gap-2 rounded-full bg-[#E8F4FF] px-3 py-1 text-sm font-semibold text-[#0052FF]">
                  <Star className="h-4 w-4" /> Featured
                </span>
              ) : null}
            </div>

            <div className="overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-sm">
              {featuredImageUrl ? (
                <img
                  src={featuredImageUrl}
                  alt={previewName}
                  className="h-64 w-full object-cover"
                />
              ) : (
                <div className="flex h-64 items-center justify-center bg-slate-100 px-6 text-center">
                  <div className="space-y-3 text-slate-500">
                    <MapPin className="mx-auto h-6 w-6" />
                    <p className="max-w-xs text-sm leading-6">
                      Upload a featured image to preview the destination card exactly.
                    </p>
                  </div>
                </div>
              )}

              <div className="space-y-4 p-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
                    <span>{previewCountry}</span>
                    <span className="text-slate-300">•</span>
                    <span>{previewRegion}</span>
                  </div>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900">
                    {previewName}
                  </h3>
                </div>
                <p className="text-sm leading-6 text-slate-600">{previewDescription}</p>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Status</p>
                    <div
                      className={`mt-3 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                        status === "Active"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-rose-100 text-rose-700"
                      }`}
                    >
                      {status}
                    </div>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Featured</p>
                    <p className="mt-3 text-sm font-semibold text-slate-900">
                      {featuredDestination ? "Yes" : "No"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-[24px] border border-slate-200/80 bg-slate-50 p-5 text-sm text-slate-600">
              <p className="font-medium text-slate-900">This is how the destination will appear on the website.</p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

