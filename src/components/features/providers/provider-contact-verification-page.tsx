"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Download,
  Globe,
  Link as LinkIcon,
  Mail,
  MapPin,
  Pencil,
  Phone,
  Plus,
  RefreshCw,
  FileText,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import type { VerificationChannelKey } from "@/lib/mock-providers";
import { getContactVerificationView, type ProviderRow } from "@/lib/mock-providers";

const PRIMARY = "#007bff";
const SUCCESS = "#28a745";

const MAIN_TABS = [
  "Contact Information",
  "Verification Details",
  "Documents",
  "Verification History",
] as const;

type MainTabId = (typeof MAIN_TABS)[number];

function CardShell({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "rounded-lg border border-[#e9ecef] bg-white p-6 shadow-sm sm:p-7",
        className
      )}
    >
      {children}
    </div>
  );
}

function UaeFlag({ className }: { className?: string }) {
  return (
    <span className={cn("text-base leading-none", className)} title="UAE" role="img" aria-label="UAE">
      🇦🇪
    </span>
  );
}

function VerifiedPill({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
        className
      )}
      style={{ color: SUCCESS, backgroundColor: `${SUCCESS}14`, border: `1px solid ${SUCCESS}33` }}
    >
      <CheckCircle2 className="h-3.5 w-3.5" style={{ color: SUCCESS }} aria-hidden />
      Verified
    </span>
  );
}

function ProfileStatusBlock({
  label,
  value,
  variant,
}: {
  label: string;
  value: string;
  variant: "verified" | "date";
}) {
  const isVerified = variant === "verified" && value === "Verified";
  return (
    <div className="flex min-w-[100px] flex-1 flex-col gap-1 rounded-lg border border-[#e9ecef] bg-[#f8f9fa] px-3 py-2.5 sm:min-w-[110px]">
      <p className="text-[11px] font-semibold uppercase tracking-wide text-[#6c757d]">{label}</p>
      {variant === "verified" ? (
        <div
          className="flex items-center gap-1 text-xs font-semibold"
          style={{ color: isVerified ? SUCCESS : "#856404" }}
        >
          <CheckCircle2
            className="h-3.5 w-3.5 shrink-0"
            style={{ color: isVerified ? SUCCESS : "#ced4da" }}
            aria-hidden
          />
          {value}
        </div>
      ) : (
        <p className="text-xs font-semibold text-[#212529]">{value}</p>
      )}
    </div>
  );
}

