import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

const payloadServerURL =
  process.env.NEXT_PUBLIC_PAYLOAD_URL ?? "http://localhost:3001";

const nextConfig: NextConfig = {
  transpilePackages: ["@mapna/ui"],
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Content-Security-Policy",
            value: `frame-ancestors 'self' ${payloadServerURL}`,
          },
          {
            key: "Cache-Control",
            value: "no-store, no-cache, must-revalidate",
          },
        ],
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "3001",
        pathname: "/api/media/file/**",
      },
    ],
    // Avoid server-side fetch timeouts for remote placeholders during dev.
    unoptimized: isDev,
  },
};

export default nextConfig;
