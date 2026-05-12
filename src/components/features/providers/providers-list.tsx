"use client";

import * as React from "react";
import {
  Building2,
  CheckCircle2,
  Clock,
  Ban,
  ShieldCheck,
  Download,
  Plus,
} from "lucide-react";
import { StatCard } from "@/components/common/stat-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { SelectNative } from "@/components/ui/select-native";
import { cn } from "@/lib/utils";
import { MOCK_PROVIDERS, type ProviderRow } from "@/lib/mock-providers";
import { AddProviderModal } from "@/components/features/providers/add-provider-modal";
import { ProviderActionsDropdown } from "@/components/features/providers/provider-actions-dropdown";

const PAGE_SIZE = 10;

export function ProvidersList({ initialAddOpen = false }: { initialAddOpen?: boolean }) {
  const [page, setPage] = React.useState(1);
  const [selected, setSelected] = React.useState<Set<string>>(new Set());
  const [addProviderOpen, setAddProviderOpen] = React.useState(initialAddOpen);
  const total = 218;
  const start = (page - 1) * PAGE_SIZE + 1;
  const end = Math.min(page * PAGE_SIZE, total);
  const pageRows = MOCK_PROVIDERS;

  const toggleAll = (checked: boolean) => {
    if (checked) setSelected(new Set(pageRows.map((r) => r.id)));
    else setSelected(new Set());
  };

  const toggleOne = (id: string, checked: boolean) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (checked) next.add(id);
      else next.delete(id);
      return next;
    });
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Providers</h1>
          <p className="mt-1 text-sm text-slate-600">
            Manage business partners, verification, and listings.
          </p>
        </div>
        <Button type="button" onClick={() => setAddProviderOpen(true)}>
          <Plus className="h-4 w-4" />
          Add Provider
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        <StatCard
          title="Total Providers"
          value="218"
          trend="↑ 6.2% vs last month"
          trendUp
          icon={Building2}
          iconClassName="bg-blue-100 text-blue-600"
        />
        <StatCard
          title="Active Providers"
          value="187"
          trend="↑ 2.1% vs last month"
          trendUp
          icon={CheckCircle2}
          iconClassName="bg-emerald-100 text-emerald-600"
        />
        <StatCard
          title="Pending Providers"
          value="18"
          trend="↓ 4.0% vs last month"
          trendUp={false}
          icon={Clock}
          iconClassName="bg-amber-100 text-amber-700"
        />
        <StatCard
          title="Suspended Providers"
          value="7"
          trend="↑ 1 vs last month"
          trendUp={false}
          icon={Ban}
          iconClassName="bg-rose-100 text-rose-600"
        />
        <StatCard
          title="Verified Providers"
          value="152"
          trend="↑ 5.4% vs last month"
          trendUp
          icon={ShieldCheck}
          iconClassName="bg-violet-100 text-violet-600"
        />
      </div>

      <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-center">
          <div className="min-w-[200px] flex-1">
            <Input placeholder="Search providers..." />
          </div>
          <SelectNative className="lg:w-44" defaultValue="">
            <option value="">All Statuses</option>
            <option value="active">Active</option>
            <option value="pending">Pending</option>
            <option value="suspended">Suspended</option>
          </SelectNative>
          <SelectNative className="lg:w-44" defaultValue="">
            <option value="">All Categories</option>
            <option value="car">Car Rental</option>
            <option value="tours">Tours</option>
            <option value="yacht">Yacht</option>
          </SelectNative>
          <SelectNative className="lg:w-44" defaultValue="">
            <option value="">All Countries</option>
            <option value="ae">United Arab Emirates</option>
          </SelectNative>
          <Input type="date" className="lg:w-40" />
          <div className="flex flex-1 flex-wrap gap-2 lg:justify-end">
            <Button variant="outline" type="button">
              <Download className="h-4 w-4" />
              Export
            </Button>
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/80 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <th className="w-10 px-4 py-3">
                  <Checkbox
                    checked={
                      pageRows.length > 0 && selected.size === pageRows.length
                    }
                    onCheckedChange={(v) => toggleAll(v === true)}
                    aria-label="Select all"
                  />
                </th>
                <th className="px-4 py-3">Provider</th>
                <th className="px-4 py-3">Phone</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Location</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Verified</th>
                <th className="px-4 py-3">Joined</th>
                <th className="px-4 py-3">Listings</th>
                <th className="px-4 py-3">Reviews</th>
                <th className="w-12 px-4 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {pageRows.map((row) => (
                <ProviderTableRow
                  key={row.id}
                  row={row}
                  selected={selected.has(row.id)}
                  onSelect={(c) => toggleOne(row.id, c)}
                />
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-3 border-t border-slate-100 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-600">
            Showing{" "}
            <span className="font-semibold text-slate-900">
              {start} to {end}
            </span>{" "}
            of <span className="font-semibold text-slate-900">{total}</span> providers
          </p>
          <div className="flex items-center gap-1">
            <Button
              variant="outline"
              size="sm"
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              Previous
            </Button>
            {[1, 2, 3].map((n) => (
              <Button
                key={n}
                variant={n === page ? "default" : "outline"}
                size="sm"
                type="button"
                className="h-9 w-9"
                onClick={() => setPage(n)}
              >
                {n}
              </Button>
            ))}
            <Button
              variant="outline"
              size="sm"
              type="button"
              onClick={() => setPage((p) => p + 1)}
            >
              Next
            </Button>
          </div>
        </div>
      </div>

      <AddProviderModal open={addProviderOpen} onOpenChange={setAddProviderOpen} />
    </div>
  );
}

function ProviderTableRow({
  row,
  selected,
  onSelect,
}: {
  row: ProviderRow;
  selected: boolean;
  onSelect: (checked: boolean) => void;
}) {
  return (
    <tr className="hover:bg-slate-50/80">
      <td className="px-4 py-3">
        <Checkbox
          checked={selected}
          onCheckedChange={(v) => onSelect(v === true)}
          aria-label={`Select ${row.name}`}
        />
      </td>
      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-200 text-xs font-bold text-slate-700">
            {row.initials}
          </div>
          <div className="min-w-0">
            <p className="font-medium text-slate-900">{row.name}</p>
            <p className="truncate text-xs text-slate-500">{row.email}</p>
          </div>
        </div>
      </td>
      <td className="whitespace-nowrap px-4 py-3 text-slate-600">{row.phone}</td>
      <td className="px-4 py-3 text-slate-700">{row.category}</td>
      <td className="px-4 py-3 text-slate-700">{row.location}</td>
      <td className="px-4 py-3">
        <span
          className={cn(
            "inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold",
            row.status === "Active" && "bg-emerald-50 text-emerald-700",
            row.status === "Pending" && "bg-amber-50 text-amber-800",
            row.status === "Suspended" && "bg-rose-50 text-rose-700"
          )}
        >
          {row.status}
        </span>
      </td>
      <td className="px-4 py-3">
        {row.verified ? (
          <CheckCircle2 className="h-5 w-5 text-emerald-500" aria-label="Verified" />
        ) : (
          <Clock className="h-5 w-5 text-slate-300" aria-label="Not verified" />
        )}
      </td>
      <td className="whitespace-nowrap px-4 py-3 text-slate-600">{row.joined}</td>
      <td className="px-4 py-3 text-slate-700">{row.listings}</td>
      <td className="px-4 py-3 text-slate-700">{row.reviews}</td>
      <td className="px-4 py-3">
        <ProviderActionsDropdown row={row} />
      </td>
    </tr>
  );
}
