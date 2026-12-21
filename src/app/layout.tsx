import type { Metadata } from "next";
import { Geist, Geist_Mono, Fraunces } from "next/font/google";
import ContactQuickCard from "@/components/ContactQuickCard";
import Footer from "@/components/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT"],
});

export const metadata: Metadata = {
  title: "Syeta Labs | Senior Sri Lankan teams and simple AI products",
  description:
    "A small software studio in Kandy, Sri Lanka. We put experienced developers, designers and finance people on your project, and build simple AI products, starting with a WhatsApp assistant for local businesses.",
  metadataBase: new URL("https://syetalabs.org"),
  openGraph: {
    title: "Syeta Labs",
    description:
      "Senior Sri Lankan engineers for your team, and a few products of our own.",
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
        className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} antialiased`}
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
