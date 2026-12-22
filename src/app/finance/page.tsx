import type { Metadata } from 'next';
import Image from 'next/image';
import Header from '@/components/Header';
import { ClosingCTA, DarkHero, FeatureGrid, GhostButton, Icon, PrimaryButton, Process, SectionHeading } from '@/sections/blocks';
import { LoanPanel, TeamPanel } from '@/sections/mocks';
import { CROWDFUNDING_URL, LENDROOTS_URL } from '@/data/company';

function SiteLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-7 py-3.5 font-semibold text-ink transition hover:border-ink hover:bg-ink/5">
      {children} <span aria-hidden>&#8599;</span>
    </a>
  );
}

export const metadata: Metadata = {
  title: 'Syeta Finance',
  description: 'Finance and accounting teams, LendRoots lending software, a crowdfunding platform and fintech engineering from Syeta Labs.',
};

const services = [
  {
    title: 'Finance and accounting teams',
    body: 'Qualified finance professionals for bookkeeping, management reporting, payroll and month-end close, working as part of your team.',
    tags: ['Bookkeeping', 'Reporting', 'Payroll', 'FP&A'],
    icon: Icon.chart,
  },
  {
    title: 'Debt recovery and collections teams',
    body: 'Trained remote teams that manage reminders, follow-ups and arrears for lenders and finance companies, with clear daily reporting.',
    tags: ['Reminders', 'Follow-ups', 'Arrears'],
    icon: Icon.megaphone,
  },
  {
    title: 'Fintech engineering',
    body: 'Engineers who have shipped regulated financial software: wallets, payments, lending and core integrations.',
    tags: ['Wallets', 'Payments', 'Integrations'],
    icon: Icon.shield,
  },
  {
    title: 'LendRoots lending software',
    body: 'Loan origination, servicing and collections for finance and microfinance companies, in one platform.',
    tags: ['Origination', 'Servicing', 'Collections'],
    icon: Icon.ledger,
  },
  {
    title: 'Crowdfunding platform',
    body: 'White-label software for running fundraising campaigns, with investor onboarding, payments and reporting.',
    tags: ['Campaigns', 'KYC', 'Reporting'],
    icon: Icon.coins,
  },
];

const lendroots = [
  ['Loan origination', 'Digital applications, document collection, credit checks and approval workflows.'],
  ['Servicing', 'Disbursements, schedules, interest and repayments across every branch.'],
  ['Collections', 'Automated WhatsApp and SMS reminders, field officer tasks and arrears tracking.'],
  ['Reporting', 'Portfolio health, branch performance and regulatory reports on demand.'],
];

const crowdfunding = [
  ['Campaign pages', 'Branded pages with goals, updates and progress tracking.'],
  ['Investor onboarding', 'Registration and identity verification flows.'],
  ['Payments', 'Integrations with local and international payment providers.'],
  ['Operator dashboard', 'Approvals, investor records and reporting in one place.'],
];

const steps = [
  { title: 'Discover', body: 'We understand your operations, systems and regulatory context.' },
  { title: 'Design', body: 'A clear plan for the team or the platform configuration you need.' },
  { title: 'Implement', body: 'Onboarding, data migration and training, in phases.' },
  { title: 'Support', body: 'Ongoing support and improvements as your business grows.' },
];

