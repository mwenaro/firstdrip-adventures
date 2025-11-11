import { redirect } from "next/navigation";

export default function Page() {
  // Admin page removed. Redirect to dashboard where leads are available.
  redirect("/dashboard");
}
