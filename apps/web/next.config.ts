import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

const nextConfig: NextConfig = {
  transpilePackages: ["@mapna/ui"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
    ],
    // Avoid server-side fetch timeouts for remote placeholders during dev.
    unoptimized: isDev,
  },
};

export default nextConfig;
