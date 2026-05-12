"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProviderBusinessInformationForm } from "@/components/features/providers/provider-business-information-form";
import {
  getBusinessInformationViewModel,
  type ProviderRow,
} from "@/lib/mock-providers";

export function ProviderBusinessInformationPage({ row }: { row: ProviderRow }) {
  const vm = React.useMemo(() => getBusinessInformationViewModel(row), [row]);

  return (
    <div className="mx-auto w-full max-w-[1600px] space-y-8 pb-10">
      <nav
        className="flex flex-wrap items-center gap-1 text-xs text-slate-500 sm:text-sm"
        aria-label="Breadcrumb"
      >
        <Link href="/admin/dashboard" className="font-medium transition hover:text-[#0052FF]">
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
        <span className="font-medium text-slate-600">{vm.businessName}</span>
        <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
        <span className="font-semibold text-slate-800">Business Information</span>
      </nav>

      <div className="mt-4 flex flex-col gap-4 sm:mt-6 sm:flex-row sm:items-start sm:justify-between">
        <h1 className="text-3xl font-bold tracking-tight text-[#0052FF] sm:text-[1.75rem] lg:text-4xl">
          Business Information
        </h1>
        <Button variant="outline" size="sm" className="shrink-0 gap-2 border-slate-200" asChild>
          <Link href={`/admin/providers/${row.id}`}>
            <ArrowLeft className="h-4 w-4" />
            Back to Profile
          </Link>
        </Button>
      </div>

      <ProviderBusinessInformationForm row={row} className="mt-8" />
    </div>
  );
}
