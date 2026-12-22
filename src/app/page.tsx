import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import PastClientsSection from '@/sections/PastClientsSection';
import { ClosingCTA, DarkHero, GhostButton, Icon, PrimaryButton, Process, SectionHeading, Stats } from '@/sections/blocks';
import { GroupOverviewPanel } from '@/sections/mocks';
import { products, remoteFunctions } from '@/data/company';

const divisions = [
  {
    href: '/tech',
    name: 'Syeta Tech',
    tag: 'Engineering',
    accent: 'text-leaf',
    ring: 'hover:border-leaf/60',
    dot: 'bg-leaf',
    title: 'Dedicated engineering teams and AI products.',
    body: 'Senior developers, tech leads, designers and QA engineers who embed in your team, plus our AI assistant for WhatsApp.',
    points: ['Dedicated product teams', 'Staff augmentation', 'Product engineering', 'AI and automation'],
  },
  {
    href: '/finance',
    name: 'Syeta Finance',
    tag: 'Finance & Fintech',
    accent: 'text-sky',
    ring: 'hover:border-sky/60',
    dot: 'bg-sky',
    title: 'Finance teams and software for lenders and fundraising.',
    body: 'Accounting and finance professionals for your back office, and the platforms behind modern lending and crowdfunding.',
    points: ['Finance and accounting teams', 'LendRoots lending software', 'Crowdfunding platform', 'Fintech engineering'],
  },
];


const reasons = [
  { title: 'Senior by default', body: 'Our network is built around senior engineers, associate tech leads and tech leads. You get judgement, not just capacity.', icon: Icon.team },
  { title: 'Vetted before day one', body: 'Every specialist completes a paid technical trial with us before joining a client team.', icon: Icon.shield },
  { title: 'Founder-led accountability', body: 'Every engagement has a direct line to the founder. Decisions are fast and someone senior always owns the outcome.', icon: Icon.spark },
  { title: 'Your code, your IP', body: 'Work lives in your repositories from day one. No lock-in, no hidden layers between you and your team.', icon: Icon.code },
];

const journey = [
  { year: '2022', title: 'Company outing', body: 'A day away from the screens with the whole team.', src: '/assets/journey/journey-2022-outing.jpg', alt: 'Eleven Syeta Labs team members sitting on a stone wall under large trees' },
  { year: '2022', title: 'Progress review at the Incubation Center', body: 'Presenting our work and roadmap to the University of Peradeniya incubation programme.', src: '/assets/journey/journey-2022-incubation.jpg', alt: 'Syeta Labs presenting to the incubation programme panel in a meeting room' },
  { year: '2025', title: 'Annual general meeting', body: 'The current team together at our 2025 AGM.', src: '/assets/journey/journey-2025-agm.jpg', alt: 'The Syeta Labs team standing together outdoors' },
  { year: '2025', title: 'Presenting the Multi-Religious AI Chatbot', body: 'Showing our first live AI product to the team at the AGM.', src: '/assets/journey/journey-2025-ai.jpg', alt: 'Team members watching a presentation of the Multi-Religious AI Chatbot' },
];

