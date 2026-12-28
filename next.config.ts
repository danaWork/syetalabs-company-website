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
  async redirects() {
    return [
      {
        source: "/",
        has: [{ type: "host", value: "talent.syetalabs.org" }],
        destination: "/talent",
        permanent: false,
      },
    ];
  },
  images: { qualities: [75, 90] },
};

export default nextConfig;
