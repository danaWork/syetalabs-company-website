import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import AdminList from "@/components/talent/AdminList";
import SignOut from "@/components/talent/SignOut";
import { isAdmin, sessionEmail } from "@/lib/talent/auth";
import { adminProfiles } from "@/lib/talent/profile";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const email = await sessionEmail();
  if (!email) redirect("/talent");
  if (!isAdmin(email)) notFound();
  return (
    <main className="mx-auto max-w-7xl px-5 py-10 sm:px-8 md:py-14">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-4xl font-semibold tracking-[-0.03em]">Talent network</h1>
        <span className="flex flex-wrap items-center gap-5 text-sm">
          <Link href="/talent/admin/add" className="rounded-full bg-ink px-5 py-2.5 text-base font-medium text-paper transition hover:bg-moss">Add a CV</Link>
          <Link href="/talent/profile" className="font-medium text-moss underline underline-offset-2">My own profile</Link>
          <SignOut />
        </span>
      </div>
      <AdminList profiles={await adminProfiles()} />
    </main>
  );
}
