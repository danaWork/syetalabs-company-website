import type { Metadata } from 'next';
import Image from 'next/image';
import Header from '@/components/Header';
import { caseStudies } from '@/data/caseStudies';
import { ClosingCTA } from '@/sections/blocks';

const study = caseStudies.find((s) => s.href === '/case-studies/lb-finance')!;
const description =
  'How a Syeta Labs team of about five rebuilt the LB CIM finance app in Flutter for Android and iOS and handed it over to LB Finance.';

export const metadata: Metadata = {
  title: 'LB Finance case study: the LB CIM app in Flutter',
  description,
  alternates: { canonical: study.href },
  openGraph: {
    title: 'Rebuilding the LB CIM finance app in Flutter',
    description,
    url: study.href,
    siteName: 'Syeta Labs',
    type: 'article',
    images: [{ url: study.image.src, width: study.image.width, height: study.image.height, alt: study.image.alt }],
  },
};

const facts = [
  { label: 'Client', value: 'LB Finance PLC, Sri Lanka' },
  { label: 'Our part', value: 'The mobile app, for Android and iOS' },
  { label: 'Team', value: 'About five people on the app' },
  { label: 'Built with', value: 'Flutter, with Firebase for push notifications' },
];

const features = [
  ['Fund transfers', 'Send money from the phone.'],
  ['Bill payments', 'Pay bills without visiting a branch or standing in a queue.'],
  ['Scheduled payments', 'Set a payment once and let it run on its date.'],
  ['Lease and loan payments', 'Pay LB Finance leases and loans from the same app.'],
  ['Gold loan top-ups', 'Top up an existing gold loan from the app.'],
  ['Push notifications', 'Messages sent to the customer’s phone through Firebase.'],
];

function Chapter({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-5 border-t border-line py-12 md:py-16 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
      <h2 className="text-3xl leading-tight font-semibold tracking-[-0.03em] text-ink">{title}</h2>
      <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-ink-soft">{children}</div>
    </section>
  );
}

/* The system in layers, with our layer filled in, so credit is clear at a glance. */
function WhoDidWhat() {
  const row = 'grid gap-1 rounded-xl px-6 py-5 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-6';
  return (
    <div className="grid gap-3 text-base">
      <div className={`${row} bg-leaf py-8 text-night`}>
        <div>
          <p className="text-xl font-semibold">Mobile app</p>
          <p className="mt-1">One Flutter codebase for Android and iOS</p>
        </div>
        <p className="font-semibold">Syeta Labs</p>
      </div>
      <div className={`${row} border border-white/20 text-white`}>
        <div>
          <p className="font-semibold">Backend</p>
          <p className="mt-1 text-white/65">Java services behind the app</p>
        </div>
        <p className="text-white/80">A separate company</p>
      </div>
      <div className={`${row} border border-white/20 text-white`}>
        <div>
          <p className="font-semibold">Security certification</p>
          <p className="mt-1 text-white/65">Following Central Bank of Sri Lanka guidelines</p>
        </div>
        <p className="text-white/80">TechCERT</p>
      </div>
      <div className={`${row} border border-white/20 text-white`}>
        <div>
          <p className="font-semibold">After handover</p>
          <p className="mt-1 text-white/65">Running and developing the app</p>
        </div>
        <p className="text-white/80">LB Finance internal team</p>
      </div>
    </div>
  );
}

export default function LbFinanceCaseStudy() {
  return (
    <>
      <Header />
      <main>
        <section className="text-white" style={{ background: study.ground }}>
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pt-16 pb-20 sm:px-8 md:pt-24 md:pb-28 lg:grid-cols-[1.1fr_1fr]">
            <div className="hero-rise">
              <p className="text-[15px] font-medium text-white/75">LB Finance case study</p>
              <h1 className="mt-5 text-[2.6rem] leading-[1.04] font-semibold tracking-[-0.035em] sm:text-6xl">
                Rebuilding the LB CIM finance app in Flutter
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/80 sm:text-xl">
                LB Finance had an Android app written in Java. Our team rebuilt it in Flutter for Android and iOS,
                then handed it over to their internal team. LB CIM has now passed 500,000 downloads.
              </p>
            </div>
            <Image src={study.image.src} alt={study.image.alt} width={study.image.width} height={study.image.height} unoptimized priority className="hero-aside h-auto w-full max-w-[560px] justify-self-center rounded-2xl" />
          </div>
        </section>

        <dl className="mx-auto grid max-w-7xl gap-x-10 gap-y-7 px-5 py-12 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label}>
              <dt className="text-sm text-ink-soft">{f.label}</dt>
              <dd className="mt-1.5 text-lg leading-snug font-medium text-ink">{f.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mx-auto max-w-7xl px-5 pb-10 sm:px-8">
          <Chapter title="The starting point">
            <p>
              LB CIM is the finance app of LB Finance, one of Sri Lanka&apos;s leading finance companies. Customers use
              it to move money, pay bills and manage their loans.
            </p>
            <p>
              The existing Android app was written in Java. The job was to move it to Flutter and deliver it for both
              Android and iOS. With Flutter, both phones share one codebase, so a new feature is written once instead
              of twice.
            </p>
          </Chapter>

          <Chapter title="What we built">
            <p>
              A team of about five worked on the app. We rebuilt it in Flutter and connected it to the Java
              backend, which a separate company looked after. Push notifications run through Firebase.
            </p>
            <p>
              This was before AI coding tools, so the team wrote and checked the app by hand.
            </p>
            <dl className="grid gap-x-10 gap-y-6 pt-4 sm:grid-cols-2">
              {features.map(([name, body]) => (
                <div key={name}>
                  <dt className="font-semibold text-ink">{name}</dt>
                  <dd className="mt-1 text-base leading-relaxed">{body}</dd>
                </div>
              ))}
            </dl>
          </Chapter>
        </div>

        <section className="bg-night py-20 text-white md:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <div>
              <h2 className="text-4xl leading-[1.08] font-semibold tracking-[-0.03em]">Who did what</h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-white/70">
                A finance app is the work of several companies. We were responsible for the part customers hold in
                their hands.
              </p>
            </div>
            <WhoDidWhat />
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-5 pt-10 sm:px-8 [&>section:first-child]:border-t-0">
          <Chapter title="The hardest part was security">
            <p>
              An app that moves money has to prove it is safe. The Central Bank of Sri Lanka sets a{' '}
              <a href="https://www.cbsl.gov.lk/en/node/8000" target="_blank" rel="noopener noreferrer" className="font-medium text-moss underline underline-offset-4">
                minimum compliance standard for payment apps
              </a>
              , and LB CIM had to earn a security certificate.
            </p>
            <p>
              TechCERT carried out the certification following the Central Bank&apos;s guidelines. Getting through it was
              the toughest stage of the project, and the app was certified.
            </p>
          </Chapter>

          <Chapter title="The result">
            <p>
              LB Finance got one Flutter app for Android and iOS, and its internal team took over the code. The
              app has kept growing in their hands, and LB CIM has now passed 500,000 downloads.
            </p>
            <p>
              <a href="https://lbcim.com" target="_blank" rel="noopener noreferrer" className="font-medium text-moss underline underline-offset-4">
                See LB CIM today at lbcim.com
              </a>
            </p>
          </Chapter>
        </div>

        <ClosingCTA
          topic="build"
          title="Have an app that needs the same move?"
          lead="If you run an older Android or iOS app, or need a team that has worked on a certified finance app, tell us about it."
        />
      </main>
    </>
  );
}
