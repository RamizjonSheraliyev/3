"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  MoreHorizontal,
  X,
  User,
  Pencil,
  LayoutGrid,
  MessageSquareQuote,
  Calendar,
  CirclePause,
  ShieldCheck,
  CircleSlash,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { getProviderProfile, type ProviderRow } from "@/lib/mock-providers";

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h4 className="px-1 text-sm font-bold text-[#0052FF]">{children}</h4>
  );
}

function QuickActionRow({
  icon: Icon,
  iconBg,
  title,
  subtitle,
  onSelect,
}: {
  icon: React.ComponentType<{ className?: string }>;
  iconBg: string;
  title: string;
  subtitle: string;
  onSelect?: () => void;
}) {
  return (
    <DropdownMenuItem
      className={cn(
        "cursor-pointer rounded-lg p-0 focus:bg-slate-50 data-[highlighted]:bg-slate-50"
      )}
      onSelect={() => {
        onSelect?.();
      }}
    >
      <div className="flex w-full items-start gap-3 px-3 py-2.5">
        <div
          className={cn(
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg",
            iconBg
          )}
        >
          <Icon className="h-5 w-5 text-[#1e40af]" />
        </div>
        <div className="min-w-0 flex-1 text-left">
          <p className="text-sm font-bold text-[#0f2744]">{title}</p>
          <p className="mt-0.5 text-xs leading-snug text-slate-500">{subtitle}</p>
        </div>
      </div>
    </DropdownMenuItem>
  );
}

function StatusActionRow({
  icon: Icon,
  iconWrapClass,
  iconClass,
  titleClass,
  subtitleClass,
  title,
  subtitle,
}: {
  icon: React.ComponentType<{ className?: string }>;
  iconWrapClass: string;
  iconClass: string;
  titleClass: string;
  subtitleClass: string;
  title: string;
  subtitle: string;
}) {
  return (
    <DropdownMenuItem
      className={cn(
        "cursor-pointer rounded-lg p-0 focus:bg-slate-50 data-[highlighted]:bg-slate-50"
      )}
    >
      <div className="flex w-full items-start gap-3 px-3 py-2.5">
        <div
          className={cn(
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg",
            iconWrapClass
          )}
        >
          <Icon className={cn("h-5 w-5", iconClass)} />
        </div>
        <div className="min-w-0 flex-1 text-left">
          <p className={cn("text-sm font-bold", titleClass)}>{title}</p>
          <p className={cn("mt-0.5 text-xs leading-snug", subtitleClass)}>{subtitle}</p>
        </div>
      </div>
    </DropdownMenuItem>
  );
}

export function ProviderActionsDropdown({ row }: { row: ProviderRow }) {
  const router = useRouter();
  const [open, setOpen] = React.useState(false);

  const statusBadge =
    row.status === "Active"
      ? "bg-emerald-100 text-emerald-800"
      : row.status === "Pending"
        ? "bg-amber-100 text-amber-900"
        : "bg-rose-100 text-rose-800";

  return (
    <>
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="h-9 w-9" type="button" aria-label="Open actions">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        side="right"
        align="start"
        sideOffset={8}
        collisionPadding={16}
        className={cn(
          "w-[min(calc(100vw-2rem),380px)] overflow-hidden rounded-xl border border-slate-200/90 bg-white p-0 shadow-xl",
          "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0"
        )}
      >
        <div className="border-b border-slate-100 px-4 pb-3 pt-3">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-base font-bold text-[#0f2744]">Actions</h3>
            <button
              type="button"
              className="rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              aria-label="Close"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setOpen(false);
              }}
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-4 flex gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-slate-200 to-slate-300 text-sm font-bold text-slate-700 ring-2 ring-white shadow-sm">
              {row.initials}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-bold text-[#0052FF]">{row.name}</p>
              <p className="truncate text-sm text-slate-500">{row.email}</p>
              <span
                className={cn(
                  "mt-1.5 inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                  statusBadge
                )}
              >
                {row.status}
              </span>
            </div>
          </div>
        </div>

        <div className="max-h-[min(70vh,520px)] overflow-y-auto px-2 py-3">
          <div className="space-y-1">
            <SectionTitle>Quick Actions</SectionTitle>
            <div className="mt-2 space-y-0.5">
              <QuickActionRow
                icon={User}
                iconBg="bg-blue-50"
                title="View Profile"
                subtitle="View provider public profile"
                onSelect={() => {
                  setOpen(false);
                  router.push(`/admin/providers/${row.id}`);
                }}
              />
              <QuickActionRow
                icon={Pencil}
                iconBg="bg-blue-50"
                title="Edit Provider"
                subtitle="Update provider information"
              />
              <QuickActionRow
                icon={LayoutGrid}
                iconBg="bg-blue-50"
                title="Manage Listings"
                subtitle={`View and manage listings (${row.listings})`}
                onSelect={() => {
                  setOpen(false);
                  router.push(`/admin/providers/${row.id}/listings`);
                }}
              />
              <QuickActionRow
                icon={MessageSquareQuote}
                iconBg="bg-blue-50"
                title="Manage Reviews"
                subtitle={`View and manage reviews (${row.reviews})`}
                onSelect={() => {
                  setOpen(false);
                  router.push(`/admin/providers/${row.id}/reviews`);
                }}
              />
              <QuickActionRow
                icon={Calendar}
                iconBg="bg-blue-50"
                title="Manage Bookings"
                subtitle={`View and manage bookings (${getProviderProfile(row).bookings})`}
                onSelect={() => {
                  setOpen(false);
                  router.push(`/admin/providers/${row.id}/bookings`);
                }}
              />
            </div>
          </div>

          <div className="mt-5 space-y-1 border-t border-slate-100 pt-4">
            <SectionTitle>Status Actions</SectionTitle>
            <div className="mt-2 space-y-0.5">
              <StatusActionRow
                icon={CirclePause}
                iconWrapClass="bg-red-50"
                iconClass="text-red-600"
                titleClass="text-red-700"
                subtitleClass="text-red-500/90"
                title="Suspend Provider"
                subtitle="Temporarily suspend this provider"
              />
              <StatusActionRow
                icon={ShieldCheck}
                iconWrapClass="bg-teal-50"
                iconClass="text-teal-600"
                titleClass="text-teal-700"
                subtitleClass="text-teal-600/90"
                title="Verify Provider"
                subtitle="Mark provider as verified"
              />
              <StatusActionRow
                icon={CircleSlash}
                iconWrapClass="bg-orange-50"
                iconClass="text-orange-600"
                titleClass="text-orange-800"
                subtitleClass="text-orange-600/90"
                title="Deactivate Provider"
                subtitle="Deactivate this provider account"
              />
            </div>
          </div>

          <div className="mt-5 border-t border-slate-100 pt-4">
            <SectionTitle>Danger Zone</SectionTitle>
            <div className="mt-2 rounded-lg border border-red-200 bg-red-50/80 p-1">
              <DropdownMenuItem className="cursor-pointer rounded-md p-0 focus:bg-red-100/80 data-[highlighted]:bg-red-100/80">
                <div className="flex w-full items-start gap-3 px-3 py-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-100">
                    <Trash2 className="h-5 w-5 text-red-600" />
                  </div>
                  <div className="min-w-0 flex-1 text-left">
                    <p className="text-sm font-bold text-red-600">Delete Provider</p>
                    <p className="mt-0.5 text-xs leading-snug text-red-500">
                      Permanently delete this provider
                    </p>
                  </div>
                </div>
              </DropdownMenuItem>
            </div>
          </div>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
    </>
  );
}
