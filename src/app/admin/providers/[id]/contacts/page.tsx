import { notFound } from "next/navigation";
import { MOCK_PROVIDERS } from "@/lib/mock-providers";
import { ProviderContactVerificationPage } from "@/components/features/providers/provider-contact-verification-page";

export default function AdminProviderContactsPage({
  params,
}: {
  params: { id: string };
}) {
  const row = MOCK_PROVIDERS.find((p) => p.id === params.id);
  if (!row) {
    notFound();
  }
  return <ProviderContactVerificationPage row={row} />;
}
