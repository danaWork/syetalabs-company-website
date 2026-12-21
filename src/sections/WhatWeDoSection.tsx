import Link from 'next/link';

export default function WhatWeDoSection() {
  return (
    <section className="border-y border-line bg-paper-deep/60">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <h2 className="max-w-2xl font-serif text-3xl leading-tight font-medium text-ink sm:text-4xl">
          Two things, done properly.
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">
          Client work keeps us close to real problems. Our products come out of
          those problems. That&apos;s the whole plan.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Link
            href="#teams"
            className="group rounded-lg border border-line bg-paper p-8 transition hover:border-ink/40"
          >
            <p className="text-sm font-medium text-moss">Syeta Teams</p>
            <h3 className="mt-3 font-serif text-2xl font-medium text-ink">
              People who&apos;ve done this before
            </h3>
            <p className="mt-3 leading-relaxed text-ink-soft">
              One developer for a few weeks, or a small team for a year. Most
              of our people are senior engineers and tech leads, so you get
              judgement, not just hours.
            </p>
            <p className="mt-6 text-sm font-medium text-ink group-hover:underline">
              How it works &rarr;
            </p>
          </Link>

          <Link
            href="#products"
            className="group rounded-lg border border-line bg-paper p-8 transition hover:border-ink/40"
          >
            <p className="text-sm font-medium text-moss">Syeta Products</p>
            <h3 className="mt-3 font-serif text-2xl font-medium text-ink">
              Small tools for businesses near us
            </h3>
            <p className="mt-3 leading-relaxed text-ink-soft">
              A WhatsApp assistant for shops, clinics and service businesses,
              and later, LendRoots: lending software for microfinance
              companies.
            </p>
            <p className="mt-6 text-sm font-medium text-ink group-hover:underline">
              See the products &rarr;
            </p>
          </Link>
        </div>
      </div>
    </section>
  );
}