function FeatureList({ items }: { items: string[][] }) {
  return (
    <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
      {items.map(([t, b]) => (
        <div key={t} className="border-t border-line pt-5">
          <dt className="font-semibold text-ink">{t}</dt>
          <dd className="mt-2 leading-relaxed text-ink-soft">{b}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function FinancePage() {
  return (
    <>
      <Header />
      <main>
        <DarkHero
          accent="sky"
          eyebrow="Syeta Finance"
          title={<>Technology and talent for <span className="text-sky">modern finance.</span></>}
          lead="Finance teams for your back office, and the software behind modern lending and fundraising, from people who have built for the finance sector."
          actions={
            <>
              <PrimaryButton accent="sky" href="/contact?topic=finance">Talk to Syeta Finance</PrimaryButton>
              <GhostButton href="#lendroots">See LendRoots</GhostButton>
            </>
          }
          aside={<TeamPanel variant="finance" />}
        />

        <section id="services" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32">
          <SectionHeading
            accent="sky"
            eyebrow="Services"
            title="Finance people and financial software, under one roof."
          />
          <div className="mt-14"><FeatureGrid accent="sky" items={services} /></div>
        </section>

        <section className="bg-paper-deep px-5 py-20 sm:px-8">
          <div className="mx-auto flex max-w-[76rem] flex-col items-start gap-8 rounded-3xl bg-white p-10 md:flex-row md:items-center md:gap-12">
            <Image src="/assets/other-companies/download (6).png" alt="LB Finance" width={120} height={120} className="h-24 w-24 shrink-0 object-contain" />
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-sky-deep uppercase">Track record</p>
              <p className="mt-3 text-2xl leading-snug font-semibold tracking-tight text-ink">
                Our engineers built a mobile wallet for LB Finance, one of Sri Lanka&apos;s leading finance companies.
              </p>
              <p className="mt-3 text-ink-soft">That experience shapes everything we build for lenders today.</p>
            </div>
          </div>
        </section>

        <section id="lendroots" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32">
          <div className="grid gap-16 lg:grid-cols-[1.2fr_1fr] lg:items-start">
            <div>
              <Image src="/assets/products/lendroots-logo-v2.png" alt="LendRoots, grow together, rooted in trust" width={640} height={454} className="mb-8 h-24 w-auto" />
              <SectionHeading
                accent="sky"
                eyebrow="LendRoots · Early access"
                title="Lending software for finance and microfinance companies."
                lead="LendRoots brings the full loan lifecycle into one platform, built for how lending works in Sri Lanka."
              />
              <FeatureList items={lendroots} />
              <div className="mt-10 flex flex-wrap gap-3"><PrimaryButton accent="sky" href="/contact?topic=lendroots">Request early access</PrimaryButton><SiteLink href={LENDROOTS_URL}>Visit lendroots.com</SiteLink></div>
            </div>
            <div className="rounded-3xl bg-night p-6 sm:p-8"><LoanPanel /></div>
          </div>
        </section>

        <section id="crowdfunding" className="bg-paper-deep py-24 md:py-32">
          <div className="mx-auto px-5 sm:px-8 max-w-7xl">
            <div className="mb-8 flex items-center gap-3">
              <Image src="/assets/products/syeta-funding-mark.png" alt="" width={32} height={45} className="h-10 w-auto" />
              <span className="text-2xl font-semibold tracking-tight text-ink">Syeta Funding</span>
            </div>
            <SectionHeading
              accent="sky"
              eyebrow="Syeta Crowdfunding · In development"
              title="A crowdfunding platform you can run under your own brand."
              lead="White-label software for organisations that raise funds from a community: campaigns, investors, payments and reporting in one system, designed to be operated within local regulations."
            />
            <FeatureList items={crowdfunding} />
            <div className="mt-10 flex flex-wrap gap-3"><PrimaryButton accent="sky" href="/contact?topic=crowdfunding">Register your interest</PrimaryButton><SiteLink href={CROWDFUNDING_URL}>Visit Syeta Funding</SiteLink></div>
          </div>
        </section>

        <section id="process" className="bg-night py-24 text-white md:py-32">
          <div className="mx-auto px-5 sm:px-8 max-w-7xl">
            <SectionHeading dark accent="sky" eyebrow="How we work" title="A partner for the long term." />
            <div className="mt-14"><Process accent="sky" steps={steps} /></div>
          </div>
        </section>

        <ClosingCTA
          accent="sky"
          topic="finance"
          title="Let's talk about your finance operations."
          lead="Whether you need a finance team, lending software or a fundraising platform, start with a conversation with our founder."
        />
      </main>
    </>
  );
}
