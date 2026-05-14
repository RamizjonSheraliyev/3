"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronRight, Edit2, MoreVertical, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { TableRowActionMenuItem } from "@/components/common/table-row-action-menu-item";
import { ADMIN_BLOG_CATEGORIES, adminBlogCategoryStatusPillClass } from "@/lib/mock-admin-blog";
import { cn } from "@/lib/utils";

export function AdminBlogCategoriesPage() {
  const rows = ADMIN_BLOG_CATEGORIES;
  return (
    <div className="mx-auto max-w-[1600px] space-y-6 pb-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-3xl font-bold tracking-tight text-[#0052FF] lg:text-4xl">Blog Categories</h1>
          <nav className="mt-1 flex flex-wrap items-center gap-1 text-sm text-slate-500">
            <Link href="/admin/dashboard" className="font-medium hover:text-[#0052FF]">Dashboard</Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
            <Link href="/admin/blog" className="font-medium hover:text-[#0052FF]">Blog</Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
            <span className="font-medium text-slate-600">Categories</span>
          </nav>
        </div>
        <Button asChild type="button" className="shrink-0 gap-2"><Link href="/admin/blog/categories/add"><Plus className="h-4 w-4" />Add Category</Link></Button>
      </div>

      <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm">
        <Input placeholder="Search categories..." className="border-slate-200 bg-white sm:max-w-sm" />
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/90 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <th className="px-4 py-3">Category Name</th>
                <th className="px-4 py-3">Slug</th>
                <th className="px-4 py-3">Description</th>
                <th className="px-4 py-3">Posts</th>
                <th className="px-4 py-3">Status</th>
                <th className="whitespace-nowrap px-4 py-3">Created At</th>
                <th className="w-12 px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((row) => (
                <tr key={row.id} className="transition hover:bg-slate-50/80">
                  <td className="px-4 py-3 font-semibold text-slate-900">{row.name}</td>
                  <td className="px-4 py-3 text-slate-600">{row.slug}</td>
                  <td className="px-4 py-3 text-slate-700">{row.description}</td>
                  <td className="px-4 py-3 font-semibold text-slate-700">{row.posts}</td>
                  <td className="px-4 py-3"><span className={cn("inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold", adminBlogCategoryStatusPillClass(row.status))}>{row.status}</span></td>
                  <td className="whitespace-nowrap px-4 py-3 text-slate-600"><div className="flex flex-col leading-tight"><span>{row.createdDate}</span><span className="text-xs text-slate-500">{row.createdTime}</span></div></td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex justify-end">
                      <DropdownMenu modal={false}>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-9 w-9 shrink-0 text-slate-600" type="button" aria-label="Row actions"><MoreVertical className="h-4 w-4" /></Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" sideOffset={4} className="min-w-[180px]">
                          <TableRowActionMenuItem icon={Edit2} variant="primary">Edit category</TableRowActionMenuItem>
                          <TableRowActionMenuItem icon={Trash2} variant="destructive">Delete category</TableRowActionMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}