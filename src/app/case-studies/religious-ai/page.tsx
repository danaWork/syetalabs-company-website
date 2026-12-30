import type { Metadata } from 'next';
import Image from 'next/image';
import Header from '@/components/Header';
import { caseStudies } from '@/data/caseStudies';
import { RELIGIOUS_AI_URL } from '@/data/company';
import { Chapter } from '@/sections/CaseStudyChapter';
import { ClosingCTA } from '@/sections/blocks';

const study = caseStudies.find((s) => s.href === '/case-studies/religious-ai')!;
const description =
  'How a Syeta Labs team of two built a free AI chatbot that answers questions about four religions in Sinhala, Tamil and English.';

export const metadata: Metadata = {
  title: 'Case study: a religious AI chatbot in Sinhala, Tamil and English',
  description,
  alternates: { canonical: study.href },
  openGraph: {
    title: study.title,
    description,
    url: study.href,
    siteName: 'Syeta Labs',
    type: 'article',
    images: [{ url: study.image.src, width: study.image.width, height: study.image.height, alt: study.image.alt }],
  },
};

const facts = [
  { label: 'Client', value: 'None. We built it ourselves, for the public' },
  { label: 'Team', value: 'Two people' },
  { label: 'Launched', value: 'March 2026, free to use' },
  { label: 'Languages', value: 'Sinhala, Tamil and English' },
];

const features = [
  ['Four religions', 'Buddhism, Christianity, Hinduism and Islam, each with its own guide.'],
  ['Three languages', 'Ask and read the answer in Sinhala, Tamil or English.'],
  ['Answers from scripture', 'The chatbot finds matching passages first, then writes its answer from them.'],
  ['No mixing', 'Each guide searches only its own scriptures and does not compare religions.'],
  ['Safety checks', 'Harmful questions are screened out before an answer is written.'],
  ['Feedback inside the chat', 'Anyone can tell us when an answer is wrong or unclear.'],
];

const buddhistVersion = [
  ['Speak instead of typing', 'Tap the microphone, ask out loud and have the answer read back.'],
  ['See where it came from', 'Answers list the passages they used, and many link to the full sutta.'],
  ['Made for daily practice', 'It has a Poya day countdown, a daily Dhammapada verse and a meditation timer.'],
  ['Honest about its limits', 'It says that answers come from an AI and can be wrong, and tells people to ask at their temple about important matters.'],
];

const link = 'font-medium text-moss underline underline-offset-4';

export default function ReligiousAiCaseStudy() {
  return (
    <>
      <Header />
      <main>
        <section className="text-white" style={{ background: study.ground }}>
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pt-16 sm:px-8 md:pt-24 lg:grid-cols-[1.1fr_1fr]">
            <div className="hero-rise lg:pb-24">
              <p className="text-[15px] font-medium text-white/75">Multi-Religious AI case study</p>
              <h1 className="mt-5 text-[2.6rem] leading-[1.04] font-semibold tracking-[-0.035em] sm:text-6xl">{study.title}</h1>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/80 sm:text-xl">
                Many people in Sri Lanka have questions about their religion but do not read English or know where to
                look in the scriptures. We built a free chatbot they can simply ask.
              </p>
            </div>
            <Image src={study.image.src} alt={study.image.alt} width={study.image.width} height={study.image.height} unoptimized priority className="hero-aside h-auto w-full max-w-[640px] self-end justify-self-center" />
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
          <Chapter title="Where the idea came from">
            <p>
              It started when our founder, Danushka, came across{' '}
              <a href="https://teahouse.buddhistdoor.net/eye-on-southeast-asia-norbu-neural-omniscient-robotic-being-for-buddhist-understanding/" target="_blank" rel="noopener noreferrer" className={link}>NORBU</a>, an AI
              chatbot about Buddhism, and was impressed by it. Danushka also noticed how many of the people using it
              were Sri Lankan.
            </p>
            <p>
              That raised two questions. Many Sri Lankans are not comfortable in English, so what if a chatbot like this
              was made for Sinhala and Tamil speakers? And why should it stop at one religion?
            </p>
          </Chapter>

          <Chapter title="What we built">
            <p>
              Two of us built a chatbot where you choose a religion and ask your question in your own words. You get a
              direct answer without having to search through the scriptures yourself.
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

          <Image src="/assets/case-studies/religious-ai-faiths.webp" alt="The chatbot’s first page, where visitors choose Buddhism, Christianity, Hinduism or Islam" width={2000} height={1056} unoptimized className="mb-14 h-auto w-full rounded-2xl" />
        </div>

        <section className="bg-night py-20 text-white md:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            <div>
              <h2 className="text-4xl leading-[1.08] font-semibold tracking-[-0.03em]">Feedback shaped the new Buddhist version</h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/70">
                After the March launch, we used what people told us to improve the Buddhist chatbot first. The new version
                launches in January 2027.
              </p>
              <dl className="mt-10 grid gap-x-10 gap-y-7 sm:grid-cols-2">
                {buddhistVersion.map(([name, body]) => (
                  <div key={name}>
                    <dt className="font-semibold">{name}</dt>
                    <dd className="mt-1.5 leading-relaxed text-white/65">{body}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="mx-auto grid w-full max-w-[520px] grid-cols-2 gap-4 sm:gap-6">
              <Image src="/assets/case-studies/religious-ai-tamil.webp" alt="The Buddhist chatbot’s start screen in Tamil" width={780} height={1688} unoptimized className="h-auto w-full rounded-3xl" />
              <Image src="/assets/case-studies/religious-ai-english.webp" alt="The Buddhist chatbot’s start screen in English" width={780} height={1688} unoptimized className="mt-12 h-auto w-full rounded-3xl" />
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-5 pt-10 sm:px-8 [&>section:first-child]:border-t-0">
          <Chapter title="The hardest part was good Sinhala">
            <p>
              AI models write English far better than Sinhala. An answer can have the right idea and still sound
              unnatural, or slip in a wrong word, and that matters when the subject is someone&apos;s religion.
            </p>
            <p>
              For the new Buddhist version, we tested 50 common questions in Sinhala, reworked the weakest answers and
              changed which AI models are allowed to write in Sinhala and Tamil.
            </p>
          </Chapter>

          <Chapter title="Where it is now">
            <p>
              The chatbot is online and free, for all four religions. The improved Buddhist version comes first, and
              what we learn from it will guide the others.
            </p>
            <p>
              <a href={RELIGIOUS_AI_URL} target="_blank" rel="noopener noreferrer" className={link}>
                Try the Multi-Religious AI Chatbot
              </a>
            </p>
          </Chapter>
        </div>

        <ClosingCTA
          topic="build"
          title="Need an assistant that speaks your customers’ language?"
          lead="We can build an AI assistant that answers from your own documents, in Sinhala, Tamil and English. Tell us what your customers ask most."
        />
      </main>
    </>
  );
}
