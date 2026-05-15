import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "vibe-content-studio.vercel.app",
      },
      {
        protocol: "https",
        hostname: "vibeops-two.vercel.app",
      },
      {
        protocol: "https",
        hostname: "lumenforge-six.vercel.app",
      },
    ],
  },
};

export default nextConfig;
