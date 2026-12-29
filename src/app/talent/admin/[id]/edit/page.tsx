import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import ProfileEditor from "@/components/talent/ProfileForm";
import { isAdmin, sessionEmail } from "@/lib/talent/auth";
import { adminProfile } from "@/lib/talent/profile";

export const dynamic = "force-dynamic";

export default async function EditPage({ params }: { params: Promise<{ id: string }> }) {
  const email = await sessionEmail();
  if (!email) redirect("/talent");
  if (!isAdmin(email)) notFound();
  const profile = await adminProfile((await params).id);
  if (!profile) notFound();
  // Once a person saves their own profile, only they can change it.
  if (!profile.added_by_us) redirect(`/talent/admin/${profile.id}`);
  return (
    <main className="mx-auto max-w-3xl px-5 py-12 sm:px-8 md:py-16">
      <Link href={`/talent/admin/${profile.id}`} className="text-sm font-medium text-moss underline underline-offset-2">Back to the profile</Link>
      <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em]">Edit {profile.full_name}</h1>
      <ProfileEditor profile={profile} team />
    </main>
  );
}
