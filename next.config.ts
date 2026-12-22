import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // /apps was the old "custom internal applications" page; its work now lives on Services.
  async redirects() {
    return [{ source: "/apps", destination: "/", permanent: true }];
  },
  images: {
    // Vercel's image optimiser answers 402 once the plan's quota is used up, which blanked every image
    // on the live site. Serve the files as they are instead: the local mockups are already compressed.
    unoptimized: true,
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
