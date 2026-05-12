import { redirect } from "next/navigation";

export default function AddUserRedirectPage() {
  redirect("/admin/users?add=1");
}
