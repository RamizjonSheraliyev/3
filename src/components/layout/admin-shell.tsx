"use client";

import * as React from "react";
import { Suspense } from "react";
import { AdminSidebar } from "@/components/layout/admin-sidebar";
import { AdminHeader } from "@/components/layout/admin-header";

function SidebarFallback({ className = "" }: { className?: string }) {
  return (
    <div
      className={`h-full w-full bg-[#050A30] ${className}`}
      aria-hidden
    />
  );
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <div className="flex min-h-screen bg-[#F8F9FA] font-sans text-slate-900">
      <div className="hidden w-64 shrink-0 lg:block lg:sticky lg:top-0 lg:h-screen lg:self-start">
        <Suspense fallback={<SidebarFallback className="h-full" />}>
          <AdminSidebar className="h-full" />
        </Suspense>
      </div>

      <div
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity lg:hidden ${
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!mobileOpen}
        onClick={() => setMobileOpen(false)}
      />
      <div
        className={`fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] transform border-r border-white/10 shadow-2xl transition-transform lg:hidden ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <Suspense fallback={<SidebarFallback className="min-h-screen" />}>
          <AdminSidebar onNavigate={() => setMobileOpen(false)} className="h-full min-h-screen" />
        </Suspense>
      </div>

      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <AdminHeader onMenuClick={() => setMobileOpen(true)} />
        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">{children}</main>
        <footer className="mt-auto flex flex-col items-center justify-between gap-2 border-t border-slate-200/80 bg-white px-4 py-4 text-xs text-slate-500 sm:flex-row sm:px-6">
          <span>© {new Date().getFullYear()} TripReview.ae. All rights reserved.</span>
          <span>
            Made with <span className="text-red-500">♥</span> by TripReview Team
          </span>
        </footer>
      </div>
    </div>
  );
}