const steps = [
  { title: 'Discover', body: 'A working session on your roadmap, stack and the roles you need.' },
  { title: 'Match', body: 'We shortlist vetted specialists. You interview them before anything is signed.' },
  { title: 'Pilot', body: 'A focused first sprint so you judge the team on real delivery.' },
  { title: 'Scale', body: 'Grow the team as you grow, with weekly reporting and a single point of contact.' },
];

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <DarkHero
          eyebrow="Syeta Labs Group · Sri Lanka"
          title={<>Remote teams, software and AI.<br /><span className="text-white/55">One partner for all of it.</span></>}
          lead="We build dedicated remote teams for any function, from engineering and finance to marketing, sales, support, data entry and recovery. And we build our own AI and fintech products."
          actions={
            <>
              <PrimaryButton href="/contact?topic=remote">Build your team</PrimaryButton>
              <GhostButton href="#remote-teams">See what we do</GhostButton>
            </>
          }
          aside={<GroupOverviewPanel />}
        />

        <PastClientsSection />

        {/* Remote teams for any function */}
        <section id="remote-teams" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32">
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-end">
            <SectionHeading
              eyebrow="Remote teams"
              title="If it can be done remotely, we can build the team."
            />
            <p className="text-lg leading-relaxed text-ink-soft">
              Engineering is where we started, but our clients now ask for much more. We recruit, vet and manage
              remote teams for almost any business function, so you can scale without opening a new office.
            </p>
          </div>
          <ul className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-line sm:grid-cols-2 lg:grid-cols-4">
            {remoteFunctions.map((f) => (
              <li key={f.name} className="bg-white p-6">
                <p className="font-semibold text-ink">{f.name}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{f.detail}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <PrimaryButton href="/contact?topic=remote">Tell us the team you need</PrimaryButton>
            <p className="text-ink-soft">Don&apos;t see your function? Ask us. Chances are we can staff it.</p>
          </div>
        </section>

        {/* About */}
        <section id="about" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32">
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
            <SectionHeading
              eyebrow="People powering ambition"
              title="Sri Lankan talent, built to global standards."
            />
            <div className="space-y-5 text-lg leading-relaxed text-ink-soft">
              <p>
                Syeta Labs was founded in 2020 with a simple belief: great companies shouldn&apos;t be limited by
                access to great engineers. Since then we have delivered web, mobile and fintech products for
                clients in Sri Lanka and abroad, including a mobile wallet for one of the country&apos;s leading
                finance companies.
              </p>
              <p>
                Today we operate as a group with two divisions, Syeta Tech and Syeta Finance, headquartered at the
                Incubation Center of the University of Peradeniya, and backed by a network of senior engineers and
                finance professionals.
              </p>
            </div>
          </div>
          <div className="mt-16">
            <Stats
              items={[
                { value: '2020', label: 'Delivering since' },
                { value: '50+', label: 'Senior engineers and tech leads in our network' },
                { value: '100%', label: 'Job success score on Upwork' },
                { value: '12+', label: 'Business functions we staff remotely' },
              ]}
            />
          </div>
        </section>

        {/* Journey */}
        <section id="journey" className="bg-paper-deep py-24 md:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <SectionHeading eyebrow="Our journey" title="The people behind Syeta Labs." lead="A few moments from the road so far." />
            <ol className="mt-14 grid gap-6 sm:grid-cols-2">
              {journey.map((j) => (
                <li key={j.src} className="overflow-hidden rounded-2xl bg-white shadow-[0_24px_48px_-32px_rgba(7,26,33,0.35)]">
                  <div className="relative aspect-[4/3]">
                    <Image src={j.src} alt={j.alt} fill quality={90} sizes="(min-width: 1280px) 616px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                  </div>
                  <div className="p-7">
                    <p className="text-sm font-semibold tracking-wider text-moss">{j.year}</p>
                    <h3 className="mt-1 text-xl font-semibold tracking-tight text-ink">{j.title}</h3>
                    <p className="mt-2 leading-relaxed text-ink-soft">{j.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Divisions */}
        <section id="divisions" className="bg-night py-24 text-white md:py-32">
          <div className="mx-auto px-5 sm:px-8 max-w-7xl">
            <SectionHeading dark eyebrow="Our divisions" title="Two divisions. One standard of delivery."
              lead="Syeta Tech and Syeta Finance each run their own specialist teams and products, backed by the same group." />
            <div className="mt-14 grid gap-6 lg:grid-cols-2">
              {divisions.map((d) => (
                <Link key={d.name} href={d.href} className={`group flex flex-col rounded-3xl border border-white/10 bg-night-2 p-9 transition sm:p-11 ${d.ring}`}>
                  <div className="flex items-center gap-3">
                    <span className={`h-2.5 w-2.5 rounded-full ${d.dot}`} />
                    <span className="text-xl font-semibold">{d.name}</span>
                    <span className="ml-auto text-xs tracking-wider text-white/45 uppercase">{d.tag}</span>
                  </div>
                  <h3 className="mt-10 text-3xl leading-tight font-semibold tracking-tight">{d.title}</h3>
                  <p className="mt-4 leading-relaxed text-white/60">{d.body}</p>
                  <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {d.points.map((p) => (
                      <li key={p} className="flex items-center gap-2 text-sm text-white/80">
                        <span className={d.accent}>&#10003;</span> {p}
                      </li>
                    ))}
                  </ul>
                  <span className={`mt-10 inline-flex items-center gap-2 font-semibold ${d.accent}`}>
                    Visit {d.name} <span className="transition group-hover:translate-x-1">&rarr;</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Products */}
        <section id="products" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32">
          <SectionHeading
            eyebrow="Our products"
            title="Software we build and own."
            lead="Alongside client work, we build and run our own AI and fintech products."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {products.map((p) => (
              <Link key={p.name} href={p.href} {...(p.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="group flex flex-col rounded-2xl border border-line p-8 transition hover:-translate-y-0.5 hover:shadow-[0_24px_48px_-28px_rgba(7,26,33,0.35)]">
                {p.logo ? (
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-white">
                    <Image src={p.logo.src} alt={`${p.name} logo`} width={p.logo.width} height={p.logo.height} className="h-8 w-auto" />
                  </div>
                ) : (
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${p.tone === 'leaf' ? 'bg-leaf/12 text-moss' : 'bg-sky/12 text-sky-deep'}`}>{Icon[p.icon]}</div>
                )}
                <p className="mt-6 text-xs font-semibold tracking-wider text-ink-soft uppercase">{p.division}</p>
                <h3 className="mt-1 text-xl font-semibold tracking-tight text-ink">{p.name}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-ink-soft">{p.body}</p>
                <p className="mt-6 flex items-center justify-between text-sm">
                  <span className={`rounded-full px-3 py-1 font-medium ${p.external ? 'bg-leaf/15 text-moss' : 'bg-paper-deep text-ink-soft'}`}>{p.status}</span>
                  <span className="font-semibold text-ink transition group-hover:translate-x-1">&rarr;</span>
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* Process */}
        <section id="process" className="bg-night py-24 text-white md:py-32">
          <div className="mx-auto px-5 sm:px-8 max-w-7xl">
            <SectionHeading dark eyebrow="How we work" title="From first call to a working team in weeks." />
            <div className="mt-14"><Process steps={steps} /></div>
          </div>
        </section>

        {/* Why */}
        <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32">
          <SectionHeading eyebrow="Why Syeta Labs" title="The partner you'd build yourself." />
          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((r) => (
              <div key={r.title}>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-leaf/12 text-moss">{r.icon}</div>
                <h3 className="mt-5 text-lg font-semibold text-ink">{r.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{r.body}</p>
              </div>
            ))}
          </div>
        </section>

        <ClosingCTA
          title="Ready to build your team?"
          lead="Tell us the team you need, technical or not. You'll speak directly with our founder, and get a clear plan for the team, timeline and cost."
        />
      </main>
    </>
  );
}
