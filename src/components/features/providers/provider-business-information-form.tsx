"use client";

import * as React from "react";
import {
  CheckCircle2,
  CloudUpload,
  Download,
  Link as LinkIcon,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { SelectNative } from "@/components/ui/select-native";
import { cn } from "@/lib/utils";
import {
  getBusinessInformationViewModel,
  type BusinessDocumentRow,
  type ProviderRow,
} from "@/lib/mock-providers";

function digitsAfterUaeCode(value: string): string {
  const v = value.trim();
  if (v.startsWith("+971")) return v.slice(4).trim();
  if (v.startsWith("971")) return v.slice(3).trim();
  return v;
}

function formatInitialUaeContact(val: string): string {
  const d = val.replace(/\D/g, "");
  if (d.length >= 12 && d.startsWith("971")) {
    return `+971 ${d.slice(3)}`.trim();
  }
  if (val.trim().startsWith("+971")) return val.trim();
  if (d.startsWith("971") && d.length > 3) return `+971 ${d.slice(3)}`.trim();
  return `+971 ${d}`.trim();
}

const DESCRIPTION_MAX = 500;

const BUSINESS_TYPES = [
  "Tour Operator",
  "Service Provider",
  "Car Rental",
  "Yacht Charter",
  "Travel Agency",
] as const;

const CATEGORIES = [
  "Adventure",
  "Tours",
  "Car Rental",
  "Yacht",
  "City Tours",
  "Wellness",
  "Water Sports",
  "Photo & Video",
] as const;

const COUNTRIES = ["United Arab Emirates", "Saudi Arabia", "Oman"] as const;

function ReqLabel({
  htmlFor,
  children,
}: {
  htmlFor?: string;
  children: React.ReactNode;
}) {
  return (
    <Label htmlFor={htmlFor} className="flex items-center gap-0.5 text-slate-700">
      {children}
      <span className="text-red-500" aria-hidden>
        *
      </span>
    </Label>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-5 border-b border-slate-100 pb-3 text-lg font-bold tracking-tight text-[#0052FF]">
      {children}
    </h2>
  );
}

function FormSectionCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">{children}</div>
  );
}

function VerifiedBadge() {
  return (
    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden />
      Verified
    </span>
  );
}

