import Link from "next/link";
import Header from "@/components/Header";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="mx-auto flex min-h-[60vh] max-w-2xl flex-col justify-center px-5 py-24 sm:px-8">
        <p className="font-mono text-sm text-ink-soft">404</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          This page isn&apos;t here.
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-ink-soft">
          The page may have moved, or the link may be mistyped.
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
