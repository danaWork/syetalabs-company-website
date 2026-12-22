import Link from "next/link";
import Header from "./Header";

export const COMPANY = {
  legalName: "Syeta Labs (Private) Limited",
  regNo: "PV 00244644",
  address: "Incubation Center, Faculty of Engineering, University of Peradeniya, Kandy 20400, Sri Lanka",
  correspondence: "No 41/4, Deiyannewela, Badulla 90000, Sri Lanka",
  email: "danushka@syetalabs.org",
};

export default function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <>
    <Header />
    <main className="min-h-screen px-5 py-16 sm:px-8">
      <article className="mx-auto max-w-3xl text-ink-soft leading-relaxed [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:font-medium [&_h2]:text-ink [&_h2]:mt-10 [&_h2]:mb-3 [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-4 [&_li]:mb-1 [&_a]:text-moss [&_a]:underline">
        <Link href="/" className="text-sm !no-underline">← Back to home</Link>
        <h1 className="mt-4 mb-2 font-serif text-4xl font-medium text-ink">{title}</h1>
        <p className="text-sm">Last updated: {updated}</p>
        {children}
        <h2>Contact us</h2>
        <p>
          {COMPANY.legalName} (company no. {COMPANY.regNo})<br />
          Registered office: {COMPANY.address}<br />
          Correspondence: {COMPANY.correspondence}<br />
          Email: <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
        </p>
      </article>
    </main>
    </>
  );
}
