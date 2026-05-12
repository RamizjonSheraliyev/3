"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { LucideIcon } from "lucide-react";
import {
  ArrowLeft,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  Facebook,
  FileText,
  Hash,
  Instagram,
  LayoutGrid,
  Linkedin,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  RefreshCw,
  Twitter,
  Globe,
  Activity,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  getProviderProfile,
  type ProviderProfileDetail,
  type ProviderRow,
} from "@/lib/mock-providers";

const TABS = [
  "Overview",
  "Business Information",
  "Contact & Verification",
  "Statistics",
  "Documents",
  "Activity Log",
] as const;

type TabId = (typeof TABS)[number];

function StatTile({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex min-w-0 items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/90 px-3 py-2.5">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#0052FF] shadow-sm ring-1 ring-slate-100">
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-slate-500">{label}</p>
        <p className="truncate text-sm font-semibold text-slate-900">{value}</p>
      </div>
    </div>
  );
}

function SectionCard({
  title,
  children,
  className,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-xl border border-slate-200 bg-white p-5 shadow-sm",
        className
      )}
    >
      <h3 className="mb-4 text-sm font-bold text-slate-900">{title}</h3>
      {children}
    </div>
  );
}

function Field({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
        {label}
      </p>
      <div className="text-sm text-slate-900">{value}</div>
    </div>
  );
}

function VerifiedPill() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-100">
      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden />
      Verified
    </span>
  );
}

function SocialLink({
  href,
  label,
  icon: Icon,
}: {
  href: string;
  label: string;
  icon: LucideIcon;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-between gap-2 rounded-lg border border-slate-100 bg-slate-50/50 px-3 py-2 text-sm transition hover:border-slate-200 hover:bg-slate-50"
    >
      <span className="flex items-center gap-2 text-slate-700">
        <Icon className="h-4 w-4 shrink-0 text-[#0052FF]" aria-hidden />
        {label}
      </span>
      <span className="truncate text-xs font-medium text-[#0052FF] underline-offset-2 hover:underline">
        {href.replace(/^https?:\/\/(www\.)?/, "").slice(0, 28)}
        {href.length > 32 ? "…" : ""}
      </span>
    </a>
  );
}

function statusStyles(status: ProviderProfileDetail["status"]) {
  if (status === "Active") return "bg-emerald-50 text-emerald-800 ring-emerald-100";
  if (status === "Pending") return "bg-amber-50 text-amber-900 ring-amber-100";
  return "bg-rose-50 text-rose-800 ring-rose-100";
}

