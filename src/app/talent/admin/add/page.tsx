import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import ProfileEditor from "@/components/talent/ProfileForm";
import { isAdmin, sessionEmail } from "@/lib/talent/auth";

export const dynamic = "force-dynamic";

export default async function AddPage() {
  const email = await sessionEmail();
  if (!email) redirect("/talent");
  if (!isAdmin(email)) notFound();
  return (
    <main className="mx-auto max-w-3xl px-5 py-12 sm:px-8 md:py-16">
      <Link href="/talent/admin" className="text-sm font-medium text-moss underline underline-offset-2">All engineers</Link>
      <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em]">Add a CV</h1>
      <p className="mt-3 text-lg leading-relaxed text-ink-soft">For people who sent you a CV by email, WhatsApp or anywhere else.</p>
      <ProfileEditor profile={null} team />
    </main>
  );
}
