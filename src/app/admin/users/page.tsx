import { UsersList } from "@/components/features/users/users-list";

export default function UsersPage({
  searchParams,
}: {
  searchParams: { add?: string };
}) {
  return <UsersList initialAddOpen={searchParams.add === "1"} />;
}
