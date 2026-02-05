import type { Metadata } from "next";
import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import Button from "@/components/Button";
import TopBanner from "@/components/TopBanner";
import SeasonalGreetingBar from "@/components/SeasonalGreetingBar";
import ContactQuickCard from "@/components/ContactQuickCard";
import "./globals.css";
import Footer from "@/components/Footer";
import SmoothScrolling from "@/components/SmoothScrolling";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Syeta Labs",
  description: "Transform your business with AI-powered blockchain solutions. Web & mobile development, digital solutions, and tech consulting.",
  metadataBase: new URL("https://syetalabs.org"),
  icons: {
    icon: [
      { url: "/assets/website-title.ico", type: "image/x-icon", sizes: "any" },
      { url: "/assets/website-title.png", type: "image/png", sizes: "32x32" },
    ],
    apple: [
      { url: "/assets/website-title.png", sizes: "180x180" },
    ],
    shortcut: [
      { url: "/assets/website-title.ico" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" href="/favicon-32x32.png" sizes="32x32" />
        <link rel="icon" type="image/png" href="/favicon-16x16.png" sizes="16x16" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <SmoothScrolling>
          {/* <SeasonalGreetingBar /> */}
          {/* <TopBanner /> */}
          
          {children}
          <ContactQuickCard
            email="hello@syetalabs.com"
            whatsappNumber="+0000000000"
            phoneNumber="+94113613377"
          />
          <Footer/>
        </SmoothScrolling>
      </body>
    </html>
  );
}
