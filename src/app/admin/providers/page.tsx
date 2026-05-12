import { ProvidersList } from "@/components/features/providers/providers-list";

export default function ProvidersPage({
  searchParams,
}: {
  searchParams: { add?: string };
}) {
  return <ProvidersList initialAddOpen={searchParams.add === "1"} />;
}
