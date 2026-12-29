import type { Metadata } from "next";
import LegalPage, { COMPANY } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="28 December 2026">
      <p>
        This policy explains how {COMPANY.legalName} (&quot;Syeta Labs&quot;, &quot;we&quot;) collects and uses personal
        information through our website and our products, including our WhatsApp AI assistant service that we provide to
        businesses (&quot;the Service&quot;).
      </p>

      <h2>Who is responsible</h2>
      <p>
        For information you send through our website, Syeta Labs is responsible. When you message a business that uses our
        WhatsApp AI assistant, that business decides how your information is used and Syeta Labs processes it on the
        business&apos;s behalf, only to provide the Service.
      </p>

      <h2>Information we collect</h2>
      <ul>
        <li><b>Contact form:</b> your name, email address, inquiry type and message.</li>
        <li><b>WhatsApp messages:</b> your WhatsApp phone number and profile name, the messages, photos and voice notes you send to a business using the Service, and the replies.</li>
        <li><b>Order details:</b> if you order from a business, your name, delivery address, city, phone number, the items, payment method and payment slip images you choose to send.</li>
        <li><b>Business customers:</b> account details of businesses that use the Service, such as their WhatsApp Business Account, phone number and settings.</li>
        <li><b>Talent network:</b> if you create a profile, or send us your CV another way and agree that we add it, your name, email, WhatsApp number, city, CV, skills, experience, links, availability and rates.</li>
        <li><b>Technical data:</b> basic server logs (time, IP address, request type) used for security and fixing problems.</li>
      </ul>

      <h2>How we use it</h2>
      <ul>
        <li>To answer questions, show products, take and track orders, send invoices, payment reminders and order updates.</li>
        <li>To let the business&apos;s staff read conversations and reply to you.</li>
        <li>To match people in our talent network with client work. With your agreement, we prepare a CV from your profile for a specific job and send it to that company. It shows your first name, role, skills, work history, education and availability. We email you each time. We do not give out your surname, contact details, original CV or rate unless you agree first.</li>
        <li>To keep the Service secure and working, and to respond to inquiries sent through our website.</li>
      </ul>
      <p>We do not sell personal information and we do not use it for advertising.</p>

      <h2>Service providers we use</h2>
      <ul>
        <li><b>Meta (WhatsApp Business Platform)</b> to send and receive WhatsApp messages.</li>
        <li><b>Google (Gemini API)</b> to understand messages, photos and voice notes and write replies.</li>
        <li><b>Cloud hosting and database providers</b> (such as Netlify, Render and Neon) to run our website and the Service and store data.</li>
        <li><b>Groq</b> to read CVs in our talent network and adapt them to a job. We remove email addresses, phone numbers and links first.</li>
        <li><b>Resend</b> to send emails, such as sign-in codes.</li>
      </ul>
      <p>These providers may process data outside Sri Lanka, under their own security and privacy terms.</p>

      <h2>How long we keep it</h2>
      <p>
        Chat history used by the assistant is limited to recent messages. Order records are kept for as long as the business
        needs them for its accounts, or until the business or you ask us to delete them. Website inquiries are kept for up
        to 2 years. Talent network profiles are kept until you delete yours on the profile page or ask us to.
      </p>

      <h2>Your choices and rights</h2>
      <ul>
        <li>Type <b>stop</b> in a WhatsApp chat to stop reminder messages, and <b>start</b> to turn them back on.</li>
        <li>In the talent network, you can change or delete your profile and CV yourself at any time.</li>
        <li>You can ask to see, correct or delete your information by emailing us or the business you messaged.</li>
        <li>You can stop messaging the business at any time or block the number in WhatsApp.</li>
      </ul>

      <h2>Data deletion</h2>
      <p>
        To delete your data, email <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a> with the WhatsApp number you used
        and the business you messaged. We delete the chat history, cart and delivery details within 30 days and confirm by
        email. Businesses can also delete a customer&apos;s chat data from their dashboard.
      </p>

      <h2>Security</h2>
      <p>
        Data is sent over encrypted connections and stored with access limited to authorised staff and the business that
        owns the conversation. No system is perfectly secure, so please don&apos;t send passwords or card numbers in chat.
      </p>

      <h2>Children</h2>
      <p>The Service is not meant for children under 13, and we do not knowingly collect their information.</p>

      <h2>Changes</h2>
      <p>We may update this policy. The date at the top shows the latest version.</p>
    </LegalPage>
  );
}
