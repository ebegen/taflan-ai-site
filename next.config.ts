import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin Turbopack root so it stops walking up to ~/ when stray
  // lockfiles live in higher directories.
  turbopack: { root: __dirname },
  images: {
    remotePatterns: [
      // Demo imagery from Unsplash. In a real engagement every project
      // image would be a properly-licensed shoot.
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;
