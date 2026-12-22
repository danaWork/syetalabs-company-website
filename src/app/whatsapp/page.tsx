import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import { ClosingCTA, DarkHero, FeatureGrid, GhostButton, Icon, PrimaryButton, Process, SectionHeading } from '@/sections/blocks';
import { ChatDemo } from '@/components/interactive';

export const metadata: Metadata = {
  title: 'Syeta AI for WhatsApp',
  description:
    'An AI sales assistant for your WhatsApp Business number. It answers customers in Sinhala, Tamil and English, takes orders, sends invoices and hands over to your staff. Built on the official WhatsApp Business Platform.',
};

const features = [
  {
    title: 'Answers every customer, instantly',
    body: 'Replies around the clock in Sinhala, Tamil, English or Singlish, and understands voice notes. It only uses your own products, prices and policies, so it never makes things up.',
    tags: ['Sinhala', 'Tamil', 'English', 'Voice notes'],
    icon: Icon.chat,
  },
  {
    title: 'Sells from your catalog',
    body: 'Shows products with photos, prices and colours in stock. Customers coming from a Facebook or Instagram ad see the product they clicked on straight away.',
    tags: ['Catalog', 'Photos', 'Click-to-WhatsApp ads'],
    icon: Icon.spark,
  },
  {
    title: 'Takes the order end to end',
    body: 'Collects delivery details, calculates delivery fees, sends a PDF invoice and bank details, and accepts payment slips or cash on delivery. Stock updates automatically.',
    tags: ['Orders', 'Invoices', 'Bank transfer', 'COD'],
    icon: Icon.ledger,
  },
  {
    title: 'Hands over to your team',
    body: 'Returns, complaints or anything unusual go to a person. Your staff reply from the dashboard, and the assistant steps back until they are done.',
    tags: ['Human handover', 'Staff replies'],
    icon: Icon.team,
  },
  {
    title: 'Follows up for you',
    body: 'Gentle reminders for unpaid orders and forgotten carts, plus updates when an order is paid, shipped or delivered. Customers can stop reminders at any time.',
    tags: ['Payment reminders', 'Order updates', 'Opt-out'],
    icon: Icon.megaphone,
  },
  {
    title: 'A dashboard for the whole shop',
    body: 'Orders, products, stock, customers and chats in one place, with sales numbers, Excel exports and separate logins for owners, managers and staff. Works on your phone.',
    tags: ['Orders', 'Stock', 'Team logins', 'Mobile'],
    icon: Icon.chart,
  },
];

const steps = [
  { title: 'Connect', body: 'Log in with Facebook and connect your WhatsApp Business number through Meta’s official sign-up. Your account stays yours.' },
  { title: 'Set up', body: 'Add your products, prices, delivery fees, payment details and any shop rules the assistant must follow.' },
  { title: 'Test', body: 'Chat with the assistant yourself and with a few customers during a short pilot, and adjust the answers.' },
  { title: 'Go live', body: 'Point your ads and page to WhatsApp. The assistant handles conversations and your team handles the rest.' },
];

const trust = [
  ['Official WhatsApp Business Platform', 'Messages go through Meta’s WhatsApp Business Platform (Cloud API). No unofficial apps or browser tricks that get numbers banned.'],
  ['You own your number and account', 'Your WhatsApp Business account sits in your own Meta business portfolio, and Meta bills you directly for any messaging charges.'],
  ['Your data stays your data', 'We use conversation and order data only to run the service for your shop. You can ask us to delete it at any time.'],
];

const faqs = [
  ['Can I keep using the WhatsApp Business app?', 'Yes, where Meta supports it, your existing number can stay on the WhatsApp Business app while the assistant replies through the platform. We help you choose the right setup during onboarding.'],
  ['What does it cost?', 'A monthly subscription based on your shop’s size, plus Meta’s own WhatsApp charges, which Meta bills to you directly. Replies to customers who message you first are free on Meta’s side.'],
  ['Which businesses is it for?', 'Online sellers and service businesses in Sri Lanka that get most of their customers through WhatsApp, Facebook and Instagram: fashion, bags, electronics, cosmetics, food and more.'],
  ['What if the assistant can’t answer?', 'It tells the customer a team member will reply, alerts you on WhatsApp and shows the chat in your dashboard so you can take over.'],
];

export default function WhatsAppPage() {
  return (
    <>
      <Header />
      <main>
        <DarkHero
          eyebrow="Syeta Tech · AI product"
          title="Syeta AI for WhatsApp."
          lead="An AI sales assistant for your WhatsApp Business number. It answers customers in Sinhala, Tamil and English, takes orders and payments, and hands over to your staff when needed."
          actions={
            <>
              <PrimaryButton href="/contact?topic=whatsapp">Join the pilot programme</PrimaryButton>
              <GhostButton href="#features">See what it does</GhostButton>
            </>
          }
          aside={<ChatDemo />}
        />

        <section id="features" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32">
          <SectionHeading
            eyebrow="What it does"
            title="From the first message to a delivered order."
            lead="Built for shops that sell on WhatsApp. The assistant does the repetitive work, and your team stays in control."
          />
          <div className="mt-14"><FeatureGrid items={features} /></div>
        </section>

        <section className="bg-night py-24 text-white md:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <SectionHeading dark eyebrow="How it works" title="Live on your number in days." />
            <div className="mt-14"><Process steps={steps} /></div>
          </div>
        </section>

        <section id="trust" className="bg-paper-deep py-24 md:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <SectionHeading eyebrow="Built the right way" title="Official, secure and yours." />
            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {trust.map(([t, b]) => (
                <div key={t} className="rounded-2xl bg-white p-8">
                  <h3 className="text-xl font-semibold tracking-tight text-ink">{t}</h3>
                  <p className="mt-3 leading-relaxed text-ink-soft">{b}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 text-ink-soft">
              Read our <Link href="/privacy" className="font-medium text-moss underline">privacy policy</Link> and{' '}
              <Link href="/terms" className="font-medium text-moss underline">terms of service</Link> to see how the assistant handles customer data, and how to ask for it to be deleted.
            </p>
          </div>
        </section>

        <section id="faq" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32">
          <SectionHeading eyebrow="Questions" title="Common questions." />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {faqs.map(([q, a]) => (
              <div key={q} className="rounded-2xl border border-line p-8">
                <h3 className="text-lg font-semibold text-ink">{q}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{a}</p>
              </div>
            ))}
          </div>
        </section>

        <ClosingCTA
          topic="whatsapp"
          title="Let your WhatsApp sell while you sleep."
          lead="Tell us about your shop and what customers usually ask. We'll set up a pilot on your own number and show you the results."
        />
      </main>
    </>
  );
}
