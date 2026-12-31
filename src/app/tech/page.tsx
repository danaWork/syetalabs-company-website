import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import { CaseStudyFeature } from '@/sections/CaseStudyFeature';
import PastClientsSection from '@/sections/PastClientsSection';
import { ClosingCTA, DarkHero, FeatureGrid, GhostButton, Icon, PrimaryButton, Process, SectionHeading } from '@/sections/blocks';
import { TeamPanel } from '@/sections/mocks';
import { ChatDemo } from '@/components/interactive';
import { RELIGIOUS_AI_URL } from '@/data/company';

export const metadata: Metadata = {
  title: 'Syeta Tech',
  description: 'Dedicated engineering teams, staff augmentation, product engineering and AI products from Syeta Labs.',
};

const services = [
  {
    title: 'Dedicated product teams',
    body: 'A complete, cross-functional team led by a senior tech lead, working inside your tools and rituals and owning delivery end to end.',
    tags: ['Tech lead', 'Engineers', 'QA', 'Design'],
    icon: Icon.team,
  },
  {
    title: 'Staff augmentation',
    body: 'Add senior engineers to your existing team to close a skills gap or hit a deadline, without the overhead of local hiring.',
    tags: ['Full-time', 'Part-time', 'Hourly'],
    icon: Icon.plus,
  },
  {
    title: 'Product engineering',
    body: 'From discovery to launch: web platforms, mobile apps and internal tools delivered against a fixed scope and timeline.',
    tags: ['Web', 'Mobile', 'Cloud', 'MVPs'],
    icon: Icon.code,
  },
  {
    title: 'AI and automation',
    body: 'AI products and features built end to end: chatbots, AI agents, RAG over your documents, workflow automation and model integrations.',
    tags: ['LLM apps', 'AI agents', 'RAG', 'Automation'],
    icon: Icon.spark,
  },
];

const expertise = [
  { area: 'Frontend', items: ['React', 'Next.js', 'Angular', 'Vue', 'Svelte', 'TypeScript'] },
  { area: 'Mobile', items: ['Flutter', 'React Native', 'Kotlin Multiplatform', 'Swift / iOS', 'Kotlin / Android'] },
  { area: 'Backend', items: ['Node.js', 'Go (Golang)', 'Rust', 'Java / Spring', 'Kotlin', '.NET / C#', 'Python', 'PHP / Laravel', 'Elixir'] },
  { area: 'AI development', items: ['LLM apps', 'RAG', 'AI agents', 'Fine-tuning', 'Computer vision', 'OpenAI', 'Claude', 'LangChain', 'PyTorch'] },
  { area: 'Cloud & DevOps', items: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'Terraform', 'CI/CD'] },
  { area: 'Data', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Kafka', 'BigQuery'] },
  { area: 'Integrations', items: ['Payments', 'REST & GraphQL', 'WhatsApp Business API', 'Stripe'] },
  { area: 'Quality', items: ['Test automation', 'Cypress', 'Playwright', 'Appium', 'Performance testing'] },
];

const models = [
  { name: 'Dedicated team', fit: 'Best for ongoing product development', body: 'A stable team that grows with your roadmap. Monthly billing, weekly reporting.' },
  { name: 'Staff augmentation', fit: 'Best for scaling an existing team', body: 'Individual specialists embedded in your team, by the month or by the hour.' },
  { name: 'Fixed-scope project', fit: 'Best for well-defined builds', body: 'Agreed scope, timeline and price, delivered in milestones you sign off.' },
];

const steps = [
  { title: 'Discover', body: 'We map your roadmap, architecture and the skills your team is missing.' },
  { title: 'Match', body: 'Shortlisted, vetted engineers. You interview every one of them.' },
  { title: 'Onboard', body: 'Access, rituals and a first sprint plan, typically within two weeks.' },
  { title: 'Deliver', body: 'Weekly demos and reporting, with a tech lead accountable for quality.' },
];

