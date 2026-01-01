import Image from "next/image";
import Button from "@/components/Button";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-white px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center gap-6 text-center sm:gap-8">
        <div className="w-full max-w-sm sm:max-w-xl md:max-w-2xl">
          <Image
            src="/assets/404page.png"
            alt="Page not found illustration"
            width={1200}
            height={900}
            priority
            className="h-auto w-full"
          />
        </div>
        <p className="max-w-2xl text-base text-[#244853]/80 sm:text-lg">
          Looks like this trail does not exist. Let us guide you back to the place where the breakthroughs happen.
        </p>
        <div className="w-full sm:w-auto">
          <Button variant="primary" href="/" style={{ width: "100%" }}>
            Back to Home
          </Button>
        </div>
      </div>
    </main>
  );
}