function OverviewPanels({ p }: { p: ProviderProfileDetail }) {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      <div className="space-y-5">
        <SectionCard title="About Provider">
          <p className="text-sm leading-relaxed text-slate-600">{p.about}</p>
        </SectionCard>
        <SectionCard title="Tags">
          <div className="flex flex-wrap gap-2">
            {p.tags.map((t) => (
              <span
                key={t}
                className="rounded-full bg-[#0052FF]/10 px-3 py-1 text-xs font-semibold text-[#0052FF]"
              >
                {t}
              </span>
            ))}
          </div>
        </SectionCard>
        <SectionCard title="Working Hours">
          <p className="mb-3 text-xs text-slate-500">
            Open 24 hours:{" "}
            <span className="font-semibold text-slate-800">{p.open24Hours ? "Yes" : "No"}</span>
          </p>
          <ul className="space-y-2">
            {p.workingHours.map((w) => (
              <li
                key={w.day}
                className="flex items-center justify-between gap-2 text-sm text-slate-700"
              >
                <span className="text-slate-500">{w.day}</span>
                <span className="font-medium text-slate-900">{w.range}</span>
              </li>
            ))}
          </ul>
        </SectionCard>
      </div>

      <div className="space-y-5">
        <SectionCard title="Business Information">
          <div className="grid gap-4 sm:grid-cols-1">
            <Field label="Business name" value={p.businessName} />
            <Field label="Type" value={p.businessType} />
            <Field label="Category" value={p.category} />
            <Field label="Address" value={p.address} />
            <Field label="Country" value={p.country} />
            <Field label="City" value={p.city} />
            <Field
              label="Description"
              value={<p className="leading-relaxed">{p.longDescription}</p>}
            />
          </div>
        </SectionCard>
      </div>

      <div className="space-y-5">
        <SectionCard title="Contact & Verification">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 py-2.5">
              <span className="text-sm text-slate-600">Email</span>
              <span className="flex items-center gap-2 text-sm font-medium text-slate-900">
                <span className="truncate">{p.email}</span>
                {p.verified ? <VerifiedPill /> : null}
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 py-2.5">
              <span className="text-sm text-slate-600">Phone</span>
              <span className="flex items-center gap-2 text-sm font-medium text-slate-900">
                {p.phone}
                {p.verified ? <VerifiedPill /> : null}
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 py-2.5">
              <span className="text-sm text-slate-600">WhatsApp</span>
              <span className="text-sm font-medium text-slate-900">+{p.whatsapp}</span>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 py-2.5">
              <span className="text-sm text-slate-600">Website</span>
              <a
                href={p.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-[#0052FF] underline-offset-2 hover:underline"
              >
                {p.website.replace(/^https?:\/\//, "")}
              </a>
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Social media links">
          <div className="space-y-2">
            <SocialLink href={p.facebookUrl} label="Facebook" icon={Facebook} />
            <SocialLink href={p.instagramUrl} label="Instagram" icon={Instagram} />
            <SocialLink href={p.twitterUrl} label="Twitter / X" icon={Twitter} />
            <SocialLink href={p.linkedinUrl} label="LinkedIn" icon={Linkedin} />
          </div>
        </SectionCard>
      </div>
    </div>
  );
}

function ProfileBody({
  profile,
  tab,
  onTabSelect,
}: {
  profile: ProviderProfileDetail;
  tab: TabId;
  onTabSelect: (t: TabId) => void;
}) {
  return (
    <>
      <div className="rounded-2xl border border-slate-200/90 bg-gradient-to-b from-white to-slate-50/80 p-5 shadow-sm">
        <div className="flex flex-col gap-8 xl:flex-row xl:items-start xl:justify-between xl:gap-10">
          <div className="flex min-w-0 gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-slate-200 to-slate-300 text-lg font-bold text-slate-700 ring-4 ring-white shadow-md">
              {profile.initials}
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-bold text-slate-900">{profile.name}</h2>
                <span
                  className={cn(
                    "inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1",
                    statusStyles(profile.status)
                  )}
                >
                  {profile.status}
                </span>
              </div>
              <div className="mt-3 grid gap-1.5 text-sm text-slate-600 sm:grid-cols-[auto_1fr] sm:gap-x-6">
                <span className="flex items-center gap-2 text-slate-500">
                  <Mail className="h-4 w-4 shrink-0 text-slate-400" />
                  {profile.email}
                </span>
                <span className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-slate-400" />
                  {profile.phone}
                </span>
                <span className="flex items-center gap-2 sm:col-span-2">
                  <Globe className="h-4 w-4 shrink-0 text-slate-400" />
                  <a
                    href={profile.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="truncate font-medium text-[#0052FF] hover:underline"
                  >
                    {profile.website}
                  </a>
                </span>
                <span className="flex items-center gap-2 sm:col-span-2">
                  <MapPin className="h-4 w-4 shrink-0 text-slate-400" />
                  {profile.city}, {profile.country}
                </span>
                <span className="flex items-center gap-2 sm:col-span-2">
                  <Building2 className="h-4 w-4 shrink-0 text-slate-400" />
                  {profile.category}
                </span>
              </div>
            </div>
          </div>

          <div className="grid w-full min-w-0 grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
            <StatTile icon={LayoutGrid} label="Listings" value={profile.listings} />
            <StatTile icon={MessageSquare} label="Reviews" value={profile.reviews} />
            <StatTile icon={Calendar} label="Bookings" value={profile.bookings} />
            <StatTile icon={Clock} label="Member since" value={profile.memberSince} />
            <StatTile icon={RefreshCw} label="Last updated" value={profile.lastUpdated} />
            <StatTile icon={Hash} label="Provider ID" value={profile.providerCode} />
          </div>
        </div>
      </div>

      <div className="mt-8 border-b border-slate-200">
        <nav
          className="-mb-px flex gap-1 overflow-x-auto pb-px"
          aria-label="Profile sections"
        >
          {TABS.map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => onTabSelect(id)}
              className={cn(
                "whitespace-nowrap border-b-2 px-3 py-2.5 text-sm font-semibold transition",
                tab === id
                  ? "border-[#0052FF] text-[#0052FF]"
                  : "border-transparent text-slate-500 hover:border-slate-200 hover:text-slate-800"
              )}
            >
              {id}
            </button>
          ))}
        </nav>
      </div>

      <div className="relative mt-8 min-h-[200px] overflow-hidden pb-4">
        <div
          key={tab}
          className="animate-in fade-in slide-in-from-bottom-2 duration-300 ease-out fill-mode-both"
        >
          {tab === "Overview" ? <OverviewPanels p={profile} /> : null}

          {tab === "Contact & Verification" ? (
          <div className="grid gap-5 lg:grid-cols-2">
            <SectionCard title="Contact">
              <div className="space-y-3 text-sm">
                <div className="flex justify-between gap-2 border-b border-slate-100 py-2">
                  <span className="text-slate-500">Email</span>
                  <span className="font-medium text-slate-900">{profile.email}</span>
                </div>
                <div className="flex justify-between gap-2 border-b border-slate-100 py-2">
                  <span className="text-slate-500">Phone</span>
                  <span className="font-medium text-slate-900">{profile.phone}</span>
                </div>
                <div className="flex justify-between gap-2 border-b border-slate-100 py-2">
                  <span className="text-slate-500">WhatsApp</span>
                  <span className="font-medium text-slate-900">+{profile.whatsapp}</span>
                </div>
                <div className="flex justify-between gap-2 py-2">
                  <span className="text-slate-500">Website</span>
                  <a
                    href={profile.website}
                    className="font-semibold text-[#0052FF] hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {profile.website}
                  </a>
                </div>
              </div>
            </SectionCard>
            <SectionCard title="Verification">
              <ul className="space-y-3 text-sm">
                <li className="flex items-center justify-between gap-2">
                  <span className="text-slate-600">Email verification</span>
                  {profile.verified ? (
                    <VerifiedPill />
                  ) : (
                    <span className="text-xs font-medium text-amber-700">Pending</span>
                  )}
                </li>
                <li className="flex items-center justify-between gap-2">
                  <span className="text-slate-600">Phone verification</span>
                  {profile.verified ? (
                    <VerifiedPill />
                  ) : (
                    <span className="text-xs font-medium text-amber-700">Pending</span>
                  )}
                </li>
              </ul>
            </SectionCard>
          </div>
        ) : null}

        {tab === "Statistics" ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatTile icon={LayoutGrid} label="Active listings" value={profile.listings} />
            <StatTile icon={MessageSquare} label="Total reviews" value={profile.reviews} />
            <StatTile icon={Calendar} label="Bookings (all time)" value={profile.bookings} />
            <StatTile icon={Activity} label="Status" value={profile.status} />
          </div>
        ) : null}

        {tab === "Documents" ? (
          <SectionCard title="Documents">
            <div className="flex flex-col items-center justify-center gap-2 py-10 text-center">
              <FileText className="h-10 w-10 text-slate-300" aria-hidden />
              <p className="text-sm font-medium text-slate-700">No documents in this view</p>
              <p className="max-w-sm text-xs text-slate-500">
                Trade license, insurance, and uploads will appear here when connected to storage.
              </p>
            </div>
          </SectionCard>
        ) : null}

        {tab === "Activity Log" ? (
          <SectionCard title="Recent activity">
            <ul className="space-y-3">
              {[
                { t: "Profile updated", d: profile.lastUpdated },
                { t: "Review milestone reached", d: profile.memberSince },
                { t: "Listing published", d: profile.lastUpdated },
              ].map((a) => (
                <li
                  key={a.t}
                  className="flex items-start gap-3 rounded-lg border border-slate-100 bg-slate-50/50 px-3 py-2.5 text-sm"
                >
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-[#0052FF] shadow-sm ring-1 ring-slate-100">
                    <Activity className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-semibold text-slate-900">{a.t}</p>
                    <p className="text-xs text-slate-500">{a.d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </SectionCard>
          ) : null}
        </div>
      </div>
    </>
  );
}

export function ProviderProfileViewPage({ row }: { row: ProviderRow }) {
  const router = useRouter();
  const pathname = usePathname() ?? "";
  const [tab, setTab] = React.useState<TabId>("Overview");
  const profile = React.useMemo(() => getProviderProfile(row), [row]);

  const onTabSelect = React.useCallback(
    (t: TabId) => {
      if (t === "Business Information") {
        router.push(`/admin/providers/${row.id}/business`);
        return;
      }
      if (t === "Contact & Verification") {
        router.push(`/admin/providers/${row.id}/contacts`);
        return;
      }
      setTab(t);
      if (pathname.includes("?")) {
        router.replace(pathname.split("?")[0], { scroll: false });
      }
    },
    [pathname, router, row.id]
  );

  return (
    <div className="mx-auto max-w-[1600px] space-y-6">
      <nav
        className="flex flex-wrap items-center gap-1 text-xs text-slate-500 sm:text-sm"
        aria-label="Breadcrumb"
      >
        <Link
          href="/admin/dashboard"
          className="font-medium transition hover:text-[#0052FF]"
        >
          Dashboard
        </Link>
        <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
        <Link href="/admin/providers" className="font-medium transition hover:text-[#0052FF]">
          Providers
        </Link>
        <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
        <Link href="/admin/providers" className="font-medium transition hover:text-[#0052FF]">
          All Providers
        </Link>
        <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
        <span className="font-semibold text-slate-800">{profile.name}</span>
      </nav>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          View Provider Profile
        </h1>
        <Button variant="outline" size="sm" className="shrink-0 gap-2 border-slate-200" asChild>
          <Link href="/admin/providers">
            <ArrowLeft className="h-4 w-4" />
            Back to Providers
          </Link>
        </Button>
      </div>

      <ProfileBody profile={profile} tab={tab} onTabSelect={onTabSelect} />
    </div>
  );
}
