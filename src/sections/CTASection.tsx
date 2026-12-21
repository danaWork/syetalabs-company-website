import Link from 'next/link';

export default function CTASection() {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-28 sm:px-8">
      <div className="rounded-xl bg-ink px-7 py-14 text-paper sm:px-14 sm:py-16">
        <h2 className="max-w-2xl font-serif text-3xl leading-tight font-medium sm:text-[2.6rem]">
          Got something to build, or a team that&apos;s stretched thin?
        </h2>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-paper/75">
          Write a few lines about it. A real person replies, usually within
          three working days, and the first call costs you nothing but half an
          hour.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
          <Link
            href="/contact"
            className="rounded-full bg-leaf px-6 py-3 font-medium text-ink transition hover:bg-paper"
          >
            Write to us
          </Link>
          <a
            href="https://www.upwork.com/agencies/1372270430554996736/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-paper underline decoration-leaf decoration-2 underline-offset-4 hover:text-leaf"
          >
            Or hire us on Upwork
          </a>
        </div>
        <p className="mt-10 border-t border-paper/15 pt-6 text-paper/70">
          Are you a senior engineer, designer or finance professional who wants
          interesting part-time work?{' '}
          <Link href="/contact?topic=network" className="text-paper underline underline-offset-4 hover:text-leaf">
            Join the network
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
