import { notFound } from "next/navigation";
import { MOCK_PROVIDERS } from "@/lib/mock-providers";
import { ProviderBusinessInformationPage } from "@/components/features/providers/provider-business-information-page";

export default function AdminProviderBusinessInformationRoutePage({
  params,
}: {
  params: { id: string };
}) {
  const row = MOCK_PROVIDERS.find((p) => p.id === params.id);
  if (!row) {
    notFound();
  }
  return <ProviderBusinessInformationPage row={row} />;
}
