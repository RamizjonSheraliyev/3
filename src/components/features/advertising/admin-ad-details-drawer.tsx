"use client";

import * as React from "react";
import { Copy, Edit2, Eye, Move, Pause, PieChart, Play, Power, Receipt, Trash2 } from "lucide-react";
import { AdminRightDrawer } from "@/components/common/admin-right-drawer";
import { Button } from "@/components/ui/button";
import { adminAdStatusPillClass, type AdminAdRow } from "@/lib/mock-admin-advertising";
import { cn } from "@/lib/utils";

const tabs = ["Overview", "Performance", "Settings", "Actions"] as const;

export function AdminAdDetailsDrawer({ ad, onClose }: { ad: AdminAdRow | null; onClose: () => void }) {
  const [tab, setTab] = React.useState<(typeof tabs)[number]>("Overview");
  React.useEffect(() => { if (ad) setTab("Overview"); }, [ad]);
  if (!ad) return null;

  return (
    <AdminRightDrawer open={!!ad} onClose={onClose} title="Advertising Ads" className="max-w-[520px]">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <p className="text-xs text-slate-500">Dashboard › Advertising › Ads</p>
          <span className={cn("inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold", adminAdStatusPillClass(ad.status))}>{ad.status}</span>
        </div>

        <div className="flex items-center gap-2 border-b border-slate-100">
          {tabs.map((t) => (
            <button key={t} type="button" onClick={() => setTab(t)} className={cn("relative -mb-px border-b-2 px-3 py-2 text-sm font-semibold transition", tab === t ? "border-[#0052FF] text-[#0052FF]" : "border-transparent text-slate-500 hover:text-slate-700")}>{t}</button>
          ))}
        </div>

        {tab === "Overview" || tab === "Settings" ? (
          <>
            <Section title="Ad Details">
              <Row label="Ad ID" value={`#${ad.id}`} />
              <Row label="Ad Name" value={ad.name} />
              <Row label="Provider" value={ad.provider} />
              <Row label="Campaign" value={ad.campaign} />
              <Row label="Ad Type" value={<span className="inline-flex rounded-full bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-700">{ad.type}</span>} />
              <Row label="Placement" value={ad.placement} />
              <Row label="Target Device" value="All Devices" />
              <Row label="Start Date" value={ad.startDate} />
              <Row label="End Date" value={ad.endDate} />
              <Row label="Daily Budget" value={`AED ${ad.dailyBudget}`} />
              <Row label="Total Budget" value={`AED ${ad.totalBudget.toLocaleString()}`} />
              <Row label="Status" value={<span className={cn("inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold", adminAdStatusPillClass(ad.status))}>{ad.status}</span>} />
              <Row label="Last Updated" value={`${ad.lastUpdatedDate} ${ad.lastUpdatedTime}`} />
            </Section>

            <Section title="Ad Preview">
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={ad.thumbnail} alt="" className="h-40 w-full object-cover" />
                <div className="bg-gradient-to-r from-blue-600 to-violet-600 p-4 text-white">
                  <p className="text-[10px] uppercase tracking-widest text-white/80">Summer Getaway</p>
                  <p className="mt-1 text-base font-bold leading-snug">Escape to Luxury at Atlantis The Palm</p>
                  <button type="button" className="mt-2 rounded-md bg-white px-3 py-1 text-xs font-semibold text-blue-600">BOOK NOW</button>
                </div>
              </div>
            </Section>

            <Section title="Performance Summary">
              <Row label="Impressions" value={ad.impressions.toLocaleString()} />
              <Row label="Clicks" value={ad.clicks.toLocaleString()} />
              <Row label="CTR" value={ad.ctr} />
              <Row label="Spend (AED)" value={ad.spend.toLocaleString()} />
              <Row label="Conversions" value={ad.conversions.toLocaleString()} />
              <Row label="Conversion Rate" value={ad.conversionRate} />
              <Row label="Format" value={ad.format} />
              <Row label="File Size" value={ad.fileSize} />
              <Row label="Destination URL" value={ad.destinationUrl} truncate />
              <button type="button" className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-sky-200 bg-white px-3 py-2 text-sm font-semibold text-[#0052FF] hover:bg-sky-50"><Eye className="h-4 w-4" />Preview in New Tab</button>
            </Section>
          </>
        ) : null}

        {tab === "Performance" ? (
          <Section title="Action History">
            <HistoryRow action="Ad Created" by="Super Admin" when="Apr 28, 2025 11:15 AM" details="Ad created and published." />
            <HistoryRow action="Status Changed" by="Super Admin" when="May 02, 2025 09:30 AM" details="Ad status changed from Paused to Active." />
            <HistoryRow action="Ad Updated" by="Super Admin" when="May 09, 2025 02:45 PM" details="Daily budget increased from AED 350 to AED 450." />
            <HistoryRow action="Ad content updated" by="Super Admin" when="May 10, 2025 02:45 PM" details="Ad content and landing URL updated." />
          </Section>
        ) : null}

        {tab === "Actions" ? (
          <div className="space-y-4">
            <Section title="Status Actions">
              <ActionItem Icon={Pause} title="Pause Ad" desc="Temporarily pause this ad" tone="amber" />
              <ActionItem Icon={Power} title="Deactivate Ad" desc="Deactivate and stop showing this ad" tone="rose" />
              <ActionItem Icon={Play} title="Reactivate Ad" desc="Reactivate this ad" tone="primary" />
            </Section>
            <Section title="Management Actions">
              <ActionItem Icon={Edit2} title="Edit Ad" desc="Update ad details, content, and settings" />
              <ActionItem Icon={Copy} title="Duplicate Ad" desc="Create a copy of this ad" />
              <ActionItem Icon={Move} title="Change Placement" desc="Move this ad to another placement" />
              <ActionItem Icon={Receipt} title="Adjust Budget" desc="Update daily or total budget" />
            </Section>
            <Section title="Performance & Insights">
              <ActionItem Icon={PieChart} title="View Performance" desc="See detailed performance and analytics" />
              <ActionItem Icon={Eye} title="View Clicks" desc="View click logs and user activity" />
            </Section>
            <Section title="Danger Zone">
              <ActionItem Icon={Trash2} title="Delete Ad" desc="Permanently delete this ad" tone="danger" />
            </Section>
          </div>
        ) : null}
      </div>

      <div className="mt-6 flex items-center justify-end gap-2 border-t border-slate-100 pt-4">
        <Button variant="outline" type="button" onClick={onClose}>Close</Button>
        <Button type="button">Edit Ad</Button>
      </div>
    </AdminRightDrawer>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) { return (<section><h4 className="mb-2 text-sm font-bold text-[#0052FF]">{title}</h4><div className="space-y-2">{children}</div></section>); }
function Row({ label, value, truncate }: { label: string; value: React.ReactNode; truncate?: boolean }) { return (<div className="flex items-start justify-between gap-3 rounded-lg border border-slate-100 bg-slate-50/50 px-3 py-2"><span className="text-xs font-medium text-sky-700/90">{label}</span><span className={cn("text-right text-sm font-semibold text-[#0a1628]", truncate && "max-w-[60%] truncate")}>{value}</span></div>); }
function HistoryRow({ action, by, when, details }: { action: string; by: string; when: string; details: string }) { return (<div className="rounded-lg border border-slate-100 bg-slate-50/50 px-3 py-2"><div className="flex items-center justify-between text-xs"><p className="font-semibold text-slate-800">{action}</p><p className="text-slate-500">{when}</p></div><p className="mt-1 text-xs text-slate-500">By {by}</p><p className="mt-1 text-xs leading-relaxed text-slate-600">{details}</p></div>); }
function ActionItem({ Icon, title, desc, tone = "primary" }: { Icon: React.ComponentType<{ className?: string }>; title: string; desc: string; tone?: "primary" | "amber" | "rose" | "danger" }) { return (<button type="button" className={cn("flex w-full items-start gap-3 rounded-lg border px-3 py-2.5 text-left text-sm transition", tone === "primary" && "border-sky-200 bg-white hover:bg-sky-50", tone === "amber" && "border-amber-200 bg-amber-50/60 hover:bg-amber-50", tone === "rose" && "border-rose-200 bg-rose-50/60 hover:bg-rose-50", tone === "danger" && "border-red-200 bg-red-50/60 hover:bg-red-50")}><Icon className={cn("mt-0.5 h-4 w-4 shrink-0", tone === "primary" ? "text-[#0052FF]" : tone === "amber" ? "text-amber-600" : tone === "rose" ? "text-rose-600" : "text-red-600")} /><div className="min-w-0 flex-1"><p className={cn("text-sm font-semibold", tone === "danger" ? "text-red-700" : tone === "rose" ? "text-rose-700" : tone === "amber" ? "text-amber-800" : "text-slate-800")}>{title}</p><p className="mt-0.5 text-xs text-slate-500">{desc}</p></div></button>); }