export default function TechPage() {
  return (
    <>
      <Header />
      <main>
        <DarkHero
          eyebrow="Syeta Tech"
          title="Senior engineering teams that ship."
          lead="Dedicated developers, tech leads, designers and QA engineers who join your team and deliver from the first sprint."
          actions={
            <>
              <PrimaryButton href="/contact?topic=team">Build your team</PrimaryButton>
              <GhostButton href="#services">Our services</GhostButton>
            </>
          }
          aside={<TeamPanel />}
        />

        <PastClientsSection />

        <section id="services" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32">
          <SectionHeading
            eyebrow="Services"
            title="Engineering capacity, without the hiring headache."
            lead="Choose a full team, a few specialists, or a fixed-scope build. Every engagement is led by senior people. Need a non-technical team too? We staff marketing, sales, support and back office teams as well."
          />
          <div className="mt-14"><FeatureGrid items={services} /></div>
        </section>

        <section id="case-study" className="mx-auto max-w-7xl px-5 pb-24 md:pb-32 sm:px-8">
          <h2 className="mb-10 text-4xl leading-[1.08] font-semibold tracking-[-0.03em] text-ink sm:text-5xl">See our work</h2>
          <CaseStudyFeature />
          <Link href="/our-work" className="mt-8 inline-block font-semibold text-moss underline decoration-moss/30 underline-offset-4 transition hover:decoration-moss">
            See all our work
          </Link>
        </section>

        <section id="expertise" className="bg-paper-deep py-24 md:py-32">
          <div className="mx-auto px-5 sm:px-8 max-w-7xl">
            <SectionHeading eyebrow="Expertise" title="The stacks modern products run on." />
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {expertise.map((e) => (
                <div key={e.area} className="rounded-2xl bg-white p-7">
                  <h3 className="font-semibold text-ink">{e.area}</h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {e.items.map((i) => (
                      <li key={i} className="rounded-full border border-line px-3 py-1 text-sm text-ink-soft">{i}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="products" className="relative overflow-hidden bg-night py-24 text-white md:py-32">
          <div className="mx-auto grid px-5 sm:px-8 max-w-7xl items-center gap-16 lg:grid-cols-2">
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/products/syeta-sell-logo-white.svg" alt="" width={187} height={48} className="mb-8 h-12 w-auto" />
              <SectionHeading
                dark
                eyebrow="AI products"
                title="Syeta Sell for WhatsApp."
                lead="Your customers already message you on WhatsApp. Our AI assistant answers them instantly, around the clock, in Sinhala, Tamil and English."
              />
              <ul className="mt-8 space-y-3 text-white/80">
                {[
                  'Answers from your own products, prices and policies',
                  'Takes orders and reminds customers who forgot to pay',
                  'Hands the conversation to your staff when needed',
                  'Built on the official WhatsApp Business Platform',
                ].map((t) => (
                  <li key={t} className="flex gap-3"><span className="text-leaf">&#10003;</span>{t}</li>
                ))}
              </ul>
              <div className="mt-10">
                <div className="flex flex-wrap gap-4">
                  <PrimaryButton href="https://sell.syetalabs.org">Visit Syeta Sell</PrimaryButton>
                  <GhostButton href="/whatsapp">How it works</GhostButton>
                </div>
              </div>
            </div>
            <ChatDemo />
          </div>
        </section>

        <section className="bg-night-2 py-20 text-white">
          <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 sm:px-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <p className="text-[15px] font-medium text-leaf">Live product</p>
              <h2 className="mt-4 text-3xl leading-tight font-semibold tracking-[-0.03em] sm:text-4xl">Multi-Religious AI Chatbot</h2>
              <p className="mt-4 text-lg leading-relaxed text-white/65">
                Built by Syeta Labs: an AI companion that answers questions about the teachings of different faiths,
                respectfully and side by side. A working example of the AI products our teams design, build and run.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-4">
              <a href={RELIGIOUS_AI_URL} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-leaf px-7 py-3.5 font-semibold text-night transition hover:bg-white">
                Try the chatbot <span aria-hidden>&#8599;</span>
              </a>
              <GhostButton href="/case-studies/religious-ai">Read the case study</GhostButton>
            </div>
          </div>
        </section>

        <section id="models" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32">
          <SectionHeading eyebrow="Engagement models" title="Flexible models that fit how you work." />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {models.map((m, i) => (
              <div key={m.name} className={`rounded-2xl p-8 ${i === 0 ? 'bg-night text-white' : 'border border-line'}`}>
                <p className={`text-sm font-medium ${i === 0 ? 'text-leaf' : 'text-moss'}`}>{m.fit}</p>
                <h3 className={`mt-3 text-2xl font-semibold tracking-tight ${i === 0 ? 'text-white' : 'text-ink'}`}>{m.name}</h3>
                <p className={`mt-3 leading-relaxed ${i === 0 ? 'text-white/65' : 'text-ink-soft'}`}>{m.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-night py-24 text-white md:py-32">
          <div className="mx-auto px-5 sm:px-8 max-w-7xl">
            <SectionHeading dark eyebrow="How we work" title="Your team, live in weeks." />
            <div className="mt-14"><Process steps={steps} /></div>
          </div>
        </section>

        <ClosingCTA
          title="Let's build your engineering team."
          lead="Share your roadmap and the roles you need. We'll come back with a team proposal, timeline and cost."
        />
      </main>
    </>
  );
}
