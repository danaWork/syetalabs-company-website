import type { Metadata } from "next";
<<<<<<< Updated upstream
<<<<<<< Updated upstream
import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import Button from "@/components/Button";
||||||| Stash base
import { Geist, Geist_Mono } from "next/font/google";
=======
>>>>>>> Stashed changes
||||||| Stash base
import { Geist, Geist_Mono } from "next/font/google";
=======
>>>>>>> Stashed changes
import "./globals.css";

export const metadata: Metadata = {
  title: "Seyta Labs",
  description: "Transform your business with AI-powered blockchain solutions. Web & mobile development, digital solutions, and tech consulting.",
  icons: {
    icon: "/assets/website-title.PNG",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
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
