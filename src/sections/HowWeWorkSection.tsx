const steps = [
  {
    title: 'A proper conversation',
    body: 'A 30 minute call about what you\u2019re building and where it\u2019s stuck. If we\u2019re not the right fit, we\u2019ll say so and point you somewhere better.',
  },
  {
    title: 'You meet the people',
    body: 'We suggest one or two people for the work. You talk to them before anything is signed, not a sales rep.',
  },
  {
    title: 'Start small',
    body: 'The first piece of work is short, a week or two, so you can judge us on real output instead of promises.',
  },
  {
    title: 'Then keep going, or don\u2019t',
    body: 'Weekly updates, the code in your repository from day one, and no long lock-in. You stay because it\u2019s working.',
  },
];

export default function HowWeWorkSection() {
  return (
    <section id="how-we-work" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <h2 className="max-w-2xl font-serif text-3xl leading-tight font-medium text-ink sm:text-[2.6rem]">
        How a project with us usually goes
      </h2>
      <ol className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <li key={s.title} className="border-t-2 border-ink pt-5">
            <span className="font-mono text-sm text-ink-soft">0{i + 1}</span>
            <h3 className="mt-2 text-lg font-semibold text-ink">{s.title}</h3>
            <p className="mt-2 leading-relaxed text-ink-soft">{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
