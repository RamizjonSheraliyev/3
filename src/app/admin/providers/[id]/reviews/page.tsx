import { notFound } from "next/navigation";
import { MOCK_PROVIDERS } from "@/lib/mock-providers";
import { ProviderManageReviewsPage } from "@/components/features/providers/provider-manage-reviews-page";

export default function AdminProviderReviewsPage({
  params,
}: {
  params: { id: string };
}) {
  const row = MOCK_PROVIDERS.find((p) => p.id === params.id);
  if (!row) {
    notFound();
  }
  return <ProviderManageReviewsPage row={row} />;
}
