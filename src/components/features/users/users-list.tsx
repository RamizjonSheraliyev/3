"use client";

import * as React from "react";
import {
  Users,
  UserCheck,
  UserPlus,
  UserX,
  Building2,
  Download,
  Plus,
  MoreHorizontal,
} from "lucide-react";
import { StatCard } from "@/components/common/stat-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { SelectNative } from "@/components/ui/select-native";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { MOCK_USERS, type UserRow } from "@/lib/mock-users";
import { AddUserModal } from "@/components/features/users/add-user-modal";

const PAGE_SIZE = 10;

export function UsersList({ initialAddOpen = false }: { initialAddOpen?: boolean }) {
  const [page, setPage] = React.useState(1);
  const [selected, setSelected] = React.useState<Set<string>>(new Set());
  const [addUserOpen, setAddUserOpen] = React.useState(initialAddOpen);

  const total = 12458;
  const start = (page - 1) * PAGE_SIZE + 1;
  const end = Math.min(page * PAGE_SIZE, total);
  const pageRows = MOCK_USERS;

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
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Users</h1>
          <p className="mt-1 text-sm text-slate-600">
            Manage platform users, roles, and verification status.
          </p>
        </div>
        <Button type="button" onClick={() => setAddUserOpen(true)}>
          <Plus className="h-4 w-4" />
          Add User
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard
          title="Total Users"
          value="12,458"
          trend="↑ 12.8% vs last month"
          trendUp
          icon={Users}
          iconClassName="bg-blue-100 text-blue-600"
        />
        <StatCard
          title="Active Users"
          value="9,842"
          trend="↑ 4.2% vs last month"
          trendUp
          icon={UserCheck}
          iconClassName="bg-emerald-100 text-emerald-600"
        />
        <StatCard
          title="New Users (Last Month)"
          value="1,236"
          trend="↑ 8.1% vs prior month"
          trendUp
          icon={UserPlus}
          iconClassName="bg-violet-100 text-violet-600"
        />
        <StatCard
          title="Banned Users"
          value="124"
          trend="↓ 3.0% vs last month"
          trendUp={false}
          icon={UserX}
          iconClassName="bg-rose-100 text-rose-600"
        />
        <StatCard
          title="Verified Providers"
          value="8,975"
          trend="↑ 2.4% vs last month"
          trendUp
          icon={Building2}
          iconClassName="bg-amber-100 text-amber-600"
        />
      </div>

      <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-center">
          <div className="min-w-[200px] flex-1">
            <Input placeholder="Search users by name or email..." />
          </div>
          <SelectNative className="lg:w-40" defaultValue="">
            <option value="">All Roles</option>
            <option value="user">User</option>
            <option value="provider">Provider</option>
            <option value="admin">Admin</option>
          </SelectNative>
          <SelectNative className="lg:w-40" defaultValue="">
            <option value="">All Statuses</option>
            <option value="active">Active</option>
            <option value="banned">Banned</option>
            <option value="pending">Pending</option>
          </SelectNative>
          <SelectNative className="lg:w-40" defaultValue="">
            <option value="">All Countries</option>
            <option value="ae">United Arab Emirates</option>
            <option value="sa">Saudi Arabia</option>
            <option value="uk">United Kingdom</option>
          </SelectNative>
          <div className="flex gap-2 lg:w-auto">
            <Input type="date" className="lg:w-36" />
            <Input type="date" className="lg:w-36" />
          </div>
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
          <table className="w-full min-w-[960px] text-left text-sm">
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
                <th className="px-4 py-3">User</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Joined</th>
                <th className="px-4 py-3">Last Active</th>
                <th className="px-4 py-3">Bookings</th>
                <th className="px-4 py-3">Reviews</th>
                <th className="w-12 px-4 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {pageRows.map((row) => (
                <UserTableRow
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
            of{" "}
            <span className="font-semibold text-slate-900">
              {total.toLocaleString()}
            </span>{" "}
            users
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
            {[1, 2, 3, 4, 5].map((n) => (
              <Button
                key={n}
                variant={n === page ? "default" : "outline"}
                size="sm"
                type="button"
                className="hidden h-9 w-9 sm:inline-flex"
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

      <AddUserModal open={addUserOpen} onOpenChange={setAddUserOpen} />
    </div>
  );
}

function UserTableRow({
  row,
  selected,
  onSelect,
}: {
  row: UserRow;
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
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-200 text-xs font-bold text-slate-700">
            {row.initials}
          </div>
          <div className="min-w-0">
            <p className="font-medium text-slate-900">{row.name}</p>
            <p className="truncate text-xs text-slate-500">{row.email}</p>
          </div>
        </div>
      </td>
      <td className="px-4 py-3">
        <Badge variant="muted" className="font-medium">
          {row.role}
        </Badge>
      </td>
      <td className="px-4 py-3">
        <span
          className={cn(
            "inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold",
            row.status === "Active" && "bg-emerald-50 text-emerald-700",
            row.status === "Banned" && "bg-rose-50 text-rose-700",
            row.status === "Pending" && "bg-amber-50 text-amber-800"
          )}
        >
          {row.status}
        </span>
      </td>
      <td className="whitespace-nowrap px-4 py-3 text-slate-600">{row.joined}</td>
      <td className="whitespace-nowrap px-4 py-3 text-slate-600">{row.lastActive}</td>
      <td className="px-4 py-3 text-slate-700">{row.bookings}</td>
      <td className="px-4 py-3 text-slate-700">{row.reviews}</td>
      <td className="px-4 py-3">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-9 w-9" type="button">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>View profile</DropdownMenuItem>
            <DropdownMenuItem>Edit user</DropdownMenuItem>
            <DropdownMenuItem className="text-red-600">Ban user</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </td>
    </tr>
  );
}
