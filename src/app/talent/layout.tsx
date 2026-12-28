import type { Metadata } from "next";
import Header from "@/components/Header";

// Shared by link with people we know for now, so search engines are asked to skip it.
export const metadata: Metadata = { title: "Talent network", robots: { index: false, follow: false } };

export default function TalentLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      {children}
    </>
  );
}
