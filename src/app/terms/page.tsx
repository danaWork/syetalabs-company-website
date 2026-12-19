import type { Metadata } from "next";
import LegalPage, { COMPANY } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Terms of Service · Syeta Labs" };

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" updated="19 December 2026">
      <p>
        These terms apply to the website and products of {COMPANY.legalName} (&quot;Syeta Labs&quot;), including our
        WhatsApp AI assistant service for businesses (&quot;the Service&quot;). By using them you agree to these terms.
      </p>

      <h2>The Service</h2>
      <p>
        The Service connects a business&apos;s WhatsApp Business Account to an AI assistant that answers customers, shows
        products and handles orders, with a dashboard for the business&apos;s staff. Features may change as we improve it.
      </p>

      <h2>Business customers</h2>
      <ul>
        <li>You connect your own WhatsApp Business Account and are responsible for Meta&apos;s fees for it and for following the WhatsApp Business Policies and Commerce Policies.</li>
        <li>You are responsible for your product information, prices, stock, delivery and payment details, and for the rules you give the assistant.</li>
        <li>You only message people who contacted you or agreed to hear from you, and you handle your customers&apos; data lawfully.</li>
        <li>Fees for the Service are agreed separately in your plan or invoice.</li>
      </ul>

      <h2>AI replies</h2>
      <p>
        The assistant uses AI and can make mistakes. Prices, totals and order records are calculated by the system from the
        business&apos;s catalog, but businesses should review important conversations, and staff confirm payments.
      </p>

      <h2>Acceptable use</h2>
      <p>Don&apos;t use the Service for spam, illegal products, fraud, harassment, or anything that breaks WhatsApp&apos;s or Meta&apos;s rules.</p>

      <h2>Availability and liability</h2>
      <p>
        We work to keep the Service running but can&apos;t promise it will always be available or error-free. To the extent
        the law allows, Syeta Labs is not liable for indirect losses such as lost sales, and our total liability is limited
        to the fees you paid us in the last 3 months.
      </p>

      <h2>Ending the Service</h2>
      <p>
        Businesses can stop using the Service at any time and disconnect their WhatsApp account. We may suspend accounts that
        break these terms.
      </p>

      <h2>Privacy</h2>
      <p>Our <a href="/privacy">Privacy Policy</a> explains how we handle personal information.</p>

      <h2>Law</h2>
      <p>These terms are governed by the laws of Sri Lanka.</p>
    </LegalPage>
  );
}
