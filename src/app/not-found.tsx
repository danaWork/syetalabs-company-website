import Link from "next/link";
import Header from "@/components/Header";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="mx-auto flex min-h-[60vh] max-w-2xl flex-col justify-center px-5 py-24 sm:px-8">
        <p className="font-mono text-sm text-ink-soft">404</p>
        <h1 className="mt-3 font-serif text-4xl font-medium text-ink sm:text-5xl">
          This page isn&apos;t here.
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-ink-soft">
          It may have moved when we rebuilt the site, or the link has a typo.
          The home page will get you back on track.
        </p>
        <Link
          href="/"
          className="mt-8 self-start rounded-full bg-ink px-6 py-3 font-medium text-paper transition hover:bg-moss"
        >
          Back to the home page
        </Link>
      </main>
    </>
  );
}
