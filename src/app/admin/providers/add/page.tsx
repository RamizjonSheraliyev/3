import { redirect } from "next/navigation";

export default function AddProviderRedirectPage() {
  redirect("/admin/providers?add=1");
}
