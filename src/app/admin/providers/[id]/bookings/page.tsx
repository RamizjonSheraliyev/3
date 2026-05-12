import { notFound } from "next/navigation";
import { MOCK_PROVIDERS } from "@/lib/mock-providers";
import { ProviderManageBookingsPage } from "@/components/features/providers/provider-manage-bookings-page";

export default function AdminProviderBookingsPage({
  params,
}: {
  params: { id: string };
}) {
  const row = MOCK_PROVIDERS.find((p) => p.id === params.id);
  if (!row) {
    notFound();
  }
  return <ProviderManageBookingsPage row={row} />;
}
