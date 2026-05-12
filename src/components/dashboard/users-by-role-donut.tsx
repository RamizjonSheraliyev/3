import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const segments = [
  { label: "Users", pct: 79, color: "#0052FF" },
  { label: "Providers", pct: 17, color: "#8b5cf6" },
  { label: "Admins", pct: 4, color: "#f59e0b" },
];

export function UsersByRoleDonut() {
  const gradient = `conic-gradient(${segments
    .reduce(
      (acc, s) => {
        const start = acc.at;
        const end = start + s.pct;
        acc.parts.push(`${s.color} ${start}% ${end}%`);
        acc.at = end;
        return acc;
      },
      { at: 0, parts: [] as string[] }
    )
    .parts.join(", ")})`;

  return (
    <Card className="h-full">
      <CardHeader className="border-0 pb-0">
        <CardTitle>Users by Role</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center pt-2">
        <div
          className="relative h-40 w-40 rounded-full p-1"
          style={{ background: gradient }}
        >
          <div className="flex h-full w-full items-center justify-center rounded-full bg-white">
            <div className="text-center">
              <p className="text-2xl font-bold text-slate-900">100%</p>
              <p className="text-xs text-slate-500">Roles</p>
            </div>
          </div>
        </div>
        <ul className="mt-4 w-full space-y-2 text-xs">
          {segments.map((s) => (
            <li key={s.label} className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-2 text-slate-600">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: s.color }}
                />
                {s.label}
              </span>
              <span className="font-semibold text-slate-900">{s.pct}%</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
