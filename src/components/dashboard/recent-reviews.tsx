import Link from "next/link";
import { Star } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const reviews = [
  {
    name: "Amira Hassan",
    initials: "AH",
    listing: "Dubai City Tour",
    rating: 5,
    comment: "Excellent guide and smooth booking...",
    date: "May 9, 2026",
  },
  {
    name: "James O’Neill",
    initials: "JO",
    listing: "Yacht — Sunset Cruise",
    rating: 4,
    comment: "Great experience, slightly crowded pier.",
    date: "May 8, 2026",
  },
  {
    name: "Priya Nair",
    initials: "PN",
    listing: "Abu Dhabi Day Trip",
    rating: 5,
    comment: "Worth every dirham. Highly recommend.",
    date: "May 7, 2026",
  },
  {
    name: "Omar Al Falahi",
    initials: "OF",
    listing: "Luxury Car Rental",
    rating: 5,
    comment: "Spotless vehicle and fast handover.",
    date: "May 6, 2026",
  },
];

function Stars({ n }: { n: number }) {
  return (
    <span className="inline-flex gap-0.5 text-amber-400">
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={`h-3.5 w-3.5 ${i < n ? "fill-current" : "fill-none text-slate-200"}`}
        />
      ))}
    </span>
  );
}

export function RecentReviews() {
  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between border-0 pb-0">
        <CardTitle>Recent Reviews</CardTitle>
        <Link
          href="/admin/dashboard"
          className="text-xs font-semibold text-[#0052FF] hover:underline"
        >
          View All
        </Link>
      </CardHeader>
      <CardContent className="overflow-x-auto pt-2">
        <table className="w-full min-w-[480px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <th className="pb-2 pr-3">Reviewer</th>
              <th className="pb-2 pr-3">Listing</th>
              <th className="pb-2 pr-3">Rating</th>
              <th className="pb-2 pr-3">Comment</th>
              <th className="pb-2">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {reviews.map((r) => (
              <tr key={r.name + r.date}>
                <td className="py-3 pr-3">
                  <div className="flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-200 text-xs font-bold text-slate-700">
                      {r.initials}
                    </div>
                    <span className="font-medium text-slate-900">{r.name}</span>
                  </div>
                </td>
                <td className="py-3 pr-3 text-slate-600">{r.listing}</td>
                <td className="py-3 pr-3">
                  <Stars n={r.rating} />
                </td>
                <td className="max-w-[200px] truncate py-3 pr-3 text-xs text-slate-600">
                  {r.comment}
                </td>
                <td className="whitespace-nowrap py-3 text-xs text-slate-500">
                  {r.date}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  );
}
