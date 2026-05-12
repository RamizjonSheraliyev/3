"use client";

import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const usersPts =
  "0,120 40,100 80,95 120,70 160,55 200,45 240,40 280,35 320,30 360,25 400,20";
const bookingsPts =
  "0,140 40,130 80,115 120,100 160,90 200,85 240,75 280,68 320,60 360,52 400,48";
const revenuePts =
  "0,160 40,150 80,140 120,125 160,115 200,105 240,95 280,88 320,80 360,72 400,65";

export function AnalyticsChart() {
  const [range, setRange] = React.useState("month");
  const uid = React.useId().replace(/:/g, "");

  return (
    <Card className="min-h-[320px]">
      <CardHeader className="flex-row flex-wrap items-center justify-between gap-3 border-0 pb-0">
        <div>
          <CardTitle>Analytics Overview</CardTitle>
          <p className="text-xs text-slate-500">Users, bookings & revenue</p>
        </div>
        <label className="flex items-center gap-2 text-xs text-slate-600">
          <span className="sr-only">Period</span>
          <select
            value={range}
            onChange={(e) => setRange(e.target.value)}
            className={cn(
              "rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-800 shadow-sm",
              "focus:border-[#0052FF] focus:outline-none focus:ring-1 focus:ring-[#0052FF]"
            )}
          >
            <option value="month">This Month</option>
            <option value="week">This Week</option>
            <option value="year">This Year</option>
          </select>
        </label>
      </CardHeader>
      <CardContent className="pt-4">
        <div className="relative h-[220px] w-full">
          <svg
            viewBox="0 0 400 200"
            className="h-full w-full overflow-visible"
            preserveAspectRatio="none"
            role="img"
            aria-label="Line chart: users, bookings, revenue over time"
          >
            <defs>
              <linearGradient id={`${uid}-u`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0052FF" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#0052FF" stopOpacity="0" />
              </linearGradient>
              <linearGradient id={`${uid}-b`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
              </linearGradient>
              <linearGradient id={`${uid}-r`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[40, 80, 120, 160].map((y) => (
              <line
                key={y}
                x1="0"
                y1={y}
                x2="400"
                y2={y}
                stroke="#e2e8f0"
                strokeWidth="1"
              />
            ))}
            <polygon fill={`url(#${uid}-u)`} points={`0,200 ${usersPts} 400,200`} />
            <polyline
              fill="none"
              stroke="#0052FF"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={usersPts}
            />
            <polygon fill={`url(#${uid}-b)`} points={`0,200 ${bookingsPts} 400,200`} />
            <polyline
              fill="none"
              stroke="#8b5cf6"
              strokeWidth="2"
              strokeLinecap="round"
              points={bookingsPts}
            />
            <polygon fill={`url(#${uid}-r)`} points={`0,200 ${revenuePts} 400,200`} />
            <polyline
              fill="none"
              stroke="#10b981"
              strokeWidth="2"
              strokeLinecap="round"
              points={revenuePts}
            />
          </svg>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-slate-600">
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#0052FF]" /> Users
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-violet-500" /> Bookings
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500" /> Revenue
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
