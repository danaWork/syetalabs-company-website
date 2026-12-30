import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import { DarkHero, FeatureGrid, GhostButton, Icon, PrimaryButton, SectionHeading } from '@/sections/blocks';
import { ChatDemo } from '@/components/interactive';
import { SYETA_SELL_URL } from '@/data/company';

const SIGNUP_URL = `${SYETA_SELL_URL}/admin/signup`;

export const metadata: Metadata = {
  title: 'Syeta Sell: WhatsApp AI for online shops',
  description:
    'Syeta Sell answers your WhatsApp customers in Sinhala, Tamil and English, takes the order, collects the payment slip and reminds people who forgot to pay. Free for 14 days.',
};

const features = [
  {
    title: 'Answers in their language',
    body: 'Sinhala, Tamil, English or a mix, by text or voice note. Prices and stock come from your own product list.',
    icon: Icon.chat,
  },
  {
    title: 'Takes the whole order',
    body: 'Products, sizes, address and delivery fee, then cash on delivery or a bank transfer with a PDF invoice.',
    icon: Icon.ledger,
  },
  {
    title: 'Chases unpaid orders',
    body: 'It reminds customers who forgot to pay. If they still don’t, it cancels the order and puts the stock back.',
    icon: Icon.megaphone,
  },
  {
    title: 'Calls you when it matters',
    body: 'Upset customers and unusual questions come to you with a WhatsApp alert, and the bot waits while you reply. On Growth and Pro.',
    icon: Icon.team,
  },
];

/* Keep in step with the plans on sell.syetalabs.org. */
const plans = [
  { name: 'Starter', price: '4,900', detail: '1,000 AI replies a month and 30 products' },
  { name: 'Growth', price: '8,900', detail: '3,000 AI replies, 150 products, photo search and discount codes' },
  { name: 'Pro', price: '14,900', detail: '10,000 AI replies, 500 products and broadcasts' },
];

export default function WhatsAppPage() {
  return (
    <>
      <Header />
      <main>
        <DarkHero
          eyebrow={
            // eslint-disable-next-line @next/next/no-img-element
            <img src="/assets/products/syeta-sell-logo-white.svg" alt="Syeta Sell" width={218} height={56} className="h-14 w-auto" />
          }
          title="Your WhatsApp can take the order."
          lead="Syeta Sell answers your customers in Sinhala, Tamil and English, takes the order and collects the payment slip. Set it up yourself, on the WhatsApp number you already have."
          actions={
            <>
              <PrimaryButton href={SIGNUP_URL}>Start free for 14 days</PrimaryButton>
              <GhostButton href={SYETA_SELL_URL}>See how it works</GhostButton>
            </>
          }
          aside={<ChatDemo />}
        />

        <section id="features" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-28">
          <SectionHeading title="From “price?” to a packed parcel." />
          <div className="mt-12"><FeatureGrid items={features} /></div>
        </section>

        <section id="prices" className="bg-paper-deep py-24 md:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <SectionHeading title="Simple monthly prices." lead="Every shop starts with 14 free days. No card needed." />
            <dl className="mt-12 grid gap-6 md:grid-cols-3">
              {plans.map((p) => (
                <div key={p.name} className="rounded-2xl bg-white p-8">
                  <dt className="text-lg font-semibold text-ink">{p.name}</dt>
                  <dd className="mt-3 text-4xl font-semibold tracking-tight text-ink">
                    Rs. {p.price} <span className="text-base font-normal tracking-normal text-ink-soft">a month</span>
                  </dd>
                  <dd className="mt-4 leading-relaxed text-ink-soft">{p.detail}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 max-w-3xl leading-relaxed text-ink-soft">
              Google (for the AI) and Meta (for WhatsApp messages) charge your shop directly.{' '}
              <Link href={`${SYETA_SELL_URL}/#prices`} className="font-medium text-moss underline">See what they cost and compare plans</Link>.
            </p>
          </div>
        </section>

        <section className="bg-night py-24 text-white">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <h2 className="max-w-3xl text-4xl leading-[1.08] font-semibold tracking-[-0.03em] sm:text-5xl">Ask our demo shop anything.</h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/70">
              Chat with a real Syeta Sell bot on WhatsApp, then open your own shop.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <PrimaryButton href={`${SYETA_SELL_URL}/#demo`}>Try the demo shop</PrimaryButton>
              <GhostButton href="/contact?topic=whatsapp">Ask us a question</GhostButton>
            </div>
            <p className="mt-10 text-sm text-white/60">
              <Link href="/privacy" className="underline hover:text-white">Privacy policy</Link>
              <span className="mx-3" aria-hidden="true" />
              <Link href="/terms" className="underline hover:text-white">Terms of service</Link>
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
