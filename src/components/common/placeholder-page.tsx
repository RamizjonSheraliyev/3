import { Card, CardContent } from "@/components/ui/card";

export function PlaceholderPage({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">{title}</h1>
        {description ? (
          <p className="mt-1 text-sm text-slate-600">{description}</p>
        ) : null}
      </div>
      <Card>
        <CardContent className="py-12 text-center text-sm text-slate-500">
          This section is ready for your content. Navigation is wired via the App Router.
        </CardContent>
      </Card>
    </div>
  );
}
