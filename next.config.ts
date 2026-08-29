import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Avoid crossorigin on scripts: this environment 403s Origin-header requests.
  crossOrigin: undefined,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;
