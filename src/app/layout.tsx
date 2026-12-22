import type { Metadata } from "next";
import { Schibsted_Grotesk, Geist_Mono } from "next/font/google";
import ContactQuickCard from "@/components/ContactQuickCard";
import Footer from "@/components/Footer";
import "./globals.css";

const geistSans = Schibsted_Grotesk({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: "Syeta Labs | Engineering and finance teams from Sri Lanka", template: "%s | Syeta Labs" },
  description:
    "Syeta Labs builds dedicated engineering and finance teams from Sri Lanka, and builds software products: AI on WhatsApp, LendRoots lending software and a crowdfunding platform.",
  metadataBase: new URL("https://syetalabs.org"),
  openGraph: {
    title: "Syeta Labs",
    description:
      "Dedicated engineering and finance teams, and the software products that power them.",
    url: "https://syetalabs.org",
    siteName: "Syeta Labs",
    type: "website",
  },
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "any" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <ContactQuickCard
          email="contact@syetalabs.org"
          phoneNumber="+94113613377"
        />
        <Footer />
      </body>
    </html>
  );
}
