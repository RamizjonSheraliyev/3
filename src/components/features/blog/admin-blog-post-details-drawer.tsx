"use client";

import * as React from "react";
import { Copy, Edit2, Eye, Trash2 } from "lucide-react";
import { AdminRightDrawer } from "@/components/common/admin-right-drawer";
import { Button } from "@/components/ui/button";
import { adminBlogPostStatusPillClass, type AdminBlogPostRow } from "@/lib/mock-admin-blog";
import { cn } from "@/lib/utils";

export function AdminBlogPostDetailsDrawer({ post, onClose }: { post: AdminBlogPostRow | null; onClose: () => void; }) {
  if (!post) return null;
  return (
    <AdminRightDrawer open={!!post} onClose={onClose} title="Post Details">
      <div className="space-y-6">
        <span className={cn("inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold", adminBlogPostStatusPillClass(post.status))}>{post.status}</span>
        <div className="overflow-hidden rounded-xl bg-slate-100">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={post.thumbnail} alt="" className="h-44 w-full object-cover" />
        </div>
        <div><h3 className="text-lg font-bold leading-snug text-[#0a1628]">{post.title}</h3></div>
        <Section title="Author"><p className="text-sm font-semibold text-slate-900">{post.author}</p></Section>
        <Section title="Category"><p className="text-sm text-slate-700">{post.category}</p></Section>
        <Section title="Tags">
          <div className="flex flex-wrap gap-2">
            {post.tags.map((t) => (<span key={t} className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">{t}</span>))}
          </div>
        </Section>
        {post.publishedDate ? (<Section title="Published At"><p className="text-sm text-slate-700">{post.publishedDate} {post.publishedTime}</p></Section>) : null}
        <Section title="Views"><p className="text-sm font-semibold text-slate-900">{post.views.toLocaleString()}</p></Section>
        <Section title="Excerpt"><p className="text-sm leading-relaxed text-slate-600">{post.excerpt}</p></Section>
        <Section title="Quick Actions">
          <div className="flex flex-col gap-2">
            <ActionButton tone="primary" Icon={Eye}>View Post</ActionButton>
            <ActionButton tone="primary" Icon={Edit2}>Edit Post</ActionButton>
            <ActionButton tone="primary" Icon={Copy}>Duplicate Post</ActionButton>
            <ActionButton tone="danger" Icon={Trash2}>Delete Post</ActionButton>
          </div>
        </Section>
      </div>
    </AdminRightDrawer>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (<section><h4 className="mb-2 text-sm font-bold text-[#0052FF]">{title}</h4><div>{children}</div></section>);
}

function ActionButton({ tone, Icon, children }: { tone: "primary" | "danger"; Icon: React.ComponentType<{ className?: string }>; children: React.ReactNode }) {
  return (
    <Button variant="outline" type="button" className={cn("h-auto w-full justify-start gap-2 rounded-lg border py-2.5 font-semibold shadow-sm", tone === "primary" && "border-sky-200 bg-white text-[#0052FF] hover:bg-sky-50", tone === "danger" && "border-red-200 bg-red-50 text-red-600 hover:bg-red-100")}>
      <Icon className="h-4 w-4" />
      <span className="text-sm">{children}</span>
    </Button>
  );
}