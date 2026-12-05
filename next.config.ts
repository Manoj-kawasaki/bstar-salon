import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90, 95],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "bstarsalon.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/services/mens-grooming",
        destination: "/services/grooming",
        permanent: true,
      },
      {
        source: "/services/skin-and-beauty",
        destination: "/services/skin",
        permanent: true,
      },
      {
        source: "/services/nails-and-spa",
        destination: "/services/nails",
        permanent: true,
      },
      {
        source: "/price-menu",
        destination: "/services",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
