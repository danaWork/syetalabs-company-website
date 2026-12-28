import type { Metadata } from "next";
import Header from "@/components/Header";

// Not in search engines until we open it to everyone. Careers links on the site lead here.
export const metadata: Metadata = { title: "Talent network", robots: { index: false, follow: false } };

export default function TalentLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      {children}
    </>
  );
}
