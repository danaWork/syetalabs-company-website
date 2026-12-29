import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import AdminControls from "@/components/talent/AdminControls";
import { availabilityText, dateText, rateText, updatedText } from "@/components/talent/format";
import DeleteProfile from "@/components/talent/DeleteProfile";
import TailorCv from "@/components/talent/TailorCv";
import { quietButtonClass } from "@/components/talent/ui";
import { isAdmin, sessionEmail } from "@/lib/talent/auth";
import { adminProfile } from "@/lib/talent/profile";
import { firstName } from "@/lib/talent/text";
import { usesOf } from "@/lib/talent/uses";

export const dynamic = "force-dynamic";

export default async function AdminProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const email = await sessionEmail();
  if (!email) redirect("/talent");
  if (!isAdmin(email)) notFound();
  const p = await adminProfile((await params).id);
  if (!p) notFound();
  const uses = await usesOf(p.id);

  const name = firstName(p.full_name);
  const hello = `Hi ${name}, this is Syeta Labs. We found a remote job that may fit you. Are you free, and ${p.hourly_usd || p.monthly_usd ? `is your rate still ${rateText(p)}` : "what is your rate"}?`;
  const link = "break-all underline underline-offset-2";
  const details: [string, React.ReactNode][] = [
    ["Availability", availabilityText(p) + (p.hours_per_week ? `, ${p.hours_per_week} hours a week` : "")],
    ["Their rate", rateText(p)],
    ["WhatsApp", p.whatsapp ? `+${p.whatsapp}` : "Not given"],
    ["Email", <a key="email" href={`mailto:${p.email}`} className={link}>{p.email}</a>],
  ];
  if (p.city) details.push(["City", p.city]);
  if (p.linkedin_url) details.push(["LinkedIn", <a key="in" href={p.linkedin_url} target="_blank" rel="noopener noreferrer" className={link}>{p.linkedin_url}</a>]);
  if (p.portfolio_url) details.push(["GitHub or portfolio", <a key="web" href={p.portfolio_url} target="_blank" rel="noopener noreferrer" className={link}>{p.portfolio_url}</a>]);

  return (
    <main className="mx-auto max-w-6xl px-5 py-10 sm:px-8 md:py-14">
      <Link href="/talent/admin" className="text-sm font-medium text-moss underline underline-offset-2">All engineers</Link>
      <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em]">{p.full_name}</h1>
      <p className="mt-1 text-lg text-ink-soft">{p.headline}</p>
      <p className="mt-1 text-sm text-ink-soft">{p.level}, {p.years} {p.years === 1 ? "year" : "years"}{p.english && `, ${p.english} English`}. {updatedText(p.updated_at)}.</p>
      {p.added_by_us && (
        <p className="mt-1 text-sm text-ink-soft">
          Our team added this profile. <Link href={`/talent/admin/${p.id}/edit`} className="font-medium text-moss underline underline-offset-2">Edit it</Link>, until {name} signs in and saves it.
        </p>
      )}
      <p className="mt-4 flex flex-wrap gap-1.5">
        {p.skills.map((s) => <span key={s} className="rounded bg-paper-deep px-2 py-0.5 text-sm">{s}</span>)}
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.9fr_1fr]">
        <div className="min-w-0 space-y-10">
          <TailorCv id={p.id} name={name} />
          {uses.length > 0 && (
            <section>
              <h2 className="text-xl font-semibold">CVs made for jobs</h2>
              <ul className="mt-3 divide-y divide-line border-y border-line">
                {uses.map((u) => (
                  <li key={u.id} className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-3">
                    <span>
                      <a href={`/api/talent/uses/${u.id}`} className="font-medium text-moss underline underline-offset-2">{u.job_title}</a>
                      {u.company && <span className="text-ink-soft"> at {u.company}</span>}
                    </span>
                    <span className="text-sm text-ink-soft">{dateText(u.created_at)}{u.notified_at ? "" : ", email not sent"}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <section>
            <h2 className="text-xl font-semibold">Full profile</h2>
            <p className="mt-3 leading-relaxed whitespace-pre-line">{p.summary}</p>
            {p.experience.map((j, i) => (
              <div key={i} className="mt-5">
                <p className="font-semibold">{[j.title, j.company].filter(Boolean).join(", ")}</p>
                <p className="text-sm text-ink-soft">{j.dates}</p>
                <ul className="mt-1.5 list-disc space-y-1 pl-5">{j.points.map((t, k) => <li key={k}>{t}</li>)}</ul>
              </div>
            ))}
            {p.education && <p className="mt-5 whitespace-pre-line">{p.education}</p>}
          </section>
        </div>

        <aside className="order-first lg:order-none">
          <h2 className="text-xl font-semibold">Private details</h2>
          <dl className="mt-4 space-y-3 border-t border-line pt-4">
            {details.map(([k, v]) => (
              <div key={k}>
                <dt className="text-sm text-ink-soft">{k}</dt>
                <dd className="font-medium">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex flex-wrap gap-3">
            {p.whatsapp && <a href={`https://wa.me/${p.whatsapp}?text=${encodeURIComponent(hello)}`} target="_blank" rel="noopener noreferrer" className={quietButtonClass}>Message on WhatsApp</a>}
            {p.cv_filename && <a href={`/api/talent/admin/${p.id}/cv`} className={quietButtonClass}>Original CV</a>}
          </div>
          <AdminControls id={p.id} status={p.status} note={p.admin_note} />
          <DeleteProfile url={`/api/talent/admin/${p.id}`} label={`Delete ${name}'s profile`} next="/talent/admin" />
        </aside>
      </div>
    </main>
  );
}
