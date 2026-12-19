import Link from "next/link";

export const COMPANY = {
  legalName: "Syeta Labs (Private) Limited",
  regNo: "PV 00244644",
  address: "Incubation Center, Faculty of Engineering, University of Peradeniya, Kandy 20400, Sri Lanka",
  email: "danushka@syetalabs.org",
};

export default function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <main className="bg-gray-50 min-h-screen py-16 px-4">
      <article className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm p-8 sm:p-12 text-gray-700 leading-relaxed [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-gray-900 [&_h2]:mt-8 [&_h2]:mb-3 [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-4 [&_li]:mb-1 [&_a]:text-green-700 [&_a]:underline">
        <Link href="/" className="text-sm !no-underline">← Back to home</Link>
        <h1 className="text-3xl font-bold text-gray-900 mt-4 mb-2">{title}</h1>
        <p className="text-sm text-gray-500">Last updated: {updated}</p>
        {children}
        <h2>Contact us</h2>
        <p>
          {COMPANY.legalName} (company no. {COMPANY.regNo})<br />
          {COMPANY.address}<br />
          Email: <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
        </p>
      </article>
    </main>
  );
}
