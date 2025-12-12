import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Seyta Labs",
  description:
    "Transform your business with AI-powered blockchain solutions. Web & mobile development, digital solutions, and tech consulting.",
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
        </body>
    </html>
  );
}
