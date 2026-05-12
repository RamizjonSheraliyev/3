"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, ChevronRight, ExternalLink, Menu, Search } from "lucide-react";
import { breadcrumbsForPath } from "@/lib/breadcrumbs";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const mainAppUrl =
  process.env.NEXT_PUBLIC_MAIN_APP_URL ?? "http://localhost:3000";

export function AdminHeader({ onMenuClick }: { onMenuClick: () => void }) {
  const pathname = usePathname() ?? "";
  const crumbs = breadcrumbsForPath(pathname);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <button
            type="button"
            onClick={onMenuClick}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 shadow-sm lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          <nav
            className="hidden min-w-0 items-center gap-1 text-sm md:flex"
            aria-label="Breadcrumb"
          >
            {crumbs.map((c, i) => (
              <span key={`${c.label}-${i}`} className="flex items-center gap-1">
                {i > 0 ? (
                  <ChevronRight className="h-4 w-4 shrink-0 text-slate-300" />
                ) : null}
                {c.href ? (
                  <Link
                    href={c.href}
                    className="truncate font-medium text-slate-500 transition hover:text-[#0052FF]"
                  >
                    {c.label}
                  </Link>
                ) : (
                  <span className="truncate font-semibold text-slate-900">{c.label}</span>
                )}
              </span>
            ))}
          </nav>

          <p className="truncate text-xs font-semibold uppercase tracking-wider text-slate-500 md:hidden">
            {crumbs[crumbs.length - 1]?.label ?? "Admin"}
          </p>
        </div>

        <div className="hidden max-w-md flex-1 px-4 lg:block">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input
              type="search"
              placeholder="Search..."
              className={cn("h-10 border-slate-200 bg-slate-50 pl-9 focus:bg-white")}
            />
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:bg-slate-50"
            aria-label="Notifications"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
          </button>

          <Link
            href={mainAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 text-sm font-medium text-[#0052FF] hover:underline sm:inline-flex"
          >
            Visit Website
            <ExternalLink className="h-4 w-4" />
          </Link>

          <div className="flex items-center gap-3 border-l border-slate-200 pl-3 sm:pl-4">
            <div className="hidden text-right lg:block">
              <p className="text-sm font-semibold text-slate-900">Super Admin</p>
              <p className="text-xs text-slate-500">Administrator</p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#0052FF] to-blue-700 text-sm font-bold text-white">
              SA
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-100 px-4 pb-3 lg:hidden">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input
            type="search"
            placeholder="Search..."
            className={cn("h-10 border-slate-200 bg-slate-50 pl-9 focus:bg-white")}
          />
        </div>
      </div>
    </header>
  );
}
