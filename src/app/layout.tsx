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
  title: "Seyta Labs",
  description: "Transform your business with AI-powered blockchain solutions. Web & mobile development, digital solutions, and tech consulting.",
  icons: {
    icon: "/assets/company_logo-hero_section.png",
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
