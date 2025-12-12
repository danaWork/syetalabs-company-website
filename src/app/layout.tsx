import type { Metadata } from "next";
import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import Button from "@/components/Button";
import "./globals.css";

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
        {children}
        <div className="fixed right-6 bottom-6 z-50">
          <Button
            variant="primary"
            href="#contact"
            style={{
              borderRadius: "16px",
              boxShadow: "0 12px 30px rgba(0, 0, 0, 0.2)",
              paddingLeft: "16px",
              paddingRight: "16px",
            }}
          >
            <span className="flex items-center gap-2">
              <Image
                src="/assets/contact_us.svg"
                alt="Contact us"
                width={20}
                height={20}
              />
              Contact us
            </span>
          </Button>
        </div>
      </body>
    </html>
  );
}
