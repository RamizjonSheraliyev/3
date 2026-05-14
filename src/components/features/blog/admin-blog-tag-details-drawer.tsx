"use client";

import * as React from "react";
import { Edit2, Hash, Trash2 } from "lucide-react";
import { AdminRightDrawer } from "@/components/common/admin-right-drawer";
import { Button } from "@/components/ui/button";
import { MOCK_ADMIN_BLOG_POSTS, adminBlogPostStatusPillClass, adminBlogTagStatusPillClass, type AdminBlogTag } from "@/lib/mock-admin-blog";
import { cn } from "@/lib/utils";

const tabs = ["Overview", "Posts"] as const;

export function AdminBlogTagDetailsDrawer({ tag, onClose }: { tag: AdminBlogTag | null; onClose: () => void; }) {
  const [tab, setTab] = React.useState<(typeof tabs)[number]>("Overview");
  React.useEffect(() => { if (tag) setTab("Overview"); }, [tag]);
  if (!tag) return null;

  const tagPosts = MOCK_ADMIN_BLOG_POSTS.filter((p) => p.tags.includes(tag.name));

  return (
    <AdminRightDrawer open={!!tag} onClose={onClose} title="Tag Details">
      <div className="space-y-6">
        <div className="flex flex-col items-center gap-2 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50"><Hash className="h-7 w-7 text-blue-600" /></div>
          <h3 className="text-xl font-bold text-[#0a1628]">{tag.name}</h3>
          <p className="text-sm text-slate-500">Slug: {tag.slug}</p>
          <span className={cn("inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold", adminBlogTagStatusPillClass(tag.status))}>{tag.status}</span>
        </div>

        <div className="flex items-center gap-2 border-b border-slate-100">
          {tabs.map((t) => (
            <button key={t} type="button" onClick={() => setTab(t)} className={cn("relative -mb-px border-b-2 px-3 py-2 text-sm font-semibold transition", tab === t ? "border-[#0052FF] text-[#0052FF]" : "border-transparent text-slate-500 hover:text-slate-700")}>
              {t}{t === "Posts" ? (<span className="ml-1 text-xs text-slate-500">({tag.posts})</span>) : null}
            </button>
          ))}
        </div>

        {tab === "Overview" ? (
          <>
            <Section title="Tag Information">
              <Row label="Tag Name" value={tag.name} />
              <Row label="Slug" value={tag.slug} />
              <Row label="Status" value={tag.status} />
              <Row label="Description" value={tag.description} multi />
              <Row label="Created At" value={`${tag.createdDate} ${tag.createdTime}`} />
              <Row label="Last Updated" value={`${tag.createdDate} ${tag.createdTime}`} />
            </Section>
            <Section title="Tag Statistics">
              <Row label="Total Posts" value={tag.posts.toString()} />
              <Row label="Total Views" value={tag.totalViews.toLocaleString()} />
              <Row label="Published Posts" value={tag.publishedPosts.toString()} />
              <Row label="Draft Posts" value={tag.draftPosts.toString()} />
            </Section>
            <div className="flex flex-col gap-2">
              <Button variant="outline" type="button" className="h-auto justify-start gap-2 rounded-lg border border-sky-200 bg-white py-2.5 font-semibold text-[#0052FF] shadow-sm hover:bg-sky-50"><Edit2 className="h-4 w-4" /><span className="text-sm">Edit Tag</span></Button>
              <Button variant="outline" type="button" className="h-auto justify-start gap-2 rounded-lg border border-red-200 bg-red-50 py-2.5 font-semibold text-red-600 shadow-sm hover:bg-red-100"><Trash2 className="h-4 w-4" /><span className="text-sm">Delete Tag</span></Button>
            </div>
          </>
        ) : null}

        {tab === "Posts" ? (
          <div className="space-y-2">
            {tagPosts.length === 0 ? (
              <p className="rounded-lg border border-dashed border-slate-200 px-4 py-6 text-center text-sm text-slate-500">No posts tagged with this tag yet.</p>
            ) : (tagPosts.map((p) => (
              <div key={p.id} className="flex items-center justify-between gap-3 rounded-lg border border-slate-100 bg-slate-50/50 px-3 py-2.5">
                <div className="min-w-0"><p className="truncate text-sm font-semibold text-slate-900">{p.title}</p><p className="truncate text-xs text-slate-500">by {p.author}</p></div>
                <span className={cn("inline-flex shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold", adminBlogPostStatusPillClass(p.status))}>{p.status}</span>
              </div>
            )))}
          </div>
        ) : null}
      </div>
    </AdminRightDrawer>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (<section><h4 className="mb-3 text-sm font-bold text-[#0052FF]">{title}</h4><div className="space-y-2">{children}</div></section>);
}

function Row({ label, value, multi }: { label: string; value: string; multi?: boolean }) {
  return (
    <div className={cn("rounded-lg border border-slate-100 bg-slate-50/50 px-3 py-2", multi ? "" : "flex items-center justify-between gap-3")}>
      <span className="text-xs font-medium text-sky-700/90">{label}</span>
      {multi ? (<p className="mt-1 text-sm leading-relaxed text-slate-700">{value}</p>) : (<span className="text-right text-sm font-semibold text-[#0a1628]">{value}</span>)}
    </div>
  );
}