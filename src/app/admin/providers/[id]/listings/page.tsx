import { notFound } from "next/navigation";
import { MOCK_PROVIDERS } from "@/lib/mock-providers";
import { ProviderManageListingsPage } from "@/components/features/providers/provider-manage-listings-page";

export default function AdminProviderListingsPage({
  params,
}: {
  params: { id: string };
}) {
  const row = MOCK_PROVIDERS.find((p) => p.id === params.id);
  if (!row) {
    notFound();
  }
  return <ProviderManageListingsPage row={row} />;
}
