"use client";

import * as React from "react";
import Link from "next/link";
import {
  CalendarRange, ChevronRight, Clock, Copy, Download, Edit2, Eye,
  FileEdit, FileText, Filter, MoreVertical, Plus, Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { SelectNative } from "@/components/ui/select-native";
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { TableRowActionMenuItem } from "@/components/common/table-row-action-menu-item";
import { AdminBlogPostDetailsDrawer } from "@/components/features/blog/admin-blog-post-details-drawer";
import {
  ADMIN_BLOG_POSTS_KPI, ADMIN_BLOG_POSTS_TOTAL, MOCK_ADMIN_BLOG_POSTS,
  adminBlogPostStatusPillClass, type AdminBlogPostRow,
} from "@/lib/mock-admin-blog";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 10;

export function AdminAllBlogPostsPage() {
  const total = ADMIN_BLOG_POSTS_TOTAL;
  const [page, setPage] = React.useState(1);
  const [selected, setSelected] = React.useState<Set<string>>(new Set());
  const [drawerPost, setDrawerPost] = React.useState<AdminBlogPostRow | null>(null);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const start = (page - 1) * PAGE_SIZE + 1;
  const end = Math.min(page * PAGE_SIZE, total);
  const rows = React.useMemo(() => MOCK_ADMIN_BLOG_POSTS.slice(0, PAGE_SIZE), []);

  const toggleAll = (checked: boolean) => { if (checked) setSelected(new Set(rows.map((r) => r.id))); else setSelected(new Set()); };
  const toggleOne = (id: string, checked: boolean) => {
    setSelected((prev) => { const next = new Set(prev); if (checked) next.add(id); else next.delete(id); return next; });
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-6 pb-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-3xl font-bold tracking-tight text-[#0052FF] lg:text-4xl">Blog Posts</h1>
          <nav className="mt-1 flex flex-wrap items-center gap-1 text-sm text-slate-500">
            <Link href="/admin/dashboard" className="font-medium hover:text-[#0052FF]">Dashboard</Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
            <Link href="/admin/blog" className="font-medium hover:text-[#0052FF]">Blog</Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
            <span className="font-medium text-slate-600">All Posts</span>
          </nav>
        </div>
        <Button asChild type="button" className="shrink-0 gap-2"><Link href="/admin/blog/add"><Plus className="h-4 w-4" />Add New Post</Link></Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <KpiCard title="Total Posts" value={ADMIN_BLOG_POSTS_KPI.total.value} trend={ADMIN_BLOG_POSTS_KPI.total.trend} trendUp={ADMIN_BLOG_POSTS_KPI.total.trendUp} tone="blue" Icon={FileText} />
        <KpiCard title="Published Posts" value={ADMIN_BLOG_POSTS_KPI.published.value} trend={ADMIN_BLOG_POSTS_KPI.published.trend} trendUp={ADMIN_BLOG_POSTS_KPI.published.trendUp} tone="green" Icon={FileText} />
        <KpiCard title="Draft Posts" value={ADMIN_BLOG_POSTS_KPI.draft.value} trend={ADMIN_BLOG_POSTS_KPI.draft.trend} trendUp={ADMIN_BLOG_POSTS_KPI.draft.trendUp} tone="amber" Icon={FileEdit} />
        <KpiCard title="Total Views" value={ADMIN_BLOG_POSTS_KPI.totalViews.value} trend={ADMIN_BLOG_POSTS_KPI.totalViews.trend} trendUp={ADMIN_BLOG_POSTS_KPI.totalViews.trendUp} tone="violet" Icon={Eye} />
        <KpiCard title="Avg. Time on Post" value={ADMIN_BLOG_POSTS_KPI.avgTime.value} trend={ADMIN_BLOG_POSTS_KPI.avgTime.trend} trendUp={ADMIN_BLOG_POSTS_KPI.avgTime.trendUp} tone="amber" Icon={Clock} />
      </div>

      <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-center">
          <div className="min-w-[220px] flex-1"><Input placeholder="Search by title or keyword..." className="border-slate-200 bg-white" /></div>
          <SelectNative className="lg:w-44" defaultValue=""><option value="">All Categories</option><option value="travel">Travel Guides</option><option value="adventure">Adventure</option><option value="destinations">Destinations</option><option value="tips">Travel Tips</option></SelectNative>
          <SelectNative className="lg:w-44" defaultValue=""><option value="">All Authors</option><option value="john">John Smith</option><option value="sarah">Sarah Johnson</option></SelectNative>
          <SelectNative className="lg:w-44" defaultValue=""><option value="">All Statuses</option><option value="published">Published</option><option value="draft">Draft</option><option value="scheduled">Scheduled</option></SelectNative>
          <div className="relative min-w-[190px] lg:w-56"><CalendarRange className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><Input readOnly placeholder="Select Date Range" className="cursor-pointer pl-9" /></div>
          <div className="flex flex-1 flex-wrap gap-2 lg:justify-end">
            <Button variant="outline" type="button" className="border-slate-200 bg-white"><Download className="h-4 w-4" />Export</Button>
            <Button type="button" className="gap-2"><Filter className="h-4 w-4" />Filters</Button>
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1180px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/90 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <th className="w-10 px-4 py-3"><Checkbox checked={rows.length > 0 && selected.size === rows.length} onCheckedChange={(v) => toggleAll(v === true)} aria-label="Select all" /></th>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Author</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Views</th>
                <th className="whitespace-nowrap px-4 py-3">Created At</th>
                <th className="w-12 px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((row) => (
                <tr key={row.id} className="cursor-pointer transition hover:bg-slate-50/80" onClick={() => setDrawerPost(row)}>
                  <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}><Checkbox checked={selected.has(row.id)} onCheckedChange={(v) => toggleOne(row.id, v === true)} aria-label={`Select ${row.title}`} /></td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-14 shrink-0 overflow-hidden rounded-md bg-slate-100">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={row.thumbnail} alt="" className="h-full w-full object-cover" />
                      </div>
                      <span className="font-semibold text-slate-900">{row.title}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-700">{row.author}</td>
                  <td className="px-4 py-3 text-slate-700">{row.category}</td>
                  <td className="px-4 py-3"><span className={cn("inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold", adminBlogPostStatusPillClass(row.status))}>{row.status}</span></td>
                  <td className="px-4 py-3 text-slate-700">{row.views > 0 ? row.views.toLocaleString() : "—"}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-slate-600"><div className="flex flex-col leading-tight"><span>{row.createdDate}</span><span className="text-xs text-slate-500">{row.createdTime}</span></div></td>
                  <td className="px-4 py-3 text-right" onClick={(e) => e.stopPropagation()}>
                    <div className="flex justify-end">
                      <DropdownMenu modal={false}>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-9 w-9 shrink-0 text-slate-600" type="button" aria-label="Row actions" onPointerDown={(e) => e.stopPropagation()}><MoreVertical className="h-4 w-4" /></Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" sideOffset={4} className="min-w-[180px]">
                          <TableRowActionMenuItem icon={Eye} variant="primary" onSelect={() => setDrawerPost(row)}>View post</TableRowActionMenuItem>
                          <TableRowActionMenuItem icon={Edit2} variant="primary">Edit post</TableRowActionMenuItem>
                          <TableRowActionMenuItem icon={Copy} variant="primary">Duplicate post</TableRowActionMenuItem>
                          <TableRowActionMenuItem icon={Trash2} variant="destructive">Delete post</TableRowActionMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-3 border-t border-slate-100 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-600">Showing <span className="font-semibold text-slate-900">{start} to {end}</span> of <span className="font-semibold text-slate-900">{total}</span> posts</p>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" type="button" disabled={page <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>Previous</Button>
            {[1, 2, 3].map((n) => (<Button key={n} variant={n === page ? "default" : "outline"} size="sm" type="button" className="hidden h-9 w-9 sm:inline-flex" onClick={() => setPage(n)}>{n}</Button>))}
            <span className="hidden text-sm text-slate-500 sm:inline">...</span>
            <Button variant="outline" size="sm" type="button" className="hidden h-9 w-9 sm:inline-flex" onClick={() => setPage(totalPages)}>{totalPages}</Button>
            <Button variant="outline" size="sm" type="button" disabled={page >= totalPages} onClick={() => setPage((p) => Math.min(totalPages, p + 1))}>Next</Button>
            <div className="ml-3 hidden items-center gap-2 text-xs text-slate-500 sm:flex">
              <span>Rows per page:</span>
              <SelectNative className="h-8 w-16 text-xs" defaultValue="10"><option value="10">10</option><option value="20">20</option><option value="50">50</option></SelectNative>
            </div>
          </div>
        </div>
      </div>

      <AdminBlogPostDetailsDrawer post={drawerPost} onClose={() => setDrawerPost(null)} />
    </div>
  );
}

function KpiCard({ title, value, trend, trendUp, tone, Icon }: { title: string; value: number | string; trend: string; trendUp: boolean; tone: "blue" | "green" | "amber" | "violet"; Icon: React.ComponentType<{ className?: string }>; }) {
  const iconWrap = tone === "blue" ? "bg-blue-100 text-blue-600" : tone === "green" ? "bg-emerald-100 text-emerald-600" : tone === "amber" ? "bg-amber-100 text-amber-700" : "bg-violet-100 text-violet-600";
  return (
    <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs font-medium text-slate-500">{title}</p>
          <p className="mt-1 text-2xl font-bold tracking-tight text-slate-900">{value}</p>
          <p className={cn("mt-1 text-xs font-medium", trendUp ? "text-emerald-600" : "text-rose-600")}>{trendUp ? "▲" : "▼"} {trend}</p>
        </div>
        <div className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-full", iconWrap)}><Icon className="h-5 w-5" /></div>
      </div>
    </div>
  );
}