"use client";

import * as React from "react";
import type { LucideIcon } from "lucide-react";
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

const variants = {
  primary:
    "text-[#0052FF] focus:bg-blue-50/90 focus:text-[#0052FF] data-[highlighted]:bg-blue-50/90 data-[highlighted]:text-[#0052FF]",
  warning:
    "text-amber-600 focus:bg-amber-50 focus:text-amber-700 data-[highlighted]:bg-amber-50 data-[highlighted]:text-amber-700",
  destructive:
    "text-red-600 focus:bg-red-50 focus:text-red-700 data-[highlighted]:bg-red-50 data-[highlighted]:text-red-700",
} as const;

export type TableRowActionVariant = keyof typeof variants;

export function TableRowActionMenuItem({
  icon: Icon,
  variant,
  className,
  children,
  ...rest
}: React.ComponentPropsWithoutRef<typeof DropdownMenuItem> & {
  icon: LucideIcon;
  variant: TableRowActionVariant;
}) {
  return (
    <DropdownMenuItem
      className={cn(
        "relative flex cursor-pointer select-none items-center gap-3 rounded-md px-3 py-2.5 text-sm font-semibold outline-none transition-colors",
        variants[variant],
        className
      )}
      {...rest}
    >
      <Icon className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden />
      <span className="flex-1 text-left">{children}</span>
    </DropdownMenuItem>
  );
}

export function TableRowActionDeleteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-1 rounded-lg border border-red-100 bg-red-50/90 p-1">{children}</div>
  );
}

/** Manage Listings ⋮ menu — matches Listing Details panel action buttons (bordered rows). */
export function ListingManageDropdownMenuItem({
  icon: Icon,
  tone = "default",
  className,
  children,
  ...rest
}: React.ComponentPropsWithoutRef<typeof DropdownMenuItem> & {
  icon: LucideIcon;
  tone?: "default" | "danger";
}) {
  return (
    <DropdownMenuItem
      className={cn(
        "relative flex w-full cursor-pointer select-none items-center gap-3 rounded-lg border px-3 py-2.5 text-sm font-semibold outline-none transition-colors",
        tone === "default" &&
          "border-sky-200 bg-white text-[#0052FF] shadow-sm focus:bg-sky-50/90 focus:text-[#0052FF] data-[highlighted]:border-sky-300 data-[highlighted]:bg-sky-50/90 data-[highlighted]:text-[#0052FF]",
        tone === "danger" &&
          "border-red-200 bg-red-50/95 text-red-600 focus:bg-red-100/80 focus:text-red-700 data-[highlighted]:border-red-300 data-[highlighted]:bg-red-100/80 data-[highlighted]:text-red-700",
        className
      )}
      {...rest}
    >
      <Icon
        className={cn(
          "h-4 w-4 shrink-0",
          tone === "default" ? "text-[#0052FF]" : "text-red-600"
        )}
        strokeWidth={2}
        aria-hidden
      />
      <span className="flex-1 text-left">{children}</span>
    </DropdownMenuItem>
  );
}
