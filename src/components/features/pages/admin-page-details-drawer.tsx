"use client";

import * as React from "react";
import { Archive, Copy, Edit2 } from "lucide-react";
import { AdminRightDrawer } from "@/components/common/admin-right-drawer";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { adminPageStatusPillClass, type AdminPageRow } from "@/lib/mock-admin-pages";

const tabs = ["Overview", "SEO Details", "Content"] as const;

export function AdminPageDetailsDrawer({
  page,
  onClose,
}: {
  page: AdminPageRow | null;
  onClose: () => void;
}) {
  const [tab, setTab] = React.useState<(typeof tabs)[number]>("Overview");

  React.useEffect(() => {
    if (page) setTab("Overview");
  }, [page]);

  if (!page) return null;

  return (
    <AdminRightDrawer open={!!page} onClose={onClose} title="Page Details">
      <div className="space-y-6">
        <div className="flex flex-col items-center gap-2 text-center">
          <span className={cn("inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold", adminPageStatusPillClass(page.status))}>
            {page.status}
          </span>
          <h3 className="text-xl font-bold text-[#0a1628]">{page.title}</h3>
          <p className="text-sm text-slate-500">{page.category} Page</p>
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
            </button>
          ))}
        </div>

        {tab === "Overview" ? (
          <>
            <Section title="Page Information">
              <Row label="Page Title" value={page.title} />
              <Row label="Slug" value={page.slug} />
              <Row label="Category" value={page.category} />
              <Row
                label="Status"
                value={
                  <span className={cn("inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold", adminPageStatusPillClass(page.status))}>
                    {page.status}
                  </span>
                }
              />
              <Row label="Author" value={page.author} />
              <Row label="Created At" value={`${page.createdDate} ${page.createdTime}`} />
              <Row label="Last Updated" value={`${page.lastUpdatedDate} ${page.lastUpdatedTime}`} />
            </Section>

            <Section title="Page Description">
              <p className="text-sm leading-relaxed text-slate-600">{page.description}</p>
            </Section>

            <Section title="Page Statistics">
              <Row label="Page Views" value={page.pageViews.toLocaleString()} />
              <Row label="Unique Views" value={page.uniqueViews.toLocaleString()} />
              <Row label="Avg. Time on Page" value={page.avgTimeOnPage} />
              <Row label="Bounce Rate" value={page.bounceRate} />
            </Section>

            <Section title="Quick Actions">
              <div className="flex flex-col gap-2">
                <ActionButton tone="primary" Icon={Edit2}>Edit Page</ActionButton>
                <ActionButton tone="primary" Icon={Copy}>Duplicate Page</ActionButton>
                <ActionButton tone="danger" Icon={Archive}>Archive Page</ActionButton>
              </div>
            </Section>
          </>
        ) : null}

        {tab === "SEO Details" ? (
          <Section title="SEO Information">
            <Row label="Meta Title" value={page.title} />
            <Row label="Meta Description" value={page.description} />
            <Row label="Meta Keywords" value="travel, adventure, tours" />
            <Row label="Canonical URL" value={`/${page.slug}`} />
          </Section>
        ) : null}

        {tab === "Content" ? (
          <Section title="Page Content">
            <div className="rounded-lg border border-slate-200 bg-slate-50/60 p-4 text-sm leading-relaxed text-slate-600">
              {page.description}
            </div>
          </Section>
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

function ActionButton({
  tone,
  Icon,
  children,
}: {
  tone: "primary" | "danger";
  Icon: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
}) {
  return (
    <Button
      variant="outline"
      type="button"
      className={cn(
        "h-auto w-full justify-start gap-2 rounded-lg border py-2.5 font-semibold shadow-sm",
        tone === "primary" && "border-sky-200 bg-white text-[#0052FF] hover:bg-sky-50",
        tone === "danger" && "border-red-200 bg-red-50 text-red-600 hover:bg-red-100"
      )}
    >
      <Icon className="h-4 w-4" />
      <span className="text-sm">{children}</span>
    </Button>
  );
}