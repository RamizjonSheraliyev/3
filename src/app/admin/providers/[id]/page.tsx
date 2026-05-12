import { notFound, redirect } from "next/navigation";
import { MOCK_PROVIDERS } from "@/lib/mock-providers";
import { ProviderProfileViewPage } from "@/components/features/providers/provider-profile-view";

export default function AdminProviderProfilePage({
  params,
  searchParams,
}: {
  params: { id: string };
  searchParams?: { tab?: string };
}) {
  const row = MOCK_PROVIDERS.find((p) => p.id === params.id);
  if (!row) {
    notFound();
  }
  if (searchParams?.tab === "business") {
    redirect(`/admin/providers/${params.id}/business`);
  }
  return <ProviderProfileViewPage row={row} />;
}
