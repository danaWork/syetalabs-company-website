import Link from 'next/link';

const facts = [
  { label: 'Based in', value: 'Kandy, Sri Lanka' },
  { label: 'Building software since', value: '2020' },
  { label: 'People we can call on', value: 'About 50, mostly senior engineers and tech leads' },
  { label: 'Upwork job success', value: '100%' },
];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 pt-16 pb-20 sm:px-8 md:pt-24 lg:grid-cols-[1.35fr_1fr] lg:gap-16 lg:pb-28">
        <div>
          <p className="mb-6 text-sm font-medium tracking-wide text-moss">
            A small software studio in Sri Lanka
          </p>
          <h1 className="font-serif text-[2.6rem] leading-[1.08] font-medium tracking-tight text-ink sm:text-6xl">
            Experienced people for your team, and a few{' '}
            <span className="scribble italic">useful</span> products of our own.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-soft">
            We put senior developers, designers and finance people on your
            project, by the hour or as a whole team. We also build simple AI
            tools for small businesses, starting with a WhatsApp assistant
            that answers your customers in Sinhala, Tamil or English.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link
              href="/contact"
              className="rounded-full bg-ink px-6 py-3 font-medium text-paper transition hover:bg-moss"
            >
              Tell us what you&apos;re building
            </Link>
            <Link
              href="#teams"
              className="font-medium text-ink underline decoration-leaf decoration-2 underline-offset-[6px] hover:decoration-ink"
            >
              See how teams work
            </Link>
          </div>
        </div>

        <aside className="self-center">
          <div className="rotate-[0.6deg] rounded-sm border border-line bg-[#fffdf8] p-7 shadow-[0_1px_0_#ddd3c3,0_18px_40px_-24px_rgba(1,42,56,0.35)]">
            <p className="font-serif text-xl leading-snug text-ink">
              &ldquo;When you write to us, I read it, and I&apos;ll tell you
              honestly whether we&apos;re the right people for the job.&rdquo;
            </p>
            <p className="mt-4 text-sm text-ink-soft">
              Danushka Ariyarathne, founder
            </p>
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-6">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="text-xs uppercase tracking-wider text-ink-soft/80">
                  {f.label}
                </dt>
                <dd className="mt-1 text-[15px] font-medium text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}
