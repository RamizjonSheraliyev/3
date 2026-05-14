"use client";

import * as React from "react";
import { Edit2, FolderTree, Plus, Trash2 } from "lucide-react";
import { AdminRightDrawer } from "@/components/common/admin-right-drawer";
import { Button } from "@/components/ui/button";
import {
  MOCK_ADMIN_PAGES,
  adminPageCategoryStatusPillClass,
  adminPageStatusPillClass,
  type AdminPageCategory,
} from "@/lib/mock-admin-pages";
import { cn } from "@/lib/utils";

const tabs = ["Overview", "Pages"] as const;

export function AdminPageCategoryDetailsDrawer({
  category,
  onClose,
}: {
  category: AdminPageCategory | null;
  onClose: () => void;
}) {
  const [tab, setTab] = React.useState<(typeof tabs)[number]>("Overview");

  React.useEffect(() => {
    if (category) setTab("Overview");
  }, [category]);

  if (!category) return null;

  const categoryPages = MOCK_ADMIN_PAGES.filter((p) => p.category === category.name);

  return (
    <AdminRightDrawer open={!!category} onClose={onClose} title="Category Details">
      <div className="space-y-6">
        <div className="flex flex-col items-center gap-2 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50">
            <FolderTree className="h-7 w-7 text-blue-600" />
          </div>
          <h3 className="text-xl font-bold text-[#0a1628]">{category.name}</h3>
          <p className="text-sm text-slate-500">Page Category</p>
          <span className={cn("inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold", adminPageCategoryStatusPillClass(category.status))}>
            {category.status}
          </span>
        </div>

        <div className="flex items-center gap-2 border-b border-slate-100">
          {tabs.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={cn(
                "relative -mb-px border-b-2 px-3 py-2 text-sm font-semibold transition",
                tab === t ? "border-[#0052FF] text-[#0052FF]" : "border-transparent text-slate-500 hover:text-slate-700"
              )}
            >
              {t}
              {t === "Pages" ? (
                <span className="ml-1 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-slate-100 px-1 text-[10px] font-semibold text-slate-600">{category.pages}</span>
              ) : null}
            </button>
          ))}
        </div>

        {tab === "Overview" ? (
          <>
            <Section title="Category Information">
              <Row label="Category Name" value={category.name} />
              <Row label="Slug" value={category.slug} />
              <Row label="Parent Category" value={category.parent} />
              <Row label="Status" value={<span className={cn("inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold", adminPageCategoryStatusPillClass(category.status))}>{category.status}</span>} />
              <Row label="Created Date" value={`${category.createdDate} ${category.createdTime}`} />
              <Row label="Last Updated" value={`${category.lastUpdatedDate} ${category.lastUpdatedTime}`} />
            </Section>

            <Section title="Category Statistics">
              <Row label="Total Pages" value={category.pages.toString()} />
              <Row label="Published Pages" value={Math.max(0, category.pages - 1).toString()} />
              <Row label="Draft Pages" value={category.pages > 0 ? "1" : "0"} />
              <Row label="Total Page Views" value={category.totalViews.toLocaleString()} />
              <Row label="Avg. Time on Page" value="02:36" />
            </Section>

            <Section title="Description">
              <p className="text-sm leading-relaxed text-slate-600">{category.description}</p>
            </Section>

            <Section title="Quick Actions">
              <div className="flex flex-col gap-2">
                <ActionButton tone="primary" Icon={Plus}>Add New Page</ActionButton>
                <ActionButton tone="primary" Icon={FolderTree}>View Category Details</ActionButton>
                <ActionButton tone="primary" Icon={Edit2}>Edit Category</ActionButton>
                <ActionButton tone="danger" Icon={Trash2}>Delete Category</ActionButton>
              </div>
            </Section>
          </>
        ) : null}

        {tab === "Pages" ? (
          <div className="space-y-2">
            {categoryPages.length === 0 ? (
              <p className="rounded-lg border border-dashed border-slate-200 px-4 py-6 text-center text-sm text-slate-500">
                No pages in this category yet.
              </p>
            ) : (
              categoryPages.map((p) => (
                <div key={p.id} className="flex items-center justify-between gap-3 rounded-lg border border-slate-100 bg-slate-50/50 px-3 py-2.5">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900">{p.title}</p>
                    <p className="truncate text-xs text-slate-500">/{p.slug}</p>
                  </div>
                  <span className={cn("inline-flex shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold", adminPageStatusPillClass(p.status))}>{p.status}</span>
                </div>
              ))
            )}
          </div>
        ) : null}
      </div>
    </AdminRightDrawer>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h4 className="mb-3 text-sm font-bold text-[#0052FF]">{title}</h4>
      <div className="space-y-2">{children}</div>
    </section>
  );
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-3 rounded-lg border border-slate-100 bg-slate-50/50 px-3 py-2">
      <span className="text-xs font-medium text-sky-700/90">{label}</span>
      <span className="text-right text-sm font-semibold text-[#0a1628]">{value}</span>
    </div>
  );
}

function ActionButton({ tone, Icon, children }: { tone: "primary" | "danger"; Icon: React.ComponentType<{ className?: string }>; children: React.ReactNode }) {
  return (
    <Button variant="outline" type="button" className={cn("h-auto w-full justify-start gap-2 rounded-lg border py-2.5 font-semibold shadow-sm", tone === "primary" && "border-sky-200 bg-white text-[#0052FF] hover:bg-sky-50", tone === "danger" && "border-red-200 bg-red-50 text-red-600 hover:bg-red-100")}>
      <Icon className="h-4 w-4" />
      <span className="text-sm">{children}</span>
    </Button>
  );
}