export function ProviderContactVerificationPage({ row }: { row: ProviderRow }) {
  const vm = React.useMemo(() => getContactVerificationView(row), [row]);
  const [mainTab, setMainTab] = React.useState<MainTabId>("Contact Information");
  const [contactNote, setContactNote] = React.useState("");
  const [editContact, setEditContact] = React.useState(false);

  const displayName = vm.businessName;
  const active = vm.status === "Active";
  const chVerified = (k: VerificationChannelKey) =>
    vm.verified && ["email", "phone", "whatsapp", "website"].includes(k);

  const linkStyle = { color: PRIMARY };

  return (
    <div className="mx-auto w-full max-w-[1535px] space-y-6 pb-10">
      <nav
        className="flex flex-wrap items-center gap-1 text-xs text-[#6c757d] sm:text-sm"
        aria-label="Breadcrumb"
      >
        <Link href="/admin/dashboard" className="font-medium transition hover:opacity-80" style={{ color: PRIMARY }}>
          Dashboard
        </Link>
        <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#dee2e6]" aria-hidden />
        <Link href="/admin/providers" className="font-medium transition hover:opacity-80" style={{ color: PRIMARY }}>
          Providers
        </Link>
        <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#dee2e6]" aria-hidden />
        <Link href="/admin/providers" className="font-medium transition hover:opacity-80" style={{ color: PRIMARY }}>
          All Providers
        </Link>
        <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#dee2e6]" aria-hidden />
        <span className="font-medium text-[#495057]">{displayName}</span>
        <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#dee2e6]" aria-hidden />
        <span className="font-semibold text-[#212529]">Contacts &amp; Verification</span>
      </nav>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <h1 className="text-2xl font-bold tracking-tight text-[#212529] sm:text-3xl lg:text-[2rem]">
          Contacts &amp; Verification
        </h1>
        <Button
          variant="outline"
          size="sm"
          className="shrink-0 gap-2 border-[#dee2e6] bg-white text-[#495057] hover:bg-[#f8f9fa]"
          asChild
        >
          <Link href={`/admin/providers/${row.id}`}>
            <ArrowLeft className="h-4 w-4" />
            Back to Profile
          </Link>
        </Button>
      </div>

      <CardShell className="p-6 sm:p-8">
        <div className="flex flex-col gap-8 xl:flex-row xl:items-start xl:justify-between">
          <div className="flex min-w-0 gap-4">
            <div
              className="flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-full text-lg font-bold text-[#495057] ring-4 ring-[#f8f9fa]"
              style={{
                background: "linear-gradient(145deg, #e9ecef 0%, #ced4da 100%)",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.6)",
              }}
            >
              {row.initials}
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-bold text-[#212529]">{displayName}</h2>
                <span
                  className={cn(
                    "inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold",
                    active ? "" : "bg-[#e9ecef] text-[#495057]"
                  )}
                  style={
                    active
                      ? {
                          color: SUCCESS,
                          backgroundColor: `${SUCCESS}18`,
                          border: `1px solid ${SUCCESS}40`,
                        }
                      : undefined
                  }
                >
                  {vm.status}
                </span>
              </div>
              <div className="mt-3 space-y-2 text-sm text-[#495057]">
                <p className="flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-[#adb5bd]" aria-hidden />
                  <span className="truncate">{vm.email}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-[#adb5bd]" aria-hidden />
                  {vm.phone}
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0 text-[#adb5bd]" aria-hidden />
                  {vm.city}, {vm.country}
                </p>
              </div>
            </div>
          </div>

          <div className="flex w-full flex-wrap gap-2 xl:max-w-[720px] xl:justify-end">
            {(
              [
                ["email", "Email"],
                ["phone", "Phone"],
                ["whatsapp", "WhatsApp"],
                ["website", "Website"],
              ] as const
            ).map(([key, label]) => {
              const ok = chVerified(key as VerificationChannelKey);
              return (
                <ProfileStatusBlock
                  key={key}
                  label={label}
                  value={ok ? "Verified" : "Pending"}
                  variant="verified"
                />
              );
            })}
            <div className="flex min-w-[100px] flex-1 flex-col gap-1 rounded-lg border border-[#e9ecef] bg-[#f8f9fa] px-3 py-2.5 sm:min-w-[120px]">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-[#6c757d]">
                <Calendar className="h-3 w-3 shrink-0 text-[#adb5bd]" aria-hidden />
                Member Since
              </p>
              <p className="text-xs font-semibold text-[#212529]">{vm.memberSince}</p>
            </div>
            <div className="flex min-w-[100px] flex-1 flex-col gap-1 rounded-lg border border-[#e9ecef] bg-[#f8f9fa] px-3 py-2.5 sm:min-w-[120px]">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-[#6c757d]">
                <RefreshCw className="h-3 w-3 shrink-0 text-[#adb5bd]" aria-hidden />
                Last Updated
              </p>
              <p className="text-xs font-semibold text-[#212529]">{vm.lastUpdated}</p>
            </div>
          </div>
        </div>
      </CardShell>

      <div className="border-b border-[#dee2e6] bg-white px-1">
        <nav className="-mb-px flex gap-0 overflow-x-auto" aria-label="Contact sections">
          {MAIN_TABS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setMainTab(t)}
              className={cn(
                "whitespace-nowrap border-b-2 px-4 py-3 text-sm font-semibold transition",
                mainTab === t
                  ? "border-[#007bff] text-[#007bff]"
                  : "border-transparent text-[#6c757d] hover:border-[#dee2e6] hover:text-[#495057]"
              )}
            >
              {t}
            </button>
          ))}
        </nav>
      </div>

      <div
        key={mainTab}
        className="animate-in fade-in slide-in-from-bottom-2 duration-300 ease-out"
      >
        {mainTab === "Contact Information" ? (
          <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
            <div className="space-y-6 lg:col-span-7">
              <CardShell>
                <div className="mb-5 flex items-center justify-between gap-3 border-b border-[#e9ecef] pb-4">
                  <h3 className="text-base font-bold text-[#212529]">Contact Information</h3>
                  <button
                    type="button"
                    onClick={() => setEditContact((e) => !e)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold transition hover:opacity-80"
                    style={{ color: PRIMARY }}
                  >
                    <Pencil className="h-4 w-4" aria-hidden />
                    {editContact ? "Done" : "Edit"}
                  </button>
                </div>
                <dl className="space-y-0 divide-y divide-[#e9ecef]">
                  <ContactRow
                    label="Email Address"
                    verified={chVerified("email")}
                    edit={editContact}
                    value={vm.email}
                    valueContent={
                      editContact ? undefined : (
                        <a
                          href={`mailto:${vm.email}`}
                          className="font-medium hover:underline"
                          style={linkStyle}
                        >
                          {vm.email}
                        </a>
                      )
                    }
                  />
                  <ContactRow
                    label="Phone Number"
                    verified={chVerified("phone")}
                    edit={editContact}
                    value={vm.phone}
                    valueContent={
                      editContact ? undefined : (
                        <span className="inline-flex items-center gap-2 font-medium text-[#212529]">
                          <UaeFlag />
                          {vm.phone}
                        </span>
                      )
                    }
                  />
                  <ContactRow
                    label="WhatsApp Number"
                    verified={chVerified("whatsapp")}
                    edit={editContact}
                    value={vm.whatsappDisplay}
                    valueContent={
                      editContact ? undefined : (
                        <span className="inline-flex items-center gap-2 font-medium text-[#212529]">
                          <UaeFlag />
                          {vm.whatsappDisplay}
                        </span>
                      )
                    }
                  />
                  <ContactRow
                    label="Website"
                    verified={chVerified("website")}
                    edit={editContact}
                    value={vm.website}
                    isUrl
                  />
                  <ContactRow
                    label="Google Map Link"
                    verified={false}
                    edit={editContact}
                    value={vm.googleMapUrl}
                    hideVerifiedBadge
                    valueContent={
                      editContact ? undefined : (
                        <a
                          href={vm.googleMapUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-start gap-2 break-all text-sm font-medium hover:underline"
                          style={linkStyle}
                        >
                          <LinkIcon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                          {vm.googleMapUrl}
                        </a>
                      )
                    }
                  />
                </dl>
              </CardShell>

              <DocumentsTableCard vm={vm} />

              <HistoryTableCard vm={vm} />
            </div>

            <div className="space-y-6 lg:col-span-5">
              <CardShell>
                <h3 className="mb-5 border-b border-[#e9ecef] pb-4 text-base font-bold text-[#212529]">
                  Verification Status
                </h3>
                <ul className="space-y-0 divide-y divide-[#e9ecef]">
                  {(
                    [
                      ["email", "Email Verification", vm.verifiedAt.email],
                      ["phone", "Phone Verification", vm.verifiedAt.phone],
                      ["whatsapp", "WhatsApp Verification", vm.verifiedAt.whatsapp],
                      ["website", "Website Verification", vm.verifiedAt.website],
                    ] as const
                  ).map(([key, label, at]) => {
                    const ok = chVerified(key as VerificationChannelKey);
                    return (
                      <li
                        key={key}
                        className="flex flex-col gap-1 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <span className="flex flex-wrap items-center gap-2 text-sm font-medium text-[#212529]">
                          <CheckCircle2
                            className="h-4 w-4 shrink-0"
                            style={{ color: ok ? SUCCESS : "#ced4da" }}
                            aria-hidden
                          />
                          {label}
                          <span className="text-xs font-semibold" style={{ color: ok ? SUCCESS : "#856404" }}>
                            {ok ? "Verified" : "Pending"}
                          </span>
                        </span>
                        {ok ? (
                          <span className="text-xs text-[#6c757d]">{at}</span>
                        ) : (
                          <span className="text-xs text-[#adb5bd]">—</span>
                        )}
                      </li>
                    );
                  })}
                </ul>
                <button
                  type="button"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md border border-[#ced4da] bg-white px-4 py-2.5 text-sm font-semibold text-[#495057] shadow-sm transition hover:bg-[#f8f9fa] sm:w-auto"
                >
                  <RefreshCw className="h-4 w-4 text-[#6c757d]" aria-hidden />
                  Request Re-Verification
                </button>
              </CardShell>

              <CardShell>
                <h3 className="mb-4 text-base font-bold text-[#212529]">Contact Notes</h3>
                <Textarea
                  placeholder="Add a note about contact or verification..."
                  value={contactNote}
                  onChange={(e) => setContactNote(e.target.value)}
                  className="min-h-[140px] resize-y border-[#ced4da] text-[#212529] placeholder:text-[#adb5bd]"
                />
                <div className="mt-4 flex justify-end">
                  <Button
                    type="button"
                    className="rounded-md px-5 font-semibold text-white shadow-sm hover:opacity-95"
                    style={{ backgroundColor: PRIMARY }}
                  >
                    Save Note
                  </Button>
                </div>
              </CardShell>
            </div>
          </div>
        ) : null}

        {mainTab === "Verification Details" ? (
          <CardShell>
            <h3 className="mb-5 border-b border-[#e9ecef] pb-4 text-base font-bold text-[#212529]">
              Verification Details
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <DetailRead label="Trade License Number" value={vm.tradeLicenseNumber} />
              <DetailRead label="Company Registration" value={vm.companyRegistrationNumber} />
              <DetailRead label="License Expiry" value={vm.licenseExpiry} />
              <DetailRead label="Tax Registration (TRN)" value={vm.taxRegistrationNumber} />
              <DetailRead label="Provider ID" value={vm.providerCode} />
              <DetailRead
                label="Verification status"
                value={vm.verified ? "Fully verified" : "Pending review"}
              />
            </div>
          </CardShell>
        ) : null}

        {mainTab === "Documents" ? (
          <DocumentsTableCard vm={vm} />
        ) : null}

        {mainTab === "Verification History" ? <HistoryTableCard vm={vm} /> : null}
      </div>
    </div>
  );
}

function ContactRow({
  label,
  verified,
  edit,
  value,
  isUrl,
  valueContent,
  hideVerifiedBadge,
}: {
  label: string;
  verified: boolean;
  edit: boolean;
  value: string;
  isUrl?: boolean;
  valueContent?: React.ReactNode;
  hideVerifiedBadge?: boolean;
}) {
  const showPill = verified && !edit && !hideVerifiedBadge;
  return (
    <div
      className={cn(
        "grid gap-3 py-4 sm:items-center sm:gap-4",
        hideVerifiedBadge
          ? "sm:grid-cols-[minmax(120px,180px)_1fr]"
          : "sm:grid-cols-[minmax(120px,180px)_1fr_auto]"
      )}
    >
      <dt className="text-xs font-medium text-[#6c757d]">{label}</dt>
      <dd className="min-w-0 font-medium text-[#212529]">
        {edit ? (
          <Input defaultValue={value} className="max-w-lg border-[#ced4da]" />
        ) : valueContent ? (
          valueContent
        ) : isUrl ? (
          <a
            href={value}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:underline"
            style={{ color: PRIMARY }}
          >
            <Globe className="h-4 w-4 shrink-0" aria-hidden />
            {value.replace(/^https?:\/\//, "")}
          </a>
        ) : (
          <span>{value}</span>
        )}
      </dd>
      {!hideVerifiedBadge ? (
        <dd className="flex justify-start sm:justify-end">
          {showPill ? <VerifiedPill /> : <span className="hidden sm:block sm:w-[88px]" />}
        </dd>
      ) : null}
    </div>
  );
}

function DetailRead({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-[#e9ecef] bg-[#f8f9fa] px-4 py-3">
      <p className="text-xs font-medium text-[#6c757d]">{label}</p>
      <p className="mt-1 text-sm font-semibold text-[#212529]">{value}</p>
    </div>
  );
}

type Vm = ReturnType<typeof getContactVerificationView>;

function DocumentsTableCard({ vm }: { vm: Vm }) {
  return (
    <CardShell className="overflow-hidden p-0">
      <div className="border-b border-[#e9ecef] px-6 py-4">
        <h3 className="text-base font-bold text-[#212529]">Verification Documents</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-[#e9ecef] bg-[#f8f9fa] text-xs font-semibold uppercase tracking-wide text-[#6c757d]">
              <th className="px-6 py-3 font-semibold">Document Name</th>
              <th className="px-3 py-3 font-semibold">Document Type</th>
              <th className="px-3 py-3 font-semibold">File</th>
              <th className="px-3 py-3 font-semibold">Uploaded On</th>
              <th className="px-3 py-3 font-semibold">Status</th>
              <th className="px-6 py-3 text-right font-semibold">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e9ecef]">
            {vm.verificationDocumentRows.map((r) => (
              <tr key={r.id} className="bg-white hover:bg-[#f8f9fa]/80">
                <td className="px-6 py-3.5 font-semibold text-[#212529]">{r.name}</td>
                <td className="px-3 py-3.5 text-[#495057]">{r.docType}</td>
                <td className="px-3 py-3.5">
                  <button
                    type="button"
                    className="inline-flex items-center gap-2 font-medium hover:underline"
                    style={{ color: PRIMARY }}
                  >
                    <FileText className="h-4 w-4 shrink-0 text-[#dc3545]" aria-hidden />
                    {r.fileName}
                  </button>
                </td>
                <td className="px-3 py-3.5 text-[#495057]">{r.uploadedOn}</td>
                <td className="px-3 py-3.5">
                  {r.verified ? (
                    <span
                      className="inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold"
                      style={{
                        color: SUCCESS,
                        backgroundColor: `${SUCCESS}14`,
                        border: `1px solid ${SUCCESS}33`,
                      }}
                    >
                      Verified
                    </span>
                  ) : (
                    <span className="text-xs font-medium text-[#856404]">Pending</span>
                  )}
                </td>
                <td className="px-6 py-3.5 text-right">
                  <button
                    type="button"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#dee2e6] bg-white text-[#495057] shadow-sm transition hover:border-[#ced4da] hover:text-[#007bff]"
                    aria-label={`Download ${r.fileName}`}
                  >
                    <Download className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="border-t border-[#e9ecef] px-6 py-4">
        <button
          type="button"
          className="inline-flex items-center gap-2 text-sm font-semibold transition hover:opacity-80"
          style={{ color: PRIMARY }}
        >
          <Plus className="h-4 w-4" aria-hidden />
          Upload New Document
        </button>
      </div>
    </CardShell>
  );
}

function HistoryTableCard({ vm }: { vm: Vm }) {
  return (
    <CardShell className="overflow-hidden p-0">
      <div className="border-b border-[#e9ecef] px-6 py-4">
        <h3 className="text-base font-bold text-[#212529]">Verification History</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-[#e9ecef] bg-[#f8f9fa] text-xs font-semibold uppercase tracking-wide text-[#6c757d]">
              <th className="px-6 py-3 font-semibold">Action</th>
              <th className="px-3 py-3 font-semibold">Performed By</th>
              <th className="px-3 py-3 font-semibold">Details</th>
              <th className="px-6 py-3 font-semibold">Date &amp; Time</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e9ecef]">
            {vm.verificationHistory.map((h, i) => (
              <tr key={i} className="bg-white hover:bg-[#f8f9fa]/80">
                <td className="px-6 py-3.5 font-semibold text-[#212529]">{h.action}</td>
                <td className="px-3 py-3.5 text-[#495057]">{h.performedBy}</td>
                <td className="max-w-md px-3 py-3.5 text-[#495057]">{h.details}</td>
                <td className="whitespace-nowrap px-6 py-3.5 text-[#495057]">{h.dateTime}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </CardShell>
  );
}
