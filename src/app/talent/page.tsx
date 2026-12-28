import { redirect } from "next/navigation";
import SignIn from "@/components/talent/SignIn";
import { isAdmin, sessionEmail } from "@/lib/talent/auth";
import { talentConfigured } from "@/lib/talent/db";

export const dynamic = "force-dynamic";

const steps = [
  ["Upload your CV", "We read it and fill in your skills and experience. You check it, then add your availability and rate."],
  ["We put you forward", "When we find a remote job that fits, we prepare a CV for that job from your profile and send it. You get an email each time."],
  ["You meet the client", "If they want to talk, we message you on WhatsApp and set up the interview."],
];

export default async function TalentPage() {
  const email = await sessionEmail();
  if (email) redirect(isAdmin(email) ? "/talent/admin" : "/talent/profile");

  return (
    <main>
      <section className="bg-night text-white">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 sm:px-8 md:py-20 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-20">
          <div>
            <h1 className="text-4xl leading-[1.08] font-semibold tracking-[-0.03em] text-balance sm:text-5xl">
              Want remote work with overseas clients?
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/75">
              Join the Syeta Labs talent network. We put your profile forward when a client needs your skills. It&apos;s
              free to join, and we never charge you a fee.
            </p>
            <p className="mt-4 max-w-xl leading-relaxed text-white/75">
              We can&apos;t promise a job. We do promise to tell you every time we use your CV.
            </p>
          </div>
          {talentConfigured() ? (
            <SignIn />
          ) : (
            <p className="rounded-lg bg-white p-7 text-lg text-ink">The talent network opens soon. Please check back in a few days.</p>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
        <h2 className="text-3xl font-semibold tracking-[-0.02em]">How it works</h2>
        <ol className="mt-8 grid gap-8 md:grid-cols-3">
          {steps.map(([title, body], i) => (
            <li key={title} className="border-t-2 border-leaf pt-5">
              <h3 className="text-lg font-semibold">{i + 1}. {title}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-14 rounded-lg bg-paper-deep p-7 sm:p-9">
          <h2 className="text-xl font-semibold">What stays private</h2>
          <p className="mt-2 max-w-3xl leading-relaxed text-ink-soft">
            Only the Syeta Labs team sees your surname, phone number, email, original CV and rate. Clients get your first name, skills and work history. You can change your profile
            or delete it yourself at any time.
          </p>
        </div>
      </section>
    </main>
  );
}
