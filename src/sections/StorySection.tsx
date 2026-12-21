const values = [
  {
    title: 'Say only what is true',
    body: 'No inflated numbers, no promises we can\u2019t keep. If something is late, you hear it from us first.',
  },
  {
    title: 'Ship small, ship often',
    body: 'A working version this week beats a perfect plan next quarter.',
  },
  {
    title: 'The people who build it share in it',
    body: 'Our steady contributors share in the profit and have a say in decisions.',
  },
  {
    title: 'A pace we can keep',
    body: 'We plan for years, not sprints, and we look after our people\u2019s time.',
  },
];

export default function StorySection() {
  return (
    <section id="story" className="bg-paper-deep/60">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
        <div>
          <p className="text-sm font-medium text-moss">Our story</p>
          <h2 className="mt-3 font-serif text-3xl leading-tight font-medium text-ink sm:text-[2.6rem]">
            Started in Kandy in 2020. Still here.
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-soft">
            <p>
              Syeta Labs began in August 2020 with a few friends and a handful
              of freelance clients. By 2023 we were a proper team with an
              office in Colombo, building things like a mobile wallet for a
              finance company.
            </p>
            <p>
              Then the team split up, and we had to start again much smaller.
              We tried a few ideas, some of them too clever for their own good.
              What we learned is simple: the work people actually value is
              experienced people who show up, and tools that make a small
              business&apos;s day easier.
            </p>
            <p>
              So that&apos;s what we do now. We work from the Incubation Center
              at the University of Peradeniya, with a network of engineers
              we&apos;ve known for years, and we&apos;re building Syeta Labs
              back up one good project at a time.
            </p>
          </div>
          <p className="mt-8 font-serif text-lg text-ink italic">
            Danushka Ariyarathne, founder
          </p>
        </div>

        <div>
          <h3 className="text-sm font-medium tracking-wide text-ink-soft uppercase">
            What we hold ourselves to
          </h3>
          <ul className="mt-5 space-y-6">
            {values.map((v) => (
              <li key={v.title} className="border-l-2 border-leaf pl-5">
                <p className="font-medium text-ink">{v.title}</p>
                <p className="mt-1 leading-relaxed text-ink-soft">{v.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
