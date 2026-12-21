import Link from 'next/link';

const roles = [
  {
    title: 'Developers',
    detail: 'Web, mobile, backend, cloud and DevOps, in the stacks most teams use today.',
  },
  {
    title: 'Designers',
    detail: 'Product and UI/UX design, from rough flows to a design system your developers can use.',
  },
  {
    title: 'QA and delivery',
    detail: 'Testers, and tech leads who can run a project so you don\u2019t have to.',
  },
  {
    title: 'Finance and back office',
    detail: 'Bookkeeping, reporting and the admin work that piles up when a company grows.',
  },
];

const ways = [
  {
    name: 'One person, by the hour',
    body: 'Add a developer or designer to your own team. Good when you know what you need and just need hands that already know the work.',
  },
  {
    name: 'A dedicated team, by the month',
    body: 'A small team with a lead who owns delivery. They join your standups, your Slack and your tools.',
  },
  {
    name: 'A fixed-price build',
    body: 'For a clear scope, like a first version of an app. We agree the price and the finish line before we start.',
  },
];

export default function TeamsSection() {
  return (
    <section id="teams" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div>
          <p className="text-sm font-medium text-moss">Syeta Teams</p>
          <h2 className="mt-3 font-serif text-3xl leading-tight font-medium text-ink sm:text-[2.6rem]">
            Senior people, not a bench of juniors.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-soft">
            Our network is about fifty people we&apos;ve studied with, worked
            with and shipped with over the years. Most are senior software
            engineers and tech leads at Sri Lankan and international
            companies. They take on work with us because they like the
            projects and the people.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">
            Before anyone works on your project, they do a short paid trial
            task with us. If it isn&apos;t a good fit, we tell you and find
            someone else.
          </p>
        </div>

        <div>
          <ul className="divide-y divide-line border-y border-line">
            {roles.map((r) => (
              <li key={r.title} className="grid gap-1 py-5 sm:grid-cols-[11rem_1fr] sm:gap-6">
                <span className="font-medium text-ink">{r.title}</span>
                <span className="leading-relaxed text-ink-soft">{r.detail}</span>
              </li>
            ))}
          </ul>

          <h3 className="mt-12 font-serif text-2xl font-medium text-ink">
            Three ways to work with us
          </h3>
          <ol className="mt-6 space-y-4">
            {ways.map((w, i) => (
              <li key={w.name} className="flex gap-5 rounded-lg bg-paper-deep/70 p-5">
                <span className="font-serif text-3xl leading-none text-moss/70 italic">{i + 1}</span>
                <div>
                  <p className="font-medium text-ink">{w.name}</p>
                  <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">{w.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <p className="mt-8 text-ink-soft">
            Rates depend on the role and how long you need someone. We&apos;ll
            give you a straight number on the first call.{' '}
            <Link
              href="/contact?topic=team"
              className="font-medium text-ink underline decoration-leaf decoration-2 underline-offset-4"
            >
              Ask about a team
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
