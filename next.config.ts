import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  transpilePackages: ["three"],
  async redirects() {
    return [
      {
        source: "/work/farmos",
        destination: "/work/agristack",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
