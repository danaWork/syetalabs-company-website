import Link from 'next/link';
import Header from '@/components/Header';
import PastClientsSection from '@/sections/PastClientsSection';
import EventsSection from '@/sections/EventsSection';
import { ClosingCTA, DarkHero, GhostButton, Icon, PrimaryButton, Process, SectionHeading, Stats } from '@/sections/blocks';
import { TeamPanel } from '@/sections/mocks';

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

const products = [
  {
    name: 'Syeta AI for WhatsApp',
    division: 'Syeta Tech',
    status: 'Pilot programme open',
    body: 'An AI assistant that answers customers, takes orders and bookings, and hands over to your staff. Sinhala, Tamil and English.',
    href: '/tech#products',
    icon: Icon.chat,
    tone: 'leaf',
  },
  {
    name: 'LendRoots',
    division: 'Syeta Finance',
    status: 'Early access for lenders',
    body: 'Loan origination, servicing and collections for finance and microfinance companies, with WhatsApp reminders built in.',
    href: '/finance#lendroots',
    icon: Icon.ledger,
    tone: 'sky',
  },
  {
    name: 'Syeta Crowdfunding',
    division: 'Syeta Finance',
    status: 'In development',
    body: 'A white-label platform for running fundraising campaigns: campaign pages, investor onboarding, payments and reporting.',
    href: '/finance#crowdfunding',
    icon: Icon.coins,
    tone: 'sky',
  },
];

const reasons = [
  { title: 'Senior by default', body: 'Our network is built around senior engineers, associate tech leads and tech leads. You get judgement, not just capacity.', icon: Icon.team },
  { title: 'Vetted before day one', body: 'Every specialist completes a paid technical trial with us before joining a client team.', icon: Icon.shield },
  { title: 'Founder-led accountability', body: 'Every engagement has a direct line to the founder. Decisions are fast and someone senior always owns the outcome.', icon: Icon.spark },
  { title: 'Your code, your IP', body: 'Work lives in your repositories from day one. No lock-in, no hidden layers between you and your team.', icon: Icon.code },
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
          eyebrow="Syeta Labs Group"
          title={<>Build senior teams.<br /><span className="text-white/55">Ship better software.</span></>}
          lead="Syeta Labs gives growing companies dedicated engineering and finance teams from Sri Lanka's senior talent, and builds the software products that power modern businesses."
          actions={
            <>
              <PrimaryButton href="/contact?topic=team">Build your team</PrimaryButton>
              <GhostButton href="#divisions">Explore our divisions</GhostButton>
            </>
          }
          aside={<TeamPanel />}
        />

        <PastClientsSection />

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
                { value: '2', label: 'Divisions: Tech and Finance' },
              ]}
            />
          </div>
        </section>

        {/* Divisions */}
        <section id="divisions" className="bg-night py-24 text-white md:py-32">
          <div className="mx-auto px-5 sm:px-8 max-w-7xl">
            <SectionHeading dark eyebrow="Our divisions" title="Two divisions. One standard of delivery." />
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
        <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32">
          <SectionHeading
            eyebrow="Our products"
            title="Software we build and own."
            lead="Alongside client work, we build products for the markets we know best: small businesses and the finance sector."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {products.map((p) => (
              <Link key={p.name} href={p.href} className="group flex flex-col rounded-2xl border border-line p-8 transition hover:-translate-y-0.5 hover:shadow-[0_24px_48px_-28px_rgba(7,26,33,0.35)]">
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${p.tone === 'leaf' ? 'bg-leaf/12 text-moss' : 'bg-sky/12 text-sky-deep'}`}>{p.icon}</div>
                <p className="mt-6 text-xs font-semibold tracking-wider text-ink-soft uppercase">{p.division}</p>
                <h3 className="mt-1 text-xl font-semibold tracking-tight text-ink">{p.name}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-ink-soft">{p.body}</p>
                <p className="mt-6 flex items-center justify-between text-sm">
                  <span className="rounded-full bg-paper-deep px-3 py-1 font-medium text-ink-soft">{p.status}</span>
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

        <EventsSection />

        <ClosingCTA
          title="Ready to build your team?"
          lead="Tell us what you're building. You'll speak directly with our founder, and get a clear plan for the team, timeline and cost."
        />
      </main>
    </>
  );
}
