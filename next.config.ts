import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // /apps was the old "custom internal applications" page; its work now lives on Services.
  async redirects() {
    return [{ source: "/apps", destination: "/", permanent: true }];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "piton-digital.s3.eu-north-1.amazonaws.com",
      },
      {
        protocol: "https",
        hostname: "media.contra.com",
      },
    ],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
