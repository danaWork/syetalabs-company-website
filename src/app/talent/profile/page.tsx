import Link from "next/link";
import { redirect } from "next/navigation";
import ProfileEditor from "@/components/talent/ProfileForm";
import { dateText } from "@/components/talent/format";
import SignOut from "@/components/talent/SignOut";
import { isAdmin, sessionEmail } from "@/lib/talent/auth";
import { profileByEmail } from "@/lib/talent/profile";
import { usesOf } from "@/lib/talent/uses";

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const email = await sessionEmail();
  if (!email) redirect("/talent");
  const profile = await profileByEmail(email);
  const uses = profile ? await usesOf(profile.id) : [];

  return (
    <main className="mx-auto max-w-3xl px-5 py-12 sm:px-8 md:py-16">
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-ink-soft">
        <span className="break-all">Signed in as {email}</span>
        <span className="flex gap-5">
          {isAdmin(email) && <Link href="/talent/admin" className="font-medium text-moss underline underline-offset-2">All profiles</Link>}
          <SignOut />
        </span>
      </div>
      <h1 className="mt-6 text-4xl font-semibold tracking-[-0.03em]">{profile ? "Your profile" : "Create your profile"}</h1>
      <p className="mt-3 text-lg leading-relaxed text-ink-soft">
        {profile
          ? "Keep your availability and rate up to date, so we only put you forward for work you can take."
          : "Upload your CV and we fill in most of this for you."}
      </p>
      {uses.length > 0 && (
        <section className="mt-8 rounded-lg bg-paper-deep p-6">
          <h2 className="font-semibold">Jobs we used your CV for</h2>
          <ul className="mt-2 space-y-1">
            {uses.map((u) => (
              <li key={u.id} className="flex justify-between gap-4">
                <span>{u.job_title}</span>
                <span className="shrink-0 text-ink-soft">{dateText(u.created_at)}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
      <ProfileEditor profile={profile} />
    </main>
  );
}
