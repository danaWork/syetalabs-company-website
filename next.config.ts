import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Content-Security-Policy",
            value: "upgrade-insecure-requests",
          },
        ],
      },
    ];
  },
  async redirects() {
    // The chatbot moved, so links to its old address go to the new one.
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "religious-ai.syetalabs.org" }],
        destination: "https://wisdom.syetalabs.org/:path*",
        permanent: false,
      },
      // The case study list became the Our work page.
      { source: "/case-studies", destination: "/our-work", permanent: true },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/favicon.ico",
        destination: "/assets/website-title.ico",
      },
      {
        source: "/apple-touch-icon.png",
        destination: "/assets/website-title.png",
      },
      {
        source: "/favicon-32x32.png",
        destination: "/assets/website-title.png",
      },
      {
        source: "/favicon-16x16.png",
        destination: "/assets/website-title.png",
      },
    ];
  },
  images: { qualities: [75, 90] },
};

export default nextConfig;