export function ProviderBusinessInformationForm({
  row,
  className,
}: {
  row: ProviderRow;
  className?: string;
}) {
  const initial = React.useMemo(() => getBusinessInformationViewModel(row), [row]);
  const initialRef = React.useRef(initial);
  initialRef.current = initial;

  const [businessName, setBusinessName] = React.useState(initial.businessName);
  const [businessType, setBusinessType] = React.useState(initial.businessType);
  const [category, setCategory] = React.useState(initial.category);
  const [description, setDescription] = React.useState(initial.longDescription);
  const [address, setAddress] = React.useState(initial.address);
  const [stateEmirate, setStateEmirate] = React.useState(initial.stateEmirate);
  const [country, setCountry] = React.useState(initial.country);
  const [zipPostal, setZipPostal] = React.useState(initial.zipPostal);
  const [city, setCity] = React.useState(initial.city);
  const [googleMapUrl, setGoogleMapUrl] = React.useState(initial.googleMapUrl);
  const [email, setEmail] = React.useState(initial.email);
  const [phone, setPhone] = React.useState(initial.phone);
  const [whatsapp, setWhatsapp] = React.useState(() =>
    formatInitialUaeContact(initial.whatsapp)
  );
  const [website, setWebsite] = React.useState(initial.website);
  const [tradeLicenseNumber, setTradeLicenseNumber] = React.useState(
    initial.tradeLicenseNumber
  );
  const [companyRegistrationNumber, setCompanyRegistrationNumber] = React.useState(
    initial.companyRegistrationNumber
  );
  const [licenseExpiry, setLicenseExpiry] = React.useState(initial.licenseExpiry);
  const [taxRegistrationNumber, setTaxRegistrationNumber] = React.useState(
    initial.taxRegistrationNumber
  );

  React.useEffect(() => {
    const vm = getBusinessInformationViewModel(row);
    setBusinessName(vm.businessName);
    setBusinessType(vm.businessType);
    setCategory(vm.category);
    setDescription(vm.longDescription);
    setAddress(vm.address);
    setStateEmirate(vm.stateEmirate);
    setCountry(vm.country);
    setZipPostal(vm.zipPostal);
    setCity(vm.city);
    setGoogleMapUrl(vm.googleMapUrl);
    setEmail(vm.email);
    setPhone(vm.phone);
    setWhatsapp(formatInitialUaeContact(vm.whatsapp));
    setWebsite(vm.website);
    setTradeLicenseNumber(vm.tradeLicenseNumber);
    setCompanyRegistrationNumber(vm.companyRegistrationNumber);
    setLicenseExpiry(vm.licenseExpiry);
    setTaxRegistrationNumber(vm.taxRegistrationNumber);
  }, [row]);

  const descLen = description.length;
  const verified = initial.verified;
  const tags = initial.tags;

  const handleReset = React.useCallback(() => {
    const vm = initialRef.current;
    setBusinessName(vm.businessName);
    setBusinessType(vm.businessType);
    setCategory(vm.category);
    setDescription(vm.longDescription);
    setAddress(vm.address);
    setStateEmirate(vm.stateEmirate);
    setCountry(vm.country);
    setZipPostal(vm.zipPostal);
    setCity(vm.city);
    setGoogleMapUrl(vm.googleMapUrl);
    setEmail(vm.email);
    setPhone(vm.phone);
    setWhatsapp(formatInitialUaeContact(vm.whatsapp));
    setWebsite(vm.website);
    setTradeLicenseNumber(vm.tradeLicenseNumber);
    setCompanyRegistrationNumber(vm.companyRegistrationNumber);
    setLicenseExpiry(vm.licenseExpiry);
    setTaxRegistrationNumber(vm.taxRegistrationNumber);
  }, []);

  const handleSave = React.useCallback((e: React.FormEvent) => {
    e.preventDefault();
  }, []);

  return (
    <form onSubmit={handleSave} className={cn("space-y-6", className)}>
      <div className="grid gap-6 lg:grid-cols-2 lg:gap-8 lg:items-stretch">
        <div className="flex flex-col gap-6">
          <FormSectionCard>
            <section className="space-y-5" aria-labelledby="basic-details-heading">
              <SectionTitle>
                <span id="basic-details-heading">Basic Details</span>
              </SectionTitle>
              <div className="space-y-4">
                <div className="space-y-2">
                  <ReqLabel htmlFor="biz-name">Business / Provider Name</ReqLabel>
                  <Input
                    id="biz-name"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    className="h-11 border-slate-200"
                  />
                </div>
                <div className="space-y-2">
                  <ReqLabel htmlFor="biz-type">Business Type</ReqLabel>
                  <SelectNative
                    id="biz-type"
                    className="h-11 border-slate-200"
                    value={businessType}
                    onChange={(e) => setBusinessType(e.target.value)}
                  >
                    {BUSINESS_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </SelectNative>
                </div>
                <div className="space-y-2">
                  <ReqLabel htmlFor="biz-cat">Category</ReqLabel>
                  <SelectNative
                    id="biz-cat"
                    className="h-11 border-slate-200"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </SelectNative>
                </div>
                <div className="space-y-2">
                  <Label>Tags</Label>
                  <div className="flex flex-wrap gap-2">
                    {tags.map((t) => (
                      <span
                        key={t}
                        className="inline-flex items-center rounded-full bg-[#0052FF]/10 px-3 py-1 text-xs font-semibold text-[#0052FF]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <ReqLabel htmlFor="biz-desc">Business Description</ReqLabel>
                  <div className="relative">
                    <Textarea
                      id="biz-desc"
                      value={description}
                      maxLength={DESCRIPTION_MAX}
                      onChange={(e) => setDescription(e.target.value)}
                      className="min-h-[120px] resize-y border-slate-200 pr-16"
                    />
                    <span className="pointer-events-none absolute bottom-2 right-3 text-xs text-slate-400">
                      {descLen}/{DESCRIPTION_MAX}
                    </span>
                  </div>
                </div>
              </div>
            </section>
          </FormSectionCard>

          <FormSectionCard>
            <section className="space-y-5" aria-labelledby="biz-contact-heading">
              <SectionTitle>
                <span id="biz-contact-heading">Business Contact</span>
              </SectionTitle>
              <div className="space-y-4">
                <div className="space-y-2">
                  <ReqLabel htmlFor="biz-email">Email Address</ReqLabel>
                  <div className="flex items-center gap-2">
                    <Input
                      id="biz-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="h-11 flex-1 border-slate-200"
                    />
                    {verified ? <VerifiedBadge /> : null}
                  </div>
                </div>
                <div className="space-y-2">
                  <ReqLabel htmlFor="biz-phone">Phone Number</ReqLabel>
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                    <div className="flex h-11 shrink-0 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm font-medium text-slate-700">
                      <span className="text-lg leading-none" aria-hidden>
                        🇦🇪
                      </span>
                      +971
                    </div>
                    <div className="flex flex-1 items-center gap-2">
                      <Input
                        id="biz-phone"
                        value={digitsAfterUaeCode(phone)}
                        onChange={(e) => setPhone(`+971 ${e.target.value}`)}
                        className="h-11 flex-1 border-slate-200"
                        placeholder="55 222 3333"
                      />
                      {verified ? <VerifiedBadge /> : null}
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <ReqLabel htmlFor="biz-wa">WhatsApp Number</ReqLabel>
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                    <div className="flex h-11 shrink-0 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm font-medium text-slate-700">
                      <span className="text-lg leading-none" aria-hidden>
                        🇦🇪
                      </span>
                      +971
                    </div>
                    <div className="flex flex-1 items-center gap-2">
                      <Input
                        id="biz-wa"
                        value={digitsAfterUaeCode(whatsapp)}
                        onChange={(e) =>
                          setWhatsapp(`+971 ${e.target.value.replace(/\s+/g, " ")}`)
                        }
                        className="h-11 flex-1 border-slate-200"
                        placeholder="55 222 3333"
                      />
                      {verified ? <VerifiedBadge /> : null}
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <ReqLabel htmlFor="biz-web">Website</ReqLabel>
                  <div className="relative">
                    <LinkIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <Input
                      id="biz-web"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      className="h-11 border-slate-200 pl-10"
                      placeholder="https://"
                    />
                  </div>
                </div>
              </div>
            </section>
          </FormSectionCard>

          <FormSectionCard>
            <section className="space-y-5" aria-labelledby="biz-media-heading">
              <SectionTitle>
                <span id="biz-media-heading">Business Media</span>
              </SectionTitle>
              <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
                <div
                  className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-slate-200 to-slate-300 text-xl font-bold text-slate-700 ring-4 ring-slate-100 shadow-inner"
                  aria-hidden
                >
                  {row.initials}
                </div>
                <label className="flex min-h-[120px] w-full cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50/50 px-4 py-8 text-center transition hover:border-[#0052FF]/40 hover:bg-slate-50">
                  <CloudUpload className="h-9 w-9 text-[#0052FF]/70" aria-hidden />
                  <span className="mt-2 text-sm font-semibold text-slate-700">
                    Upload Logo
                  </span>
                  <span className="mt-1 max-w-xs text-xs text-slate-500">
                    JPG, PNG or SVG. Max size 2MB
                  </span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/svg+xml"
                    className="sr-only"
                  />
                </label>
              </div>
            </section>
          </FormSectionCard>
        </div>

        <div className="flex flex-col gap-6">
          <FormSectionCard>
            <section className="space-y-5" aria-labelledby="loc-heading">
              <SectionTitle>
                <span id="loc-heading">Location Details</span>
              </SectionTitle>
              <div className="space-y-4">
                <div className="space-y-2">
                  <ReqLabel htmlFor="loc-addr">Location / Address</ReqLabel>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <Input
                      id="loc-addr"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="h-11 border-slate-200 pl-10"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <ReqLabel htmlFor="loc-emirate">State / Emirate</ReqLabel>
                  <Input
                    id="loc-emirate"
                    value={stateEmirate}
                    onChange={(e) => setStateEmirate(e.target.value)}
                    className="h-11 border-slate-200"
                    placeholder="e.g. Dubai"
                  />
                </div>
                <div className="space-y-2">
                  <ReqLabel htmlFor="loc-country">Country</ReqLabel>
                  <SelectNative
                    id="loc-country"
                    className="h-11 border-slate-200"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                  >
                    {COUNTRIES.map((c) => (
                      <option key={c} value={c}>
                        {c === "United Arab Emirates" ? `🇦🇪 ${c}` : c}
                      </option>
                    ))}
                  </SelectNative>
                </div>
                <div className="space-y-2">
                  <ReqLabel htmlFor="loc-zip">ZIP / Postal Code</ReqLabel>
                  <Input
                    id="loc-zip"
                    value={zipPostal}
                    onChange={(e) => setZipPostal(e.target.value)}
                    className="h-11 border-slate-200"
                  />
                </div>
                <div className="space-y-2">
                  <ReqLabel htmlFor="loc-city">City</ReqLabel>
                  <Input
                    id="loc-city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="h-11 border-slate-200"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="loc-maps" className="text-slate-700">
                    Google Map Link
                  </Label>
                  <div className="relative">
                    <LinkIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <Input
                      id="loc-maps"
                      value={googleMapUrl}
                      onChange={(e) => setGoogleMapUrl(e.target.value)}
                      className="h-11 border-slate-200 pl-10"
                      placeholder="https://maps.google.com/..."
                    />
                  </div>
                </div>
              </div>
            </section>
          </FormSectionCard>

          <FormSectionCard>
            <section className="space-y-5" aria-labelledby="cred-heading">
              <SectionTitle>
                <span id="cred-heading">Business Credentials</span>
              </SectionTitle>
              <div className="space-y-4">
                <div className="space-y-2">
                  <ReqLabel htmlFor="cred-tl">Trade License Number</ReqLabel>
                  <Input
                    id="cred-tl"
                    value={tradeLicenseNumber}
                    onChange={(e) => setTradeLicenseNumber(e.target.value)}
                    className="h-11 border-slate-200"
                  />
                </div>
                <div className="space-y-2">
                  <ReqLabel htmlFor="cred-cr">Company Registration Number</ReqLabel>
                  <Input
                    id="cred-cr"
                    value={companyRegistrationNumber}
                    onChange={(e) => setCompanyRegistrationNumber(e.target.value)}
                    className="h-11 border-slate-200"
                  />
                </div>
                <div className="space-y-2">
                  <ReqLabel htmlFor="cred-exp">License Expiry Date</ReqLabel>
                  <Input
                    id="cred-exp"
                    type="date"
                    value={licenseExpiry}
                    onChange={(e) => setLicenseExpiry(e.target.value)}
                    className="h-11 border-slate-200"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cred-trn" className="text-slate-700">
                    Tax Registration Number (TRN)
                  </Label>
                  <Input
                    id="cred-trn"
                    value={taxRegistrationNumber}
                    onChange={(e) => setTaxRegistrationNumber(e.target.value)}
                    className="h-11 border-slate-200"
                  />
                </div>
              </div>
            </section>
          </FormSectionCard>

          <DocumentsBlock docs={initial.documents} />
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-sm sm:px-8 sm:py-5">
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end sm:gap-4">
          <Button
            type="button"
            variant="outline"
            className="border-slate-200 bg-white text-slate-800 hover:bg-slate-50 sm:min-w-[100px]"
            onClick={handleReset}
          >
            Reset
          </Button>
          <Button type="submit" className="bg-[#0052FF] text-white hover:bg-[#0046d6] sm:min-w-[140px]">
            Save Changes
          </Button>
        </div>
      </div>
    </form>
  );
}

function DocumentsBlock({ docs }: { docs: BusinessDocumentRow[] }) {
  return (
    <FormSectionCard>
      <section className="space-y-5" aria-labelledby="docs-heading">
        <SectionTitle>
          <span id="docs-heading">Business Documents</span>
        </SectionTitle>
      <ul className="space-y-3">
        {docs.map((d) => (
          <li
            key={d.id}
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/80 px-4 py-3"
          >
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-slate-900">{d.fileName}</p>
              <p className="text-xs text-slate-500">
                {d.sizeLabel} · {d.uploadedAt}
              </p>
            </div>
            <button
              type="button"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:border-slate-300 hover:text-[#0052FF]"
              aria-label={`Download ${d.fileName}`}
            >
              <Download className="h-4 w-4" />
            </button>
          </li>
        ))}
      </ul>
      <button
        type="button"
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-200 bg-slate-50/50 py-3 text-sm font-semibold text-[#0052FF] transition hover:border-[#0052FF]/40 hover:bg-[#0052FF]/5 sm:w-auto sm:px-6"
      >
        <CloudUpload className="h-4 w-4" aria-hidden />
        Upload New Document
      </button>
      </section>
    </FormSectionCard>
  );
}
