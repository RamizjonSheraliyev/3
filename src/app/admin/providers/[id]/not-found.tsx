import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ProviderNotFound() {
  return (
    <div className="mx-auto max-w-lg space-y-4 py-16 text-center">
      <h1 className="text-2xl font-bold text-slate-900">Provider not found</h1>
      <p className="text-sm text-slate-600">
        This provider does not exist or may have been removed.
      </p>
      <Button asChild>
        <Link href="/admin/providers">Back to Providers</Link>
      </Button>
    </div>
  );
}
